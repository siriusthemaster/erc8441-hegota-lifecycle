# PQSAB deploy frame measurement, run 20261216T211158Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: Nimbus/v0.4.5-2bf755e8/linux-amd64/Nim-2.2.14. Started 2026-12-16T21:11:59Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| m2-control | fund-output | 0x2 | true | 17319 | 204600 |  |  | [0xc2b590eeed7594ba28e815f35986f3b487d3bde2d79bd4194a5f6dbeac9b59b7](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc2b590eeed7594ba28e815f35986f3b487d3bde2d79bd4194a5f6dbeac9b59b7) |
| m2-control | first-spend | 0x6 | true | 17321 | 757716 | 43588 | 36999 | [0x03cab5630b15e988e27469277ab08378739998ec9a5660007c6cb325c631a694](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x03cab5630b15e988e27469277ab08378739998ec9a5660007c6cb325c631a694) |
| m6-1 | fund-output | 0x2 | true | 17322 | 204600 |  |  | [0x5a91e587b5e035005496a11132c5526772bf14212189e82daa0c881dc814a792](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x5a91e587b5e035005496a11132c5526772bf14212189e82daa0c881dc814a792) |
| m6-1 | third-party-deploy | 0x2 | true | 17323 | 377118 |  |  | [0x374e57030ae7d944d6936cd4c73e40af6d2587eb6fc955a880158646cb23efac](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x374e57030ae7d944d6936cd4c73e40af6d2587eb6fc955a880158646cb23efac) |
| m6-1 | owner-spend | 0x6 | true | 17325 | 392288 | 27300 | 21689 | [0x2bcc615efb09b3f312b820f434e2a0375cf2ec48c46851716f07f3e83e190ac9](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2bcc615efb09b3f312b820f434e2a0375cf2ec48c46851716f07f3e83e190ac9) |
| m6-2 | fund-output | 0x2 | true | 17326 | 204600 |  |  | [0xbb5a6d12632ac5666f4990bd2de73893c8124c8ed1abe0598e7c23d0bb678123](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xbb5a6d12632ac5666f4990bd2de73893c8124c8ed1abe0598e7c23d0bb678123) |
| m6-2 | third-party-deploy | 0x2 | true | 17327 | 377118 |  |  | [0xa1fc6918c0ad196b1eb41ca2869d4a0248778cfb024da55a2932568d84d67049](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa1fc6918c0ad196b1eb41ca2869d4a0248778cfb024da55a2932568d84d67049) |
| m6-2 | owner-spend | 0x6 | true | 17329 | 392288 | 27300 | 21689 | [0xcd02791c4a8fd68fabd133f2a36c9ece97d7320285b3c407fd796c4119a54af3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xcd02791c4a8fd68fabd133f2a36c9ece97d7320285b3c407fd796c4119a54af3) |
| m6-3 | fund-output | 0x2 | true | 17330 | 204600 |  |  | [0x24972188d9f238879692357900e248fa3e88ec288054a5afec9dc5a17cca543d](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x24972188d9f238879692357900e248fa3e88ec288054a5afec9dc5a17cca543d) |
| m6-3 | third-party-deploy | 0x2 | true | 17331 | 377118 |  |  | [0xb2e7cbb0818ec38ffb404f99fc54dad08e940f1c9d5bf149cf378ddecbca990f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb2e7cbb0818ec38ffb404f99fc54dad08e940f1c9d5bf149cf378ddecbca990f) |
| m6-3 | owner-spend | 0x6 | true | 17333 | 392288 | 27300 | 21689 | [0x998f2ed6f44dbc85582fc3f965f37ae680d190b5f9f8d7c37fe3382f8748f7f2](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x998f2ed6f44dbc85582fc3f965f37ae680d190b5f9f8d7c37fe3382f8748f7f2) |
| m6-empty | third-party-deploy | 0x2 | true | 17334 | 560718 |  |  | [0x1847ee863580c1fc09c8e7c242f5fd392f6f42298bbcc7bfba9c86624e4bab76](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x1847ee863580c1fc09c8e7c242f5fd392f6f42298bbcc7bfba9c86624e4bab76) |
| m6-empty | fund-output | 0x2 | true | 17336 | 21041 |  |  | [0xf46128d0c315fe24f8704145af473331e8e039f7cb147ee165b092db8799bdb8](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf46128d0c315fe24f8704145af473331e8e039f7cb147ee165b092db8799bdb8) |
| m6-empty | owner-spend | 0x6 | true | 17338 | 392288 | 27300 | 21689 | [0x46038d824c2b2168b302df8448455a4285d8acbc42622a22aa0b3b156e185ad3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x46038d824c2b2168b302df8448455a4285d8acbc42622a22aa0b3b156e185ad3) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| m2-control | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| m2-control | 1 | deploy | DEFAULT | 269 | 1 | 15310 | 16288 | 345780 | 345780 |
| m2-control | 2 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| m2-control | 3 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| m6-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| m6-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| m6-1 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| m6-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| m6-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| m6-2 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| m6-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| m6-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| m6-3 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| m6-empty | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| m6-empty | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| m6-empty | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| m2-control | 110744 | 411936 | 757716 | 757716 |
| m6-1 | 106241 | 392288 | 392288 | 392288 |
| m6-2 | 106241 | 392288 | 392288 | 392288 |
| m6-3 | 106241 | 392288 | 392288 | 392288 |
| m6-empty | 106241 | 392288 | 392288 | 392288 |

