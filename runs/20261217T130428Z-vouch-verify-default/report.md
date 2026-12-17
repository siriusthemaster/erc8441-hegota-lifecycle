# PQSAB deploy frame measurement, run 20261217T130428Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-17T13:04:29Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| setup | create-sender-verify-eoa | 0x2 | true | 22067 | 204600 |  |  | [0xc9c2bbc05038c4bbe7443957c829a390aa0b12cd10bbdfbc7bf5691b12e65eaa](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc9c2bbc05038c4bbe7443957c829a390aa0b12cd10bbdfbc7bf5691b12e65eaa) |
| setup | deploy-probe-verify-eoa | 0x2 | true | 22068 | 317593 |  |  | [0xa257d683d686bdbd31bd58b59613f5cfa7b0d5225d19c43b33f4d35e4484a6b7](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa257d683d686bdbd31bd58b59613f5cfa7b0d5225d19c43b33f4d35e4484a6b7) |
| setup | fund-probe-verify-eoa | 0x2 | true | 22069 | 30137 |  |  | [0xb016cfb6a7427dcbb27204e3c61a7389928e842493478314cca2f7107bf5ebe4](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb016cfb6a7427dcbb27204e3c61a7389928e842493478314cca2f7107bf5ebe4) |
| verify-eoa-expect-empty | frame-tx | 0x6 | false |  |  | 58100 |  | `0x43656eb88f10cae06e83ffc5da8e40a4763b3abce118cd09be775ccb702567db` |
| setup | create-sender-verify-account | 0x2 | true | 22085 | 204600 |  |  | [0xc311decfd186a67487f7cda1b2108efc207fde0e5308c65c197c46e430d93c37](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc311decfd186a67487f7cda1b2108efc207fde0e5308c65c197c46e430d93c37) |
| setup | deploy-probe-verify-account | 0x2 | true | 22086 | 317593 |  |  | [0x9c2bea9e5a1a6dd1a12ce1fa06273bac338b6d9671abd1f14d6654a74dffa250](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9c2bea9e5a1a6dd1a12ce1fa06273bac338b6d9671abd1f14d6654a74dffa250) |
| setup | fund-probe-verify-account | 0x2 | true | 22087 | 30137 |  |  | [0x8139de7b308d5455e909bea632d8c54b2130de6938bc613b315ac4fdc9d665de](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x8139de7b308d5455e909bea632d8c54b2130de6938bc613b315ac4fdc9d665de) |
| verify-account-expect-account | frame-tx | 0x6 | false |  |  | 58100 |  | `0x0ecf8cb04a3a233929f7885e4d11f75508afb98baf759c06d74240f57e321b7a` |
| setup | create-sender-default-then-verify | 0x2 | true | 22103 | 204600 |  |  | [0x161f110f0c450350b3ac2d275b446d409852e00e6b9267064d7f7dc5d745a974](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x161f110f0c450350b3ac2d275b446d409852e00e6b9267064d7f7dc5d745a974) |
| setup | deploy-probe-default-then-verify | 0x2 | true | 22104 | 317593 |  |  | [0xe9f25d74c6bebcbd9b4a13418d5059716fb8eff31e3a562c803ced5ad250349c](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xe9f25d74c6bebcbd9b4a13418d5059716fb8eff31e3a562c803ced5ad250349c) |
| setup | fund-probe-default-then-verify | 0x2 | true | 22105 | 30137 |  |  | [0x147b065e7a9ef4d10b0d3799c2f387ff6268f30d2e3ed69136098deeb75cec32](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x147b065e7a9ef4d10b0d3799c2f387ff6268f30d2e3ed69136098deeb75cec32) |
| default-then-verify-expect-account | frame-tx | 0x6 | false |  |  | 93100 |  | `0x608c412ad9fc6d04cc25e22e8f10b9ea43918a190156192078f692cd71c236a3` |
| setup | withdraw-0x884174Ad | 0x2 | true | 22121 | 15137 |  |  | [0xc109f19bd7fed380fd98d410bc37659a865a0e8180b4f02a7662b867c22d2e71](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc109f19bd7fed380fd98d410bc37659a865a0e8180b4f02a7662b867c22d2e71) |
| setup | withdraw-0x65fD998A | 0x2 | true | 22122 | 15137 |  |  | [0xa10b155be2da488844ab96565713558b9265d8a1984e24fa09c86053eb33f921](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa10b155be2da488844ab96565713558b9265d8a1984e24fa09c86053eb33f921) |
| setup | withdraw-0xDCf1052e | 0x2 | true | 22123 | 15137 |  |  | [0x4980719dabf0ab333a1e795e38ea61dfe1423a39858f6a520c32531a54da83aa](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x4980719dabf0ab333a1e795e38ea61dfe1423a39858f6a520c32531a54da83aa) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| verify-eoa-expect-empty | 0 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| verify-eoa-expect-empty | 1 | only_verify | VERIFY | 0 |  |  | 25000 |  | 0 |
| verify-eoa-expect-empty | 2 | pay-probe | VERIFY | 160 |  |  | 30000 |  | 0 |
| verify-eoa-expect-empty | 3 | user_op | SENDER | 0 |  |  | 10000 |  | 0 |
| verify-account-expect-account | 0 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| verify-account-expect-account | 1 | only_verify | VERIFY | 0 |  |  | 25000 |  | 0 |
| verify-account-expect-account | 2 | pay-probe | VERIFY | 160 |  |  | 30000 |  | 0 |
| verify-account-expect-account | 3 | user_op | SENDER | 0 |  |  | 10000 |  | 0 |
| default-then-verify-expect-account | 0 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| default-then-verify-expect-account | 1 | default-vouch | DEFAULT | 260 |  |  | 35000 |  | 0 |
| default-then-verify-expect-account | 2 | only_verify | VERIFY | 0 |  |  | 25000 |  | 0 |
| default-then-verify-expect-account | 3 | pay-probe | VERIFY | 160 |  |  | 30000 |  | 0 |
| default-then-verify-expect-account | 4 | user_op | SENDER | 0 |  |  | 10000 |  | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| verify-eoa-expect-empty | 17240 | 36128 | 85340 | 0 |
| verify-account-expect-account | 17468 | 36128 | 85568 | 0 |
| default-then-verify-expect-account | 20255 | 55008 | 123355 | 0 |

