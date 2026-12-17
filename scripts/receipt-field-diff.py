#!/usr/bin/env python3
"""Per-field diff of one transaction receipt as served by each execution client.

Read only. Two modes:

  fetch <out_dir> <tx_hash> [<tx_hash> ...]
      For every client, asks the public hegota-devnet-0 RPC (eRPC) with
      X-ERPC-Use-Upstream: *-<client>-1* for eth_chainId, web3_clientVersion
      and eth_getTransactionReceipt. No other method is called, no key is read,
      nothing is signed or sent. Refuses to store anything if eth_chainId is not
      705632405. Writes <out_dir>/<hash>.<client>.json and versions.tsv.

  diff <dir> [<hash> [<out_dir>]]
      Offline. Reads <hash>.<client>.json (this script's format, or the C-040
      evidence format <hash8>-<client>.json), flattens every receipt to
      path -> value and prints a markdown table of every field with the value
      each client returned. Writes diff-<hash8>.md and .json to <out_dir>
      (default <dir>).
"""
import glob
import json
import os
import sys
import time
import urllib.request

RPC = "https://rpc.hegota-devnet-0.ethpandaops.io"
CHAIN_ID = 705632405
CLIENTS = ["geth", "besu", "erigon", "reth", "nimbusel", "nethermind", "ethrex"]
ALLOWED = {"eth_chainId", "web3_clientVersion", "eth_getTransactionReceipt"}


def call(client, method, params):
    if method not in ALLOWED:
        raise SystemExit(f"method {method} is not on the read only list")
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params}).encode()
    req = urllib.request.Request(RPC, data=body, headers={
        "Content-Type": "application/json",
        "X-ERPC-Use-Upstream": f"*-{client}-1*",
        "X-ERPC-Skip-Cache-Read": "true",
        "User-Agent": "receipt-field-diff",
    })
    with urllib.request.urlopen(req, timeout=30) as r:
        up = (r.headers.get("x-erpc-upstream") or "").split("#")[0]
        return json.loads(r.read()), up


def pin_state(client, upstream):
    if not upstream:
        return "unconfirmed"
    return "confirmed" if f"-{client}-" in upstream else "other upstream"


def fetch(out, hashes):
    os.makedirs(out, exist_ok=True)
    now = lambda: time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    rows = []
    for c in CLIENTS:
        cid, up = call(c, "eth_chainId", [])
        got = int(cid.get("result", "0x0"), 16)
        if got != CHAIN_ID:
            raise SystemExit(f"{c}: chain id {got}, expected {CHAIN_ID}; nothing stored")
        ver, upv = call(c, "web3_clientVersion", [])
        rows.append(f"{c}\t{ver.get('result', ver.get('error'))}\t{upv}\t{pin_state(c, upv)}")
        for h in hashes:
            t = now()
            resp, upr = call(c, "eth_getTransactionReceipt", [h])
            doc = {
                "fetched": f"{t}, eth_getTransactionReceipt via {RPC} with headers "
                           f"X-ERPC-Use-Upstream: *-{c}-1* and X-ERPC-Skip-Cache-Read: true",
                "x-erpc-upstream": upr,
                "pin": pin_state(c, upr),
                "chainId": CHAIN_ID,
                "error": json.dumps(resp["error"]) if "error" in resp else "",
                "result": resp.get("result"),
            }
            with open(os.path.join(out, f"{h}.{c}.json"), "w") as f:
                json.dump(doc, f, indent=1)
                f.write("\n")
            print(f"{c} {h[:10]} pin={doc['pin']} {'error' if doc['error'] else 'ok'}")
    with open(os.path.join(out, "versions.tsv"), "w") as f:
        f.write(f"# web3_clientVersion per client, hegota-devnet-0 (devnet), read only, {now()}\n")
        f.write("# client\tversion\tupstream\tpin\n")
        f.write("\n".join(rows) + "\n")


def flatten(v, p, out):
    if isinstance(v, dict):
        if not v:
            out[p] = "{}"
        for k in v:
            flatten(v[k], f"{p}.{k}" if p else k, out)
    elif isinstance(v, list):
        if not v:
            out[p] = "[]"
        # a list of plain values is one field (erigon's gasUsed pair form)
        elif all(not isinstance(x, (dict, list)) for x in v) and p.endswith("gasUsed"):
            out[p] = json.dumps(v)
        else:
            for i, x in enumerate(v):
                flatten(x, f"{p}[{i}]", out)
    else:
        out[p] = v if isinstance(v, str) else json.dumps(v)


def load(path):
    d = json.load(open(path))
    if "response" in d:  # C-040 evidence format
        return d["response"].get("result"), d.get("x-erpc-upstream", ""), "evidence"
    return d.get("result"), d.get("x-erpc-upstream", ""), d.get("pin", "")


def client_of(path):
    b = os.path.basename(path)[:-5]
    return b.split(".")[-1] if "." in b else b.split("-")[-1]


