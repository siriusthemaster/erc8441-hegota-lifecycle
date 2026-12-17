# PQSAB deploy frame measurement, run 20261217T124431Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: reth/v2.12.1-0799c5a/x86_64-unknown-linux-gnu. Started 2026-12-17T12:44:32Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| default-same | frame-tx | 0x6 | true | 21967 | 42016 | 28100 | 3200 | [0x7ebbd83d2166a921213bbbfec987951ccae013f05997209c220564f3add32f73](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7ebbd83d2166a921213bbbfec987951ccae013f05997209c220564f3add32f73) |
| sender-then-default | frame-tx | 0x6 | true | 21969 | 60960 | 28100 | 3200 | [0x19428129c5fc74c72833e6e493b9de5e7bcc211cc57fb013340198439e2cd733](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x19428129c5fc74c72833e6e493b9de5e7bcc211cc57fb013340198439e2cd733) |
| default-then-sender | frame-tx | 0x6 | true | 21970 | 60960 | 28100 | 3200 | [0x53e143d00bb6edca2a182ee88f76f61f12991534eb5e72b9e27de1e5a86f77c0](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x53e143d00bb6edca2a182ee88f76f61f12991534eb5e72b9e27de1e5a86f77c0) |
| default-then-default | frame-tx | 0x6 | true | 21971 | 60960 | 28100 | 3200 | [0x5e5351f5819a129f60ab2dc02cb9a5a1baf6d4f28c8051d567028ac7a942b318](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x5e5351f5819a129f60ab2dc02cb9a5a1baf6d4f28c8051d567028ac7a942b318) |
| setup | deploy-verify-probe | 0x2 | true | 21972 | 317593 |  |  | [0xb371a249f588e927f7d0de669666b801b07f7d87ca5ffce4322dc5da2c78fc7a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb371a249f588e927f7d0de669666b801b07f7d87ca5ffce4322dc5da2c78fc7a) |
| setup | fund-probe | 0x2 | true | 21973 | 30137 |  |  | [0x2ed028dfb74fc5c8e66334aed9a1c1d40fd2a4737dd560cc9ce5bd8befe0e1e0](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2ed028dfb74fc5c8e66334aed9a1c1d40fd2a4737dd560cc9ce5bd8befe0e1e0) |
| setup | create-verify-sender | 0x2 | true | 21974 | 204600 |  |  | [0x43735408d6d505dbcb312c4d593a36ae23555dc40af43479954adc5692d7ccd3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x43735408d6d505dbcb312c4d593a36ae23555dc40af43479954adc5692d7ccd3) |
| verify-eoa | frame-tx | 0x6 | false |  |  | 58100 |  | `0x35fcc8d61858bacc0f285aa90d4a35a29a049b793f9f2c4c185fb126ac9cebd7` |
| verify-account | frame-tx | 0x6 | false |  |  | 58100 |  | `0x87463d72a089202a867900b3e777c6c2a67147bdebfae7ca8f02fdb3433b2a70` |
| default-then-verify | frame-tx | 0x6 | false |  |  | 93100 |  | `0xdcc7e5ebbcb0f4e169a582e45474b4cf96020e51202713419d89c74028dd7782` |
| default-then-verify-alt | frame-tx | 0x6 | false |  |  | 93100 |  | `0x04d3340e422f72b01153d4ecbe131e02cee47b8f249469ec28c050f9e5a8aae7` |
| setup | withdraw-probe | 0x2 | true | 22001 | 15137 |  |  | [0xbe387cb9302161bbc042f4a268164ded26e7927ba48802699595564af6e21f1d](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xbe387cb9302161bbc042f4a268164ded26e7927ba48802699595564af6e21f1d) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| default-same | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| default-same | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| default-same | 2 | default-1 | DEFAULT | 260 | 1 | 18074 | 120000 | 0 | 0 |
| sender-then-default | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| sender-then-default | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| sender-then-default | 2 | sender-1 | SENDER | 260 | 1 | 18074 | 120000 | 0 | 0 |
| sender-then-default | 3 | default-2 | DEFAULT | 260 | 1 | 11941 | 120000 | 0 | 0 |
| default-then-sender | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| default-then-sender | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| default-then-sender | 2 | default-1 | DEFAULT | 260 | 1 | 18074 | 120000 | 0 | 0 |
| default-then-sender | 3 | sender-2 | SENDER | 260 | 1 | 11941 | 120000 | 0 | 0 |
| default-then-default | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| default-then-default | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| default-then-default | 2 | default-1 | DEFAULT | 260 | 1 | 18074 | 120000 | 0 | 0 |
| default-then-default | 3 | default-2 | DEFAULT | 260 | 1 | 11941 | 120000 | 0 | 0 |
| verify-eoa | 0 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| verify-eoa | 1 | only_verify | VERIFY | 0 |  |  | 25000 |  | 0 |
| verify-eoa | 2 | pay-probe | VERIFY | 160 |  |  | 30000 |  | 0 |
| verify-eoa | 3 | user_op | SENDER | 0 |  |  | 10000 |  | 0 |
| verify-account | 0 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| verify-account | 1 | only_verify | VERIFY | 0 |  |  | 25000 |  | 0 |
| verify-account | 2 | pay-probe | VERIFY | 160 |  |  | 30000 |  | 0 |
| verify-account | 3 | user_op | SENDER | 0 |  |  | 10000 |  | 0 |
| default-then-verify | 0 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| default-then-verify | 1 | default-vouch | DEFAULT | 260 |  |  | 35000 |  | 0 |
| default-then-verify | 2 | only_verify | VERIFY | 0 |  |  | 25000 |  | 0 |
| default-then-verify | 3 | pay-probe | VERIFY | 160 |  |  | 30000 |  | 0 |
| default-then-verify | 4 | user_op | SENDER | 0 |  |  | 10000 |  | 0 |
| default-then-verify-alt | 0 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| default-then-verify-alt | 1 | default-vouch | DEFAULT | 260 |  |  | 35000 |  | 0 |
| default-then-verify-alt | 2 | only_verify | VERIFY | 0 |  |  | 25000 |  | 0 |
| default-then-verify-alt | 3 | pay-probe | VERIFY | 160 |  |  | 30000 |  | 0 |
| default-then-verify-alt | 4 | user_op | SENDER | 0 |  |  | 10000 |  | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| default-same | 17249 | 42016 | 165349 | 42016 |
| sender-then-default | 20024 | 60960 | 288124 | 60960 |
| default-then-sender | 20000 | 60960 | 288100 | 60960 |
| default-then-default | 20024 | 60960 | 288124 | 60960 |
| verify-eoa | 17480 | 36128 | 85580 | 0 |
| verify-account | 17240 | 36128 | 85340 | 0 |
| default-then-verify | 20015 | 55008 | 123115 | 0 |
| default-then-verify-alt | 20255 | 55008 | 123355 | 0 |

