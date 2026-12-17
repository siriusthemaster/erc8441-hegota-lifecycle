#!/usr/bin/env python3
"""Offline: build runs/INDEX.md from the run folders. Reads only files under runs/, no network.

  python3 scripts/runs-index.py            write runs/INDEX.md
  python3 scripts/runs-index.py --check    exit 1 if runs/INDEX.md is not up to date

Per run: start time, purpose (from the folder suffix), txs in report.json (included / listed),
total gas of the included txs, and the devnet ETH paid as fees, computed as
sum(gasUsed x effectiveGasPrice) over the receipts stored in the run folder, split by payer.
Value moved to outputs and swept back is not a fee and is not counted. A run whose files carry
no effectiveGasPrice gets "not in run files".
"""
import glob
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RUNS = os.path.join(ROOT, "runs")

PURPOSE = {
    "": "ERC-8441 scheme 3 lifecycle: register, pay, announce, EIP-7851 migration, leanSPHINCS transfer and sweep (`./run.sh`)",
    "pqsab": "PQSAB deploy frame measurement and validation prefix limits (`./run.sh pqsab`)",
    "pqsab-and-sponsored": "PQSAB first spend in MODE_AND and the sponsored (paymaster) layout (`./run.sh pqsab-and-sponsored`)",
    "pqsab-third-party": "PQSAB spend after a third party deployed the account, M6 (`./run.sh pqsab-third-party`)",
    "vouch": "EIP-8151 vouch variants, TSTORE rule against VOUCH, single frame (`./run.sh vouch`)",
    "pqsab-born-pq": "Stealth output born as a PQ account, variant B1 with B0 control (`./run.sh pqsab-born-pq`)",
    "pqsab-b2": "PQ account pays PQ account, variant B2 with B0 and B1 controls (`./run.sh pqsab-b2`)",
    "vouch-frames": "EIP-8151 TSTORE vouch across EIP-8141 frames (`./run.sh vouch-frames`)",
    "pqsab-sponsor-reimburse": "Sponsored first spend of a token-only output, sponsor reimbursed, draft test case 3 (`./run.sh pqsab-sponsor-reimburse`)",
    "pqsab-withdraw": "Paymaster withdrawal request (`./run.sh pqsab-withdraw`)",
}

WEI = 10**18
# The reference paymaster deployed in run 20261216T184121Z-pqsab-and-sponsored (named "paymaster" in the
# outputs of 20261217T113910Z-pqsab-sponsor-reimburse).
PAYMASTER = "0x912e15fdfdfbe4fa63c231d315d84489d57cab69"


def hexint(v):
    if isinstance(v, int):
        return v
    if isinstance(v, str):
        return int(v, 16) if v.startswith("0x") else int(v)
    return None


def fmt_eth(wei):
    return f"{wei / WEI:.6f}"


def run_rows():
    rows = []
    for d in sorted(glob.glob(os.path.join(RUNS, "*/"))):
        name = os.path.basename(d.rstrip("/"))
        rid, _, suffix = name.partition("-")
        rep_path = os.path.join(d, "report.json")
        rep = json.load(open(rep_path)) if os.path.exists(rep_path) else {}
        started = rep.get("startedUTC") or f"{rid[0:4]}-{rid[4:6]}-{rid[6:8]}T{rid[9:11]}:{rid[11:13]}:{rid[13:15]}Z (from the folder name)"

        txs = []  # (hash, included, gasUsed)
        if rep.get("txs"):
            for t in rep["txs"]:
                inc = t.get("included")
                if inc is None:
                    inc = t.get("status") == "success"
                txs.append((t.get("hash"), bool(inc) and bool(t.get("hash")), hexint(t.get("gasUsed")), hexint(t.get("effectiveGasPrice"))))
        elif rep.get("steps"):
            for s in rep["steps"]:
                txs.append((s.get("tx"), bool(s.get("tx")), hexint(s.get("gasUsed")), None))

        listed = len(txs)
        included = [t for t in txs if t[1]]
        gas = sum(t[2] or 0 for t in included)
        blocks = [hexint(t.get("block")) for t in rep.get("txs", []) if t.get("block")] or [s.get("block") for s in rep.get("steps", []) if s.get("block")]

        fees = {}
        missing = 0
        for h, _, g, price in included:
            rpath = os.path.join(d, "receipts", f"{h}.json")
            payer = None
            if os.path.exists(rpath):
                r = json.load(open(rpath))
                g = hexint(r.get("gasUsed"))
                price = hexint(r.get("effectiveGasPrice"))
                payer = (r.get("payer") or r.get("from") or "").lower()
            if g is None or price is None:
                missing += 1
                continue
            fees[payer or "funder (report.json)"] = fees.get(payer or "funder (report.json)", 0) + g * price

        checks = rep.get("checks")
        if isinstance(checks, list):
            p = sum(1 for c in checks if (isinstance(c, str) and c.startswith("PASS")) or (isinstance(c, dict) and c.get("pass") is True))
            f = sum(1 for c in checks if (isinstance(c, str) and c.startswith("FAIL")) or (isinstance(c, dict) and c.get("pass") is False))
            chk = f"{p} PASS, {f} FAIL"
        elif rep.get("ok") is True:
            chk = "ok: true"
        else:
            chk = "no checks recorded"

        rows.append({
            "name": name, "suffix": suffix, "started": started, "listed": listed, "included": len(included),
            "gas": gas, "fees": fees, "missing": missing, "checks": chk,
            "blocks": (min(blocks), max(blocks)) if blocks else None,
            "funder": (rep.get("funder") or "").lower(),
            "names": {str(v).lower(): k for k, v in (rep.get("outputs") or {}).items() if isinstance(v, str)},
            "files": sorted(os.listdir(d)),
        })
    return rows


