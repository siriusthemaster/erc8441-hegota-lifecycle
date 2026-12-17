# PQSAB deploy frame measurement, run 20261217T174630Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: Nimbus/v0.4.5-26a0bc8a/linux-amd64/Nim-2.2.14. Started 2026-12-17T17:46:30Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 2000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| pq-self | fund-output | 0x2 | true | 23474 | 204600 |  |  | [0x4568f9ae1b5f309e0597c9750a80114ee71df4c2efe066aa1caf2a227ebf71d8](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x4568f9ae1b5f309e0597c9750a80114ee71df4c2efe066aa1caf2a227ebf71d8) |
| pq-self | first-spend | 0x6 | true | 23475 | 658818 | 43588 | 36924 | [0x7dd0a2e6f7211499b1b5874713d6c84ee0170f5c2a61bf9caf815fd638b822ed](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7dd0a2e6f7211499b1b5874713d6c84ee0170f5c2a61bf9caf815fd638b822ed) |
| pq-self-replay-old-msg | negative | 0x6 | false |  |  | 27300 |  | `0xabd7172b63ffe710e75a7b3f836f7d38cdba2410ddd941b21f7daf1ad1e06cd0` |
| pq-self-replay-canonical | negative | 0x6 | false |  |  | 27300 |  | `0xb8f107dd4d834e396cfe15cbd3ff9de208e20b03af69453417d306c3b53fc508` |
| pq-self-second-spend | control | 0x6 | true | 23488 | 392288 | 27300 | 21623 | [0xa36d7b57469391fbed2aa223eec9df0de7072f58d5a0df173d27b54f32b43b19](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa36d7b57469391fbed2aa223eec9df0de7072f58d5a0df173d27b54f32b43b19) |
| and-self | fund-output | 0x2 | true | 23489 | 204600 |  |  | [0x9c28457280624aa558e1155ce492ff0e3581188f73dca13045a3f1f3048b4b9a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9c28457280624aa558e1155ce492ff0e3581188f73dca13045a3f1f3048b4b9a) |
| and-self | first-spend | 0x6 | true | 23490 | 720770 | 46688 | 40100 | [0x9f91177b33dabf8e205d01d9afd9694ca403d8c24fb53c5741c893adba37bb3e](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9f91177b33dabf8e205d01d9afd9694ca403d8c24fb53c5741c893adba37bb3e) |
| and-self-replay-old-msg | negative | 0x6 | false |  |  | 30400 |  | `0xfe91f49bfd159f3b559a265b5154e87c3e5572ebf7662033aa1fc9ecc94eceb2` |
| and-self-replay-canonical | negative | 0x6 | false |  |  | 30400 |  | `0x82af7f0557ec7ee6e3f80d848486bdda33381c9909879b714be78413244abe6e` |
| and-self-second-spend | control | 0x6 | true | 23503 | 402656 | 30400 | 24753 | [0x76828a7c1aa5267937ebe98426807ca40412e7550585e5ff4ad25363a2a9bfd3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x76828a7c1aa5267937ebe98426807ca40412e7550585e5ff4ad25363a2a9bfd3) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| pq-self | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| pq-self | 1 | deploy | DEFAULT | 268 | 1 | 15301 | 16288 | 252450 | 252450 |
| pq-self | 2 | self_verify | VERIFY | 52 | 1 | 323 | 6000 | 0 | 0 |
| pq-self | 3 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |
| pq-self-replay-old-msg | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| pq-self-replay-old-msg | 1 | self_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| pq-self-replay-old-msg | 2 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| pq-self-replay-canonical | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| pq-self-replay-canonical | 1 | self_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| pq-self-replay-canonical | 2 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| pq-self-second-spend | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| pq-self-second-spend | 1 | self_verify | VERIFY | 52 | 1 | 323 | 6000 | 0 | 0 |
| pq-self-second-spend | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| and-self | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| and-self | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| and-self | 2 | deploy | DEFAULT | 309 | 1 | 15347 | 16288 | 301410 | 301410 |
| and-self | 3 | self_verify | VERIFY | 52 | 1 | 353 | 6000 | 0 | 0 |
| and-self | 4 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |
| and-self-replay-old-msg | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| and-self-replay-old-msg | 1 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| and-self-replay-old-msg | 2 | self_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| and-self-replay-old-msg | 3 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| and-self-replay-canonical | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| and-self-replay-canonical | 1 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| and-self-replay-canonical | 2 | self_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| and-self-replay-canonical | 3 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| and-self-second-spend | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| and-self-second-spend | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| and-self-second-spend | 2 | self_verify | VERIFY | 52 | 1 | 353 | 6000 | 0 | 0 |
| and-self-second-spend | 3 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| pq-self | 110080 | 406368 | 658818 | 658818 |
| pq-self-replay-old-msg | 105977 | 386784 | 386784 | 0 |
| pq-self-replay-canonical | 105593 | 386784 | 386784 | 0 |
| pq-self-second-spend | 106253 | 392288 | 392288 | 392288 |
| and-self | 112987 | 419360 | 720770 | 720770 |
| and-self-replay-old-msg | 108372 | 397152 | 397152 | 0 |
| and-self-replay-canonical | 107604 | 397152 | 397152 | 0 |
| and-self-second-spend | 108264 | 402656 | 402656 | 402656 |

