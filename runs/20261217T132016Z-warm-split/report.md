# PQSAB deploy frame measurement, run 20261217T132016Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: reth/v2.12.1-0799c5a/x86_64-unknown-linux-gnu. Started 2026-12-17T13:20:17Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| setup | deploy-toucher | 0x2 | true | 22146 | 213925 |  |  | [0x9940354b32f099bac0d9927af347d6b92cf296cdcabfd05a60132b57ee756a26](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9940354b32f099bac0d9927af347d6b92cf296cdcabfd05a60132b57ee756a26) |
| cold-1 | frame-tx | 0x6 | true | 22147 | 42016 | 28100 | 3200 | [0xf4fa4776c65892ca39d2a9aaa3c131c5b7f9ab1774d2327906314e1a92b35a87](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf4fa4776c65892ca39d2a9aaa3c131c5b7f9ab1774d2327906314e1a92b35a87) |
| account-1 | frame-tx | 0x6 | true | 22148 | 46112 | 28100 | 3200 | [0xc4e86cef1678a9e2a985b251c08bb27902310240f26cf76fc4852e1535a997de](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc4e86cef1678a9e2a985b251c08bb27902310240f26cf76fc4852e1535a997de) |
| fixture-1 | frame-tx | 0x6 | true | 22149 | 46112 | 28100 | 3200 | [0xd6fa9d3f4d4ff2620ebd488d833c2c60788b6deffb41803e30e87601a049edcd](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd6fa9d3f4d4ff2620ebd488d833c2c60788b6deffb41803e30e87601a049edcd) |
| both-1 | frame-tx | 0x6 | true | 22150 | 50208 | 28100 | 3200 | [0x812d7104703a4c47a2b1aa90b8c96d8384d85ac7cac462943835b13f7851144b](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x812d7104703a4c47a2b1aa90b8c96d8384d85ac7cac462943835b13f7851144b) |
| tstore-1 | frame-tx | 0x6 | true | 22151 | 60960 | 28100 | 3200 | [0x79ab9101ea3283d0c3308fea829a0891aa4b634ca7c2bb26087085eaae6cecb3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x79ab9101ea3283d0c3308fea829a0891aa4b634ca7c2bb26087085eaae6cecb3) |
| cold-2 | frame-tx | 0x6 | true | 22152 | 42016 | 28100 | 3200 | [0xebc7a2a7ad99d4e38104455d405fb6c11e33fd2778777496d916874a3f7e03ac](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xebc7a2a7ad99d4e38104455d405fb6c11e33fd2778777496d916874a3f7e03ac) |
| account-2 | frame-tx | 0x6 | true | 22153 | 46112 | 28100 | 3200 | [0xf086eec71bf59083c1ed739536230074362dabb5dc419325953904a9a539db2a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf086eec71bf59083c1ed739536230074362dabb5dc419325953904a9a539db2a) |
| fixture-2 | frame-tx | 0x6 | true | 22154 | 46112 | 28100 | 3200 | [0x16fa8b67ff0e6d94cb7654faf320592f81a8a16f58c96abd5c96f9125dee0f1f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x16fa8b67ff0e6d94cb7654faf320592f81a8a16f58c96abd5c96f9125dee0f1f) |
| both-2 | frame-tx | 0x6 | true | 22155 | 50208 | 28100 | 3200 | [0xd8d97cf2ae77ae7c5210116b9b994c100f77b57970547e01915214f0006b5595](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd8d97cf2ae77ae7c5210116b9b994c100f77b57970547e01915214f0006b5595) |
| tstore-2 | frame-tx | 0x6 | true | 22156 | 60960 | 28100 | 3200 | [0x3e16343d364fd1d4012064dd6e1a199aeccb4705710a19cfb38a6cafc4ad175d](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x3e16343d364fd1d4012064dd6e1a199aeccb4705710a19cfb38a6cafc4ad175d) |
| cold-3 | frame-tx | 0x6 | true | 22157 | 42016 | 28100 | 3200 | [0x3594f35b1c225cb96e693a108396793371860d62204d8e09fb58878824e4bb6b](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x3594f35b1c225cb96e693a108396793371860d62204d8e09fb58878824e4bb6b) |
| account-3 | frame-tx | 0x6 | true | 22158 | 46112 | 28100 | 3200 | [0xe15b5e73ee5e2dda63e0a515d0774423b6f31f39cd9f5a9fd15c1fa2ad242e91](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xe15b5e73ee5e2dda63e0a515d0774423b6f31f39cd9f5a9fd15c1fa2ad242e91) |
| fixture-3 | frame-tx | 0x6 | true | 22159 | 46112 | 28100 | 3200 | [0x69a61454eb099280b1c73036e12318e435e0c140381b83eb9bcc024198386682](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x69a61454eb099280b1c73036e12318e435e0c140381b83eb9bcc024198386682) |
| both-3 | frame-tx | 0x6 | true | 22160 | 50208 | 28100 | 3200 | [0x20935fe13523fe4d782569c80ddcc29371d6d4d95d8399090aac69cb9fe38fae](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x20935fe13523fe4d782569c80ddcc29371d6d4d95d8399090aac69cb9fe38fae) |
| tstore-3 | frame-tx | 0x6 | true | 22161 | 60960 | 28100 | 3200 | [0xd304606feb4e07732f1f2d8a7e8c9efc583a21e5610f4154e99b46f5af214ded](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd304606feb4e07732f1f2d8a7e8c9efc583a21e5610f4154e99b46f5af214ded) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| cold-1 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| cold-1 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| cold-1 | 2 | measured | SENDER | 260 | 1 | 17741 | 120000 | 0 | 0 |
| account-1 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| account-1 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| account-1 | 2 | touch-account | DEFAULT | 32 | 1 | 6005 | 30000 | 0 | 0 |
| account-1 | 3 | measured | SENDER | 260 | 1 | 14841 | 120000 | 0 | 0 |
| fixture-1 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| fixture-1 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| fixture-1 | 2 | touch-fixture | DEFAULT | 32 | 1 | 6005 | 30000 | 0 | 0 |
| fixture-1 | 3 | measured | SENDER | 260 | 1 | 14841 | 120000 | 0 | 0 |
| both-1 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| both-1 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| both-1 | 2 | touch-account | DEFAULT | 32 | 1 | 6005 | 30000 | 0 | 0 |
| both-1 | 3 | touch-fixture | DEFAULT | 32 | 1 | 3105 | 30000 | 0 | 0 |
| both-1 | 4 | measured | SENDER | 260 | 1 | 11941 | 120000 | 0 | 0 |
| tstore-1 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| tstore-1 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| tstore-1 | 2 | sender-tstore | SENDER | 260 | 1 | 18074 | 120000 | 0 | 0 |
| tstore-1 | 3 | measured | SENDER | 260 | 1 | 11941 | 120000 | 0 | 0 |
| cold-2 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| cold-2 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| cold-2 | 2 | measured | SENDER | 260 | 1 | 17741 | 120000 | 0 | 0 |
| account-2 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| account-2 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| account-2 | 2 | touch-account | DEFAULT | 32 | 1 | 6005 | 30000 | 0 | 0 |
| account-2 | 3 | measured | SENDER | 260 | 1 | 14841 | 120000 | 0 | 0 |
| fixture-2 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| fixture-2 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| fixture-2 | 2 | touch-fixture | DEFAULT | 32 | 1 | 6005 | 30000 | 0 | 0 |
| fixture-2 | 3 | measured | SENDER | 260 | 1 | 14841 | 120000 | 0 | 0 |
| both-2 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| both-2 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| both-2 | 2 | touch-account | DEFAULT | 32 | 1 | 6005 | 30000 | 0 | 0 |
| both-2 | 3 | touch-fixture | DEFAULT | 32 | 1 | 3105 | 30000 | 0 | 0 |
| both-2 | 4 | measured | SENDER | 260 | 1 | 11941 | 120000 | 0 | 0 |
| tstore-2 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| tstore-2 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| tstore-2 | 2 | sender-tstore | SENDER | 260 | 1 | 18074 | 120000 | 0 | 0 |
| tstore-2 | 3 | measured | SENDER | 260 | 1 | 11941 | 120000 | 0 | 0 |
| cold-3 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| cold-3 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| cold-3 | 2 | measured | SENDER | 260 | 1 | 17741 | 120000 | 0 | 0 |
| account-3 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| account-3 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| account-3 | 2 | touch-account | DEFAULT | 32 | 1 | 6005 | 30000 | 0 | 0 |
| account-3 | 3 | measured | SENDER | 260 | 1 | 14841 | 120000 | 0 | 0 |
| fixture-3 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| fixture-3 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| fixture-3 | 2 | touch-fixture | DEFAULT | 32 | 1 | 6005 | 30000 | 0 | 0 |
| fixture-3 | 3 | measured | SENDER | 260 | 1 | 14841 | 120000 | 0 | 0 |
| both-3 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| both-3 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| both-3 | 2 | touch-account | DEFAULT | 32 | 1 | 6005 | 30000 | 0 | 0 |
| both-3 | 3 | touch-fixture | DEFAULT | 32 | 1 | 3105 | 30000 | 0 | 0 |
| both-3 | 4 | measured | SENDER | 260 | 1 | 11941 | 120000 | 0 | 0 |
| tstore-3 | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| tstore-3 | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| tstore-3 | 2 | sender-tstore | SENDER | 260 | 1 | 18074 | 120000 | 0 | 0 |
| tstore-3 | 3 | measured | SENDER | 260 | 1 | 11941 | 120000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| cold-1 | 17237 | 42016 | 165337 | 42016 |
| account-1 | 18092 | 46112 | 196192 | 46112 |
| fixture-1 | 18092 | 46112 | 196192 | 46112 |
| both-1 | 18935 | 50208 | 227035 | 50208 |
| tstore-1 | 20024 | 60960 | 288124 | 60960 |
| cold-2 | 17237 | 42016 | 165337 | 42016 |
| account-2 | 18092 | 46112 | 196192 | 46112 |
| fixture-2 | 18080 | 46112 | 196180 | 46112 |
| both-2 | 18935 | 50208 | 227035 | 50208 |
| tstore-2 | 20024 | 60960 | 288124 | 60960 |
| cold-3 | 17249 | 42016 | 165349 | 42016 |
| account-3 | 18092 | 46112 | 196192 | 46112 |
| fixture-3 | 18092 | 46112 | 196192 | 46112 |
| both-3 | 18935 | 50208 | 227035 | 50208 |
| tstore-3 | 20024 | 60960 | 288124 | 60960 |

