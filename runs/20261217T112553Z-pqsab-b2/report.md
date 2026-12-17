# PQSAB deploy frame measurement, run 20261217T112553Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-17T11:25:53Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| b0-control | pay-transfer | 0x2 | true | 21574 | 204600 |  |  | [0x75cc30061e098061e741b7fbc6dd4d9bf796a4bec7c7f051c0804b30653d4857](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x75cc30061e098061e741b7fbc6dd4d9bf796a4bec7c7f051c0804b30653d4857) |
| b0-control | first-spend | 0x6 | true | 21576 | 757716 | 43588 | 36999 | [0xbb793b0494c5e4d66cbada84c678ffe013417e00d889bf18d301a5f413e4e197](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xbb793b0494c5e4d66cbada84c678ffe013417e00d889bf18d301a5f413e4e197) |
| b1-control | pay-born-pq | 0x2 | true | 21577 | 566718 |  |  | [0x23279d4bd375d1080b5a755d26b81589be8ea31e6dd03400f8d5a33d46eee6f2](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x23279d4bd375d1080b5a755d26b81589be8ea31e6dd03400f8d5a33d46eee6f2) |
| b1-control | first-spend | 0x6 | true | 21579 | 392288 | 27300 | 21689 | [0x1cbeecb0a42fb4fcede1243ca64f615a7880c2543d517113a32c97ad668e8287](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x1cbeecb0a42fb4fcede1243ca64f615a7880c2543d517113a32c97ad668e8287) |
| b2-sender | setup-sender | 0x2 | true | 21580 | 566694 |  |  | [0x0f1f898ede34cdfd4124d6f49ff7beeda4dbaf972393a9b0429a41cf54d5a05b](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x0f1f898ede34cdfd4124d6f49ff7beeda4dbaf972393a9b0429a41cf54d5a05b) |
| b2-1 | pay-pq-to-pq | 0x6 | true | 21582 | 939268 | 27300 | 21689 | [0x7cf8ed41d5f0a0cd49de7bbd8f21ef53c5da94e5e03d511405084bef88071f34](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7cf8ed41d5f0a0cd49de7bbd8f21ef53c5da94e5e03d511405084bef88071f34) |
| b2-1 | first-spend | 0x6 | true | 21584 | 392288 | 27300 | 21689 | [0x41eb3a20f7f7a96d5084b634362547d4e9ca1585121ec3b13e83cb934f5e1762](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x41eb3a20f7f7a96d5084b634362547d4e9ca1585121ec3b13e83cb934f5e1762) |
| b2-2 | pay-pq-to-pq | 0x6 | true | 21585 | 939268 | 27300 | 21689 | [0xb7d60518217dfa8037d12c6941ed10f060dc273ad0bc80cdfa464ce8b950b357](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb7d60518217dfa8037d12c6941ed10f060dc273ad0bc80cdfa464ce8b950b357) |
| b2-2 | first-spend | 0x6 | true | 21587 | 392288 | 27300 | 21689 | [0x5019e7edafc8f137d021428d2c29b96c19f873ab3f2cb7eb8763d9421bfe34bf](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x5019e7edafc8f137d021428d2c29b96c19f873ab3f2cb7eb8763d9421bfe34bf) |
| b2-3 | pay-pq-to-pq | 0x6 | true | 21588 | 939268 | 27300 | 21689 | [0xabc8a0f82af82de67aa4906d6718256cd44da72f0c3b9db3c0311f298c9c9419](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xabc8a0f82af82de67aa4906d6718256cd44da72f0c3b9db3c0311f298c9c9419) |
| b2-3 | first-spend | 0x6 | true | 21590 | 392288 | 27300 | 21689 | [0x534cd6ad98b42451b8ff4bbc009130634469275edd9b1a9b03ff9ef21ee90380](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x534cd6ad98b42451b8ff4bbc009130634469275edd9b1a9b03ff9ef21ee90380) |
| b2-sender | sweep-back | 0x6 | true | 21591 | 392288 | 27300 | 21689 | [0xe37fb2e282c486e4e0977f842cb84d271df07fdfd367217ffea2c27d934388e4](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xe37fb2e282c486e4e0977f842cb84d271df07fdfd367217ffea2c27d934388e4) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| b0-control | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b0-control | 1 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| b0-control | 2 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b0-control | 3 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b1-control | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b1-control | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b1-control | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b2-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b2-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b2-1 | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| b2-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b2-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b2-1 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b2-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b2-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b2-2 | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| b2-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b2-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b2-2 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b2-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b2-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b2-3 | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| b2-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b2-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b2-3 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b2-sender | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b2-sender | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b2-sender | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| b0-control | 110744 | 411936 | 757716 | 757716 |
| b1-control | 106193 | 392288 | 392288 | 392288 |
| b2-1 | 110269 | 409888 | 939268 | 939268 |
| b2-1 | 106241 | 392288 | 392288 | 392288 |
| b2-2 | 110281 | 409888 | 939268 | 939268 |
| b2-2 | 106241 | 392288 | 392288 | 392288 |
| b2-3 | 110269 | 409888 | 939268 | 939268 |
| b2-3 | 106241 | 392288 | 392288 | 392288 |
| b2-sender | 106265 | 392288 | 392288 | 392288 |

## Send answers of transactions that were not included


## Checks

