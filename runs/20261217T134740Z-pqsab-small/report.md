# PQSAB deploy frame measurement, run 20261217T134740Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-17T13:47:41Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 2000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| small-pq-self | fund-output | 0x2 | true | 22282 | 204600 |  |  | [0x5febc45f05025f27e646a539f0ab21d725ccf5e7d40512655f1de320e86fee09](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x5febc45f05025f27e646a539f0ab21d725ccf5e7d40512655f1de320e86fee09) |
| small-pq-self | first-spend | 0x6 | true | 22283 | 664322 | 43588 | 36924 | [0x7032aaee048ca8dfaf242078bbd833d5bfc40aed23b66e82efa343fbeea93f63](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7032aaee048ca8dfaf242078bbd833d5bfc40aed23b66e82efa343fbeea93f63) |
| small-and-self | fund-output | 0x2 | true | 22284 | 204600 |  |  | [0xf09319b39116eb85e435571a02a6b1682196ae1d8bc86f5b17c9a52f0aac4155](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf09319b39116eb85e435571a02a6b1682196ae1d8bc86f5b17c9a52f0aac4155) |
| small-and-self | first-spend | 0x6 | true | 22285 | 726274 | 46688 | 40100 | [0xff776de661da6ae5cf621454c125372da60d77445e7d38e1814dc67612ca0096](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xff776de661da6ae5cf621454c125372da60d77445e7d38e1814dc67612ca0096) |
| small-pq-sponsored-empty | first-spend | 0x6 | true | 22290 | 854770 | 76688 | 48628 | [0x7230381864c9e0d4ed325e8ce093cb6fbfecc1b7069fe1dc017f95ad75e1ffb3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7230381864c9e0d4ed325e8ce093cb6fbfecc1b7069fe1dc017f95ad75e1ffb3) |
| small-and-sponsored-empty | first-spend | 0x6 | true | 22299 | 916722 | 79788 | 51804 | [0x2e7d9019ce191c4d54fbbe0c49ad76d07e5847c8569581863c89f04a53f180d8](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2e7d9019ce191c4d54fbbe0c49ad76d07e5847c8569581863c89f04a53f180d8) |
| paymaster | top-up | 0x2 | true | 22300 | 21073 |  |  | [0x2d542a232e1d00845ff0a0653e47b4a46b98eab2b0ead184b6af79afa088f622](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2d542a232e1d00845ff0a0653e47b4a46b98eab2b0ead184b6af79afa088f622) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| small-pq-self | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| small-pq-self | 1 | deploy | DEFAULT | 268 | 1 | 15301 | 16288 | 252450 | 252450 |
| small-pq-self | 2 | self_verify | VERIFY | 52 | 1 | 323 | 6000 | 0 | 0 |
| small-pq-self | 3 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| small-and-self | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| small-and-self | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| small-and-self | 2 | deploy | DEFAULT | 309 | 1 | 15347 | 16288 | 301410 | 301410 |
| small-and-self | 3 | self_verify | VERIFY | 52 | 1 | 353 | 6000 | 0 | 0 |
| small-and-self | 4 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| small-pq-sponsored-empty | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| small-pq-sponsored-empty | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| small-pq-sponsored-empty | 2 | deploy | DEFAULT | 268 | 1 | 15301 | 16288 | 436050 | 436050 |
| small-pq-sponsored-empty | 3 | only_verify | VERIFY | 52 | 1 | 323 | 6000 | 0 | 0 |
| small-pq-sponsored-empty | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| small-pq-sponsored-empty | 5 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |
| small-and-sponsored-empty | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| small-and-sponsored-empty | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| small-and-sponsored-empty | 2 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| small-and-sponsored-empty | 3 | deploy | DEFAULT | 309 | 1 | 15347 | 16288 | 485010 | 485010 |
| small-and-sponsored-empty | 4 | only_verify | VERIFY | 52 | 1 | 353 | 6000 | 0 | 0 |
| small-and-sponsored-empty | 5 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| small-and-sponsored-empty | 6 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| small-pq-self | 110728 | 411872 | 664322 | 664322 |
| small-and-self | 113611 | 424864 | 726274 | 726274 |
| small-pq-sponsored-empty | 112566 | 418720 | 854770 | 854770 |
| small-and-sponsored-empty | 115461 | 431712 | 916722 | 916722 |

