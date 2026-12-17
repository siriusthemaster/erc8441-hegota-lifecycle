#!/usr/bin/env python3
"""Correct stored run reports that recorded combined frame gas as execution gas (C-110).

Before the decoder fix (C-097, ported by C-045) cmd/pqsab read a frame's `gasUsed` as
execution gas even when the receipt was in the combined form (geth, nethermind, reth,
ethrex: `gasUsed` = execution + state, with `executionGasUsed` and `stateGasUsed`
siblings). Reports written then hold the sum as execution gas, and the validation prefix
sum is too high by the state gas of the deploy frame.

This script re-reads every stored receipt under runs/*/receipts (read only, the files are
not changed), applies the normalisation rule

    execution = executionGasUsed if present, else gasUsed[0] if a list, else gasUsed
    state     = stateGasUsed, else gasUsed[1]

and compares each frame of runs/*/report.json with it. With --apply it rewrites only the
affected values in report.json and report.md and appends a note to both. The same values
are checked with the tool's own decoder by TestStoredReportsMatchReceipts
(cmd/pqsab/c110_test.go in the spamoor patch).

Usage: scripts/correct-combined-reports.py [--apply] [runs-dir]
Exit 1 without --apply if any report differs from its receipts.
"""
import json
import os
import re
import sys
from glob import glob

ROW = "C-110"


def q(v):
    return int(v, 16) if isinstance(v, str) and v.startswith("0x") else int(v)


def norm(fr):
    g = fr.get("gasUsed")
    if "executionGasUsed" in fr:
        e = q(fr["executionGasUsed"])
    elif isinstance(g, list):
        e = q(g[0])
    else:
        e = q(g)
    if "stateGasUsed" in fr:
        s = q(fr["stateGasUsed"])
    elif isinstance(g, list):
        s = q(g[1])
    else:
        s = 0
    return e, s


def form(frs):
    if any("executionGasUsed" in f for f in frs):
        return "combined"
    if any(isinstance(f.get("gasUsed"), list) for f in frs):
        return "pair"
    return "split"


def go_json(obj):
    # encoding/json MarshalIndent with two spaces: HTML characters escaped, trailing newline.
    s = json.dumps(obj, indent=2, ensure_ascii=False)
    for c, esc in (("&", "\\u0026"), ("<", "\\u003c"), (">", "\\u003e"), ("\u2028", "\\u2028"), ("\u2029", "\\u2029")):
        s = s.replace(c, esc)
    return s + "\n"


def scan(run):
    """Return the list of corrections for one run folder."""
    path = os.path.join(run, "report.json")
    rep = json.load(open(path))
    out = []
    txs = rep.get("txs") if isinstance(rep, dict) else None
    if not isinstance(txs, list):
        return rep, out
    for tx in txs:
        h, frames = tx.get("hash"), tx.get("frames")
        if not h or not frames or "usedExecution" not in frames[0]:
            continue
        rpath = os.path.join(run, "receipts", h + ".json")
        if not os.path.exists(rpath):
            continue
        frs = json.load(open(rpath)).get("frameReceipts") or []
        if len(frs) != len(frames):
            continue
        prefix = 0
        for i, f in enumerate(frames):
            e, s = norm(frs[f["index"]])
            if i < tx.get("prefixFrames", 0):
                prefix += e
            if f["usedExecution"] != e:
                out.append(dict(tx=tx, frame=f, field="usedExecution", old=f["usedExecution"], new=e,
                                state=s, form=form(frs), gasUsed=q(frs[f["index"]]["gasUsed"])))
            if f.get("usedState") != s:
                out.append(dict(tx=tx, frame=f, field="usedState", old=f.get("usedState"), new=s,
                                state=s, form=form(frs), gasUsed=None))
        if tx.get("prefixFrames") and tx.get("prefixUsedExecution") != prefix:
            out.append(dict(tx=tx, frame=None, field="prefixUsedExecution", old=tx.get("prefixUsedExecution"),
                            new=prefix, state=None, form=form(frs), gasUsed=None))
    return rep, out


