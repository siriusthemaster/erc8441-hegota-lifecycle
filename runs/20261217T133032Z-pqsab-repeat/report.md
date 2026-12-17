# PQSAB deploy frame measurement, run 20261217T133032Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-17T13:30:33Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 2000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| unfunded | factory-call | 0x6 | true | 22198 | 572164 | 28100 | 3200 | [0xcf1a5cdc5821ee0ce1d4b6a909ebf46976e7c054f1ef56269c0d34f69ba17df9](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xcf1a5cdc5821ee0ce1d4b6a909ebf46976e7c054f1ef56269c0d34f69ba17df9) |
| and-r1 | fund-output | 0x2 | true | 22199 | 204600 |  |  | [0xa1b5bb8d8e2151b5c7861e700400ba54240227c066c9f976eecd18fed52f8d28](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa1b5bb8d8e2151b5c7861e700400ba54240227c066c9f976eecd18fed52f8d28) |
| and-r1 | first-spend | 0x6 | true | 22200 | 768084 | 46688 | 40141 | [0x31bc36b5bf2e2da07469141a6d9caec8650c5ea17aeb317c0c0cc6273f8d2bfd](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x31bc36b5bf2e2da07469141a6d9caec8650c5ea17aeb317c0c0cc6273f8d2bfd) |
| and-r2 | fund-output | 0x2 | true | 22201 | 204600 |  |  | [0x7fa4a8ea1aa49e0970dcad0f682580abe7c8c295aaba86b83bb8c2939d79d44f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7fa4a8ea1aa49e0970dcad0f682580abe7c8c295aaba86b83bb8c2939d79d44f) |
| and-r2 | first-spend | 0x6 | true | 22203 | 768084 | 46688 | 40141 | [0x09a0c280811da7c748ce9a238adfc55f6af6eebd064cd0e00ff3a3b2e3913d14](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x09a0c280811da7c748ce9a238adfc55f6af6eebd064cd0e00ff3a3b2e3913d14) |
| sponsored-dust-r1 | fund-output | 0x2 | true | 22204 | 204600 |  |  | [0xb9d4b42076ca981f9c7190ee73f437fef2f54e86d0fdbab3a2ca616f67a3f357](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb9d4b42076ca981f9c7190ee73f437fef2f54e86d0fdbab3a2ca616f67a3f357) |
| sponsored-dust-r1 | first-spend | 0x6 | true | 22205 | 770068 | 76688 | 48703 | [0x310a5067f1d12ab66d553888e19ee86c73b16150dd0614b5125b2eca433560a5](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x310a5067f1d12ab66d553888e19ee86c73b16150dd0614b5125b2eca433560a5) |
| sponsored-dust-r2 | fund-output | 0x2 | true | 22206 | 204600 |  |  | [0x80988460fd7ac699eebc27f1cde98506104e0565116eda5b118bf4b3d001f1f3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x80988460fd7ac699eebc27f1cde98506104e0565116eda5b118bf4b3d001f1f3) |
| sponsored-dust-r2 | first-spend | 0x6 | true | 22207 | 770068 | 76688 | 48703 | [0x5365984b2c5da42b22cffbbfdec98029f0baf72120e84f20c129794a20e068b2](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x5365984b2c5da42b22cffbbfdec98029f0baf72120e84f20c129794a20e068b2) |
| sponsored-empty-r1 | first-spend | 0x6 | true | 22222 | 948164 | 76688 | 48703 | [0xe5a94f40b2e8df63b7ac448a2f02026a4525a310213517d09dabf7ff63fad7a9](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xe5a94f40b2e8df63b7ac448a2f02026a4525a310213517d09dabf7ff63fad7a9) |
| sponsored-empty-r2 | first-spend | 0x6 | true | 22239 | 948164 | 76688 | 48703 | [0xf642a82701e6689f01e60d71b01dc8ad246fe410461090d8b098560451e560cc](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf642a82701e6689f01e60d71b01dc8ad246fe410461090d8b098560451e560cc) |
| sponsored-and-r1 | fund-output | 0x2 | true | 22240 | 204600 |  |  | [0xd9092d096645a0b34b4392c79bf3382501c723297bf31e33fe8f03cdaafed5cd](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd9092d096645a0b34b4392c79bf3382501c723297bf31e33fe8f03cdaafed5cd) |
| sponsored-and-r1 | first-spend | 0x6 | true | 22247 | 780436 | 79788 | 51845 | [0x06ed137bc3e1bd450001ca46a893534a6132ebaafa864e773c811b544e6ae97f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x06ed137bc3e1bd450001ca46a893534a6132ebaafa864e773c811b544e6ae97f) |
| sponsored-and-r2 | fund-output | 0x2 | true | 22249 | 204600 |  |  | [0x613866e9faec9e9b3c5a37d30cbdf4ae5304a4faa76cb4d1e1d79756c24b8cd6](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x613866e9faec9e9b3c5a37d30cbdf4ae5304a4faa76cb4d1e1d79756c24b8cd6) |
| sponsored-and-r2 | first-spend | 0x6 | true | 22254 | 780436 | 79788 | 51845 | [0x08e4b2b0154bc2f66a4cc9b8fbd3641e5f194bc118c7bad5aeed6fb8aa932ae0](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x08e4b2b0154bc2f66a4cc9b8fbd3641e5f194bc118c7bad5aeed6fb8aa932ae0) |
| m6-empty-r1 | third-party-deploy | 0x2 | true | 22255 | 560718 |  |  | [0x27faaeafd8c88fd9fad8478d75fca9eaabc5199b51296c24ff239562b92be712](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x27faaeafd8c88fd9fad8478d75fca9eaabc5199b51296c24ff239562b92be712) |
| m6-empty-r1 | fund-output | 0x2 | true | 22257 | 21041 |  |  | [0xa49ac8927af14ad7bc85e8fbca1b3e4075910904b17d0fdd918fbd5b98b4dcdd](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa49ac8927af14ad7bc85e8fbca1b3e4075910904b17d0fdd918fbd5b98b4dcdd) |
| m6-empty-r1 | owner-spend | 0x6 | true | 22258 | 392288 | 27300 | 21689 | [0xe1a5ff5fb8136d21f8e76a6449259d903dbe595bf1fefd467391b4bc6d169fe9](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xe1a5ff5fb8136d21f8e76a6449259d903dbe595bf1fefd467391b4bc6d169fe9) |
| m6-empty-r2 | third-party-deploy | 0x2 | true | 22259 | 560718 |  |  | [0xcbd7e37fd20998a6200e710d17f5eaa6c093cb09c2d0d1e8a7e6e4f29b617e3c](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xcbd7e37fd20998a6200e710d17f5eaa6c093cb09c2d0d1e8a7e6e4f29b617e3c) |
| m6-empty-r2 | fund-output | 0x2 | true | 22261 | 21041 |  |  | [0x3812a69bba53994f9f2de1871dcd146b42b50f49cc609882cc7c6326d355ac3b](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x3812a69bba53994f9f2de1871dcd146b42b50f49cc609882cc7c6326d355ac3b) |
| m6-empty-r2 | owner-spend | 0x6 | true | 22262 | 392288 | 27300 | 21689 | [0x9d2fe99e328b0571845a3024b0ffad6ec13c30e3c674f2d4992bfbc50c798898](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9d2fe99e328b0571845a3024b0ffad6ec13c30e3c674f2d4992bfbc50c798898) |
| paymaster | top-up | 0x2 | true | 22263 | 21073 |  |  | [0xb2616ca0a1e6c36c9b83908b32b11e8ff4f571dff4aa333bcd665d8cfb369ebf](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb2616ca0a1e6c36c9b83908b32b11e8ff4f571dff4aa333bcd665d8cfb369ebf) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| unfunded | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| unfunded | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| unfunded | 2 | factory-call | DEFAULT | 269 | 1 | 15310 | 400000 | 529380 | 529380 |
| and-r1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| and-r1 | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| and-r1 | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| and-r1 | 3 | self_verify | VERIFY | 52 | 1 | 431 | 6000 | 0 | 0 |
| and-r1 | 4 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| and-r2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| and-r2 | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| and-r2 | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| and-r2 | 3 | self_verify | VERIFY | 52 | 1 | 431 | 6000 | 0 | 0 |
| and-r2 | 4 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| sponsored-dust-r1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sponsored-dust-r1 | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-dust-r1 | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| sponsored-dust-r1 | 3 | only_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| sponsored-dust-r1 | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sponsored-dust-r1 | 5 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| sponsored-dust-r2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sponsored-dust-r2 | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-dust-r2 | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| sponsored-dust-r2 | 3 | only_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| sponsored-dust-r2 | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sponsored-dust-r2 | 5 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| sponsored-empty-r1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sponsored-empty-r1 | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-empty-r1 | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 529380 | 529380 |
| sponsored-empty-r1 | 3 | only_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| sponsored-empty-r1 | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sponsored-empty-r1 | 5 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |
| sponsored-empty-r2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sponsored-empty-r2 | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-empty-r2 | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 529380 | 529380 |
| sponsored-empty-r2 | 3 | only_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| sponsored-empty-r2 | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sponsored-empty-r2 | 5 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |
| sponsored-and-r1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sponsored-and-r1 | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-and-r1 | 2 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-and-r1 | 3 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| sponsored-and-r1 | 4 | only_verify | VERIFY | 52 | 1 | 431 | 6000 | 0 | 0 |
| sponsored-and-r1 | 5 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sponsored-and-r1 | 6 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| sponsored-and-r2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sponsored-and-r2 | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-and-r2 | 2 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-and-r2 | 3 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| sponsored-and-r2 | 4 | only_verify | VERIFY | 52 | 1 | 431 | 6000 | 0 | 0 |
| sponsored-and-r2 | 5 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sponsored-and-r2 | 6 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| m6-empty-r1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| m6-empty-r1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| m6-empty-r1 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| m6-empty-r2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| m6-empty-r2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| m6-empty-r2 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| unfunded | 18977 | 42784 | 976457 | 572164 |
| and-r1 | 112995 | 422304 | 768084 | 768084 |
| and-r2 | 112995 | 422304 | 768084 | 768084 |
| sponsored-dust-r1 | 113182 | 424288 | 770068 | 770068 |
| sponsored-dust-r2 | 113182 | 424288 | 770068 | 770068 |
| sponsored-empty-r1 | 112582 | 418784 | 948164 | 948164 |
| sponsored-empty-r2 | 112582 | 418784 | 948164 | 948164 |
| sponsored-and-r1 | 115433 | 434656 | 780436 | 780436 |
| sponsored-and-r2 | 115433 | 434656 | 780436 | 780436 |
| m6-empty-r1 | 106241 | 392288 | 392288 | 392288 |
| m6-empty-r2 | 106241 | 392288 | 392288 | 392288 |