## Send answers of transactions that were not included


## Checks

- INFO funder holds 5951884216566015407 wei at the start; paymaster 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69 holds 294302215960115512 wei
- INFO small build mode 1: runtime 165 bytes, init code prefix 183 bytes, keccak256(prefix) 0x47c709d02e0cb5a813ae1083f24fc88115e74f190be441186ad7cfeeb44225d2
- INFO small build mode 2: runtime 197 bytes, init code prefix 224 bytes, keccak256(prefix) 0x6c2be8a4dab37f45f8fc1328cde0b5e0dfea9a34c5d7d61fba1303ffffc83229
- PASS small-pq-self: first spend [proof deploy self_verify user_op] included with all frame statuses 1 (prefix execution limit 43588, prefix state limit 252450)
- PASS small-pq-self: code at the output equals the expected runtime code (165 bytes)
- PASS small-pq-self: deploy frame state gas 252450, expected 252450
- PASS small-pq-self: prefix state limit 252450 within MAX_VERIFY_STATE_GAS 500000
- INFO small-pq-self: gas 664322, calldata floor 411872, prefix execution used 36924, deploy frame execution 15301, receipt form combined
- PASS small-and-self: first spend [proof proof-k1 deploy self_verify user_op] included with all frame statuses 1 (prefix execution limit 46688, prefix state limit 301410)
- PASS small-and-self: code at the output equals the expected runtime code (197 bytes)
- PASS small-and-self: deploy frame state gas 301410, expected 301410
- PASS small-and-self: prefix state limit 301410 within MAX_VERIFY_STATE_GAS 500000
- INFO small-and-self: gas 726274, calldata floor 424864, prefix execution used 40100, deploy frame execution 15347, receipt form split
- PASS small-pq-sponsored-empty: first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1 (prefix execution limit 76688, prefix state limit 436050)
- PASS small-pq-sponsored-empty: code at the output equals the expected runtime code (165 bytes)
- PASS small-pq-sponsored-empty: deploy frame state gas 436050, expected 436050
- PASS small-pq-sponsored-empty: prefix state limit 436050 within MAX_VERIFY_STATE_GAS 500000
- INFO small-pq-sponsored-empty: gas 854770, calldata floor 418720, prefix execution used 48628, deploy frame execution 15301, receipt form combined
- PASS small-pq-sponsored-empty: receipt payer is the paymaster
- PASS small-and-sponsored-empty: first spend [proof proof-k1 proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1 (prefix execution limit 79788, prefix state limit 485010)
- PASS small-and-sponsored-empty: code at the output equals the expected runtime code (197 bytes)
- PASS small-and-sponsored-empty: deploy frame state gas 485010, expected 485010
- PASS small-and-sponsored-empty: prefix state limit 485010 within MAX_VERIFY_STATE_GAS 500000
- INFO small-and-sponsored-empty: gas 916722, calldata floor 431712, prefix execution used 51804, deploy frame execution 15347, receipt form pair
- PASS small-and-sponsored-empty: receipt payer is the paymaster
- PASS paymaster holds 294302215960115512 wei at the end, at least the 294302215960115512 wei of the start
- INFO funder holds 5946901259550603052 wei at the end (4982957015412355 wei less than at the start)

## Outputs

- paymaster: 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69
- small-pq-self: 0xd1Cb1A4EDdc466C7b623e6e7946435C8C1800A65
- small-and-self: 0x03Aebd2D2Fe9f67813E1b30D636fabA87a5d0d2a
- small-pq-sponsored-empty: 0x3103a0BF71C6C90d3334561755729A32bfa29438
- small-and-sponsored-empty: 0x7cfB7106734CcEB0700e9999874F3C80e0D90F76
