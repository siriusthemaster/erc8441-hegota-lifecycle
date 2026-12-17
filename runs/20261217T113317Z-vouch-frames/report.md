# PQSAB deploy frame measurement, run 20261217T113317Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: Nethermind/v2.4.0-preview+21bb37f3-f/linux-x64/dotnet11.0.0. Started 2026-12-17T11:33:18Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| setup | deploy-vouch-fixture | 0x2 | true | 21611 | 5402484 |  |  | [0xdaf8086bf3ebaa83bd150d1b046d6e10a9b0dec3550877f4d8ce7ef29fff95c1](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xdaf8086bf3ebaa83bd150d1b046d6e10a9b0dec3550877f4d8ce7ef29fff95c1) |
| setup | deploy-migrator | 0x2 | true | 21612 | 227888 |  |  | [0xeeb60e6d24e7953fb5c3dd2746a6c6553e46024a7a909cdbaad236c37651e1e2](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xeeb60e6d24e7953fb5c3dd2746a6c6553e46024a7a909cdbaad236c37651e1e2) |
| account | fund-account | 0x2 | true | 21613 | 204600 |  |  | [0x089b54326530a40cf9f8e48d49d0bd8ce7e695642e3fa3efb3711c43ec3e9413](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x089b54326530a40cf9f8e48d49d0bd8ce7e695642e3fa3efb3711c43ec3e9413) |
| account | eip7851-migration | 0x4 | true | 21614 | 67500 |  |  | [0xd02ca7b19279c50413659ea62242f69868f3dd860498dae1dc2a691e0985da03](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xd02ca7b19279c50413659ea62242f69868f3dd860498dae1dc2a691e0985da03) |
| cross-frame | frame-tx | 0x6 | true | 21615 | 60960 | 28100 | 3200 | [0x53390c34086f84795e8bfd1f3d2c9a9f574f0e32c01ee00c1ae7f2135b2c792e](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x53390c34086f84795e8bfd1f3d2c9a9f574f0e32c01ee00c1ae7f2135b2c792e) |
| cross-frame-batch | frame-tx | 0x6 | true | 21616 | 60960 | 28100 | 3200 | [0xb5d7c794c039758779a7a7e86d84b7a241ebfb98877b501e6d6ac919a8a7fc98](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb5d7c794c039758779a7a7e86d84b7a241ebfb98877b501e6d6ac919a8a7fc98) |
| no-vouch | frame-tx | 0x6 | true | 21617 | 42016 | 28100 | 3200 | [0x89323eebfd488312759295d5b111bfab59dff191016ead7aa37786f685ed0279](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x89323eebfd488312759295d5b111bfab59dff191016ead7aa37786f685ed0279) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| cross-frame | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| cross-frame | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| cross-frame | 2 | sender-1 | SENDER | 260 | 1 | 18074 | 120000 | 0 | 0 |
| cross-frame | 3 | sender-2 | SENDER | 260 | 1 | 11941 | 120000 | 0 | 0 |
| cross-frame-batch | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| cross-frame-batch | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| cross-frame-batch | 2 | sender-1 | SENDER | 260 | 1 | 18074 | 120000 | 0 | 0 |
| cross-frame-batch | 3 | sender-2 | SENDER | 260 | 1 | 11941 | 120000 | 0 | 0 |
| no-vouch | 0 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| no-vouch | 1 | self_verify | VERIFY | 0 | 1 | 100 | 25000 | 0 | 0 |
| no-vouch | 2 | sender-1 | SENDER | 260 | 1 | 17741 | 120000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| cross-frame | 20024 | 60960 | 288124 | 60960 |
| cross-frame-batch | 20024 | 60960 | 288124 | 60960 |
| no-vouch | 17237 | 42016 | 165337 | 42016 |

## Send answers of transactions that were not included


## Checks

- PASS fixture 0x2554385808112ABf01a534a1071E360657C1Ca86 has the runtime code of vouch/out (3359 bytes)
- PASS account 0xDe8dB0133bE401A9B575BB749833537a72343E45 code is 0xef0101 || fixture
- PASS cross-frame: frame transaction included with all frame statuses 1
- INFO cross-frame: frame 2 variant 1 vouch ok true gas 171, ecRecover account (3325 gas), again account (3325 gas)
- INFO cross-frame: frame 3 variant 0 vouch ok true gas 0, ecRecover empty (3325 gas), again empty (3325 gas)
- PASS cross-frame: 2 Measured events in the frame receipts (want 2)
- PASS cross-frame: frame 2 (TSTORE) sees the vouch in its own frame: account, account
- INFO cross-frame: frame 3 (no vouch step) ecRecover returns empty, empty; EIP-8141 (transient storage discarded between frames) expects empty
- PASS cross-frame-batch: frame transaction included with all frame statuses 1
- INFO cross-frame-batch: frame 2 variant 1 vouch ok true gas 171, ecRecover account (3325 gas), again account (3325 gas)
- INFO cross-frame-batch: frame 3 variant 0 vouch ok true gas 0, ecRecover empty (3325 gas), again empty (3325 gas)
- PASS cross-frame-batch: 2 Measured events in the frame receipts (want 2)
- INFO cross-frame-batch: frame 3 ecRecover returns empty, empty after the vouch of frame 2 in the same atomic batch
- PASS no-vouch: frame transaction included with all frame statuses 1
- INFO no-vouch: frame 2 variant 0 vouch ok true gas 0, ecRecover empty (3325 gas), again empty (3325 gas)
- PASS no-vouch: 1 Measured events in the frame receipts (want 1)
- PASS no-vouch: ecRecover of the rejected account without a vouch is empty, empty

## Outputs

- vouch-account: 0xDe8dB0133bE401A9B575BB749833537a72343E45
- vouch-fixture: 0x2554385808112ABf01a534a1071E360657C1Ca86
- migrator: 0xC3d08769c544E2C586C26F13B7B5970165864508
