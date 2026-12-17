# B1 payment against the third party deploy: where the 5,988 and the 12 gas come from

Two open points of the B1 run (`runs/20261217T105630Z-pqsab-born-pq`):

1. The B1 payment (factory call with 0.05 ETH value, 566,706 gas in b1-1) is 5,988 gas above the zero value third party deploy of an empty output (`m6-empty`, 560,718 gas, `runs/20261216T211158Z-pqsab-third-party`). An earlier guess put 3,512 of it on the two ETH transfer logs in the B1 receipt.
2. b1-3 used 566,718 gas, 12 more than b1-1 and b1-2.

Both are now explained from devnet data: the tx objects (`eth_getTransactionByHash`), `trace_transaction` answers of the public RPC (read only, fetched 17 December 2026) and the receipts already stored in the run folders. All files are in [evidence/C-039/](evidence/C-039/); `python3 research/evidence/C-039/check.py` recomputes the table below offline.

## Table (devnet, from receipts and traces)

| case | tx value | calldata zero / other bytes | calldata gas (4 / 16) | top call, execution + state (trace) | receipt gasUsed | receipt minus call minus calldata |
|---|---|---:|---:|---:|---:|---:|
| b1-1 `0xdb81e373…` | 0.05 ETH | 24 / 245 | 4,016 | 541,690 | 566,706 | 21,000 |
| b1-2 `0x7307ff35…` | 0.05 ETH | 24 / 245 | 4,016 | 541,690 | 566,706 | 21,000 |
| b1-3 `0x9221bcfe…` | 0.05 ETH | 23 / 246 | 4,028 | 541,690 | 566,718 | 21,000 |
| m6-1 `0x374e5703…` | 0 | 23 / 246 | 4,028 | 358,090 | 377,118 | 15,000 |
| m6-empty `0x1847ee86…` | 0 | 23 / 246 | 4,028 | 541,690 | 560,718 | 15,000 |

All five calls are the same: `to` the EIP-7997 factory, 269 bytes of `salt || initcode`, one `CREATE2` of the 226 byte account.

## Point 1: the 5,988

- The call itself costs the same in B1 and in `m6-empty`: 541,690 gas. For `m6-empty` the answering client splits it into 12,310 execution and 529,380 state (226 code bytes plus a new account, 346 x 1,530); for the B1 txs the answering client gives one combined number, 541,690. The inner `CREATE2` is 345,897 combined in B1 and 117 execution plus 345,780 state in `m6-empty`, the same sum. So the value transfer into the new account, and its transfer log, add no execution or state gas inside the call.
- The whole difference sits in the intrinsic base: 21,000 for the value bearing B1 txs, 15,000 for the zero value third party deploys. b1-3 against `m6-empty` (same calldata cost) differs by exactly 6,000.
- 5,988 = 6,000 minus 12, because b1-1 has one more zero byte in its calldata than `m6-empty` (point 2).
- The earlier 3,512 guess for the two transfer logs is not right: the logs are not charged as LOG opcodes. They come with the value transfer.

The split 15,000 plus 6,000 for value matches EIP-2780 as it stands in ethereum/EIPs (local clone at `c589aaac`): `TX_BASE_COST` 12,000 plus `COLD_ACCOUNT_ACCESS` 3,000 for any call to another account, plus `TX_VALUE_COST` 6,000 when `tx.value > 0`, which per that EIP also covers the EIP-7708 transfer log. The devnet spec page does not list EIP-2780 by number (it lists the Bogota and Heze EIPs on top of the base fork), so the name of the rule is NEOVERENÉ; the 15,000 and 21,000 bases are measured. The same base explains the plain transfer to a fresh address in the lifecycle run: 204,600 = 21,000 + 183,600 (new account, 120 x 1,530).

## Point 2: the 12

b1-1 and b1-2 carry 24 zero bytes in their calldata, b1-3 carries 23. A zero byte costs 4 gas and any other byte 16, so one zero byte fewer is 12 gas more. Where the extra zero byte is: in b1-2 it is in the 32 byte salt; in b1-1 it is byte 244 of the calldata, inside the per output immutables at the end of the init code (the salt of b1-1 has no zero byte). The traces show the same 541,690 for all three B1 calls.

## Limits

- `trace_transaction` was answered by an Erigon upstream for the B1 txs (combined form) and by an upstream that splits execution and state for the M6 txs; `debug_traceTransaction` is not offered by the public RPC. No opcode level trace was taken; the argument rests on the top call totals and the receipt.
- One devnet, receipts of 16 and 17 December 2026.
