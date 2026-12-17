# Per-field receipt diff, tx 0x03cab563... (7 clients)

Answers: `runs/20261217T224321Z-receipt-field-diff-devnet/c148-reth-to-20261217T225452Z` (7 files, one per client).

Fields: 59. Same value in all clients: 24. Same value where present, absent in some: 34. Different values: 1.

## Fields with different values

| field | geth | besu | erigon | reth | nimbusel | nethermind | ethrex |
|---|---|---|---|---|---|---|---|
| `to` | `null` | `null` | `null` | `0x210bd8ed582ffe0e57778c57c0bff3a21199879c` | `null` | `null` | `null` |

## Fields present in some clients only (value equal where present)

- absent in besu; present in geth, erigon, reth, nimbusel, nethermind, ethrex (32 fields):
  - `frameReceipts`: 31 leaf fields, e.g. `frameReceipts[0].status` = `0x1`
  - `payer`: 1 leaf fields, e.g. `payer` = `0x210bd8ed582ffe0e57778c57c0bff3a21199879c`
- absent in geth, erigon, nimbusel, nethermind, ethrex; present in besu, reth (2 fields):
  - `blobGasUsed` = `0x0`
  - `blobGasPrice` = `0x1`

## Fields with the same value in every client

- `blockHash` = `0xdd2b1b6686905c41c90e8680d18400533308074aaae3e691f212c360d282872b`
- `blockNumber` = `0x43a9`
- `contractAddress` = `null`
- `cumulativeGasUsed` = `0x73e63b`
- `effectiveGasPrice` = `0x3b9aca07`
- `from` = `0x210bd8ed582ffe0e57778c57c0bff3a21199879c`
- `gasUsed` = `0xb8fd4`
- `logs[0].address` = `0xfffffffffffffffffffffffffffffffffffffffe`
- `logs[0].topics[0]` = `0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef`
- `logs[0].topics[1]` = `0x000000000000000000000000210bd8ed582ffe0e57778c57c0bff3a21199879c`
- `logs[0].topics[2]` = `0x000000000000000000000000ca9e069b0cbdd9243d7a6f759f7a6b56436a3e8b`
- `logs[0].data` = `0x0000000000000000000000000000000000000000000000000096b75924903000`
- `logs[0].blockNumber` = `0x43a9`
- `logs[0].transactionHash` = `0x03cab5630b15e988e27469277ab08378739998ec9a5660007c6cb325c631a694`
- `logs[0].transactionIndex` = `0x24`
- `logs[0].blockHash` = `0xdd2b1b6686905c41c90e8680d18400533308074aaae3e691f212c360d282872b`
- `logs[0].blockTimestamp` = `0x6b22fec4`
- `logs[0].logIndex` = `0xc`
- `logs[0].removed` = `false`
- `logsBloom` = `0x0000000000...00000000` (12 bits set)
- `status` = `0x1`
- `transactionHash` = `0x03cab5630b15e988e27469277ab08378739998ec9a5660007c6cb325c631a694`
- `transactionIndex` = `0x24`
- `type` = `0x6`

## Key order per client (not a field, kept as a fingerprint)

- geth: blockHash, blockNumber, contractAddress, cumulativeGasUsed, effectiveGasPrice, frameReceipts, from, gasUsed, logs, logsBloom, payer, status, to, transactionHash, transactionIndex, type
- besu: blockHash, blockNumber, contractAddress, cumulativeGasUsed, from, gasUsed, effectiveGasPrice, logs, logsBloom, status, to, transactionHash, transactionIndex, type, blobGasUsed, blobGasPrice
- erigon: payer, frameReceipts, blockHash, blockNumber, transactionHash, transactionIndex, from, to, type, gasUsed, cumulativeGasUsed, contractAddress, logs, logsBloom, effectiveGasPrice, status
- reth: type, status, cumulativeGasUsed, logs, logsBloom, payer, frameReceipts, transactionHash, transactionIndex, blockHash, blockNumber, gasUsed, effectiveGasPrice, blobGasUsed, blobGasPrice, from, to, contractAddress
- nimbusel: transactionHash, transactionIndex, blockHash, blockNumber, from, to, cumulativeGasUsed, effectiveGasPrice, gasUsed, contractAddress, logs, logsBloom, type, status, payer, frameReceipts
- nethermind: transactionHash, transactionIndex, blockHash, blockNumber, cumulativeGasUsed, gasUsed, effectiveGasPrice, from, to, contractAddress, logs, logsBloom, status, payer, frameReceipts, type
- ethrex: type, status, cumulativeGasUsed, logsBloom, logs, transactionHash, transactionIndex, from, to, contractAddress, gasUsed, effectiveGasPrice, blockHash, blockNumber, payer, frameReceipts