## Send answers of transactions that were not included

- pq-self-replay-old-msg negative `0xabd7172b63ffe710e75a7b3f836f7d38cdba2410ddd941b21f7daf1ad1e06cd0`: not included within 1m30s. Raw answer in `rpc/pq-self-replay-old-msg-negative.send.json`.
- pq-self-replay-canonical negative `0xb8f107dd4d834e396cfe15cbd3ff9de208e20b03af69453417d306c3b53fc508`: not included within 45s. Raw answer in `rpc/pq-self-replay-canonical-negative.send.json`.
- and-self-replay-old-msg negative `0xfe91f49bfd159f3b559a265b5154e87c3e5572ebf7662033aa1fc9ecc94eceb2`: not included within 1m30s. Raw answer in `rpc/and-self-replay-old-msg-negative.send.json`.
- and-self-replay-canonical negative `0x82af7f0557ec7ee6e3f80d848486bdda33381c9909879b714be78413244abe6e`: not included within 45s. Raw answer in `rpc/and-self-replay-canonical-negative.send.json`.

## Checks

- INFO funder holds 5940656440506889319 wei at the start
- PASS pq-self: self-paid first spend [proof deploy self_verify user_op] included with all frame statuses 1
- PASS pq-self: output nonce 2 after the first spend
- PASS pq-self-replay-old-msg: the old proofs verify for their explicit message (the old sig_hash)
- PASS pq-self-replay-old-msg: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS pq-self-replay-old-msg: output nonce is still 2
- PASS pq-self-replay-canonical: the old proofs do not verify for the new sig_hash locally
- PASS pq-self-replay-canonical: not included (rpc error: "INVALID: rlp parse transaction: verification frame 0 failed: invalid native proof"; eth_getTransactionByHash: null)
- PASS pq-self-replay-canonical: output nonce is still 2
- PASS pq-self: valid spend at nonce 2 [proof self_verify user_op] included with all frame statuses 1
- PASS pq-self: output nonce 3 afterwards
- INFO pq-self: output balance 784575997253984 wei left after the sweep (unused fee budget refund)
- PASS and-self: self-paid first spend [proof proof-k1 deploy self_verify user_op] included with all frame statuses 1
- PASS and-self: output nonce 2 after the first spend
- PASS and-self-replay-old-msg: the old proofs verify for their explicit message (the old sig_hash)
- PASS and-self-replay-old-msg: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS and-self-replay-old-msg: output nonce is still 2
- PASS and-self-replay-canonical: the old proofs do not verify for the new sig_hash locally
- PASS and-self-replay-canonical: not included (rpc error: "`eth_sendRawTransaction` raised an exception"; eth_getTransactionByHash: null)
- PASS and-self-replay-canonical: output nonce is still 2
- PASS and-self: valid spend at nonce 2 [proof proof-k1 self_verify user_op] included with all frame statuses 1
- PASS and-self: output nonce 3 afterwards
- INFO and-self: output balance 805311997181408 wei left after the sweep (unused fee budget refund)
- INFO funder nonce latest = pending = 159 at the end
- INFO funder holds 5935687876494367803 wei at the end (4968564012521516 wei less than at the start)

## Outputs

- pq-self: 0x87a102B6cBBE1FeDEDdD575e83429c5Ed2ae962b
- and-self: 0xa97bedA60FaC7652c055BFCA42f5eFB146443358
