# Per-field receipt diff of the PQSAB first spend, 7 clients (devnet, read only)

hegota-devnet-0 (chain id 705632405) via https://rpc.hegota-devnet-0.ethpandaops.io, one request per client with `X-ERPC-Use-Upstream: *-<client>-1*` and `X-ERPC-Skip-Cache-Read: true`. Read only: the only methods called were `eth_chainId` (checked to be 705632405 before anything was stored), `web3_clientVersion` and `eth_getTransactionReceipt`. No key, no signing, no transaction.

The receipt forms were already compared in `research/receipt-forms.md` (C-040, table 1, and C-130, table 2). This folder adds the comparison of every field, not only the gas form.

| folder | tx | answers | source |
|---|---|---|---|
| `first-spend-2e49d681/` | `0x2e49d681…` (first spend of a funded output, `proof`, `deploy`, `self_verify`, `user_op`, run `20261216T183236Z-pqsab`, block 16527) | fetched now, 22:43 UTC, 7 answers, all 7 pins confirmed; client versions in `versions.tsv` at the top of this folder | this run |
| `first-spend-720eff1d-before-redeploy/` | `0x720eff1d…` (first spend with a `deploy` frame, run `20261217T105630Z-pqsab-born-pq`) | diff only | `research/evidence/C-040/` (fetched before the 17 Dec redeploy) |
| `first-spend-720eff1d-after-redeploy/` | same tx | diff only | `runs/20261217T180009Z-receipt-forms-devnet/20261217T105630Z-pqsab-born-pq/` (C-130, 18:00 UTC) |

Each folder has `diff-<tx>.md` (every field with the value per client, long values shortened) and `diff-<tx>.json` (every field with the full value per client). Made with `python3 scripts/receipt-field-diff.py fetch|diff`.

## Result, `0x2e49d681…` now (same deployment as C-130)

59 leaf fields in the union of the 7 answers. 24 have the same value in all 7. 34 are present only in some clients and equal wherever present. 1 has different values.

| field | geth | besu | erigon | reth | nimbus-el | nethermind | ethrex |
|---|---|---|---|---|---|---|---|
| `to` | null | null | null | `0x009cad…8afb` (= `from`, the sender) | null | null | null |
| `payer` | sender | absent | sender | sender | sender | sender | sender |
| `frameReceipts` (31 leaf fields) | yes | absent | yes | yes | yes | yes | yes |
| `blobGasUsed`, `blobGasPrice` | absent | `0x0`, `0x1` | absent | `0x0`, `0x1` | absent | absent | absent |

Same in all 7: `blockHash`, `blockNumber` 0x408f, `contractAddress` null, `cumulativeGasUsed` 0x4f5977, `effectiveGasPrice` 0x3b9aca07, `from`, `gasUsed` 0xb8fd4 (757,716), `logs` (one Transfer log, all 12 log fields equal, including `blockTimestamp` and `removed`), `logsBloom`, `status` 0x1, `transactionHash`, `transactionIndex` 0x19, `type` 0x6. Within `frameReceipts`, the 6 clients that have it agree on every frame field: status 1 for all four frames; frame 1 (`deploy`) `gasUsed` 0x58282 (361,090 = execution 15,310 + state 345,780), `executionGasUsed` 0x3bce, `stateGasUsed` 0x546b4; the `user_op` frame carries the same Transfer log as the top level, with full log metadata. The receipt stored by the run on 16 Dec is field for field equal to the geth answer of today.

## Result, `0x720eff1d…` before and after the redeploy

| | before (C-040 evidence) | after (C-130 answers) |
|---|---|---|
| fields with different values | 7: four frame `gasUsed` (erigon pair, nimbus-el execution only, others combined), `logsBloom` (nimbus-el all zero, others 12 bits), top-level `status` (nimbus-el 0x0), `to` (reth = sender) | 1: `to` (reth = sender) |
| present in some only | besu no `payer`, no `frameReceipts`; `executionGasUsed` absent in erigon and nimbus-el; `stateGasUsed` absent in erigon; nimbus-el frame logs without `blockNumber`, `transactionHash`, `transactionIndex`, `blockHash`, `blockTimestamp`, `logIndex`, `removed`; nimbus-el top-level `logs` empty; `blobGas*` in besu and reth | besu no `payer`, no `frameReceipts`; `blobGas*` in besu and reth |

So after the redeploy the three differences that remain for a frame tx receipt are: besu has no frame fields, reth reports `to` = sender where the others report null, and besu and reth add `blobGasUsed`/`blobGasPrice`. The key order differs per client (listed at the end of each `diff-*.md`); it carries no data.

## Two more frame receipts (C-148)

`c148-reth-to-20261217T225452Z/`: `0x09ac71f7…` (sponsored, payer is not the sender) and `0x03cab563…` (self paid), 7 clients each, all pins confirmed. reth again returns `to` = sender where the other six return null, also when the payer differs from the sender; reth's own transaction object for the same tx has no `to`. Details and the spec reading in that folder's README.
