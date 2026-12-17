#!/usr/bin/env python3
"""Compare two pqsab run folders transaction by transaction.

usage: scripts/compare-runs.py runs/<a> runs/<b>

Matches transactions by (case, label) and compares the transaction gasUsed and, per frame,
kind, status and execution and state gas as the tool recorded them. Hashes, blocks and
addresses are expected to differ and are not compared. Exit 1 if any value differs.
"""
import json
import sys


def load(folder):
    rep = json.load(open(folder + "/report.json"))
    rows = {}
    for t in rep["txs"]:
        frames = tuple((f["kind"], f.get("status"), f.get("usedExecution"), f.get("usedState")) for f in t.get("frames", []))
        rows[(t["case"], t["label"])] = (t.get("included"), t.get("gasUsed"), frames)
    return rep, rows


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    ra, a = load(sys.argv[1])
    rb, b = load(sys.argv[2])
    differ = 0
    for key in sorted(set(a) | set(b)):
        if key not in a or key not in b:
            print("only in one run:", key)
            differ += 1
        elif a[key] != b[key]:
            print("differs:", key, a[key], b[key])
            differ += 1
    same = len(set(a) & set(b)) - sum(1 for k in set(a) & set(b) if a[k] != b[k])
    print(f"{len(a)} and {len(b)} transactions; {same} identical in gas and frame values; {differ} differ")
    print("fee cap", ra["feeCapWei"], rb["feeCapWei"], "| web3_clientVersion", ra["web3ClientVersion"], "|", rb["web3ClientVersion"])
    sys.exit(1 if differ else 0)


if __name__ == "__main__":
    main()