## Send answers of transactions that were not included


## Checks

- INFO funder 0xcA9e069b0CbDd9243D7A6f759f7A6b56436A3e8B holds 5964507395621887244 wei at the start; paymaster 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69 holds 294302215960115512 wei
- PASS unfunded: output 0xFf1360Bb33fca42Db922f1426C41f46b7FF5D86D has no code and no balance before
- PASS unfunded: factory call frame transaction included with all frame statuses 1
- PASS unfunded: factory call frame execution 15310, state 529380, expected state 529380
- PASS unfunded: code at the output equals the expected runtime code
- INFO unfunded: gas 572164, receipt form combined
- PASS and-r1: MODE_AND first spend [proof proof-k1 deploy self_verify user_op] included with all frame statuses 1
- PASS and-r1: code at the output equals the expected runtime code
- PASS and-r1: deploy frame state gas 345780, expected 345780
- INFO and-r1: gas 768084, prefix execution limit 46688 used 40141, prefix state limit 345780, deploy frame execution 15310, receipt form pair
- PASS and-r2: MODE_AND first spend [proof proof-k1 deploy self_verify user_op] included with all frame statuses 1
- PASS and-r2: code at the output equals the expected runtime code
- PASS and-r2: deploy frame state gas 345780, expected 345780
- INFO and-r2: gas 768084, prefix execution limit 46688 used 40141, prefix state limit 345780, deploy frame execution 15310, receipt form combined
- PASS sponsored-dust-r1: sponsored first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1 (output held 1000 wei, prefix state limit 345780)
- PASS sponsored-dust-r1: receipt payer is the paymaster
- INFO sponsored-dust-r1: paymaster paid 770068005390476 wei
- PASS sponsored-dust-r1: output balance is 0 afterwards
- PASS sponsored-dust-r1: code at the output equals the expected runtime code
- PASS sponsored-dust-r1: deploy frame state gas 345780, expected 345780
- INFO sponsored-dust-r1: gas 770068, prefix execution limit 76688 used 48703, prefix state limit 345780, deploy frame execution 15310, receipt form combined
- PASS sponsored-dust-r2: sponsored first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1 (output held 1000 wei, prefix state limit 345780)
- PASS sponsored-dust-r2: receipt payer is the paymaster
- INFO sponsored-dust-r2: paymaster paid 770068005390476 wei
- PASS sponsored-dust-r2: output balance is 0 afterwards
- PASS sponsored-dust-r2: code at the output equals the expected runtime code
- PASS sponsored-dust-r2: deploy frame state gas 345780, expected 345780
- INFO sponsored-dust-r2: gas 770068, prefix execution limit 76688 used 48703, prefix state limit 345780, deploy frame execution 15310, receipt form combined
- PASS sponsored-empty-r1: sponsored first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1 (output held 0 wei, prefix state limit 529380)
- PASS sponsored-empty-r1: receipt payer is the paymaster
- INFO sponsored-empty-r1: paymaster paid 948164006637148 wei
- PASS sponsored-empty-r1: output balance is 0 afterwards
- PASS sponsored-empty-r1: code at the output equals the expected runtime code
- PASS sponsored-empty-r1: deploy frame state gas 529380, expected 529380
- INFO sponsored-empty-r1: gas 948164, prefix execution limit 76688 used 48703, prefix state limit 529380, deploy frame execution 15310, receipt form combined
- PASS sponsored-empty-r2: sponsored first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1 (output held 0 wei, prefix state limit 529380)
- PASS sponsored-empty-r2: receipt payer is the paymaster
- INFO sponsored-empty-r2: paymaster paid 948164006637148 wei
- PASS sponsored-empty-r2: output balance is 0 afterwards
- PASS sponsored-empty-r2: code at the output equals the expected runtime code
- PASS sponsored-empty-r2: deploy frame state gas 529380, expected 529380
- INFO sponsored-empty-r2: gas 948164, prefix execution limit 76688 used 48703, prefix state limit 529380, deploy frame execution 15310, receipt form split
- PASS sponsored-and-r1: sponsored first spend [proof proof-k1 proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1 (output held 1000 wei, prefix state limit 345780)
- PASS sponsored-and-r1: receipt payer is the paymaster
- INFO sponsored-and-r1: paymaster paid 780436005463052 wei
- PASS sponsored-and-r1: output balance is 0 afterwards
- PASS sponsored-and-r1: code at the output equals the expected runtime code
- PASS sponsored-and-r1: deploy frame state gas 345780, expected 345780
- INFO sponsored-and-r1: gas 780436, prefix execution limit 79788 used 51845, prefix state limit 345780, deploy frame execution 15310, receipt form combined
- PASS sponsored-and-r2: sponsored first spend [proof proof-k1 proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1 (output held 1000 wei, prefix state limit 345780)
- PASS sponsored-and-r2: receipt payer is the paymaster
- INFO sponsored-and-r2: paymaster paid 780436005463052 wei
- PASS sponsored-and-r2: output balance is 0 afterwards
- PASS sponsored-and-r2: code at the output equals the expected runtime code
- PASS sponsored-and-r2: deploy frame state gas 345780, expected 345780
- INFO sponsored-and-r2: gas 780436, prefix execution limit 79788 used 51845, prefix state limit 345780, deploy frame execution 15310, receipt form split
- PASS m6-empty-r1: third-party-deploy succeeded, code at the output equals the expected runtime code
- INFO m6-empty-r1: nonce of the output after the third-party-deploy is 1, balance 0 wei
- INFO m6-empty-r1: third party deploy gas 560718
- PASS m6-empty-r1: owner spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- INFO m6-empty-r1: owner spend gas 392288, prefix execution limit 27300 used 21689, receipt form split
- PASS m6-empty-r2: third-party-deploy succeeded, code at the output equals the expected runtime code
- INFO m6-empty-r2: nonce of the output after the third-party-deploy is 1, balance 0 wei
- INFO m6-empty-r2: third party deploy gas 560718
- PASS m6-empty-r2: owner spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- INFO m6-empty-r2: owner spend gas 392288, prefix execution limit 27300 used 21689, receipt form combined
- PASS paymaster holds 294302215960115512 wei at the end, at least the 294302215960115512 wei of the start
- INFO funder holds 5951884216566015407 wei at the end (12623179055871837 wei less than at the start)

## Outputs

- sponsored-dust-r1: 0x7E4eF54Ed57F72CE27bED55Bb5C29976b05E8960
- sponsored-dust-r2: 0xCbC140CF2E39263509E025f73dB6F2CA3eef7808
- sponsored-empty-r2: 0xa0Dc0ea3722c023100c13F51867D19C1916d3B56
- sponsored-and-r1: 0xAe597890208Dd403D3EB363E05a5165fD4EC0cdD
- sponsored-and-r2: 0xa3A15D12fAb50B7e19951425E4A912aD418D2a4d
- m6-empty-r2: 0xA6de7159D131b3F05276772e6805a393123f1036
- paymaster: 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69
- unfunded: 0xFf1360Bb33fca42Db922f1426C41f46b7FF5D86D
- and-r2: 0xe62738048215C0f69A6c2Dd79531094256a1467D
- sponsored-empty-r1: 0x76821b709c22d75c5f5e94a8Aafa2B6Ee6D732D6
- m6-empty-r1: 0xC0Aa3f069A408Eb75D3d8e23aa831c2e26605cD2
- and-r1: 0x72f91324D6eD83765e4C31Fed3342a993f4234B5