## Send answers of transactions that were not included


## Checks

- PASS fixture 0x2554385808112ABf01a534a1071E360657C1Ca86 has the runtime code of vouch/out
- PASS account 0xDe8dB0133bE401A9B575BB749833537a72343E45 code is 0xef0101 || fixture (run6 account)
- PASS toucher 0x2c7031342c39dd54eF58D3912D3DD68a9fd04066 runtime is 0x5f353100 (BALANCE of calldata word)
- PASS cold-1: included with all frame statuses 1
- PASS cold-1: 1 Measured events (want 1)
- INFO cold-1: measured frame 17741 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames []
- PASS account-1: included with all frame statuses 1
- PASS account-1: 1 Measured events (want 1)
- INFO account-1: measured frame 14841 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [6005]
- PASS fixture-1: included with all frame statuses 1
- PASS fixture-1: 1 Measured events (want 1)
- INFO fixture-1: measured frame 14841 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [6005]
- PASS both-1: included with all frame statuses 1
- PASS both-1: 1 Measured events (want 1)
- INFO both-1: measured frame 11941 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [6005 3105]
- PASS tstore-1: included with all frame statuses 1
- PASS tstore-1: 2 Measured events (want 2)
- INFO tstore-1: measured frame 11941 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [18074]
- PASS cold-2: included with all frame statuses 1
- PASS cold-2: 1 Measured events (want 1)
- INFO cold-2: measured frame 17741 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames []
- PASS account-2: included with all frame statuses 1
- PASS account-2: 1 Measured events (want 1)
- INFO account-2: measured frame 14841 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [6005]
- PASS fixture-2: included with all frame statuses 1
- PASS fixture-2: 1 Measured events (want 1)
- INFO fixture-2: measured frame 14841 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [6005]
- PASS both-2: included with all frame statuses 1
- PASS both-2: 1 Measured events (want 1)
- INFO both-2: measured frame 11941 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [6005 3105]
- PASS tstore-2: included with all frame statuses 1
- PASS tstore-2: 2 Measured events (want 2)
- INFO tstore-2: measured frame 11941 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [18074]
- PASS cold-3: included with all frame statuses 1
- PASS cold-3: 1 Measured events (want 1)
- INFO cold-3: measured frame 17741 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames []
- PASS account-3: included with all frame statuses 1
- PASS account-3: 1 Measured events (want 1)
- INFO account-3: measured frame 14841 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [6005]
- PASS fixture-3: included with all frame statuses 1
- PASS fixture-3: 1 Measured events (want 1)
- INFO fixture-3: measured frame 14841 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [6005]
- PASS both-3: included with all frame statuses 1
- PASS both-3: 1 Measured events (want 1)
- INFO both-3: measured frame 11941 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [6005 3105]
- PASS tstore-3: included with all frame statuses 1
- PASS tstore-3: 2 Measured events (want 2)
- INFO tstore-3: measured frame 11941 execution gas, fixture gas1 3325 gas2 3325, ecRecover empty; warming frames [18074]
- INFO cold: measured frame execution [17741 17741 17741]; cold minus cold = 0 (first repeat)
- INFO account: measured frame execution [14841 14841 14841]; cold minus account = 2900 (first repeat)
- INFO fixture: measured frame execution [14841 14841 14841]; cold minus fixture = 2900 (first repeat)
- INFO both: measured frame execution [11941 11941 11941]; cold minus both = 5800 (first repeat)
- INFO tstore: measured frame execution [11941 11941 11941]; cold minus tstore = 5800 (first repeat)

## Outputs

- toucher: 0x2c7031342c39dd54eF58D3912D3DD68a9fd04066
- vouch-account: 0xDe8dB0133bE401A9B575BB749833537a72343E45
- vouch-fixture: 0x2554385808112ABf01a534a1071E360657C1Ca86