## Send answers of transactions that were not included

- verify-eoa frame-tx `0x35fcc8d61858bacc0f285aa90d4a35a29a049b793f9f2c4c185fb126ac9cebd7`: not included within 3m0s. Raw answer in `rpc/verify-eoa-frame-tx.send.json`.
- verify-account frame-tx `0x87463d72a089202a867900b3e777c6c2a67147bdebfae7ca8f02fdb3433b2a70`: not included within 45s. Raw answer in `rpc/verify-account-frame-tx.send.json`.
- default-then-verify frame-tx `0xdcc7e5ebbcb0f4e169a582e45474b4cf96020e51202713419d89c74028dd7782`: not included within 45s. Raw answer in `rpc/default-then-verify-frame-tx.send.json`.
- default-then-verify-alt frame-tx `0x04d3340e422f72b01153d4ecbe131e02cee47b8f249469ec28c050f9e5a8aae7`: not included within 45s. Raw answer in `rpc/default-then-verify-alt-frame-tx.send.json`.

## Checks

- PASS fixture 0x2554385808112ABf01a534a1071E360657C1Ca86 has the runtime code of vouch/out
- PASS account 0xDe8dB0133bE401A9B575BB749833537a72343E45 code is 0xef0101 || fixture (run6 account)
- PASS default-same: frame transaction included with all frame statuses 1
- INFO default-same: frame 2 (DEFAULT) variant 1 vouch ok true, ecRecover account (3325 gas), again account (3325 gas)
- PASS default-same: 1 Measured events in the frame receipts (want 1)
- PASS default-same: vouch and ecRecover in one DEFAULT frame (caller ENTRY_POINT): account, account
- PASS sender-then-default: frame transaction included with all frame statuses 1
- INFO sender-then-default: frame 2 (SENDER) variant 1 vouch ok true, ecRecover account (3325 gas), again account (3325 gas)
- INFO sender-then-default: frame 3 (DEFAULT) variant 0 vouch ok true, ecRecover empty (3325 gas), again empty (3325 gas)
- PASS sender-then-default: 2 Measured events in the frame receipts (want 2)
- PASS sender-then-default: the vouching SENDER frame sees its own vouch: account, account
- INFO sender-then-default: the next DEFAULT frame (no vouch step) gets empty, empty from ecRecover
- PASS default-then-sender: frame transaction included with all frame statuses 1
- INFO default-then-sender: frame 2 (DEFAULT) variant 1 vouch ok true, ecRecover account (3325 gas), again account (3325 gas)
- INFO default-then-sender: frame 3 (SENDER) variant 0 vouch ok true, ecRecover empty (3325 gas), again empty (3325 gas)
- PASS default-then-sender: 2 Measured events in the frame receipts (want 2)
- PASS default-then-sender: the vouching DEFAULT frame sees its own vouch: account, account
- INFO default-then-sender: the next SENDER frame (no vouch step) gets empty, empty from ecRecover
- PASS default-then-default: frame transaction included with all frame statuses 1
- INFO default-then-default: frame 2 (DEFAULT) variant 1 vouch ok true, ecRecover account (3325 gas), again account (3325 gas)
- INFO default-then-default: frame 3 (DEFAULT) variant 0 vouch ok true, ecRecover empty (3325 gas), again empty (3325 gas)
- PASS default-then-default: 2 Measured events in the frame receipts (want 2)
- PASS default-then-default: the vouching DEFAULT frame sees its own vouch: account, account
- INFO default-then-default: the next DEFAULT frame (no vouch step) gets empty, empty from ecRecover
- PASS probe 0x7a5bfe5C0e951F5628355Ce2F30242F26e22e0FB has the expected runtime (71 bytes)
- FAIL verify-eoa: pay frame approved when ecRecover in VERIFY returns the signing EOA 0x57b1658B2BAB2087b825ffc486dCFfD25B423739 (control: the probe sees a non-empty answer)
- FAIL verify-account: pay frame approved when ecRecover in VERIFY returns empty for the rejected account's signature (no vouch)
- INFO default-then-verify (expect empty) not included; send answer: {"jsonrpc":"2.0","id":1,"error":{"code":-32000,"message":"insufficient funds for gas * price + value","data":{"code":"ErrUpstreamRequest","message":"failed to make request to upstream","details":{"method":"eth_sendRawTransaction"},"cause":{"code":"ErrEndpointClientSideException","message":"client-side error when sending request to remote endpoint","details":{"retryableTowardNetwork":false},"cause":{"code":"ErrJsonRpcExceptionInternal","message":"insufficient funds for gas * price + value","details":{"data":null,"originalCode":-32000,"normalizedCode":-32000,"statusCode":200,"headers":{"server":"nginx/1.31.11","content-length":"128","date":"Thu, 17 Dec 2026 12:49:50 GMT","content-type":"application/json"}}}}}}}
- INFO default-then-verify-alt (expect the account) included false; send answer: {"jsonrpc":"2.0","id":1,"error":{"code":-32000,"message":"insufficient funds for gas * price + value","data":{"code":"ErrUpstreamRequest","message":"failed to make request to upstream","details":{"method":"eth_sendRawTransaction"},"cause":{"code":"ErrEndpointClientSideException","message":"client-side error when sending request to remote endpoint","details":{"retryableTowardNetwork":false},"cause":{"code":"ErrJsonRpcExceptionInternal","message":"insufficient funds for gas * price + value","details":{"normalizedCode":-32000,"statusCode":200,"headers":{"server":"nginx/1.31.11","content-type":"application/json","content-length":"128","date":"Thu, 17 Dec 2026 12:50:36 GMT"},"data":null,"originalCode":-32000}}}}}}
- INFO verify sender 0x089C11B7680d76e59d5449Eb9bA7D4b3Df2c66Bb nonce latest 0 pending 0
- PASS probe balance 0 wei returned to the funder

## Outputs

- verify-sender: 0x089C11B7680d76e59d5449Eb9bA7D4b3Df2c66Bb
- verify-control-eoa: 0x57b1658B2BAB2087b825ffc486dCFfD25B423739
- vouch-account: 0xDe8dB0133bE401A9B575BB749833537a72343E45
- vouch-fixture: 0x2554385808112ABf01a534a1071E360657C1Ca86
- verify-probe: 0x7a5bfe5C0e951F5628355Ce2F30242F26e22e0FB
