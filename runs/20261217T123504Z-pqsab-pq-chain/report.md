# PQSAB deploy frame measurement, run 20261217T123504Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-17T12:35:04Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| root | setup-root | 0x2 | true | 21920 | 566718 |  |  | [0x65010edc34f0c68e4af7793074c98a843b073a78b1e2534595eb0c14e64da8c2](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x65010edc34f0c68e4af7793074c98a843b073a78b1e2534595eb0c14e64da8c2) |
| hop-1 | root-pays-hop | 0x6 | true | 21922 | 939268 | 27300 | 21689 | [0x395e9c738507a7e87efdbedfafe74ca7dcafcf63f8902c37695017092c372509](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x395e9c738507a7e87efdbedfafe74ca7dcafcf63f8902c37695017092c372509) |
| out-1 | hop-pays-output | 0x6 | true | 21924 | 939268 | 27300 | 21689 | [0x5b206f143aa0358768d62338293fedac4ce768ed3eaefe1f8a8d90c28de4e527](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x5b206f143aa0358768d62338293fedac4ce768ed3eaefe1f8a8d90c28de4e527) |
| out-1 | first-spend | 0x6 | true | 21926 | 392288 | 27300 | 21689 | [0xefcb3ef9c789c494d7689853facc8d245f5eb9b5bf5a2c441a651e5f4f822b47](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xefcb3ef9c789c494d7689853facc8d245f5eb9b5bf5a2c441a651e5f4f822b47) |
| hop-1 | sweep-back | 0x6 | true | 21927 | 392288 | 27300 | 21689 | [0x938d1053c099e5849453e0771330835e54ee7a06dc25b91c02920f90e897b2ca](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x938d1053c099e5849453e0771330835e54ee7a06dc25b91c02920f90e897b2ca) |
| hop-2 | root-pays-hop | 0x6 | true | 21928 | 939268 | 27300 | 21689 | [0xd2baba6678c63df66b181549fe73d9a98e94cc2470da7b7aa84b0570015af56b](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd2baba6678c63df66b181549fe73d9a98e94cc2470da7b7aa84b0570015af56b) |
| out-2 | hop-pays-output | 0x6 | true | 21931 | 939268 | 27300 | 21689 | [0xd5d126a8798fdafa5a0a8d7041f41b7543179eb5cd25fdfbe9fd0534a4e433a6](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd5d126a8798fdafa5a0a8d7041f41b7543179eb5cd25fdfbe9fd0534a4e433a6) |
| out-2 | first-spend | 0x6 | true | 21934 | 392288 | 27300 | 21689 | [0xd39c6681bad232bd703445dca1239d9896083a4972160d14bc4fd671bef63cfc](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd39c6681bad232bd703445dca1239d9896083a4972160d14bc4fd671bef63cfc) |
| hop-2 | sweep-back | 0x6 | true | 21935 | 392288 | 27300 | 21689 | [0x5b43d1be73567fe070be3164e008bf536a61dfd405ae5d44f8cdec432edc4e79](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x5b43d1be73567fe070be3164e008bf536a61dfd405ae5d44f8cdec432edc4e79) |
| hop-3 | root-pays-hop | 0x6 | true | 21936 | 939268 | 27300 | 21689 | [0x574a646d5d848f886727f1b0ba79d50420327eaed61664f144d0c802054054c7](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x574a646d5d848f886727f1b0ba79d50420327eaed61664f144d0c802054054c7) |
| out-3 | hop-pays-output | 0x6 | true | 21938 | 939268 | 27300 | 21689 | [0x0cfdebcd45a3334ed0167eebfebde0d35a61da2332cac2acdf15e0e4e7d082ff](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x0cfdebcd45a3334ed0167eebfebde0d35a61da2332cac2acdf15e0e4e7d082ff) |
| out-3 | first-spend | 0x6 | true | 21940 | 392288 | 27300 | 21689 | [0xe960ae3eb8480754119c0c08fd8f4fb9664f6ad1d34a306ec51fbc4ce3083098](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xe960ae3eb8480754119c0c08fd8f4fb9664f6ad1d34a306ec51fbc4ce3083098) |
| hop-3 | sweep-back | 0x6 | true | 21941 | 392288 | 27300 | 21689 | [0xf9ac8dccebe5f8d4cb908278a584b36237a8ef48e0037c3e5a40ec77b06552c0](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf9ac8dccebe5f8d4cb908278a584b36237a8ef48e0037c3e5a40ec77b06552c0) |
| root | sweep-back | 0x6 | true | 21942 | 392288 | 27300 | 21689 | [0x9c05946e443e512ae5e4d0e324f797dd279e667dec650aae7639a86057fecb80](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9c05946e443e512ae5e4d0e324f797dd279e667dec650aae7639a86057fecb80) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| hop-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| hop-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| hop-1 | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| out-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| out-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| out-1 | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| out-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| out-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| out-1 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| hop-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| hop-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| hop-1 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| hop-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| hop-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| hop-2 | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| out-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| out-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| out-2 | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| out-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| out-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| out-2 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| hop-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| hop-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| hop-2 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| hop-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| hop-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| hop-3 | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| out-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| out-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| out-3 | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| out-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| out-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| out-3 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| hop-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| hop-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| hop-3 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| root | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| root | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| root | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| hop-1 | 110281 | 409888 | 939268 | 939268 |
| out-1 | 110281 | 409888 | 939268 | 939268 |
| out-1 | 106241 | 392288 | 392288 | 392288 |
| hop-1 | 106253 | 392288 | 392288 | 392288 |
| hop-2 | 110281 | 409888 | 939268 | 939268 |
| out-2 | 110281 | 409888 | 939268 | 939268 |
| out-2 | 106241 | 392288 | 392288 | 392288 |
| hop-2 | 106253 | 392288 | 392288 | 392288 |
| hop-3 | 110281 | 409888 | 939268 | 939268 |
| out-3 | 110281 | 409888 | 939268 | 939268 |
| out-3 | 106241 | 392288 | 392288 | 392288 |
| hop-3 | 106253 | 392288 | 392288 | 392288 |
| root | 106253 | 392288 | 392288 | 392288 |

