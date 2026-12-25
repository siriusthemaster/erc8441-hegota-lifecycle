# PQSAB deploy frame measurement, run 20261216T182949Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: Nimbus/v0.4.5-2bf755e8/linux-amd64/Nim-2.2.14. Started 2026-12-16T18:29:49Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| unfunded | factory-call | 0x6 | true | 16511 | 572164 | 28100 | 3200 | [0xdd11b17145c14747d15c5502821402ca08bb155fe07d41b31fb5c9d16f9f2f9e](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xdd11b17145c14747d15c5502821402ca08bb155fe07d41b31fb5c9d16f9f2f9e) |
| funded | fund-output | 0x2 | true | 16512 | 204600 |  |  | [0x8e0ac556dea02b586382fd7ed6837e74061bc82006ff4270edeee7a5b59676a3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x8e0ac556dea02b586382fd7ed6837e74061bc82006ff4270edeee7a5b59676a3) |
| funded | first-spend | 0x6 | true | 16513 | 757716 | 43588 | 36999 | [0xf51731e4d2a34882f7951a6970b08508b76621b3fd92da55bcf85d35ca5f503a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf51731e4d2a34882f7951a6970b08508b76621b3fd92da55bcf85d35ca5f503a) |
| cap-100000 | fund-output | 0x2 | true | 16514 | 204600 |  |  | [0x0fd581241b748ac0a03fd259f7e5928f6f4a4ece5de1dd343d6970e0561100c8](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x0fd581241b748ac0a03fd259f7e5928f6f4a4ece5de1dd343d6970e0561100c8) |
| cap-100000 | first-spend | 0x6 | true | 16516 | 757780 | 100000 | 36999 | [0x71be06ac9e7f9e5a74d6720d15ee4d98136108b1eded65e1acc3401fc32e821b](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x71be06ac9e7f9e5a74d6720d15ee4d98136108b1eded65e1acc3401fc32e821b) |
| cap-100001 | fund-output | 0x2 | true | 16517 | 204600 |  |  | [0x8d327ffda9978fd676801c67f8e032456eb770b8aff9b62756ee9d98794e5993](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x8d327ffda9978fd676801c67f8e032456eb770b8aff9b62756ee9d98794e5993) |
| cap-100001 | first-spend | 0x6 | false |  |  | 100001 |  | `0x06939a00220eefb4e7a84a4274a79749e694c6f26808e622ea84679f09d3be5f` |
| cap-300000 | fund-output | 0x2 | true | 16522 | 204600 |  |  | [0x269a0bcdbd51e312f4d671269828d3df0b99d84e9e826ce2b6753acb05888db9](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x269a0bcdbd51e312f4d671269828d3df0b99d84e9e826ce2b6753acb05888db9) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| unfunded | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| unfunded | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| unfunded | 2 | factory-call | DEFAULT | 269 | 1 | 15310 | 400000 | 529380 | 529380 |
| funded | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| funded | 1 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 500000 |
| funded | 2 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| funded | 3 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| cap-100000 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| cap-100000 | 1 | deploy | DEFAULT | 269 | 1 | 15310 | 72700 | 345780 | 500000 |
| cap-100000 | 2 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| cap-100000 | 3 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| cap-100001 | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| cap-100001 | 1 | deploy | DEFAULT | 269 |  |  | 72701 |  | 500000 |
| cap-100001 | 2 | self_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| cap-100001 | 3 | user_op | SENDER | 84 |  |  | 60000 |  | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| unfunded | 18989 | 42784 | 976469 | 572164 |
| funded | 110732 | 411936 | 911936 | 757716 |
| cap-100000 | 110708 | 412000 | 912000 | 757780 |
| cap-100001 | 110720 | 412000 | 912000 | 0 |

## Send answers of transactions that were not included

- cap-100001 first-spend `0x06939a00220eefb4e7a84a4274a79749e694c6f26808e622ea84679f09d3be5f`: not included within 45s. Raw answer in `rpc/cap-100001-first-spend.send.json`.

## Checks

- PASS unfunded: output 0x1564d5C5d3E28d45f17C579ec0412a719329dE5d has no code and no balance before
- PASS unfunded: factory call frame used execution 15310, state 529380
- PASS unfunded: state gas equals (226 code + 120 account) x 1530 = 529380
- PASS unfunded: code at the output equals the expected runtime code
- PASS funded: first spend included with all frame statuses 1 (prefix execution limit 43588)
- PASS funded: code at the output equals the expected runtime code
- PASS funded: deploy frame state gas 345780 equals 226 code bytes x 1530 = 345780 (no account charge, the output held ETH)
- PASS funded: validation prefix execution limits 43588 (used 36999) against the 100,000 cap
- PASS cap-100000: code at the output equals the expected runtime code
- PASS cap-100000: deploy frame state gas 345780 equals 226 code bytes x 1530 = 345780 (no account charge, the output held ETH)
- INFO cap-100000: prefix execution limit 100000, included=true, send answer: {"jsonrpc":"2.0","id":1,"result":"0x71be06ac9e7f9e5a74d6720d15ee4d98136108b1eded65e1acc3401fc32e821b"}
- INFO cap-100001: prefix execution limit 100001, included=false, send answer: {"jsonrpc":"2.0","id":1,"error":{"code":-32603,"message":"INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit","data":{"code":"ErrUpstreamsExhausted","message":"all upstream attempts failed (23 upstream server errors)","details":{"method":"eth_sendRawTransaction"},"cause":[{"code":"ErrUpstreamRequest","message":"failed to make request to upstream","details":{"method":"eth_

## Outputs

- unfunded: 0x1564d5C5d3E28d45f17C579ec0412a719329dE5d
- funded: 0x44b1094f3cd90DB48066C1898292CCaadb2140de
- cap-100000: 0x6d69487f29c0020c380d6698e42271eCb3003E30
- cap-100001: 0x7DBe0a3ef34B85B2126a2DaeD2adAE1f8CeF7f51
- cap-300000: 0xC73862eF30f6658129B60DD4aCaf6B68FaF24181