## Send answers of transactions that were not included


## Checks

- PASS m2-control: first spend [proof deploy self_verify user_op] included with all frame statuses 1
- PASS m6-1: third party deploy succeeded, code at the output equals the expected runtime code
- INFO m6-1: nonce of the output after the third party deploy is 1, balance 50000000000000000 wei
- PASS m6-1: spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS m6-1: validation prefix execution limit 27300, used 21689 (as the receipt reports it)
- INFO m6-1: output balance 50000000000000000 wei before, 3530591997253984 wei after
- INFO m6-1: gas used 392288, 365428 less than m2-control (757716); calldata floor 392288 against 411936
- PASS m6-2: third party deploy succeeded, code at the output equals the expected runtime code
- INFO m6-2: nonce of the output after the third party deploy is 1, balance 50000000000000000 wei
- PASS m6-2: spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS m6-2: validation prefix execution limit 27300, used 21689 (as the receipt reports it)
- INFO m6-2: output balance 50000000000000000 wei before, 3530591997253984 wei after
- INFO m6-2: gas used 392288, 365428 less than m2-control (757716); calldata floor 392288 against 411936
- PASS m6-3: third party deploy succeeded, code at the output equals the expected runtime code
- INFO m6-3: nonce of the output after the third party deploy is 1, balance 50000000000000000 wei
- PASS m6-3: spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS m6-3: validation prefix execution limit 27300, used 21689 (as the receipt reports it)
- INFO m6-3: output balance 50000000000000000 wei before, 3530591997253984 wei after
- INFO m6-3: gas used 392288, 365428 less than m2-control (757716); calldata floor 392288 against 411936
- PASS m6-empty: third party deploy succeeded, code at the output equals the expected runtime code
- INFO m6-empty: nonce of the output after the third party deploy is 1, balance 0 wei
- PASS third party deploy of an empty output costs 183600 more gas than of a funded one, expected new account state gas 183600
- PASS m6-empty: spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS m6-empty: validation prefix execution limit 27300, used 21689 (as the receipt reports it)
- INFO m6-empty: output balance 50000000000000000 wei before, 3530591997253984 wei after
- INFO m6-empty: gas used 392288, 365428 less than m2-control (757716); calldata floor 392288 against 411936

## Outputs

- m2-control: 0x210bD8ed582ffE0E57778C57c0BfF3A21199879c
- m6-1: 0x1e786C9D498d23Ed9282cd267494eD5D389809cb
- m6-2: 0xA48926a5bB94C16EfF2191B97e80E724a46e780B
- m6-3: 0xE22df0ebA41A3290D86540f4F681E9A188b2307f
- m6-empty: 0x7aAacA1d999D274E8c6cf945E5D95F83E58819CD
