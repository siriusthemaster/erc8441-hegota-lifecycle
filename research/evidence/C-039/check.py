#!/usr/bin/env python3
"""Offline check for research/b1-gas-gap.md. Reads the tx objects and trace_transaction answers in this
folder and the receipts stored in runs/. For each tx: calldata gas (4 per zero byte, 16 per other byte),
execution of the top call from the trace (gasUsed, plus stateGasUsed where the answering client splits it),
and the rest of the receipt gasUsed, which is the intrinsic base."""
import glob, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
CASES = [
    ("b1-1", "0xdb81e373980553b2c20488b87991047c8f089577b3bdd58c50d41ad35599f541", "runs/20261217T105630Z-pqsab-born-pq"),
    ("b1-2", "0x7307ff3523860bde1875356fa1214a14fe3e6c22dbbe09bb768362fdafe79da8", "runs/20261217T105630Z-pqsab-born-pq"),
    ("b1-3", "0x9221bcfead280140c688d1c00d108e4a1debe0bbb63b74fd2826296ef38b0b8d", "runs/20261217T105630Z-pqsab-born-pq"),
    ("m6-1", "0x374e57030ae7d944d6936cd4c73e40af6d2587eb6fc955a880158646cb23efac", "runs/20261216T211158Z-pqsab-third-party"),
    ("m6-empty", "0x1847ee863580c1fc09c8e7c242f5fd392f6f42298bbcc7bfba9c86624e4bab76", "runs/20261216T211158Z-pqsab-third-party"),
]
print("case      value  zero  nonzero  calldata  call(exec+state)  receipt   receipt-call  minus calldata  logs")
for name, h, run in CASES:
    tx = json.load(open(f"{HERE}/tx-{h}.json"))["result"]
    tr = json.load(open(f"{HERE}/trace_transaction-{h}.json"))["result"]
    rc = json.load(open(f"{ROOT}/{run}/receipts/{h}.json"))
    data = bytes.fromhex(tx["input"][2:])
    z = data.count(0); nz = len(data) - z
    cd = 4 * z + 16 * nz
    top = tr[0]["result"]
    call = int(top["gasUsed"], 16) + int(top.get("stateGasUsed", "0x0"), 16)
    g = int(rc["gasUsed"], 16)
    print(f"{name:9} {'>0' if int(tx['value'],16) else '0':5} {z:5} {nz:8} {cd:9} {call:17} {g:9} {g-call:13} {g-call-cd:15} {len(rc['logs']):5}")