## Send answers of transactions that were not included


## Checks

- PASS root: setup-root succeeded, code at the output equals the expected runtime code
- INFO root: nonce of the output after the setup-root is 1, balance 260000000000000000 wei
- PASS root: code at 0xA483A451b9b245Ab8A98837Ef939A18Ed0060515 equals the expected runtime code
- PASS hop-1: root-pays-hop [proof self_verify user_op] from the PQ account 0xA483A451b9b245Ab8A98837Ef939A18Ed0060515 (nonce 1) included with all frame statuses 1
- PASS hop-1: root-pays-hop carries only leanSPHINCS proof frames (no secp256k1)
- PASS hop-1: balance after root-pays-hop equals the batch value (70000000000000000 wei)
- PASS hop-1: deployed PQ account after root-pays-hop
- PASS out-1: hop-pays-output [proof self_verify user_op] from the PQ account 0x5ad62bc492D522aB11bD87Bc47CBC378051b01b0 (nonce 1) included with all frame statuses 1
- PASS out-1: hop-pays-output carries only leanSPHINCS proof frames (no secp256k1)
- PASS out-1: balance after hop-pays-output equals the batch value (50000000000000000 wei)
- PASS out-1: deployed PQ account after hop-pays-output
- PASS out-1: first-spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS out-1: first-spend carries only leanSPHINCS proof frames (no secp256k1)
- INFO chain-1: root -> hop 0x5ad62bc492D522aB11bD87Bc47CBC378051b01b0 -> output 0x8c9D43Fc23A0d52Ea5C368f4f650989884e45C36; hop payment 939268 gas, output first spend 392288 gas, no secp256k1 proof after the root setup
- PASS hop-1: sweep-back [proof self_verify user_op] with nonce 2 included with all frame statuses 1
- PASS hop-1: sweep-back carries only leanSPHINCS proof frames (no secp256k1)
- PASS hop-2: root-pays-hop [proof self_verify user_op] from the PQ account 0xA483A451b9b245Ab8A98837Ef939A18Ed0060515 (nonce 2) included with all frame statuses 1
- PASS hop-2: root-pays-hop carries only leanSPHINCS proof frames (no secp256k1)
- PASS hop-2: balance after root-pays-hop equals the batch value (70000000000000000 wei)
- PASS hop-2: deployed PQ account after root-pays-hop
- PASS out-2: hop-pays-output [proof self_verify user_op] from the PQ account 0x8166Ef19f3A4D95Ac8157d327F2084e4eD220D73 (nonce 1) included with all frame statuses 1
- PASS out-2: hop-pays-output carries only leanSPHINCS proof frames (no secp256k1)
- PASS out-2: balance after hop-pays-output equals the batch value (50000000000000000 wei)
- PASS out-2: deployed PQ account after hop-pays-output
- PASS out-2: first-spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS out-2: first-spend carries only leanSPHINCS proof frames (no secp256k1)
- INFO chain-2: root -> hop 0x8166Ef19f3A4D95Ac8157d327F2084e4eD220D73 -> output 0xEb52177b2494a6Ce40a93fc8069F82c6aFC13Ad8; hop payment 939268 gas, output first spend 392288 gas, no secp256k1 proof after the root setup
- PASS hop-2: sweep-back [proof self_verify user_op] with nonce 2 included with all frame statuses 1
- PASS hop-2: sweep-back carries only leanSPHINCS proof frames (no secp256k1)
- PASS hop-3: root-pays-hop [proof self_verify user_op] from the PQ account 0xA483A451b9b245Ab8A98837Ef939A18Ed0060515 (nonce 3) included with all frame statuses 1
- PASS hop-3: root-pays-hop carries only leanSPHINCS proof frames (no secp256k1)
- PASS hop-3: balance after root-pays-hop equals the batch value (70000000000000000 wei)
- PASS hop-3: deployed PQ account after root-pays-hop
- PASS out-3: hop-pays-output [proof self_verify user_op] from the PQ account 0x89D24Cb13c61A4B32B99F5bD3daB526b52D5ea05 (nonce 1) included with all frame statuses 1
- PASS out-3: hop-pays-output carries only leanSPHINCS proof frames (no secp256k1)
- PASS out-3: balance after hop-pays-output equals the batch value (50000000000000000 wei)
- PASS out-3: deployed PQ account after hop-pays-output
- PASS out-3: first-spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS out-3: first-spend carries only leanSPHINCS proof frames (no secp256k1)
- INFO chain-3: root -> hop 0x89D24Cb13c61A4B32B99F5bD3daB526b52D5ea05 -> output 0x7aDD3149a5b8068D9D4CE393583DfA56bA61F806; hop payment 939268 gas, output first spend 392288 gas, no secp256k1 proof after the root setup
- PASS hop-3: sweep-back [proof self_verify user_op] with nonce 2 included with all frame statuses 1
- PASS hop-3: sweep-back carries only leanSPHINCS proof frames (no secp256k1)
- PASS root: sweep-back [proof self_verify user_op] with nonce 4 included with all frame statuses 1
- PASS root: sweep-back carries only leanSPHINCS proof frames (no secp256k1)