def diff(d, h=None, outdir=None):
    outdir = outdir or d
    os.makedirs(outdir, exist_ok=True)
    files = sorted(glob.glob(os.path.join(d, "0x*.json")))
    if h:
        files = [f for f in files if os.path.basename(f).startswith(h[:10])]
    hashes = sorted({os.path.basename(f)[:10] for f in files})
    if len(hashes) != 1:
        raise SystemExit(f"need exactly one tx in {d}, found {hashes}; pass a hash")
    per, order = {}, {}
    for f in files:
        c = client_of(f)
        r, up, pin = load(f)
        if pin == "other upstream":
            raise SystemExit(f"{f}: answer not from {c}, refusing to compare")
        per[c] = {}
        order[c] = list(r.keys()) if isinstance(r, dict) else []
        if r is not None:
            flatten(r, "", per[c])
    clients = [c for c in CLIENTS if c in per]
    paths = []
    for c in clients:
        for p in per[c]:
            if p not in paths:
                paths.append(p)
    rows = []
    for p in paths:
        vals = {c: per[c].get(p) for c in clients}
        present = [v for v in vals.values() if v is not None]
        if len(present) == len(clients) and len(set(present)) == 1:
            kind = "same"
        elif len(set(present)) == 1:
            kind = "missing in some"
        else:
            kind = "differs"
        rows.append({"field": p, "kind": kind, "values": vals})
    tx = hashes[0]
    js = os.path.join(outdir, f"diff-{tx}.json")
    json.dump({"tx": tx, "clients": clients, "fields": rows}, open(js, "w"), indent=1)
    def cell(v):
        if v is None:
            return "(absent)"
        if len(v) > 70:  # logsBloom: short form, full value in the .json
            return f"`{v[:12]}...{v[-8:]}` ({sum(bin(int(c, 16)).count('1') for c in v[2:])} bits set)" if v.startswith("0x") else f"`{v[:60]}...`"
        return f"`{v}`"
    md = [f"# Per-field receipt diff, tx {tx}... ({len(clients)} clients)", "",
          f"Answers: `{d}` ({len(files)} files, one per client).", "",
          f"Fields: {len(rows)}. Same value in all clients: {sum(r['kind']=='same' for r in rows)}. "
          f"Same value where present, absent in some: {sum(r['kind']=='missing in some' for r in rows)}. "
          f"Different values: {sum(r['kind']=='differs' for r in rows)}.", "",
          "## Fields with different values", ""]
    diffs = [r for r in rows if r["kind"] == "differs"]
    if diffs:
        md += ["| field | " + " | ".join(clients) + " |", "|---|" + "---|" * len(clients)]
        md += [f"| `{r['field']}` | " + " | ".join(cell(r["values"][c]) for c in clients) + " |" for r in diffs]
    else:
        md.append("None.")
    md += ["", "## Fields present in some clients only (value equal where present)", ""]
    groups = {}
    for r in rows:
        if r["kind"] == "missing in some":
            absent = tuple(c for c in clients if r["values"][c] is None)
            groups.setdefault(absent, []).append(r)
    if not groups:
        md.append("None.")
    for absent, rs in groups.items():
        present = [c for c in clients if c not in absent]
        md.append(f"- absent in {', '.join(absent)}; present in {', '.join(present)} ({len(rs)} fields):")
        if len(rs) > 6:
            tops = []
            for r in rs:
                t = r["field"].split(".")[0].split("[")[0]
                if t not in tops:
                    tops.append(t)
            for t in tops:
                n = sum(1 for r in rs if r["field"].split(".")[0].split("[")[0] == t)
                ex = next(r for r in rs if r["field"].split(".")[0].split("[")[0] == t)
                md.append(f"  - `{t}`: {n} leaf fields, e.g. `{ex['field']}` = {cell(next(v for v in ex['values'].values() if v is not None))}")
        else:
            for r in rs:
                md.append(f"  - `{r['field']}` = {cell(next(v for v in r['values'].values() if v is not None))}")
    md += ["", "## Fields with the same value in every client", ""]
    md += [f"- `{r['field']}` = {cell(r['values'][clients[0]])}" for r in rows if r["kind"] == "same"]
    md += ["", "## Key order per client (not a field, kept as a fingerprint)", ""]
    for c in clients:
        md.append(f"- {c}: " + ", ".join(k for k in order[c]))
    out = os.path.join(outdir, f"diff-{tx}.md")
    open(out, "w").write("\n".join(md) + "\n")
    print("\n".join(md))


if __name__ == "__main__":
    if len(sys.argv) >= 4 and sys.argv[1] == "fetch":
        fetch(sys.argv[2], sys.argv[3:])
    elif len(sys.argv) in (3, 4, 5) and sys.argv[1] == "diff":
        diff(sys.argv[2], sys.argv[3] if len(sys.argv) >= 4 else None,
             sys.argv[4] if len(sys.argv) == 5 else None)
    else:
        print(__doc__)
        sys.exit(2)
