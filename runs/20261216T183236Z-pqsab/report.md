# PQSAB deploy frame measurement, run 20261216T183236Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: Nimbus/v0.4.5-2bf755e8/linux-amd64/Nim-2.2.14. Started 2026-12-16T18:32:36Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| unfunded | factory-call | 0x6 | true | 16525 | 572164 | 28100 | 3200 | [0x12963a26ece30cd8199c15a19aeeef8f254eaabc060212b29a14a971e0526457](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x12963a26ece30cd8199c15a19aeeef8f254eaabc060212b29a14a971e0526457) |
| funded | fund-output | 0x2 | true | 16526 | 204600 |  |  | [0x9b6b15111e619e271ea94c745399623f1154b8107af26f34b4a02880a5725f6a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9b6b15111e619e271ea94c745399623f1154b8107af26f34b4a02880a5725f6a) |
| funded | first-spend | 0x6 | true | 16527 | 757716 | 43588 | 36999 | [0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396) |
| cap-100000 | fund-output | 0x2 | true | 16528 | 204600 |  |  | [0x76af25c95f06db95b878a2790df487843b2bbf71b05e4f3958f372f08369234e](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x76af25c95f06db95b878a2790df487843b2bbf71b05e4f3958f372f08369234e) |
| cap-100000 | first-spend | 0x6 | true | 16529 | 757780 | 100000 | 36999 | [0x436038bf826c867dfd4fe1666e1dd3c729fb79f65abbe23e21b1eaacd3cb79ed](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x436038bf826c867dfd4fe1666e1dd3c729fb79f65abbe23e21b1eaacd3cb79ed) |
| cap-100001 | fund-output | 0x2 | true | 16530 | 204600 |  |  | [0xf1d3b420817294f8bcff93ef3970277164f0e106502145b40ab85a47e1400659](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf1d3b420817294f8bcff93ef3970277164f0e106502145b40ab85a47e1400659) |
| cap-100001 | first-spend | 0x6 | false |  |  | 100001 |  | `0x65c9158b4fe1981fe924b6b05dce7fd5c02de77ea89a2479b32dfb0bb805cf3a` |
| cap-300000 | fund-output | 0x2 | true | 16535 | 204600 |  |  | [0x65bde360158e12a19797e6ca766e681efba1dca00fe32b07fc093e61d8c92042](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x65bde360158e12a19797e6ca766e681efba1dca00fe32b07fc093e61d8c92042) |
| cap-300000 | first-spend | 0x6 | false |  |  | 300000 |  | `0x34e26b29b22111db3fa77f95ef88a92b0402d651ccd540538a6cb186688336a7` |
| cap-300001 | fund-output | 0x2 | true | 16540 | 204600 |  |  | [0x092b35e65d16fc9156dc95882556b57e15e18e7da59d6352e180a7a5f34bf5cc](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x092b35e65d16fc9156dc95882556b57e15e18e7da59d6352e180a7a5f34bf5cc) |
| cap-300001 | first-spend | 0x6 | false |  |  | 300001 |  | `0xf6783be7b330ce1873365cdc467732ad0dfc8a283b9b24a4a34032f9382a96d0` |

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
| unfunded | 18989 | 42784 | 976469 | 572164 |
| funded | 110720 | 411936 | 911936 | 757716 |
| cap-100000 | 110732 | 412000 | 912000 | 757780 |
| cap-100001 | 110732 | 412000 | 912000 | 0 |
| cap-300000 | 110744 | 412000 | 970744 | 0 |
| cap-300001 | 110732 | 412000 | 970733 | 0 |

## Send answers of transactions that were not included

- cap-100001 first-spend `0x65c9158b4fe1981fe924b6b05dce7fd5c02de77ea89a2479b32dfb0bb805cf3a`: not included within 45s. Raw answer in `rpc/cap-100001-first-spend.send.json`.
- cap-300000 first-spend `0x34e26b29b22111db3fa77f95ef88a92b0402d651ccd540538a6cb186688336a7`: not included within 45s. Raw answer in `rpc/cap-300000-first-spend.send.json`.
- cap-300001 first-spend `0xf6783be7b330ce1873365cdc467732ad0dfc8a283b9b24a4a34032f9382a96d0`: not included within 45s. Raw answer in `rpc/cap-300001-first-spend.send.json`.

