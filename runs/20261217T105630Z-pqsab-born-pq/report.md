# PQSAB deploy frame measurement, run 20261217T105630Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-17T10:56:31Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| b0-control | pay-transfer | 0x2 | true | 21427 | 204600 |  |  | [0x5c3fbaf6eb122def3787b6c343295a1bb3b1a5d53ae47b5f0bc37cbcbd1320e7](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x5c3fbaf6eb122def3787b6c343295a1bb3b1a5d53ae47b5f0bc37cbcbd1320e7) |
| b0-control | first-spend | 0x6 | true | 21428 | 757716 | 43588 | 36999 | [0x720eff1d6da20c34c322410a0fe39e1c4ca2910fc42df257ac9b9b503d90e28a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x720eff1d6da20c34c322410a0fe39e1c4ca2910fc42df257ac9b9b503d90e28a) |
| b1-1 | pay-born-pq | 0x2 | true | 21429 | 566706 |  |  | [0xdb81e373980553b2c20488b87991047c8f089577b3bdd58c50d41ad35599f541](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xdb81e373980553b2c20488b87991047c8f089577b3bdd58c50d41ad35599f541) |
| b1-1 | first-spend | 0x6 | true | 21431 | 392288 | 27300 | 21689 | [0x9db880c41a6ef00a8957c96be69dff205fe863db62e1c2e478ed1ab216e3691e](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9db880c41a6ef00a8957c96be69dff205fe863db62e1c2e478ed1ab216e3691e) |
| b1-2 | pay-born-pq | 0x2 | true | 21432 | 566706 |  |  | [0x7307ff3523860bde1875356fa1214a14fe3e6c22dbbe09bb768362fdafe79da8](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7307ff3523860bde1875356fa1214a14fe3e6c22dbbe09bb768362fdafe79da8) |
| b1-2 | first-spend | 0x6 | true | 21434 | 392288 | 27300 | 21689 | [0x7b87e19a870b9352e380c120aa6e7967ff3edcd89ec7c6b51a03fe4ed58a2ffc](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7b87e19a870b9352e380c120aa6e7967ff3edcd89ec7c6b51a03fe4ed58a2ffc) |
| b1-3 | pay-born-pq | 0x2 | true | 21435 | 566718 |  |  | [0x9221bcfead280140c688d1c00d108e4a1debe0bbb63b74fd2826296ef38b0b8d](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9221bcfead280140c688d1c00d108e4a1debe0bbb63b74fd2826296ef38b0b8d) |
| b1-3 | first-spend | 0x6 | true | 21437 | 392288 | 27300 | 21689 | [0x35b17aa8b12b6df128c78d8dc50afb88df29d5d75b6b101eaddee5915559d859](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x35b17aa8b12b6df128c78d8dc50afb88df29d5d75b6b101eaddee5915559d859) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| b0-control | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b0-control | 1 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| b0-control | 2 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b0-control | 3 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b1-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b1-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b1-1 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b1-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b1-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b1-2 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b1-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b1-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b1-3 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| b0-control | 110744 | 411936 | 757716 | 757716 |
| b1-1 | 106241 | 392288 | 392288 | 392288 |
| b1-2 | 106241 | 392288 | 392288 | 392288 |
| b1-3 | 106241 | 392288 | 392288 | 392288 |

## Send answers of transactions that were not included


## Checks

- PASS b0-control: after the payment the output has no code (counterfactual)
- PASS b0-control: first spend [proof deploy self_verify user_op] included with all frame statuses 1
- INFO b0-control: sender pays 204600 gas, recipient pays 757716 gas, together 962316
- PASS b1-1: pay-born-pq succeeded, code at the output equals the expected runtime code
- INFO b1-1: nonce of the output after the pay-born-pq is 1, balance 50000000000000000 wei
- PASS b1-1: output balance after the payment equals the value of the factory call (50000000000000000 wei)
- PASS b1-1: unspent output already shows the account code, key_id 0x894f71c7a842929ca59ababc7488cd96520c6d07cb2fd7b095e1563500941203 readable from it
- PASS b1-1: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b1-1: validation prefix execution limit 27300, used 21689 (as the receipt reports it)
- INFO b1-1: sender pays 566706 gas, recipient pays 392288 gas, together 958994
- INFO b1-1: sender pays 362106 more gas than the B0 transfer, recipient pays 365428 less than the B0 first spend, total difference -3322
- PASS b1-2: pay-born-pq succeeded, code at the output equals the expected runtime code
- INFO b1-2: nonce of the output after the pay-born-pq is 1, balance 50000000000000000 wei
- PASS b1-2: output balance after the payment equals the value of the factory call (50000000000000000 wei)
- PASS b1-2: unspent output already shows the account code, key_id 0xdf5c7d3d4f45c4f1738bdd3275ee0689d0df22dc65fa41fbe1b656a9462b3058 readable from it
- PASS b1-2: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b1-2: validation prefix execution limit 27300, used 21689 (as the receipt reports it)
- INFO b1-2: sender pays 566706 gas, recipient pays 392288 gas, together 958994
- INFO b1-2: sender pays 362106 more gas than the B0 transfer, recipient pays 365428 less than the B0 first spend, total difference -3322
- PASS b1-3: pay-born-pq succeeded, code at the output equals the expected runtime code
- INFO b1-3: nonce of the output after the pay-born-pq is 1, balance 50000000000000000 wei
- PASS b1-3: output balance after the payment equals the value of the factory call (50000000000000000 wei)
- PASS b1-3: unspent output already shows the account code, key_id 0x13269b762b5afed47a2b5166155826a47b4f9f2fccb97859de7c208ce55aa193 readable from it
- PASS b1-3: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b1-3: validation prefix execution limit 27300, used 21689 (as the receipt reports it)
- INFO b1-3: sender pays 566718 gas, recipient pays 392288 gas, together 959006
- INFO b1-3: sender pays 362118 more gas than the B0 transfer, recipient pays 365428 less than the B0 first spend, total difference -3310
- INFO B1 payment gas 566718; new account plus code state gas by EIP-8037 arithmetic 183600 + 345780 = 529380

## Outputs

- b0-control: 0xC8e578D389109c8957Fa67Fd8c6Ea85E538eFf92
- b1-1: 0x53CAF8FB47e58Eb992230BECe41E63E76144eaD5
- b1-2: 0xcf435bFDAE2b552e2ba38105e72845Ee57728771
- b1-3: 0xAf2880278375f88163b2eA4907F55Ce690b37312

## Corrections (C-110)

These values were corrected offline from the stored receipts in `receipts/` (unchanged). The run tool's decoder before the C-097 fix recorded a combined form frame gasUsed (execution plus state) as execution gas. Transaction gas used, state gas, limits and statuses were right and are unchanged.

- b0-control first-spend `0x720eff1d6da20c34c322410a0fe39e1c4ca2910fc42df257ac9b9b503d90e28a` frame 1 (deploy): execution used 361090 -> 15310. The receipt is in the combined form: frame gasUsed 361090 = executionGasUsed 15310 + stateGasUsed 345780. The old value was the frame gasUsed.
- b0-control first-spend `0x720eff1d6da20c34c322410a0fe39e1c4ca2910fc42df257ac9b9b503d90e28a`: validation prefix execution used 382779 -> 36999 (sum of the corrected frame execution gas over the 3 prefix frames).
