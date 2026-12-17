# Per-field receipt diff, tx 0x720eff1d... (7 clients)

Answers: `runs/20261217T180009Z-receipt-forms-devnet/20261217T105630Z-pqsab-born-pq` (7 files, one per client).

Fields: 59. Same value in all clients: 24. Same value where present, absent in some: 34. Different values: 1.

## Fields with different values

| field | geth | besu | erigon | reth | nimbusel | nethermind | ethrex |
|---|---|---|---|---|---|---|---|
| `to` | `null` | `null` | `null` | `0xc8e578d389109c8957fa67fd8c6ea85e538eff92` | `null` | `null` | `null` |

## Fields present in some clients only (value equal where present)

- absent in besu; present in geth, erigon, reth, nimbusel, nethermind, ethrex (32 fields):
  - `frameReceipts`: 31 leaf fields, e.g. `frameReceipts[0].status` = `0x1`
  - `payer`: 1 leaf fields, e.g. `payer` = `0xc8e578d389109c8957fa67fd8c6ea85e538eff92`
- absent in geth, erigon, nimbusel, nethermind, ethrex; present in besu, reth (2 fields):
  - `blobGasUsed` = `0x0`
  - `blobGasPrice` = `0x1`

## Fields with the same value in every client

- `blockHash` = `0xfbfd6cbfe9bf3105f3c88eda8dddaf51cb437f9183ac690dcf76d089033417f6`
- `blockNumber` = `0x53b4`
- `contractAddress` = `null`
- `cumulativeGasUsed` = `0x750c4c`
- `effectiveGasPrice` = `0x3b9aca07`
- `from` = `0xc8e578d389109c8957fa67fd8c6ea85e538eff92`
- `gasUsed` = `0xb8fd4`
- `logs[0].address` = `0xfffffffffffffffffffffffffffffffffffffffe`
- `logs[0].topics[0]` = `0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef`
- `logs[0].topics[1]` = `0x000000000000000000000000c8e578d389109c8957fa67fd8c6ea85e538eff92`
- `logs[0].topics[2]` = `0x000000000000000000000000ca9e069b0cbdd9243d7a6f759f7a6b56436a3e8b`
- `logs[0].data` = `0x0000000000000000000000000000000000000000000000000096b75924903000`
- `logs[0].blockNumber` = `0x53b4`
- `logs[0].transactionHash` = `0x720eff1d6da20c34c322410a0fe39e1c4ca2910fc42df257ac9b9b503d90e28a`
- `logs[0].transactionIndex` = `0x25`
- `logs[0].blockHash` = `0xfbfd6cbfe9bf3105f3c88eda8dddaf51cb437f9183ac690dcf76d089033417f6`
- `logs[0].blockTimestamp` = `0x6b23bff0`
- `logs[0].logIndex` = `0xc`
- `logs[0].removed` = `false`
- `logsBloom` = `0x0000000000...00000000` (12 bits set)
- `status` = `0x1`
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
