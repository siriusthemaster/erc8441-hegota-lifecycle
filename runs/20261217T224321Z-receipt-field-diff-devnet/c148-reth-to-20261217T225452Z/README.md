# reth `to` on frame transaction receipts: two more receipts (devnet, read only)

hegota-devnet-0 (chain id 705632405, checked per client before anything was stored) via https://rpc.hegota-devnet-0.ethpandaops.io with `X-ERPC-Use-Upstream: *-<client>-1*` and `X-ERPC-Skip-Cache-Read: true`, fetched 17 Dec 2026 22:54 to 22:55 UTC. Methods called: `eth_chainId`, `web3_clientVersion`, `eth_getTransactionReceipt`, and for one tx `eth_getTransactionByHash` (reth and geth only). No key, no signing, no transaction. All 14 receipt answers have `pin=confirmed`; client versions in `versions.tsv`.

| tx | block | shape | `from` | `payer` | `to`: geth, besu, erigon, nimbus-el, nethermind, ethrex | `to`: reth |
|---|---|---|---|---|---|---|
| `0x09ac71f7ebe417ca904439c2ae0c57ab9c2f1d908598f9b37d040becbe3818d8` | 21677 (0x54ad) | sponsored, 6 frames, payer is not the sender | `0xb3ee9ba9…3ed9` | `0x912e15fd…ab69` | null | `0xb3ee9ba9…3ed9` (= `from`) |
| `0x03cab5630b15e988e27469277ab08378739998ec9a5660007c6cb325c631a694` | 17321 (0x43a9) | self paid, 4 frames, 16 Dec third-party run | `0x210bd8ed…879c` | `0x210bd8ed…879c` | null | `0x210bd8ed…879c` (= `from`) |

- In both, `to` is the only field with different values (`diff-0x09ac71f7.md`: 93 fields, 1 different; `diff-0x03cab563.md`: 59 fields, 1 different). besu has no `payer` and no `frameReceipts`, as before.
- The sponsored tx shows that reth copies the sender, not the payer, into `to`.
- `tx-0x09ac71f7.reth.json` and `tx-0x09ac71f7.geth.json`: the transaction object of the same tx. reth's transaction object has no `to` key at all; geth's has `to: null`. So reth's receipt `to` does not come from its own transaction object.
- Together with `0x2e49d681…` (this folder's parent) and `0x720eff1d…` (C-130 answers), reth returns `to` = sender on 4 of 4 frame transaction receipts read fresh, and on all 16 type 0x6 reth answers stored in `runs/20261217T180009Z-receipt-forms-devnet/`.

Spec reading (pinned, read only): EIP-8141 at ethereum/EIPs 2c4c780 defines no `to` in the frame transaction payload (`[chain_id, nonce_keys, nonce, sender, frames, fees, blob_versioned_hashes]`) and only the `ReceiptPayload` `[cumulative_gas_used, payer, [frame_receipt, ...]]`; it says nothing about the JSON-RPC `to` field. execution-apis at 074c220 `src/schemas/receipt.yaml` describes `to` as "Address of the receiver or null in a contract creation transaction" and does not list type 0x6. A frame transaction has no receiver field, so null (six clients) is the closer reading; the sender is not a receiver under either text.