## Send answers of transactions that were not included

- verify-eoa-expect-empty frame-tx `0x43656eb88f10cae06e83ffc5da8e40a4763b3abce118cd09be775ccb702567db`: not included within 3m0s. Raw answer in `rpc/verify-eoa-expect-empty-frame-tx.send.json`.
- verify-account-expect-account frame-tx `0x0ecf8cb04a3a233929f7885e4d11f75508afb98baf759c06d74240f57e321b7a`: not included within 3m0s. Raw answer in `rpc/verify-account-expect-account-frame-tx.send.json`.
- default-then-verify-expect-account frame-tx `0x608c412ad9fc6d04cc25e22e8f10b9ea43918a190156192078f692cd71c236a3`: not included within 3m0s. Raw answer in `rpc/default-then-verify-expect-account-frame-tx.send.json`.

## Checks

- PASS fixture 0x2554385808112ABf01a534a1071E360657C1Ca86 has the runtime code of vouch/out
- PASS account 0xDe8dB0133bE401A9B575BB749833537a72343E45 code is 0xef0101 || fixture (run6 account)
- INFO eth_call ecRecover (0x01) of the rejected account's signature, outside a frame transaction: "0x"
- PASS probe 0x884174Addaf99eB0dE8cF15E270f2872A418dF61 for verify-eoa has the expected runtime (71 bytes)
- INFO verify-eoa: expectation empty accepted at send but not included; sender nonce latest 0 pending 1
- PASS probe 0x65fD998A199C21fA2799f5239ec4AD71F6C0609d for verify-account has the expected runtime (71 bytes)
- INFO verify-account: expectation account accepted at send but not included; sender nonce latest 0 pending 0
- PASS probe 0xDCf1052ed284674bEdDD2c0A112D0BA4eBBf9452 for default-then-verify has the expected runtime (71 bytes)
- INFO default-then-verify: expectation account accepted at send but not included; sender nonce latest 0 pending 1
- PASS probe 0x884174Addaf99eB0dE8cF15E270f2872A418dF61: balance 0 wei returned to the funder
- PASS probe 0x65fD998A199C21fA2799f5239ec4AD71F6C0609d: balance 0 wei returned to the funder
- PASS probe 0xDCf1052ed284674bEdDD2c0A112D0BA4eBBf9452: balance 0 wei returned to the funder
- INFO verify sender 0x6FB6Eba1C091ab2Ae43382Fdc509dBA979D59292 after the probes were emptied: nonce latest 0 pending 0
- INFO verify sender 0x395A4928b6538d10BD0b97E4721087563fB02cF3 after the probes were emptied: nonce latest 0 pending 0
- INFO verify sender 0x878cD4201318Cbc5dEBc1c872a5CB9288Cc5DFb7 after the probes were emptied: nonce latest 0 pending 1

## Outputs

- vouch-account: 0xDe8dB0133bE401A9B575BB749833537a72343E45
- vouch-fixture: 0x2554385808112ABf01a534a1071E360657C1Ca86
- verify-control-eoa: 0x065207539567bCC0C845Ffd4d141806aDD284f5A
- sender-verify-eoa: 0x6FB6Eba1C091ab2Ae43382Fdc509dBA979D59292
- sender-verify-account: 0x395A4928b6538d10BD0b97E4721087563fB02cF3
- sender-default-then-verify: 0x878cD4201318Cbc5dEBc1c872a5CB9288Cc5DFb7
- probe-default-then-verify: 0xDCf1052ed284674bEdDD2c0A112D0BA4eBBf9452
- probe-verify-eoa: 0x884174Addaf99eB0dE8cF15E270f2872A418dF61
- probe-verify-account: 0x65fD998A199C21fA2799f5239ec4AD71F6C0609d
