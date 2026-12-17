# PQSAB deploy frame measurement, run 20261217T113910Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: Nimbus/v0.4.5-2bf755e8/linux-amd64/Nim-2.2.14. Started 2026-12-17T11:39:11Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| setup | deploy-test-token | 0x2 | true | 21641 | 2363654 |  |  | [0x2087b28a22b20d13e7f0f8d965e842e8bfa6114fc1b7f0ffd493b09f45fe7ee9](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2087b28a22b20d13e7f0f8d965e842e8bfa6114fc1b7f0ffd493b09f45fe7ee9) |
| setup | deploy-settler | 0x2 | true | 21642 | 894587 |  |  | [0xddc3d061d727ab10e9c56c9c10e8e694b9a815dafde87b8bbd2ef9fd7ac54ce9](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xddc3d061d727ab10e9c56c9c10e8e694b9a815dafde87b8bbd2ef9fd7ac54ce9) |
| sweep-only | token-to-output | 0x2 | true | 21644 | 140718 |  |  | [0x3dde45b64ef044a5cd080423941e257be3d83c44db6e8e30989f928fb0d91e03](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x3dde45b64ef044a5cd080423941e257be3d83c44db6e8e30989f928fb0d91e03) |
| sweep-only | sponsored-spend | 0x6 | true | 21663 | 1056196 | 76688 | 48703 | [0xc55f05e1ce1a3e63e2484fda755be26fe937934fa10f9aa674f845d1b3bf0c30](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc55f05e1ce1a3e63e2484fda755be26fe937934fa10f9aa674f845d1b3bf0c30) |
| reimburse-userop | token-to-output | 0x2 | true | 21664 | 140718 |  |  | [0xf8af88e7f7ebdd8d3818d4077bf54525333e276c5f054535d80bedfab836cbdf](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf8af88e7f7ebdd8d3818d4077bf54525333e276c5f054535d80bedfab836cbdf) |
| reimburse-userop | sponsored-spend | 0x6 | true | 21677 | 1066052 | 76688 | 48703 | [0x09ac71f7ebe417ca904439c2ae0c57ab9c2f1d908598f9b37d040becbe3818d8](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x09ac71f7ebe417ca904439c2ae0c57ab9c2f1d908598f9b37d040becbe3818d8) |
| reimburse-postop | token-to-output | 0x2 | true | 21678 | 140718 |  |  | [0x7245dc5c9fc5f24760a0be90403d1ff896bed449a4f2584ab2917b0a808c11f0](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7245dc5c9fc5f24760a0be90403d1ff896bed449a4f2584ab2917b0a808c11f0) |
| reimburse-postop | sponsored-spend | 0x6 | true | 21681 | 1076868 | 76688 | 48703 | [0xe9ea161a1b853ad418f9445597e274ee033c3eb48db682e24edc6387180f9d6c](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xe9ea161a1b853ad418f9445597e274ee033c3eb48db682e24edc6387180f9d6c) |
| paymaster | request-withdrawal | 0x2 | true | 21682 | 200000 |  |  | [0x2f41adef0aa2c064c9b5727d58411549d7d3a6a5d7f21542e104eb170c19b57f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2f41adef0aa2c064c9b5727d58411549d7d3a6a5d7f21542e104eb170c19b57f) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| sweep-only | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sweep-only | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sweep-only | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 529380 | 529380 |
| sweep-only | 3 | only_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| sweep-only | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sweep-only | 5 | user_op | SENDER | 152 | 1 | 30467 | 120000 | 97920 | 250000 |
| reimburse-userop | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| reimburse-userop | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| reimburse-userop | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 529380 | 529380 |
| reimburse-userop | 3 | only_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| reimburse-userop | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| reimburse-userop | 5 | user_op | SENDER | 304 | 1 | 45855 | 120000 | 97920 | 250000 |
| reimburse-postop | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| reimburse-postop | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| reimburse-postop | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 529380 | 529380 |
| reimburse-postop | 3 | only_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| reimburse-postop | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| reimburse-postop | 5 | user_op | SENDER | 304 | 1 | 45220 | 120000 | 97920 | 250000 |
| reimburse-postop | 6 | post_op | DEFAULT | 132 | 1 | 22132 | 100000 | 0 | 100000 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| sweep-only | 113814 | 428896 | 1208276 | 1056196 |
| reimburse-userop | 115046 | 438752 | 1218132 | 1066052 |
| reimburse-postop | 116889 | 449568 | 1328948 | 1076868 |

