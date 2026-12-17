# PQSAB deploy frame measurement, run 20261217T122730Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-17T12:27:31Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| b3-sender | setup-sender | 0x2 | true | 21882 | 566718 |  |  | [0x82c935a4293c076526a22ae82eeb5c382cabe1ec17d576bedf2eae11b06f256f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x82c935a4293c076526a22ae82eeb5c382cabe1ec17d576bedf2eae11b06f256f) |
| b2-control | pay-pq-to-pq | 0x6 | true | 21884 | 939268 | 27300 | 21689 | [0x6c066827d626fe7669ad2fcaeffe29adcde2ecc492dc0557998a771a66e1587d](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x6c066827d626fe7669ad2fcaeffe29adcde2ecc492dc0557998a771a66e1587d) |
| b2-control | first-spend | 0x6 | true | 21886 | 392288 | 27300 | 21689 | [0xccf2cd38ab15a7a4c68a3204d85199931827fd82df360464744e866fbf3de6d8](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xccf2cd38ab15a7a4c68a3204d85199931827fd82df360464744e866fbf3de6d8) |
| b3-1 | pay-and-announce | 0x6 | true | 21887 | 1035012 | 27300 | 21689 | [0x44d88a5468b50db12868a8a75966918282565ce2aaa00d0fd6a1de13de64746f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x44d88a5468b50db12868a8a75966918282565ce2aaa00d0fd6a1de13de64746f) |
| b3-1 | first-spend | 0x6 | true | 21889 | 392288 | 27300 | 21689 | [0xafeb51be3e321404fd3ec8cf6b5d7b604199e4142a5144ca9b0072fb7901ce53](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xafeb51be3e321404fd3ec8cf6b5d7b604199e4142a5144ca9b0072fb7901ce53) |
| b3-2 | pay-and-announce | 0x6 | true | 21890 | 1035012 | 27300 | 21689 | [0xe9834855762d39602d1dd99a41a750ad33b3ee902e59e2d4f34ecb9ae24f9b51](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xe9834855762d39602d1dd99a41a750ad33b3ee902e59e2d4f34ecb9ae24f9b51) |
| b3-2 | first-spend | 0x6 | true | 21892 | 392288 | 27300 | 21689 | [0xc38f4a83a31fbbebd0b3c3f7d3a54b476d75ec32d19355ca0b4cf92b3bf21425](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc38f4a83a31fbbebd0b3c3f7d3a54b476d75ec32d19355ca0b4cf92b3bf21425) |
| b3-3 | pay-and-announce | 0x6 | true | 21893 | 1035012 | 27300 | 21689 | [0x89d1be9be0dd031b75a778bfb2b67ec603fd27075a28997327113dd67b536649](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x89d1be9be0dd031b75a778bfb2b67ec603fd27075a28997327113dd67b536649) |
| b3-3 | first-spend | 0x6 | true | 21895 | 392288 | 27300 | 21689 | [0x38252fb7624795de4e6191e1376ea0d410426169aae3c26cffeb317d0d48ff25](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x38252fb7624795de4e6191e1376ea0d410426169aae3c26cffeb317d0d48ff25) |
| b3-sender | sweep-back | 0x6 | true | 21896 | 392288 | 27300 | 21689 | [0x47308feb4df86c4bf9d0f652756f399cb7f55611a6fe52cc5408adfe8ded4b3e](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x47308feb4df86c4bf9d0f652756f399cb7f55611a6fe52cc5408adfe8ded4b3e) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| b2-control | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b2-control | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b2-control | 2 | user_op | SENDER | 353 | 1 | 24659 | 120000 | 529380 | 529380 |
| b2-control | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b2-control | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b2-control | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b3-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b3-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b3-1 | 2 | user_op | SENDER | 1849 | 1 | 45473 | 160000 | 529380 | 529380 |
| b3-1 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b3-1 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b3-1 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b3-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b3-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b3-2 | 2 | user_op | SENDER | 1849 | 1 | 45473 | 160000 | 529380 | 529380 |
| b3-2 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b3-2 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b3-2 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b3-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b3-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b3-3 | 2 | user_op | SENDER | 1849 | 1 | 45473 | 160000 | 529380 | 529380 |
| b3-3 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b3-3 | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b3-3 | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |
| b3-sender | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| b3-sender | 1 | self_verify | VERIFY | 52 | 1 | 389 | 6000 | 0 | 0 |
| b3-sender | 2 | user_op | SENDER | 84 | 1 | 12295 | 60000 | 0 | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| b2-control | 110281 | 409888 | 939268 | 939268 |
| b2-control | 106241 | 392288 | 392288 | 392288 |
| b3-1 | 130641 | 505632 | 1035012 | 1035012 |
| b3-1 | 106217 | 392288 | 392288 | 392288 |
| b3-2 | 130665 | 505632 | 1035012 | 1035012 |
| b3-2 | 106241 | 392288 | 392288 | 392288 |
| b3-3 | 130677 | 505632 | 1035012 | 1035012 |
| b3-3 | 106241 | 392288 | 392288 | 392288 |
| b3-sender | 106253 | 392288 | 392288 | 392288 |