## Checks

- PASS unfunded: output 0x7b62F2F66E4222F01e9C8a8cdEA86699C4bcD401 has no code and no balance before
- PASS unfunded: factory call frame used execution 15310, state 529380
- PASS unfunded: state gas equals (226 code + 120 account) x 1530 = 529380
- PASS unfunded: code at the output equals the expected runtime code
- PASS funded: first spend included with all frame statuses 1 (prefix execution limit 43588)
- PASS funded: code at the output equals the expected runtime code
- PASS funded: deploy frame state gas 345780 equals 226 code bytes x 1530 = 345780 (no account charge, the output held ETH)
- PASS funded: validation prefix execution limits 43588 (used 36999) against the 100,000 cap
- PASS cap-100000: code at the output equals the expected runtime code
- PASS cap-100000: deploy frame state gas 345780 equals 226 code bytes x 1530 = 345780 (no account charge, the output held ETH)
- INFO cap-100000: prefix execution limit 100000, included=true, send answer: {"jsonrpc":"2.0","id":1,"result":"0x436038bf826c867dfd4fe1666e1dd3c729fb79f65abbe23e21b1eaacd3cb79ed"}
- INFO cap-100001: prefix execution limit 100001, included=false, send answer: {"jsonrpc":"2.0","id":1,"error":{"code":-32603,"message":"frame transaction validation prefix exceeds the node verification budget","data":{"code":"ErrUpstreamsExhausted","message":"all upstream attempts failed (23 upstream server errors)","details":{"method":"eth_sendRawTransaction"},"cause":[{"code":"ErrUpstreamRequest","message":"failed to make request to upstream","details":{"upstreamId":"http
- INFO cap-300000: prefix execution limit 300000, included=false, send answer: {"jsonrpc":"2.0","id":1,"error":{"code":-32603,"message":"`eth_sendRawTransaction` raised an exception","data":"txErrorVerifyGasExceeded"}}
- INFO cap-300001: prefix execution limit 300001, included=false, send answer: {"jsonrpc":"2.0","id":1,"error":{"code":-32603,"message":"INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit","data":{"code":"ErrUpstreamsExhausted","message":"all upstream attempts failed (23 upstream server errors)","details":{"method":"eth_sendRawTransaction"},"cause":[{"code":"ErrUpstreamRequest","message":"failed to make request to upstream","details":{"upstreamId":"

## Outputs

- unfunded: 0x7b62F2F66E4222F01e9C8a8cdEA86699C4bcD401
- funded: 0x009CaD00D984eFBD40ceF96eC01BFC077DD08AFB
- cap-100000: 0x9DF99A496FA882650f93D39FD44a5DfF0D3620bC
- cap-100001: 0x7718C506A4B25ddfA3E70F876b2541F22EE83622
- cap-300000: 0x0356C6ba7eCF5009c12E7Ee4468A235da2787c02
- cap-300001: 0x85a1a08d1b9Fd2E48814a6DB20E05B578792dCd4

## Corrections (C-110)

These values were corrected offline from the stored receipts in `receipts/` (unchanged). The run tool's decoder before the C-097 fix recorded a combined form frame gasUsed (execution plus state) as execution gas. Transaction gas used, state gas, limits and statuses were right and are unchanged.

- funded first-spend `0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396` frame 1 (deploy): execution used 361090 -> 15310. The receipt is in the combined form: frame gasUsed 361090 = executionGasUsed 15310 + stateGasUsed 345780. The old value was the frame gasUsed.
- funded first-spend `0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396`: validation prefix execution used 382779 -> 36999 (sum of the corrected frame execution gas over the 3 prefix frames).