## Send answers of transactions that were not included


## Checks

- INFO paymaster 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69 (run2 build, owner = funder) holds 297501331982509324 wei at the start
- PASS token 0x231D235f487c368D2492F9d461AA6f44e9DA1bf3 minted 1000000000000000000000000 units to the funder; settler 0x5F8Ae8625b2260c4CDCa3Eb0311e524Dd749da7F has code
- PASS sweep-only: output 0xaB8915997f519EFD9b2EdA035053dBD9EA473c36 holds 100000000000000000000 token units and no ETH, no code, nonce 0 (token-only)
- PASS sweep-only: sponsored first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1
- PASS sweep-only: receipt payer is the paymaster
- PASS sweep-only: code at the output equals the expected runtime code
- PASS sweep-only: output token balance 0 afterwards, sink holds 100000000000000000000
- INFO sweep-only: paymaster paid 1056196007393372 wei (fee budget 12082760000000000 wei); owner received 0 token units; prefix execution 48703 / 76688, prefix state limit 529380
- PASS reimburse-userop: output 0xB3ee9bA9a8f7a724Ee0fBD8120af6df0F4093ed9 holds 100000000000000000000 token units and no ETH, no code, nonce 0 (token-only)
- PASS reimburse-userop: sponsored first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1
- PASS reimburse-userop: receipt payer is the paymaster
- PASS reimburse-userop: code at the output equals the expected runtime code
- PASS reimburse-userop: output token balance 0 afterwards, sink holds 99987818680000000000
- INFO reimburse-userop: paymaster paid 1066052007462364 wei (fee budget 12181320000000000 wei); owner received 12181320000000000 token units; prefix execution 48703 / 76688, prefix state limit 529380
- PASS reimburse-userop: owner reimbursed 12181320000000000 token units = fee budget, at least the 1066052007462364 wei the paymaster paid (1:1 rate)
- PASS reimburse-postop: output 0xb93C39608Ac794AD80a519EbF5E34f6F10775dF6 holds 100000000000000000000 token units and no ETH, no code, nonce 0 (token-only)
- PASS reimburse-postop: sponsored first spend [proof proof-sponsor deploy only_verify pay user_op post_op] included with all frame statuses 1
- PASS reimburse-postop: receipt payer is the paymaster
- PASS reimburse-postop: code at the output equals the expected runtime code
- PASS reimburse-postop: output token balance 0 afterwards, sink holds 99986710520000000000
- INFO reimburse-postop: paymaster paid 1076868007538076 wei (fee budget 13289480000000000 wei); owner received 13289480000000000 token units; prefix execution 48703 / 76688, prefix state limit 529380
- PASS reimburse-postop: owner reimbursed 13289480000000000 token units = fee budget, at least the 1076868007538076 wei the paymaster paid (1:1 rate)

## Outputs

- paymaster: 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69
- token: 0x231D235f487c368D2492F9d461AA6f44e9DA1bf3
- sweep-only-sink: 0x4E1933e3D906e1f971b1668a95d919EbE0C3753e
- reimburse-userop: 0xB3ee9bA9a8f7a724Ee0fBD8120af6df0F4093ed9
- reimburse-userop-sink: 0xF8710b956d4f10E009D175A1213E49Cc80af9A4b
- reimburse-postop: 0xb93C39608Ac794AD80a519EbF5E34f6F10775dF6
- settler: 0x5F8Ae8625b2260c4CDCa3Eb0311e524Dd749da7F
- sweep-only: 0xaB8915997f519EFD9b2EdA035053dBD9EA473c36
- reimburse-postop-sink: 0x926E141489781c73209f9614CFB6C8E02B988153