def render(rows):
    out = []
    out.append("# Runs index")
    out.append("")
    out.append("Generated by `python3 scripts/runs-index.py` from the files in `runs/` only (no network). All numbers are devnet (hegota-devnet-0, chain id 705632405) and come from the named run folder:")
    out.append("")
    out.append("- txs: entries of `report.json` (`txs`, or `steps` for the first lifecycle run); included = with a hash and marked included.")
    out.append("- gas: sum of `gasUsed` of the included txs.")
    out.append("- fees: sum of `gasUsed x effectiveGasPrice` from the receipts stored in the run folder (`receipts/<hash>.json`), or from `report.json` where it carries `effectiveGasPrice`, grouped by the payer the receipt names. This is the devnet ETH burned or paid as fees. ETH sent to outputs and swept back, ETH left in accounts, and value that stayed in a contract are not fees and are not in this column; the run reports describe those.")
    out.append("- \"not in run files\" means the folder has no effectiveGasPrice for those txs, so no fee is computed.")
    out.append("")
    out.append("| run folder | started (UTC) | purpose | blocks | txs included / listed | gas of included txs | fees, devnet ETH (payer) | checks |")
    out.append("|---|---|---|---|---:|---:|---|---|")
    total_by_payer = {}
    total_gas = 0
    total_inc = 0
    for r in rows:
        purpose = PURPOSE.get(r["suffix"], "not in the purpose table of scripts/runs-index.py")
        fee_parts = []
        for payer, wei in sorted(r["fees"].items(), key=lambda kv: -kv[1]):
            if payer in (r["funder"], "funder (report.json)"):
                who, group = "funder", "funder"
            elif r["names"].get(payer) == "paymaster" or payer == PAYMASTER:
                who, group = f"paymaster {payer[:10]}", "paymaster " + PAYMASTER
            else:
                who, group = r["names"].get(payer) or payer[:10], "run accounts (outputs, PQ sender, migrated accounts)"
            fee_parts.append(f"{fmt_eth(wei)} ({who})")
            total_by_payer[group] = total_by_payer.get(group, 0) + wei
        if r["missing"] and not r["fees"]:
            fee_parts = ["not in run files"]
        elif r["missing"]:
            fee_parts.append(f"{r['missing']} txs not in run files")
        blocks = f"{r['blocks'][0]} to {r['blocks'][1]}" if r["blocks"] else ""
        total_gas += r["gas"]
        total_inc += r["included"]
        out.append(f"| [`{r['name']}`]({r['name']}/report.md) | {r['started']} | {purpose} | {blocks} | {r['included']} / {r['listed']} | {r['gas']:,} | {'; '.join(fee_parts)} | {r['checks']} |")
    out.append("")
    out.append(f"Runs: {len(rows)}. Included txs: {total_inc}. Gas of included txs: {total_gas:,}.")
    out.append("")
    out.append("Fees by payer over the runs that carry prices (devnet ETH): " + "; ".join(f"{who} {fmt_eth(w)}" for who, w in sorted(total_by_payer.items(), key=lambda kv: -kv[1])) + ".")
    out.append("")
    out.append("Not in this table: the SLH-DSA-SHA2-128s txpool test of 15 December 2026 keeps its data in `corpus/slhdsa-128s/txpool/` (152 sends, none included, see `corpus/slhdsa-128s/README.md`), so it used no gas.")
    out.append("")
    return "\n".join(out)


def main():
    text = render(run_rows())
    path = os.path.join(RUNS, "INDEX.md")
    if "--check" in sys.argv:
        cur = open(path).read() if os.path.exists(path) else ""
        if cur != text:
            print("runs/INDEX.md is out of date; run python3 scripts/runs-index.py")
            sys.exit(1)
        print("runs/INDEX.md: up to date")
        return
    open(path, "w").write(text)
    print(f"wrote {os.path.relpath(path, ROOT)}")


if __name__ == "__main__":
    main()
