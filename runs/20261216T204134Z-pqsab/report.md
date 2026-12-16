# PQSAB deploy frame measurement, run 20261216T204134Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: reth/v2.12.1-0799c5a/x86_64-unknown-linux-gnu. Started 2026-12-16T20:41:35Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| unfunded | factory-call | 0x6 | true | 17169 | 572164 | 28100 | 3200 | [0x4a57b27c8dbd49870d021e747792c8b79230c383b066621ec8580ee0827cd8e8](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x4a57b27c8dbd49870d021e747792c8b79230c383b066621ec8580ee0827cd8e8) |
| funded | fund-output | 0x2 | true | 17171 | 204600 |  |  | [0xa3b571707ecee8e1c2387188f3c07bcce0f9a76da633c8371955dd5de406ca57](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa3b571707ecee8e1c2387188f3c07bcce0f9a76da633c8371955dd5de406ca57) |
| funded | first-spend | 0x6 | true | 17173 | 757716 | 43588 | 36999 | [0x885fc85038ac3853ea061f113b0fa26bed5c508923ee519a254e39c0e1802873](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x885fc85038ac3853ea061f113b0fa26bed5c508923ee519a254e39c0e1802873) |
| cap-100000 | fund-output | 0x2 | true | 17174 | 204600 |  |  | [0xd826f7db5a0a6743726f911b7a97db99f83f28824312d5ecfc5345aac37d09b5](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd826f7db5a0a6743726f911b7a97db99f83f28824312d5ecfc5345aac37d09b5) |
| cap-100000 | first-spend | 0x6 | true | 17175 | 757780 | 100000 | 36999 | [0x528829fb7f25e9d690d6cf4361fb90e4377101177ada8af7f2bc87eedb9db7ab](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x528829fb7f25e9d690d6cf4361fb90e4377101177ada8af7f2bc87eedb9db7ab) |
| cap-100001 | fund-output | 0x2 | true | 17176 | 204600 |  |  | [0xd059c7de2a887f415c914dd6a18ddecbc376b2e10ef011d1cc3dee7de0f29a3a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd059c7de2a887f415c914dd6a18ddecbc376b2e10ef011d1cc3dee7de0f29a3a) |
| cap-100001 | first-spend | 0x6 | false |  |  | 100001 |  | `0xd97659d718a6b2416e5ec5dee50d4fcddcdabc5b4e3cea6119c9e7beb49e9e9a` |
| cap-300000 | fund-output | 0x2 | true | 17181 | 204600 |  |  | [0x22aa4604cf7b7a9a1517d4b7454de2336810b90aeac79ca0b266190c51d5a81f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x22aa4604cf7b7a9a1517d4b7454de2336810b90aeac79ca0b266190c51d5a81f) |
| cap-300000 | first-spend | 0x6 | false |  |  | 300000 |  | `0xf3c9babc2b8962b21fb37b4decfa9715cc2ccb3599bf0e240adb77bfc4bd9ac5` |
| cap-300001 | fund-output | 0x2 | true | 17186 | 204600 |  |  | [0x2b0b7de921f441a6bc772ce5979ff93116a2c414e87577d4e9531c301b901147](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2b0b7de921f441a6bc772ce5979ff93116a2c414e87577d4e9531c301b901147) |
| cap-300001 | first-spend | 0x6 | false |  |  | 300001 |  | `0xe5e7efe0783024d86bf94745451d6582661a896c5170125e91d435cde0f90f2c` |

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
| cap-300000 | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| cap-300000 | 1 | deploy | DEFAULT | 269 |  |  | 272700 |  | 500000 |
| cap-300000 | 2 | self_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| cap-300000 | 3 | user_op | SENDER | 84 |  |  | 60000 |  | 0 |
| cap-300001 | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| cap-300001 | 1 | deploy | DEFAULT | 269 |  |  | 272701 |  | 500000 |
| cap-300001 | 2 | self_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| cap-300001 | 3 | user_op | SENDER | 84 |  |  | 60000 |  | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| unfunded | 18977 | 42784 | 976457 | 572164 |
| funded | 110732 | 411936 | 911936 | 757716 |
| cap-100000 | 110732 | 412000 | 912000 | 757780 |
| cap-100001 | 110732 | 412000 | 912000 | 0 |
| cap-300000 | 110744 | 412000 | 970744 | 0 |
| cap-300001 | 110696 | 412000 | 970697 | 0 |

