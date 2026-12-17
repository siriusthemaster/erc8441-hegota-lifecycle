# Per-field receipt diff, tx 0x09ac71f7... (7 clients)

Answers: `runs/20261217T224321Z-receipt-field-diff-devnet/c148-reth-to-20261217T225452Z` (7 files, one per client).

Fields: 93. Same value in all clients: 36. Same value where present, absent in some: 56. Different values: 1.

## Fields with different values

| field | geth | besu | erigon | reth | nimbusel | nethermind | ethrex |
|---|---|---|---|---|---|---|---|
| `to` | `null` | `null` | `null` | `0xb3ee9ba9a8f7a724ee0fbd8120af6df0f4093ed9` | `null` | `null` | `null` |

## Fields present in some clients only (value equal where present)

- absent in besu; present in geth, erigon, reth, nimbusel, nethermind, ethrex (54 fields):
  - `frameReceipts`: 53 leaf fields, e.g. `frameReceipts[0].status` = `0x1`
  - `payer`: 1 leaf fields, e.g. `payer` = `0x912e15fdfdfbe4fa63c231d315d84489d57cab69`
- absent in geth, erigon, nimbusel, nethermind, ethrex; present in besu, reth (2 fields):
  - `blobGasUsed` = `0x0`
  - `blobGasPrice` = `0x1`

## Fields with the same value in every client

- `blockHash` = `0xe41b0455e2f4813bcfe7cb3a3d626b0241ba8ac5763cd173e07c0ab8c229a303`
- `blockNumber` = `0x54ad`
- `contractAddress` = `null`
- `cumulativeGasUsed` = `0x7ce528`
- `effectiveGasPrice` = `0x3b9aca07`
- `from` = `0xb3ee9ba9a8f7a724ee0fbd8120af6df0f4093ed9`
- `gasUsed` = `0x104444`
- `logs[0].address` = `0x231d235f487c368d2492f9d461aa6f44e9da1bf3`
- `logs[0].topics[0]` = `0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef`
- `logs[0].topics[1]` = `0x000000000000000000000000b3ee9ba9a8f7a724ee0fbd8120af6df0f4093ed9`
- `logs[0].topics[2]` = `0x000000000000000000000000f8710b956d4f10e009d175a1213e49cc80af9a4b`
- `logs[0].data` = `0x0000000000000000000000000000000000000000000000056b9c1754cf913000`
- `logs[0].blockNumber` = `0x54ad`
- `logs[0].transactionHash` = `0x09ac71f7ebe417ca904439c2ae0c57ab9c2f1d908598f9b37d040becbe3818d8`
- `logs[0].transactionIndex` = `0x24`
- `logs[0].blockHash` = `0xe41b0455e2f4813bcfe7cb3a3d626b0241ba8ac5763cd173e07c0ab8c229a303`
- `logs[0].blockTimestamp` = `0x6b23cb9c`
- `logs[0].logIndex` = `0xc`
- `logs[0].removed` = `false`
- `logs[1].address` = `0x231d235f487c368d2492f9d461aa6f44e9da1bf3`
- `logs[1].topics[0]` = `0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef`
- `logs[1].topics[1]` = `0x000000000000000000000000b3ee9ba9a8f7a724ee0fbd8120af6df0f4093ed9`
- `logs[1].topics[2]` = `0x000000000000000000000000ca9e069b0cbdd9243d7a6f759f7a6b56436a3e8b`
- `logs[1].data` = `0x000000000000000000000000000000000000000000000000002b46d8937ed000`
- `logs[1].blockNumber` = `0x54ad`
- `logs[1].transactionHash` = `0x09ac71f7ebe417ca904439c2ae0c57ab9c2f1d908598f9b37d040becbe3818d8`
- `logs[1].transactionIndex` = `0x24`
- `logs[1].blockHash` = `0xe41b0455e2f4813bcfe7cb3a3d626b0241ba8ac5763cd173e07c0ab8c229a303`
- `logs[1].blockTimestamp` = `0x6b23cb9c`
- `logs[1].logIndex` = `0xd`
- `logs[1].removed` = `false`
- `logsBloom` = `0x0000000000...00000000` (15 bits set)
- `status` = `0x1`
- `transactionHash` = `0x09ac71f7ebe417ca904439c2ae0c57ab9c2f1d908598f9b37d040becbe3818d8`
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
