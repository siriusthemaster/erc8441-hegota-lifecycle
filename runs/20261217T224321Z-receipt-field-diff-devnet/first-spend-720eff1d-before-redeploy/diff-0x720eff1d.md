# Per-field receipt diff, tx 0x720eff1d... (7 clients)

Answers: `research/evidence/C-040` (7 files, one per client).

Fields: 60. Same value in all clients: 10. Same value where present, absent in some: 43. Different values: 7.

## Fields with different values

| field | geth | besu | erigon | reth | nimbusel | nethermind | ethrex |
|---|---|---|---|---|---|---|---|
| `frameReceipts[0].gasUsed` | `0x5334` | (absent) | `["0x5334", "0x0"]` | `0x5334` | `0x5334` | `0x5334` | `0x5334` |
| `frameReceipts[1].gasUsed` | `0x58282` | (absent) | `["0x3bce", "0x546b4"]` | `0x58282` | `0x3bce` | `0x58282` | `0x58282` |
| `frameReceipts[2].gasUsed` | `0x185` | (absent) | `["0x185", "0x0"]` | `0x185` | `0x185` | `0x185` | `0x185` |
| `frameReceipts[3].gasUsed` | `0x3007` | (absent) | `["0x3007", "0x0"]` | `0x3007` | `0x3007` | `0x3007` | `0x3007` |
| `logsBloom` | `0x0000000000...00000000` (12 bits set) | `0x0000000000...00000000` (12 bits set) | `0x0000000000...00000000` (12 bits set) | `0x0000000000...00000000` (12 bits set) | `0x0000000000...00000000` (0 bits set) | `0x0000000000...00000000` (12 bits set) | `0x0000000000...00000000` (12 bits set) |
| `status` | `0x1` | `0x1` | `0x1` | `0x1` | `0x0` | `0x1` | `0x1` |
| `to` | `null` | `null` | `null` | `0xc8e578d389109c8957fa67fd8c6ea85e538eff92` | `null` | `null` | `null` |

## Fields present in some clients only (value equal where present)

- absent in besu; present in geth, erigon, reth, nimbusel, nethermind, ethrex (13 fields):
  - `frameReceipts`: 12 leaf fields, e.g. `frameReceipts[0].status` = `0x1`
  - `payer`: 1 leaf fields, e.g. `payer` = `0xc8e578d389109c8957fa67fd8c6ea85e538eff92`
- absent in besu, erigon, nimbusel; present in geth, reth, nethermind, ethrex (4 fields):
  - `frameReceipts[0].executionGasUsed` = `0x5334`
  - `frameReceipts[1].executionGasUsed` = `0x3bce`
  - `frameReceipts[2].executionGasUsed` = `0x185`
  - `frameReceipts[3].executionGasUsed` = `0x3007`
- absent in besu, erigon; present in geth, reth, nimbusel, nethermind, ethrex (4 fields):
  - `frameReceipts[0].stateGasUsed` = `0x0`
  - `frameReceipts[1].stateGasUsed` = `0x546b4`
  - `frameReceipts[2].stateGasUsed` = `0x0`
  - `frameReceipts[3].stateGasUsed` = `0x0`
- absent in besu, nimbusel; present in geth, erigon, reth, nethermind, ethrex (7 fields):
  - `frameReceipts`: 7 leaf fields, e.g. `frameReceipts[3].logs[0].blockNumber` = `0x53b4`
- absent in nimbusel; present in geth, besu, erigon, reth, nethermind, ethrex (12 fields):
  - `logs`: 12 leaf fields, e.g. `logs[0].address` = `0xfffffffffffffffffffffffffffffffffffffffe`
- absent in geth, erigon, nimbusel, nethermind, ethrex; present in besu, reth (2 fields):
  - `blobGasUsed` = `0x0`
  - `blobGasPrice` = `0x1`
- absent in geth, besu, erigon, reth, nethermind, ethrex; present in nimbusel (1 fields):
  - `logs` = `[]`

## Fields with the same value in every client

- `blockHash` = `0xfbfd6cbfe9bf3105f3c88eda8dddaf51cb437f9183ac690dcf76d089033417f6`
- `blockNumber` = `0x53b4`
- `contractAddress` = `null`
- `cumulativeGasUsed` = `0x750c4c`
- `effectiveGasPrice` = `0x3b9aca07`
- `from` = `0xc8e578d389109c8957fa67fd8c6ea85e538eff92`
- `gasUsed` = `0xb8fd4`
- `transactionHash` = `0x720eff1d6da20c34c322410a0fe39e1c4ca2910fc42df257ac9b9b503d90e28a`
- `transactionIndex` = `0x25`
- `type` = `0x6`

## Key order per client (not a field, kept as a fingerprint)

- geth: blockHash, blockNumber, contractAddress, cumulativeGasUsed, effectiveGasPrice, frameReceipts, from, gasUsed, logs, logsBloom, payer, status, to, transactionHash, transactionIndex, type
- besu: blockHash, blockNumber, contractAddress, cumulativeGasUsed, from, gasUsed, effectiveGasPrice, logs, logsBloom, status, to, transactionHash, transactionIndex, type, blobGasUsed, blobGasPrice
- erigon: payer, frameReceipts, blockHash, blockNumber, transactionHash, transactionIndex, from, to, type, gasUsed, cumulativeGasUsed, contractAddress, logs, logsBloom, effectiveGasPrice, status
- reth: type, status, cumulativeGasUsed, logs, logsBloom, payer, frameReceipts, transactionHash, transactionIndex, blockHash, blockNumber, gasUsed, effectiveGasPrice, blobGasUsed, blobGasPrice, from, to, contractAddress
- nimbusel: transactionHash, transactionIndex, blockHash, blockNumber, from, to, cumulativeGasUsed, effectiveGasPrice, gasUsed, contractAddress, logs, logsBloom, type, status, payer, frameReceipts
- nethermind: transactionHash, transactionIndex, blockHash, blockNumber, cumulativeGasUsed, gasUsed, effectiveGasPrice, from, to, contractAddress, logs, logsBloom, status, payer, frameReceipts, type
- ethrex: type, status, cumulativeGasUsed, logsBloom, logs, transactionHash, transactionIndex, from, to, contractAddress, gasUsed, effectiveGasPrice, blockHash, blockNumber, payer, frameReceipts
