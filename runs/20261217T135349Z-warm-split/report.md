# PQSAB deploy frame measurement, run 20261217T135349Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: reth/v2.12.1-0799c5a/x86_64-unknown-linux-gnu. Started 2026-12-17T13:53:49Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| setup | deploy-toucher | 0x2 | true | 22313 | 213925 |  |  | [0xa2df8b47884fadcccb9499a6dc31b75d492bee319b5bfb1d4ba22432573006f4](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa2df8b47884fadcccb9499a6dc31b75d492bee319b5bfb1d4ba22432573006f4) |
| cold-1 | frame-tx | 0x6 | true | 22314 | 42016 | 28100 | 3200 | [0x7eab6144b2412e11126bedfb1646e1a0a72ab30afe6483d380aa2e9df9c13e4e](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x7eab6144b2412e11126bedfb1646e1a0a72ab30afe6483d380aa2e9df9c13e4e) |
| account-1 | frame-tx | 0x6 | true | 22315 | 46112 | 28100 | 3200 | [0xa2eed40cab9dcff57681414eaaed0d035a6455ae2082ae0ded6dccf767a99f11](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa2eed40cab9dcff57681414eaaed0d035a6455ae2082ae0ded6dccf767a99f11) |
| fixture-1 | frame-tx | 0x6 | true | 22316 | 46112 | 28100 | 3200 | [0xc8bacf2bfb805152ae6c6795a7dcc082d17b6a838b7bc874ed2771617e23abf6](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc8bacf2bfb805152ae6c6795a7dcc082d17b6a838b7bc874ed2771617e23abf6) |
| both-1 | frame-tx | 0x6 | true | 22317 | 50208 | 28100 | 3200 | [0xd090c4a3375aed364341dba17ec2e08241b2fabbc8094e63f83e3b3454b4834e](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd090c4a3375aed364341dba17ec2e08241b2fabbc8094e63f83e3b3454b4834e) |
| tstore-1 | frame-tx | 0x6 | true | 22318 | 60960 | 28100 | 3200 | [0x4f84708ed188d5c3a4bffc3fbb6f930af7dd20a945867370b0401241985ca09d](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x4f84708ed188d5c3a4bffc3fbb6f930af7dd20a945867370b0401241985ca09d) |
| cold-2 | frame-tx | 0x6 | true | 22319 | 42016 | 28100 | 3200 | [0x8c1543b19a23c65581c24b2d716b8ca9bfb5d437a27886c523f8692ca5ee13b4](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x8c1543b19a23c65581c24b2d716b8ca9bfb5d437a27886c523f8692ca5ee13b4) |
| account-2 | frame-tx | 0x6 | true | 22320 | 46112 | 28100 | 3200 | [0xcd96991d9b19211259acd7ed3236bf23e0ad26019bcba0f7c51fad8f4396374a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xcd96991d9b19211259acd7ed3236bf23e0ad26019bcba0f7c51fad8f4396374a) |
| fixture-2 | frame-tx | 0x6 | true | 22321 | 46112 | 28100 | 3200 | [0x9cb569821a6aac318f70c4330bb2c4b272514bea7ce691c71370eb01b1769ed7](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9cb569821a6aac318f70c4330bb2c4b272514bea7ce691c71370eb01b1769ed7) |
| both-2 | frame-tx | 0x6 | true | 22322 | 50208 | 28100 | 3200 | [0x14d272dfac59c63e1b03eca2083edaf493125af26adda01d6965e1f4bf823d76](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x14d272dfac59c63e1b03eca2083edaf493125af26adda01d6965e1f4bf823d76) |
| tstore-2 | frame-tx | 0x6 | true | 22323 | 60960 | 28100 | 3200 | [0xb6a3a05bda045d9425d649267a4c538bc45ef022b13264b7374f4380d996913a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb6a3a05bda045d9425d649267a4c538bc45ef022b13264b7374f4380d996913a) |
| cold-3 | frame-tx | 0x6 | true | 22324 | 42016 | 28100 | 3200 | [0x926714d21dd670b52e90ca4d6099862a4ceb99d9d4f98b02205e038f3be5663a](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x926714d21dd670b52e90ca4d6099862a4ceb99d9d4f98b02205e038f3be5663a) |
| account-3 | frame-tx | 0x6 | true | 22325 | 46112 | 28100 | 3200 | [0xa7e587ca44e4dae08e32123a671534a43321e18737a10686c97e27ea682e2904](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa7e587ca44e4dae08e32123a671534a43321e18737a10686c97e27ea682e2904) |
| fixture-3 | frame-tx | 0x6 | true | 22326 | 46112 | 28100 | 3200 | [0x3f6ca1bef0daf32c229271cc9e0ef142ff5a94e657589fb42e9829680e6dae34](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x3f6ca1bef0daf32c229271cc9e0ef142ff5a94e657589fb42e9829680e6dae34) |
| both-3 | frame-tx | 0x6 | true | 22327 | 50208 | 28100 | 3200 | [0x2025b6d1c1863391325dff045ccc8163c30b4306aa0071e4114cd8e2f0011d6b](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2025b6d1c1863391325dff045ccc8163c30b4306aa0071e4114cd8e2f0011d6b) |
| tstore-3 | frame-tx | 0x6 | true | 22328 | 60960 | 28100 | 3200 | [0xfbdbf42535cee9d4b2b3224aa037b55e2925ad86b4fbde8fc87132e32becc719](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xfbdbf42535cee9d4b2b3224aa037b55e2925ad86b4fbde8fc87132e32becc719) |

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
| cold-1 | 17249 | 42016 | 165349 | 42016 |
| account-1 | 18092 | 46112 | 196192 | 46112 |
| fixture-1 | 18092 | 46112 | 196192 | 46112 |
| both-1 | 18935 | 50208 | 227035 | 50208 |
| tstore-1 | 19976 | 60960 | 288076 | 60960 |
| cold-2 | 17249 | 42016 | 165349 | 42016 |
| account-2 | 18092 | 46112 | 196192 | 46112 |
| fixture-2 | 18080 | 46112 | 196180 | 46112 |
| both-2 | 18935 | 50208 | 227035 | 50208 |
| tstore-2 | 20024 | 60960 | 288124 | 60960 |
| cold-3 | 17249 | 42016 | 165349 | 42016 |
| account-3 | 18080 | 46112 | 196180 | 46112 |
| fixture-3 | 18092 | 46112 | 196192 | 46112 |
| both-3 | 18923 | 50208 | 227023 | 50208 |
| tstore-3 | 20024 | 60960 | 288124 | 60960 |

## Send answers of transactions that were not included


## Checks

- PASS fixture 0x2554385808112ABf01a534a1071E360657C1Ca86 has the runtime code of vouch/out
- PASS account 0xDe8dB0133bE401A9B575BB749833537a72343E45 code is 0xef0101 || fixture (run6 account)
- PASS toucher 0xF742C67448b36084cafD8d6cbDc9cC5281c7a8A9 runtime is 0x5f353100 (BALANCE of calldata word)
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

- vouch-fixture: 0x2554385808112ABf01a534a1071E360657C1Ca86
- toucher: 0xF742C67448b36084cafD8d6cbDc9cC5281c7a8A9
- vouch-account: 0xDe8dB0133bE401A9B575BB749833537a72343E45