## Outputs

- out-2: 0xEb52177b2494a6Ce40a93fc8069F82c6aFC13Ad8
- hop-3: 0x89D24Cb13c61A4B32B99F5bD3daB526b52D5ea05
- out-3: 0x7aDD3149a5b8068D9D4CE393583DfA56bA61F806
- root: 0xA483A451b9b245Ab8A98837Ef939A18Ed0060515
- hop-1: 0x5ad62bc492D522aB11bD87Bc47CBC378051b01b0
- out-1: 0x8c9D43Fc23A0d52Ea5C368f4f650989884e45C36
- hop-2: 0x8166Ef19f3A4D95Ac8157d327F2084e4eD220D73

## Corrections (C-110)

These values were corrected offline from the stored receipts in `receipts/` (unchanged). The run tool's decoder before the C-097 fix recorded a combined form frame gasUsed (execution plus state) as execution gas. Transaction gas used, state gas, limits and statuses were right and are unchanged.

- hop-2 root-pays-hop `0xd2baba6678c63df66b181549fe73d9a98e94cc2470da7b7aa84b0570015af56b` frame 2 (user_op): execution used 554039 -> 24659. The receipt is in the combined form: frame gasUsed 554039 = executionGasUsed 24659 + stateGasUsed 529380. The old value was the frame gasUsed.
- hop-3 root-pays-hop `0x574a646d5d848f886727f1b0ba79d50420327eaed61664f144d0c802054054c7` frame 2 (user_op): execution used 554039 -> 24659. The receipt is in the combined form: frame gasUsed 554039 = executionGasUsed 24659 + stateGasUsed 529380. The old value was the frame gasUsed.
