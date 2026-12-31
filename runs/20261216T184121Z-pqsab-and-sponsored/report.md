# PQSAB deploy frame measurement, run 20261216T184121Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-16T18:41:21Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| and | fund-output | 0x2 | true | 16568 | 204600 |  |  | [0xb7eec659b45b64545c351148fe4744146d814097d895989c3579eb11c097bf7b](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb7eec659b45b64545c351148fe4744146d814097d895989c3579eb11c097bf7b) |
| and | first-spend | 0x6 | true | 16569 | 768084 | 46688 | 40141 | [0x916e3beb0cd4b1ec43a30364bf89d80808ede4913c0b6a828cea2f2cd4ffdf4a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x916e3beb0cd4b1ec43a30364bf89d80808ede4913c0b6a828cea2f2cd4ffdf4a) |
| and-no-k1 | fund-output | 0x2 | true | 16570 | 204600 |  |  | [0x1a88a324e6b30e35de726114a00b9ff9dcc530c997dc86028584f51804f15a74](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x1a88a324e6b30e35de726114a00b9ff9dcc530c997dc86028584f51804f15a74) |
| and-no-k1 | first-spend | 0x6 | false |  |  | 43588 |  | `0x3c4e6cd4c6651ef010d95559575b7498242c90bf80915a117e3a67fedcb0663a` |
| paymaster | deploy-pay-helper | 0x2 | true | 16578 | 338919 |  |  | [0x57c2356fe28641e8949aaecb27e610053f50114f874c3671daae2a33144b1382](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x57c2356fe28641e8949aaecb27e610053f50114f874c3671daae2a33144b1382) |
| paymaster | deploy-paymaster | 0x2 | true | 16579 | 2391331 |  |  | [0xfbebf4f0236361549d9db48ab2c868250d48311ac125287c2124d37b6f178e03](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xfbebf4f0236361549d9db48ab2c868250d48311ac125287c2124d37b6f178e03) |
| sponsored-dust | fund-output | 0x2 | true | 16580 | 204600 |  |  | [0x9fc4f6ab5bf857e094e40ea09731a773788e8355d39cc07a223107416e0c39b4](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9fc4f6ab5bf857e094e40ea09731a773788e8355d39cc07a223107416e0c39b4) |
| sponsored-dust | first-spend | 0x6 | true | 16602 | 770068 | 76688 | 48703 | [0x9e9808c7282cf937394c796b83e7844d4a06f2496d0cc7fb7edc41bc7e91fa32](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9e9808c7282cf937394c796b83e7844d4a06f2496d0cc7fb7edc41bc7e91fa32) |
| sponsored-empty | first-spend | 0x6 | true | 16607 | 948164 | 76688 | 48703 | [0xb7491d89960a4f56e561ee715925830893c1d25bfcf6b06af80d64c46567bd9f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb7491d89960a4f56e561ee715925830893c1d25bfcf6b06af80d64c46567bd9f) |
| sponsored-and | fund-output | 0x2 | true | 16608 | 204600 |  |  | [0x8095ee4a0a17f69a2214429deec4171f7af237475e6caaca8525ee6b8ff65b1e](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x8095ee4a0a17f69a2214429deec4171f7af237475e6caaca8525ee6b8ff65b1e) |
| sponsored-and | first-spend | 0x6 | true | 16614 | 780436 | 79788 | 51845 | [0xc508a96a6e941afacf22f983a37658221b7dd5f1604f36f6cf2ff2f8d3037536](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc508a96a6e941afacf22f983a37658221b7dd5f1604f36f6cf2ff2f8d3037536) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| and | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| and | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| and | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| and | 3 | self_verify | VERIFY | 52 | 1 | 431 | 6000 | 0 | 0 |
| and | 4 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| and-no-k1 | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| and-no-k1 | 1 | deploy | DEFAULT | 269 |  |  | 16288 |  | 345780 |
| and-no-k1 | 2 | self_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| and-no-k1 | 3 | user_op | SENDER | 84 |  |  | 60000 |  | 0 |
| sponsored-dust | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sponsored-dust | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-dust | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| sponsored-dust | 3 | only_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| sponsored-dust | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sponsored-dust | 5 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| sponsored-empty | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sponsored-empty | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-empty | 2 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 529380 | 529380 |
| sponsored-empty | 3 | only_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| sponsored-empty | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sponsored-empty | 5 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |
| sponsored-and | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| sponsored-and | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-and | 2 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sponsored-and | 3 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| sponsored-and | 4 | only_verify | VERIFY | 52 | 1 | 431 | 6000 | 0 | 0 |
| sponsored-and | 5 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| sponsored-and | 6 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| and | 112995 | 422304 | 768084 | 768084 |
| and-no-k1 | 110984 | 411936 | 757716 | 0 |
| sponsored-dust | 113182 | 424288 | 770068 | 770068 |
| sponsored-empty | 112582 | 418784 | 948164 | 948164 |
| sponsored-and | 115421 | 434656 | 780436 | 780436 |

