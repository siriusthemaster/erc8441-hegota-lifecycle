# Receipt forms after the redeploy, 17 Dec 2026 (devnet, read only)

hegota-devnet-0 (chain id 705632405) via https://rpc.hegota-devnet-0.ethpandaops.io. Read only: no key, no signing, no transaction.

- `versions.tsv` (18:00:10 UTC) and `versions-after.tsv` (18:03:00 UTC): `web3_clientVersion` per client with the answering upstream; both reads give the same versions.
- One folder per source run, written by `RECEIPTS_OUT=<this folder>/<run> ./bin/pqsab receipts runs/<run>` at 18:00:21, 18:00:49 and 18:01:06 UTC: `<hash>.<client>.json` (answer with `x-erpc-upstream` and `pin`), `summary.json`, `summary.md`.

| source run | frame txs | answers | agree | pins confirmed |
|---|---:|---:|---:|---|
| 20261217T105630Z-pqsab-born-pq | 4 | 28 | 4 | all |
| 20261217T112553Z-pqsab-b2 | 9 | 63 | 9 | all |
| 20261217T113910Z-pqsab-sponsor-reimburse | 3 | 21 | 3 | all |

Forms: geth, nethermind, reth, ethrex, erigon, nimbus-el combined in all 16 txs; besu none (no `payer`, no `frameReceipts`) in all 16. No top-level status 0x0. Discussion: `research/receipt-forms.md`, table 2.