## Send answers of transactions that were not included


## Checks

- PASS b3-sender: setup-sender succeeded, code at the output equals the expected runtime code
- INFO b3-sender: nonce of the output after the setup-sender is 1, balance 280000000000000000 wei
- PASS b3-sender: code at 0x18A8dF474090c9A812a4a033B1748c0EdB2b3bF0 equals the expected runtime code
- PASS b2-control: payment [proof self_verify user_op] from the PQ account 0x18A8dF474090c9A812a4a033B1748c0EdB2b3bF0 with nonce 1 included with all frame statuses 1
- PASS b2-control: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b3-1: payment [proof self_verify user_op] from the PQ account 0x18A8dF474090c9A812a4a033B1748c0EdB2b3bF0 with nonce 2 included with all frame statuses 1
- PASS b3-1: the payment carries only leanSPHINCS proof frames (no secp256k1)
- PASS b3-1: user_op frame receipt holds Announcement(3, 0x8774911A5ECa7A500ddA731837d271646494c6d4, caller 0x18A8dF474090c9A812a4a033B1748c0EdB2b3bF0) from 0x55649E01B5Df198D18D95b5cc5051630cfD45564 with the sent ephemeralPubKey (1121 bytes) and metadata (57 bytes)
- PASS b3-1: output balance after the payment equals the batch value (50000000000000000 wei)
- PASS b3-1: output is a deployed PQ account at payment
- PASS b3-1: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b3-1: the first spend carries only leanSPHINCS proof frames (no secp256k1)
- INFO b3-1: sender pays 1035012 gas (with announcement), recipient pays 392288 gas
- PASS b3-2: payment [proof self_verify user_op] from the PQ account 0x18A8dF474090c9A812a4a033B1748c0EdB2b3bF0 with nonce 3 included with all frame statuses 1
- PASS b3-2: the payment carries only leanSPHINCS proof frames (no secp256k1)
- PASS b3-2: user_op frame receipt holds Announcement(3, 0x26a1C9FAF29c3Bf35a1036DbB2C8e62982C2F050, caller 0x18A8dF474090c9A812a4a033B1748c0EdB2b3bF0) from 0x55649E01B5Df198D18D95b5cc5051630cfD45564 with the sent ephemeralPubKey (1121 bytes) and metadata (57 bytes)
- PASS b3-2: output balance after the payment equals the batch value (50000000000000000 wei)
- PASS b3-2: output is a deployed PQ account at payment
- PASS b3-2: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b3-2: the first spend carries only leanSPHINCS proof frames (no secp256k1)
- INFO b3-2: sender pays 1035012 gas (with announcement), recipient pays 392288 gas
- PASS b3-3: payment [proof self_verify user_op] from the PQ account 0x18A8dF474090c9A812a4a033B1748c0EdB2b3bF0 with nonce 4 included with all frame statuses 1
- PASS b3-3: the payment carries only leanSPHINCS proof frames (no secp256k1)
- PASS b3-3: user_op frame receipt holds Announcement(3, 0xBA3eE2C0B0A9321CfF5b864CfA12F030B9a482c9, caller 0x18A8dF474090c9A812a4a033B1748c0EdB2b3bF0) from 0x55649E01B5Df198D18D95b5cc5051630cfD45564 with the sent ephemeralPubKey (1121 bytes) and metadata (57 bytes)
- PASS b3-3: output balance after the payment equals the batch value (50000000000000000 wei)
- PASS b3-3: output is a deployed PQ account at payment
- PASS b3-3: first spend [proof self_verify user_op] with nonce 1 included with all frame statuses 1
- PASS b3-3: the first spend carries only leanSPHINCS proof frames (no secp256k1)
- INFO b3-3: sender pays 1035012 gas (with announcement), recipient pays 392288 gas
- INFO B3 minus B2 control: sender 95744, recipient 0; calldata floor B3 505632, B2 409888 (difference 95744)
- PASS b3-sender: sweep back to the funder included with all frame statuses 1

## Outputs

- b2-control: 0x21B2F1DA3F8215F219900CEa58D80F57A8B225Ec
- b3-1: 0x8774911A5ECa7A500ddA731837d271646494c6d4
- b3-2: 0x26a1C9FAF29c3Bf35a1036DbB2C8e62982C2F050
- b3-3: 0xBA3eE2C0B0A9321CfF5b864CfA12F030B9a482c9
- announcer: 0x55649E01B5Df198D18D95b5cc5051630cfD45564
- b3-sender: 0x18A8dF474090c9A812a4a033B1748c0EdB2b3bF0