## Send answers of transactions that were not included

- and-no-k1 first-spend `0x3c4e6cd4c6651ef010d95559575b7498242c90bf80915a117e3a67fedcb0663a`: not included within 1m30s. Raw answer in `rpc/and-no-k1-first-spend.send.json`.

## Checks

- PASS and: MODE_AND first spend [proof proof-k1 deploy self_verify user_op] included with all frame statuses 1
- PASS and: code at the output equals the expected runtime code
- PASS and: deploy frame state gas 345780, expected 345780
- PASS and: validation prefix execution limit 46688, used 40141 (as the receipt reports it)
- PASS and-no-k1: MODE_AND first spend without the secp256k1 proof is not included
- PASS and-no-k1: the output has no code afterwards
- INFO and-no-k1: send answer: {"jsonrpc":"2.0","id":1,"result":"0x3c4e6cd4c6651ef010d95559575b7498242c90bf80915a117e3a67fedcb0663a"}
- PASS paymaster: helper 0x7F4cf5305f29cF8c501cD54CC641d369b0948415 (85 bytes) and paymaster 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69 (1338 bytes) have code, paymaster holds 300000000000000000 wei
- PASS sponsored-dust: sponsored first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1
- INFO sponsored-dust: output held 1000 wei, deploy state limit 345780, prefix state limit 345780, included=true, send answer: {"jsonrpc":"2.0","id":1,"result":"0x9e9808c7282cf937394c796b83e7844d4a06f2496d0cc7fb7edc41bc7e91fa32"}
- PASS sponsored-dust: receipt payer is the paymaster (0x912e15fdfdfbe4fa63c231d315d84489d57cab69)
- PASS sponsored-dust: paymaster balance fell by 770068005390476 wei
- PASS sponsored-dust: output balance is 0 afterwards; sink received 1000 wei
- PASS sponsored-dust: code at the output equals the expected runtime code
- PASS sponsored-dust: deploy frame state gas 345780, expected 345780
- PASS sponsored-dust: validation prefix execution limit 76688, used 48703 (as the receipt reports it)
- INFO sponsored-empty: output held 0 wei, deploy state limit 529380, prefix state limit 529380, included=true, send answer: {"jsonrpc":"2.0","id":1,"result":"0xb7491d89960a4f56e561ee715925830893c1d25bfcf6b06af80d64c46567bd9f"}
- PASS sponsored-empty: receipt payer is the paymaster (0x912e15fdfdfbe4fa63c231d315d84489d57cab69)
- PASS sponsored-empty: paymaster balance fell by 948164006637148 wei
- PASS sponsored-empty: output balance is 0 afterwards; sink received 0 wei
- PASS sponsored-empty: code at the output equals the expected runtime code
- PASS sponsored-empty: deploy frame state gas 529380, expected 529380
- PASS sponsored-empty: validation prefix execution limit 76688, used 48703 (as the receipt reports it)
- PASS sponsored-and: MODE_AND sponsored first spend [proof proof-k1 proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1
- PASS sponsored-and: code at the output equals the expected runtime code
- PASS sponsored-and: deploy frame state gas 345780, expected 345780
- PASS sponsored-and: validation prefix execution limit 79788, used 51845 (as the receipt reports it)
- INFO paymaster 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69 holds 297501331982509324 wei at the end; a withdrawal needs the 12 hour delay of the reference contract and is not part of this run

## Outputs

- sponsored-empty: 0x8D7cadC591A78f5F0F8073b786a3b55bdFcAaebC
- sponsored-and: 0xd9210286443A0b121ffb3bf3dB7defD935d9959b
- and: 0x1594f7d48b28D9e19A7E11d7Ac4D2672ae931f76
- and-no-k1: 0x2949c4C05e649736c806Fb5F1E99e8Dfd421cDdC
- pay-helper: 0x7F4cf5305f29cF8c501cD54CC641d369b0948415
- paymaster: 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69
- sponsored-dust: 0x34cbbe1AB0785ec0d845C038CE3bc2F13De01c89
