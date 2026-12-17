# EIP-8151 vouch variants on chain 705632405 (run 20261217T104730Z)

All numbers are devnet, read from receipts and from the `Measured` event of each transaction. Explorer: https://dora.hegota-devnet-0.ethpandaops.io

- account (0xef0101 || template): `0x2727AD5Fce5a8290dDe7D1902C68947216A945bB`
- template (VouchFixture): `0x0D5024685E9283902892C228e9Df139060A55c5e`
- migrator: `0x46e9e260870B8566c952Ab4dA1bfeA3e9F460f60`
- 0x12 in eth_config precompiles: no; code at 0x12: `0x`
- client that answered the probe: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5
- funder spent 0.033000912045503192 ETH (devnet)

| run | vouch step ok | vouch step gas | first ecRecover | gas | second ecRecover | gas | tx gas used | block | tx |
|---|---|---:|---|---:|---|---:|---:|---:|---|
| NONE | true | 0 | empty | 3325 | empty | 3325 | 32029 | 21388 | 0x12656ba5dcfe9dc553b6ae3d80daad9f349d670c7991bb116b98a0d9940a9d3a |
| TSTORE | true | 171 | account | 3325 | account | 3325 | 32362 | 21389 | 0x935e3829f898bf32b30c2a67b18e3e70550676bdf6fdb1be871db0120e1f26a7 |
| VOUCH | true | 3025 | empty | 3325 | empty | 3325 | 35311 | 21390 | 0x3070847fdcf771236d93542372b8ce3051e6dc32f2d811d105cce1cb89afde88 |
| TSTORE_REVERTED | false | 1462 | empty | 3325 | empty | 3325 | 34264 | 21391 | 0x446e3a9ca2962e5969e8d0ac47a116ea3be0c72b0db5ea25e25eb0dd75cb1822 |
| VOUCH_REVERTED | false | 4375 | empty | 3325 | empty | 3325 | 37197 | 21392 | 0x1c21a955cb1781c972d7c2326b5f4dc02ae0fd054494566b03cf2a739bda2fe4 |
| TSTORE_STATIC | false | 50483 | empty | 3325 | empty | 3325 | 83359 | 21393 | 0x305df5d42787732331b0e4bc039b8644a6e8e74aae59257b9ed5db14d3deeda7 |
| VOUCH_STATIC | true | 4310 | empty | 3325 | empty | 3325 | 37218 | 21394 | 0x464c474f2d4814537abba2a58bcad35e897c1a753ddd28d18570d8210b0974ee |
| VOUCH_DELEGATECALL | true | 3023 | empty | 3325 | empty | 3325 | 35373 | 21395 | 0xb0e58157169790ea6a1de5a9d507e6e4ce95e3ac63a3e039849acddf4765f1a5 |
| VOUCH_CALLCODE | true | 3025 | empty | 3325 | empty | 3325 | 35405 | 21396 | 0x86e09f57d495f5d0a3a40d8a95b3c19edea391f437ed0438895e728176e8c496 |
| TSTORE_CLEARED | true | 171 | account | 3325 | empty | 3325 | 32675 | 21397 | 0x8f0489f23f6f9b79198e37c23b8b82314bc4aa770db5f50ab26e735edf0beda2 |
| VOUCH_LOW_GAS | true | 3025 | empty | 3325 | empty | 3325 | 35428 | 21398 | 0xb119ae7e8dcaae3e3e93ab6e951323e50bf8e2cb28dbf15fe05b57e17b255874 |
| TSTORE_OTHER_SIG | true | 171 | empty | 3325 | empty | 3325 | 34066 | 21399 | 0x713cb07b7ee12d905e5acd64715afc0c1067fe909c77b484c555f834ec93d52a |
| VOUCH_OTHER_SIG | true | 3025 | empty | 3325 | empty | 3325 | 37027 | 21400 | 0xfd155e67a6b312a2c21e16c8713eca95977dba54e9521c319c398b7acc216a84 |
| VOUCH_WARM | true | 125 | empty | 3325 | empty | 3325 | 35621 | 21401 | 0xbe750828d60419ad55a3fc6c92bfa9654e4ff526515a4c020fcf3754324129fd |
| NONE, input vouched by TSTORE in an earlier transaction | true | 0 | empty | 3325 | empty | 3325 | 32017 | 21402 | 0x7e9f72e65bd2f2bd42dbf5330857763944b6efc1a2b19ad83f4a3c6f001e2976 |
| control: rejected account, cold then warm, no vouch | true | 0 | empty | 6225 | empty | 3325 | 31929 | 21403 | 0x7529709e5337ede4385d014f59b1e91263096ab969d01529ea914de3aa022d20 |
| control: account without code, cold then warm | true | 0 | account | 6225 | account | 3325 | 31929 | 21404 | 0x1d98204f96fc7c107ffaa82cfed022a4096ab908553380db9b9ff0055f969b19 |
| control: another account TSTOREs the vouch slot | true | 171 | empty | 6225 | empty | 3325 | 32274 | 21405 | 0x647640fd2e083456a076770de60a0bbb1bf6afe2401d6afc3c68f06ecfd42ba8 |

| setup step | gas used | block | tx |
|---|---:|---:|---|
| deploy VouchFixture (the template) | 5402484 | 21384 | 0xa9c4bdf9fdd595594131fe0ae9fc527a4962ebdb216c30cfc782d04836f723f1 |
| deploy migrator | 227888 | 21385 | 0xa01a0cbae21885bfa76ed44e139074d35ec3013bf8987853c489cf689e67c240 |
| fund the account | 204600 | 21386 | 0x1a0e1ff7ff4044457e12e29006aca0bd111cc7f68f6e71325b223f60217b5c02 |
| EIP-7851 migration (type 4) | 67500 | 21387 | 0x1ad2d323858ceebc2047938ef7ad01066671db2d7f7bdbbcf1d6b3b49a930b2e |

## Checks

- PASS: account code is 0xef0101 || template
- PASS: NONE: empty, empty
- PASS: TSTORE: account, account
- PASS: TSTORE_REVERTED: empty, empty
- PASS: TSTORE_STATIC: halts, empty, empty
- PASS: TSTORE_CLEARED: account, then empty
- PASS: TSTORE_OTHER_SIG: empty, empty
- PASS: next transaction: empty, empty
- PASS: another account cannot vouch: empty, empty
- PASS: account without code: returned without a vouch
- PASS: rejected account without a vouch, cold: empty
- PASS: VOUCH variants do nothing here (0x12 is not a precompile on this chain)
- PASS: every transaction succeeded
- PASS: funder has no pending transaction

The "gas" of a step is a `gasleft()` difference around one instruction sequence inside the fixture, so it includes a few gas of stack handling (see vouch/README.md).