def md_fix(md, c):
    tx = c["tx"]
    old, new = str(c["old"]), str(c["new"])
    if c["field"] == "usedExecution":
        f = c["frame"]
        # | case | frame | kind | mode | data bytes | status | execution used | ...
        pat = re.compile(r"^(\| %s \| %d \| %s \| [^|]+\| [^|]+\| [^|]+\| )%s( \|)" %
                         (re.escape(tx["case"]), f["index"], re.escape(f["kind"]), old), re.M)
        md, n = pat.subn(lambda m: m.group(1) + new + m.group(2), md)
        assert n == 1, ("frames row", tx["case"], f["index"], n)
    elif c["field"] == "prefixUsedExecution":
        # | case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
        pat = re.compile(r"^(\| %s \| %s \| [^\n]*?\| )%s( \| \[%s\])" %
                         (re.escape(tx["case"]), re.escape(tx["label"]), old, tx["hash"]), re.M)
        md, n = pat.subn(lambda m: m.group(1) + new + m.group(2), md)
        assert n == 1, ("transactions row", tx["case"], n)
        md = md.replace("(used %s)" % old, "(used %s)" % new)
    else:
        raise SystemExit("no report.md rule for %s" % c["field"])
    return md


def note_lines(cs):
    lines = []
    for c in cs:
        tx = c["tx"]
        if c["field"] == "usedExecution":
            lines.append("- %s %s `%s` frame %d (%s): execution used %d -> %d. The receipt is in the %s form: "
                         "frame gasUsed %d = executionGasUsed %d + stateGasUsed %d. The old value was the frame gasUsed."
                         % (tx["case"], tx["label"], tx["hash"], c["frame"]["index"], c["frame"]["kind"], c["old"],
                            c["new"], c["form"], c["gasUsed"], c["new"], c["state"]))
        else:
            lines.append("- %s %s `%s`: validation prefix execution used %d -> %d (sum of the corrected frame "
                         "execution gas over the %d prefix frames)."
                         % (tx["case"], tx["label"], tx["hash"], c["old"], c["new"], tx["prefixFrames"]))
    return lines


def main():
    args = [a for a in sys.argv[1:] if a != "--apply"]
    apply = "--apply" in sys.argv[1:]
    runs = args[0] if args else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "runs")
    total = 0
    for rj in sorted(glob(os.path.join(runs, "*", "report.json"))):
        run = os.path.dirname(rj)
        raw = open(rj).read()
        rep, cs = scan(run)
        if not cs:
            continue
        total += len(cs)
        name = os.path.basename(run)
        for line in note_lines(cs):
            print(name, line[2:])
        if not apply:
            continue
        assert go_json(json.loads(raw)) == raw, "%s: report.json does not round-trip, not touched" % rj
        mdp = os.path.join(run, "report.md")
        md = open(mdp).read()
        for c in cs:
            md = md_fix(md, c)
            if c["field"] == "prefixUsedExecution":
                rep["checks"] = [s.replace("(used %d)" % c["old"], "(used %d)" % c["new"]) for s in rep.get("checks", [])]
                c["tx"]["prefixUsedExecution"] = c["new"]
            else:
                c["frame"][c["field"]] = c["new"]
        notes = note_lines(cs)
        rep["corrections"] = {
            "row": ROW,
            "note": "Corrected offline from the stored receipts in receipts/ (unchanged). The run tool's decoder "
                    "before the C-097 fix recorded a combined form frame gasUsed (execution plus state) as "
                    "execution gas. Rule: execution = executionGasUsed if present, else gasUsed[0] if a list, "
                    "else gasUsed; state = stateGasUsed, else gasUsed[1]. Transaction gasUsed, state gas, "
                    "limits and statuses were right and are unchanged.",
            "changes": [n[2:] for n in notes],
        }
        open(rj, "w").write(go_json(rep))
        md = md.rstrip("\n") + "\n\n## Corrections (%s)\n\n" % ROW
        md += ("These values were corrected offline from the stored receipts in `receipts/` (unchanged). The run "
               "tool's decoder before the C-097 fix recorded a combined form frame gasUsed (execution plus state) "
               "as execution gas. Transaction gas used, state gas, limits and statuses were right and are unchanged.\n\n")
        md += "\n".join(notes) + "\n"
        open(mdp, "w").write(md)
    print("%d value(s) %s" % (total, "corrected" if apply else "differ from the stored receipts"))
    if total and not apply:
        sys.exit(1)


if __name__ == "__main__":
    main()