## Send answers of transactions that were not included

- cap-100001 first-spend `0xd97659d718a6b2416e5ec5dee50d4fcddcdabc5b4e3cea6119c9e7beb49e9e9a`: not included within 45s. Raw answer in `rpc/cap-100001-first-spend.send.json`.
- cap-300000 first-spend `0xf3c9babc2b8962b21fb37b4decfa9715cc2ccb3599bf0e240adb77bfc4bd9ac5`: not included within 45s. Raw answer in `rpc/cap-300000-first-spend.send.json`.
- cap-300001 first-spend `0xe5e7efe0783024d86bf94745451d6582661a896c5170125e91d435cde0f90f2c`: not included within 45s. Raw answer in `rpc/cap-300001-first-spend.send.json`.

## Checks

- PASS unfunded: output 0x8941f1c22a6cB544186c5829683C92DC74552879 has no code and no balance before
- PASS unfunded: factory call frame used execution 15310, state 529380
- PASS unfunded: state gas equals (226 code + 120 account) x 1530 = 529380
- PASS unfunded: code at the output equals the expected runtime code
- PASS funded: first spend included with all frame statuses 1 (prefix execution limit 43588)
- PASS funded: code at the output equals the expected runtime code
- PASS funded: deploy frame state gas 345780 equals 226 code bytes x 1530 = 345780 (no account charge, the output held ETH)
- PASS funded: validation prefix execution limits 43588 (used 36999) against the 100,000 cap
- PASS cap-100000: code at the output equals the expected runtime code
- PASS cap-100000: deploy frame state gas 345780 equals 226 code bytes x 1530 = 345780 (no account charge, the output held ETH)
- INFO cap-100000: prefix execution limit 100000, included=true, send answer: {"jsonrpc":"2.0","id":1,"result":"0x528829fb7f25e9d690d6cf4361fb90e4377101177ada8af7f2bc87eedb9db7ab"}
- INFO cap-100001: prefix execution limit 100001, included=false, send answer: {"jsonrpc":"2.0","id":1,"error":{"code":-32603,"message":"INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit","data":{"code":"ErrUpstreamsExhausted","message":"all upstream attempts failed (23 upstream server errors)","details":{"method":"eth_sendRawTransaction"},"cause":[{"code":"ErrUpstreamRequest","message":"failed to make request to upstream","details":{"upstreamId":"
- INFO cap-300000: prefix execution limit 300000, included=false, send answer: {"jsonrpc":"2.0","id":1,"error":{"code":-32603,"message":"INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit","data":{"code":"ErrUpstreamsExhausted","message":"all upstream attempts failed (23 upstream server errors)","details":{"method":"eth_sendRawTransaction"},"cause":[{"code":"ErrUpstreamRequest","message":"failed to make request to upstream","details":{"upstreamId":"
- INFO cap-300001: prefix execution limit 300001, included=false, send answer: {"jsonrpc":"2.0","id":1,"error":{"message":"frame validation prefix exceeds gas limit","data":{"code":"ErrUpstreamsExhausted","message":"all upstream attempts failed (23 upstream server errors)","details":{"method":"eth_sendRawTransaction"},"cause":[{"code":"ErrUpstreamRequest","message":"failed to make request to upstream","details":{"upstreamId":"https://rpc-teku-nimbusel-1.srv.hegota-devnet-0.e

## Outputs

- cap-300000: 0xb3964A516fBEfaf5f69D9D7D2923d81AF467e14E
- cap-300001: 0x307a86E72377a972A20cB23CeAED5360d932fCEe
- unfunded: 0x8941f1c22a6cB544186c5829683C92DC74552879
- funded: 0xF9A661F2a4B4acF4e2569Dbf8f76bF23897B06b4
- cap-100000: 0x5E64c73f919fB552FB9DcD4747585bA0B68bFc55
- cap-100001: 0xbD5eCF96D3EBA01e7b7d2E6a6823634505da66D8