- PASS b0-control: first spend [proof deploy self_verify user_op] included with all frame statuses 1
- PASS b1-control: pay-born-pq succeeded, code at the output equals the expected runtime code
- INFO b1-control: nonce of the output after the pay-born-pq is 1, balance 50000000000000000 wei
- PASS b1-control: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b2-sender: setup-sender succeeded, code at the output equals the expected runtime code
- INFO b2-sender: nonce of the output after the setup-sender is 1, balance 230000000000000000 wei
- PASS b2-sender: code at 0x802A7e0dd04c356B0fBfD45718B6AcA5F1032D68 equals the expected runtime code
- PASS b2-1: payment [proof self_verify user_op] from the PQ account 0x802A7e0dd04c356B0fBfD45718B6AcA5F1032D68 with nonce 1 included with all frame statuses 1
- PASS b2-1: the payment carries only leanSPHINCS proof frames (no secp256k1)
- PASS b2-1: output balance after the payment equals the batch value (50000000000000000 wei)
- PASS b2-1: output is a deployed PQ account at payment, key_id 0x8e0121a4401103886df8a60ca956b33e9d608790802cb6d075e2360fee5600c0 readable from it
- INFO b2-1: output nonce after the payment 1; sender balance fell by 50939268006574876 wei (value plus fee)
- PASS b2-1: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b2-1: the first spend carries only leanSPHINCS proof frames (no secp256k1)
- INFO b2-1: sender pays 939268 gas, recipient pays 392288 gas, together 1331556
- PASS b2-2: payment [proof self_verify user_op] from the PQ account 0x802A7e0dd04c356B0fBfD45718B6AcA5F1032D68 with nonce 2 included with all frame statuses 1
- PASS b2-2: the payment carries only leanSPHINCS proof frames (no secp256k1)
- PASS b2-2: output balance after the payment equals the batch value (50000000000000000 wei)
- PASS b2-2: output is a deployed PQ account at payment, key_id 0xd8c59221941a954348dce13580a081affce93acff6359dccc9347a88425e628a readable from it
- INFO b2-2: output nonce after the payment 1; sender balance fell by 50939268006574876 wei (value plus fee)
- PASS b2-2: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b2-2: the first spend carries only leanSPHINCS proof frames (no secp256k1)
- INFO b2-2: sender pays 939268 gas, recipient pays 392288 gas, together 1331556
- PASS b2-3: payment [proof self_verify user_op] from the PQ account 0x802A7e0dd04c356B0fBfD45718B6AcA5F1032D68 with nonce 3 included with all frame statuses 1
- PASS b2-3: the payment carries only leanSPHINCS proof frames (no secp256k1)
- PASS b2-3: output balance after the payment equals the batch value (50000000000000000 wei)
- PASS b2-3: output is a deployed PQ account at payment, key_id 0x405c739ebad96e3b90d83e32e322a543dcb7cdbf956db26c90eca767e6d3d97a readable from it
- INFO b2-3: output nonce after the payment 1; sender balance fell by 50939268006574876 wei (value plus fee)
- PASS b2-3: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b2-3: the first spend carries only leanSPHINCS proof frames (no secp256k1)
- INFO b2-3: sender pays 939268 gas, recipient pays 392288 gas, together 1331556
- INFO totals (sender + recipient): B0 204600 + 757716 = 962316, B1 566718 + 392288 = 959006, B2 939268 + 392288 = 1331556
- INFO B2 minus B1: sender 372550, recipient 0, total 372550; B2 minus B0: total 369240
- PASS b2-sender: sweep back to the funder included with all frame statuses 1

## Outputs

- b2-1: 0x3D589a62D10D9f75B80a6311dA4a2DA6a2D23fef
- b2-2: 0xf5b42EAaFD165475E60AE13dF3196f00c32cD30E
- b2-3: 0x4D4458e4A21808dA5dc2E33FFba71a2Aa5e53eD5
- b0-control: 0x1Ed0B477Ca595693c72a079D7B380A14BF8a9E99
- b1-control: 0xb241D8c3c73987237176Fd79801EA13091D8A44D
- b2-sender: 0x802A7e0dd04c356B0fBfD45718B6AcA5F1032D68

## Corrections (C-110)

These values were corrected offline from the stored receipts in `receipts/` (unchanged). The run tool's decoder before the C-097 fix recorded a combined form frame gasUsed (execution plus state) as execution gas. Transaction gas used, state gas, limits and statuses were right and are unchanged.

- b0-control first-spend `0xbb793b0494c5e4d66cbada84c678ffe013417e00d889bf18d301a5f413e4e197` frame 1 (deploy): execution used 361090 -> 15310. The receipt is in the combined form: frame gasUsed 361090 = executionGasUsed 15310 + stateGasUsed 345780. The old value was the frame gasUsed.
- b0-control first-spend `0xbb793b0494c5e4d66cbada84c678ffe013417e00d889bf18d301a5f413e4e197`: validation prefix execution used 382779 -> 36999 (sum of the corrected frame execution gas over the 3 prefix frames).
- b2-3 pay-pq-to-pq `0xabc8a0f82af82de67aa4906d6718256cd44da72f0c3b9db3c0311f298c9c9419` frame 2 (user_op): execution used 554039 -> 24659. The receipt is in the combined form: frame gasUsed 554039 = executionGasUsed 24659 + stateGasUsed 529380. The old value was the frame gasUsed.
