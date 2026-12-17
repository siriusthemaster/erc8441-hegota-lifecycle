#!/usr/bin/env python3
"""Offline: list every EIP-8141 frame receipt stored under runs/*/receipts/ with its frame receipt form,
the client that most likely served it, and the frame gas normalised to (execution, state).

  python3 scripts/receipt-forms.py            table of all frame receipts
  python3 scripts/receipt-forms.py combined   only the receipts in the combined form

Forms seen on hegota-devnet-0 (research/receipt-forms.md):
  split     gasUsed = execution, stateGasUsed = state                (nimbus-el; top-level status 0x0)
  combined  gasUsed = execution + state, executionGasUsed, stateGasUsed  (geth, nethermind, reth, ethrex)
  pair      gasUsed = [execution, state]                              (erigon)
The client guess uses the top-level key order of the stored receipt, which the tools kept as served.
"""
import glob
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# First keys of the top-level object as each client served it (research/evidence/C-040/).
KEY_ORDER = {
    ("blockHash", "blockNumber", "contractAddress"): "geth",
    ("transactionHash", "transactionIndex", "blockHash", "blockNumber", "cumulativeGasUsed"): "nethermind",
    ("type", "status", "cumulativeGasUsed", "logsBloom"): "ethrex",
    ("type", "status", "cumulativeGasUsed", "logs"): "reth",
    ("payer", "frameReceipts"): "erigon",
    ("transactionHash", "transactionIndex", "blockHash", "blockNumber", "from"): "nimbus-el",
}


def client_of(keys):
    for prefix, name in KEY_ORDER.items():
        if tuple(keys[: len(prefix)]) == prefix:
            return name
    return "unknown"


def frame(x):
    g = x["gasUsed"]
    if isinstance(g, list):
        return "pair", int(g[0], 16), int(g[1], 16)
    if "executionGasUsed" in x:
        e, s = int(x["executionGasUsed"], 16), int(x["stateGasUsed"], 16)
        if int(g, 16) != e + s:
            raise SystemExit(f"combined form with gasUsed != execution + state: {x}")
        return "combined", e, s
    return "split", int(g, 16), int(x.get("stateGasUsed", "0x0"), 16)


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    rows = []
    for f in sorted(glob.glob(os.path.join(ROOT, "runs", "*", "receipts", "*.json"))):
        r = json.load(open(f))
        fr = r.get("frameReceipts")
        if fr is None:
            continue
        frames = [frame(x) for x in fr]
        forms = {fx[0] for fx in frames}
        form = forms.pop() if len(forms) == 1 else "mixed"
        rows.append((os.path.relpath(f, ROOT).split(os.sep)[1], r["transactionHash"], int(r["blockNumber"], 16), form,
                     client_of(list(r.keys())), r.get("status"), int(r["gasUsed"], 16),
                     " ".join(f"{e}/{s}" for _, e, s in frames)))
    print("| run | tx | block | form | client (key order) | top-level status | tx gasUsed | frames, execution/state |")
    print("|---|---|---:|---|---|---|---:|---|")
    for row in rows:
        if only and row[3] != only:
            continue
        print(f"| {row[0]} | {row[1]} | {row[2]} | {row[3]} | {row[4]} | {row[5]} | {row[6]:,} | {row[7]} |")
    counts = {}
    for row in rows:
        counts[(row[3], row[4])] = counts.get((row[3], row[4]), 0) + 1
    print()
    print("frame receipts: %d; " % len(rows) + "; ".join(f"{k[0]} from {k[1]}: {v}" for k, v in sorted(counts.items())))


if __name__ == "__main__":
    main()
