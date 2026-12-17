# PQSAB deploy frame measurement, run 20261217T143320Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: reth/v2.12.1-0799c5a/x86_64-unknown-linux-gnu. Started 2026-12-17T14:33:21Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 2000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| ctl-pq | first-spend | 0x6 | true | 22513 | 854770 | 76688 | 48628 | [0x358a35e5212acdb5fe0ca4a99723e15057ecd6c03ef2a3c6a941fa65a5b47f63](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x358a35e5212acdb5fe0ca4a99723e15057ecd6c03ef2a3c6a941fa65a5b47f63) |
| ctl-and | first-spend | 0x6 | true | 22515 | 916722 | 79788 | 51804 | [0xc2f371b57b1c8be506bf730c08e3c23e55f05b8caf9462b615204050fc30d8f9](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc2f371b57b1c8be506bf730c08e3c23e55f05b8caf9462b615204050fc30d8f9) |
| pq-proof-bytes | negative | 0x6 | false |  |  | 76688 |  | `0x9ecfd0bf2d3242ae1ec40764057b077be81a567f748c2b1efd774e519887f761` |
| pq-proof-other-msg | negative | 0x6 | false |  |  | 76688 |  | `0xdd7aa1f2344cbe1e3c1d9d519bcff3ffc63077c5b0c7867707f2386ce53b85fb` |
| pq-wrong-key-data | negative | 0x6 | false |  |  | 76688 |  | `0xbb06e1c58a4d538fb3b24e0169dac8f5a336bff998ee086be6effc3c550742a9` |
| pq-wrong-key-claim | negative | 0x6 | false |  |  | 76688 |  | `0x322fcc1df75b9f5e1ae43e90e6c4e18740a94df72eafc8a2ef221e446bb6a06f` |
| and-no-k1 | negative | 0x6 | false |  |  | 76688 |  | `0xaf37ae0603599847850d5d47eac785c009d7410b79540eb5e6516da749381b48` |
| and-wrong-k1 | negative | 0x6 | false |  |  | 79788 |  | `0xf4e59569f79634349949659bd0ec2b9666fff47dbfee4cd985d9cc819117dab6` |
| and-wrong-pq-key | negative | 0x6 | false |  |  | 79788 |  | `0xd57f5061d4e5f01fc6040b5ac3413f90d337ae5ef991816756d1ab78697a67d8` |
| and-prefix-octet-01 | negative | 0x6 | false |  |  | 76688 |  | `0xbec55be29762f92e0bfb219fa6376130ad9389ecc3bf55fa1adf3c8814c45b3c` |
| pq-prefix-octet-02 | first-spend | 0x6 | true | 22590 | 854770 | 76688 | 48628 | [0x6a67f34fb629b85d75bc2b6744bf81230d158c5809a4de2040075e38cb3efff9](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x6a67f34fb629b85d75bc2b6744bf81230d158c5809a4de2040075e38cb3efff9) |
| pq-replay-proof-old-msg | negative | 0x6 | false |  |  | 60400 |  | `0x9ed048d24a0d2a054343779d8a29a611f1fd3bdc8684e80f3218862fc1d493f3` |
| pq-replay-proof-canonical | negative | 0x6 | false |  |  | 60400 |  | `0x39e470a08c165e33ee5e204ea9fd26ba6bf72f5545c8a4969c2b2e4f8ae758f2` |
| and-replay-proofs-old-msg | negative | 0x6 | false |  |  | 63500 |  | `0x06ca531de6e4627335aedda97b387a7c10edd24dff31ccec538825b929efa392` |
| ctl-pq-second-spend | second-spend | 0x6 | false |  |  | 60400 |  | `0x8fab5d12823dbd1341db729391bde60cf3bb001aa6de6e4109799173a9ed286d` |
| ctl-and-second-spend | second-spend | 0x6 | false |  |  | 63500 |  | `0xde4f6176776ca1761578b6327dc48dd2b3fa3c866eb7ad4d431d538bef19ab89` |
| paymaster | top-up | 0x2 | true | 22622 | 21073 |  |  | [0xeabd7317b15220582ca160e6255ff724db7f341ed5cfd18f496ea8c42e29492c](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xeabd7317b15220582ca160e6255ff724db7f341ed5cfd18f496ea8c42e29492c) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| ctl-pq | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| ctl-pq | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| ctl-pq | 2 | deploy | DEFAULT | 268 | 1 | 15301 | 16288 | 436050 | 436050 |
| ctl-pq | 3 | only_verify | VERIFY | 52 | 1 | 323 | 6000 | 0 | 0 |
| ctl-pq | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| ctl-pq | 5 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |
| ctl-and | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| ctl-and | 1 | proof-k1 | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| ctl-and | 2 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| ctl-and | 3 | deploy | DEFAULT | 309 | 1 | 15347 | 16288 | 485010 | 485010 |
| ctl-and | 4 | only_verify | VERIFY | 52 | 1 | 353 | 6000 | 0 | 0 |
| ctl-and | 5 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| ctl-and | 6 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |
| pq-proof-bytes | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| pq-proof-bytes | 1 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| pq-proof-bytes | 2 | deploy | DEFAULT | 268 |  |  | 16288 |  | 436050 |
| pq-proof-bytes | 3 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| pq-proof-bytes | 4 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| pq-proof-bytes | 5 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| pq-proof-other-msg | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| pq-proof-other-msg | 1 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| pq-proof-other-msg | 2 | deploy | DEFAULT | 268 |  |  | 16288 |  | 436050 |
| pq-proof-other-msg | 3 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| pq-proof-other-msg | 4 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| pq-proof-other-msg | 5 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| pq-wrong-key-data | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| pq-wrong-key-data | 1 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| pq-wrong-key-data | 2 | deploy | DEFAULT | 268 |  |  | 16288 |  | 436050 |
| pq-wrong-key-data | 3 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| pq-wrong-key-data | 4 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| pq-wrong-key-data | 5 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| pq-wrong-key-claim | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| pq-wrong-key-claim | 1 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| pq-wrong-key-claim | 2 | deploy | DEFAULT | 268 |  |  | 16288 |  | 436050 |
| pq-wrong-key-claim | 3 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| pq-wrong-key-claim | 4 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| pq-wrong-key-claim | 5 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| and-no-k1 | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| and-no-k1 | 1 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| and-no-k1 | 2 | deploy | DEFAULT | 309 |  |  | 16288 |  | 485010 |
| and-no-k1 | 3 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| and-no-k1 | 4 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| and-no-k1 | 5 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| and-wrong-k1 | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| and-wrong-k1 | 1 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| and-wrong-k1 | 2 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| and-wrong-k1 | 3 | deploy | DEFAULT | 309 |  |  | 16288 |  | 485010 |
| and-wrong-k1 | 4 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| and-wrong-k1 | 5 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| and-wrong-k1 | 6 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| and-wrong-pq-key | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| and-wrong-pq-key | 1 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| and-wrong-pq-key | 2 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| and-wrong-pq-key | 3 | deploy | DEFAULT | 309 |  |  | 16288 |  | 485010 |
| and-wrong-pq-key | 4 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| and-wrong-pq-key | 5 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| and-wrong-pq-key | 6 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| and-prefix-octet-01 | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| and-prefix-octet-01 | 1 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| and-prefix-octet-01 | 2 | deploy | DEFAULT | 309 |  |  | 16288 |  | 485010 |
| and-prefix-octet-01 | 3 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| and-prefix-octet-01 | 4 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| and-prefix-octet-01 | 5 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| pq-prefix-octet-02 | 0 | proof | PROOF | 5746 | 1 | 21300 | 21300 | 0 | 0 |
| pq-prefix-octet-02 | 1 | proof-sponsor | PROOF | 129 | 1 | 3100 | 3100 | 0 | 0 |
| pq-prefix-octet-02 | 2 | deploy | DEFAULT | 268 | 1 | 15301 | 16288 | 436050 | 436050 |
| pq-prefix-octet-02 | 3 | only_verify | VERIFY | 52 | 1 | 323 | 6000 | 0 | 0 |
| pq-prefix-octet-02 | 4 | pay | VERIFY | 0 | 1 | 8604 | 30000 | 0 | 0 |
| pq-prefix-octet-02 | 5 | user_op | SENDER | 0 | 1 | 170 | 60000 | 0 | 0 |
| pq-replay-proof-old-msg | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| pq-replay-proof-old-msg | 1 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| pq-replay-proof-old-msg | 2 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| pq-replay-proof-old-msg | 3 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| pq-replay-proof-old-msg | 4 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| pq-replay-proof-canonical | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| pq-replay-proof-canonical | 1 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| pq-replay-proof-canonical | 2 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| pq-replay-proof-canonical | 3 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| pq-replay-proof-canonical | 4 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| and-replay-proofs-old-msg | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| and-replay-proofs-old-msg | 1 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| and-replay-proofs-old-msg | 2 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| and-replay-proofs-old-msg | 3 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| and-replay-proofs-old-msg | 4 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| and-replay-proofs-old-msg | 5 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| ctl-pq-second-spend | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| ctl-pq-second-spend | 1 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| ctl-pq-second-spend | 2 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| ctl-pq-second-spend | 3 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| ctl-pq-second-spend | 4 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |
| ctl-and-second-spend | 0 | proof | PROOF | 5746 |  |  | 21300 |  | 0 |
| ctl-and-second-spend | 1 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| ctl-and-second-spend | 2 | proof-sponsor | PROOF | 129 |  |  | 3100 |  | 0 |
| ctl-and-second-spend | 3 | only_verify | VERIFY | 52 |  |  | 6000 |  | 0 |
| ctl-and-second-spend | 4 | pay | VERIFY | 0 |  |  | 30000 |  | 0 |
| ctl-and-second-spend | 5 | user_op | SENDER | 0 |  |  | 60000 |  | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| ctl-pq | 112566 | 418720 | 854770 | 854770 |
| ctl-and | 115449 | 431712 | 916722 | 916722 |
| pq-proof-bytes | 112566 | 418720 | 854770 | 0 |
| pq-proof-other-msg | 112938 | 418720 | 854770 | 0 |
| pq-wrong-key-data | 112554 | 418720 | 854770 | 0 |
| pq-wrong-key-claim | 112566 | 418720 | 854770 | 0 |
| and-no-k1 | 113462 | 421344 | 906354 | 0 |
| and-wrong-k1 | 115473 | 431712 | 916722 | 0 |
| and-wrong-pq-key | 115473 | 431712 | 916722 | 0 |
| and-prefix-octet-01 | 113222 | 421344 | 906354 | 0 |
| pq-prefix-octet-02 | 112782 | 418720 | 854770 | 854770 |
| pq-replay-proof-old-msg | 108463 | 399136 | 399136 | 0 |
| pq-replay-proof-canonical | 108079 | 399136 | 399136 | 0 |
| and-replay-proofs-old-msg | 110834 | 409504 | 409504 | 0 |
| ctl-pq-second-spend | 108079 | 399136 | 399136 | 0 |
| ctl-and-second-spend | 110066 | 409504 | 409504 | 0 |

## Send answers of transactions that were not included

- pq-proof-bytes negative `0x9ecfd0bf2d3242ae1ec40764057b077be81a567f748c2b1efd774e519887f761`: not included within 1m30s. Raw answer in `rpc/pq-proof-bytes-negative.send.json`.
- pq-proof-other-msg negative `0xdd7aa1f2344cbe1e3c1d9d519bcff3ffc63077c5b0c7867707f2386ce53b85fb`: not included within 1m30s. Raw answer in `rpc/pq-proof-other-msg-negative.send.json`.
- pq-wrong-key-data negative `0xbb06e1c58a4d538fb3b24e0169dac8f5a336bff998ee086be6effc3c550742a9`: not included within 1m30s. Raw answer in `rpc/pq-wrong-key-data-negative.send.json`.
- pq-wrong-key-claim negative `0x322fcc1df75b9f5e1ae43e90e6c4e18740a94df72eafc8a2ef221e446bb6a06f`: not included within 1m30s. Raw answer in `rpc/pq-wrong-key-claim-negative.send.json`.
- and-no-k1 negative `0xaf37ae0603599847850d5d47eac785c009d7410b79540eb5e6516da749381b48`: not included within 1m30s. Raw answer in `rpc/and-no-k1-negative.send.json`.
- and-wrong-k1 negative `0xf4e59569f79634349949659bd0ec2b9666fff47dbfee4cd985d9cc819117dab6`: not included within 1m30s. Raw answer in `rpc/and-wrong-k1-negative.send.json`.
- and-wrong-pq-key negative `0xd57f5061d4e5f01fc6040b5ac3413f90d337ae5ef991816756d1ab78697a67d8`: not included within 1m30s. Raw answer in `rpc/and-wrong-pq-key-negative.send.json`.
- and-prefix-octet-01 negative `0xbec55be29762f92e0bfb219fa6376130ad9389ecc3bf55fa1adf3c8814c45b3c`: not included within 1m30s. Raw answer in `rpc/and-prefix-octet-01-negative.send.json`.
- pq-replay-proof-old-msg negative `0x9ed048d24a0d2a054343779d8a29a611f1fd3bdc8684e80f3218862fc1d493f3`: not included within 1m30s. Raw answer in `rpc/pq-replay-proof-old-msg-negative.send.json`.
- pq-replay-proof-canonical negative `0x39e470a08c165e33ee5e204ea9fd26ba6bf72f5545c8a4969c2b2e4f8ae758f2`: not included within 45s. Raw answer in `rpc/pq-replay-proof-canonical-negative.send.json`.
- and-replay-proofs-old-msg negative `0x06ca531de6e4627335aedda97b387a7c10edd24dff31ccec538825b929efa392`: not included within 1m30s. Raw answer in `rpc/and-replay-proofs-old-msg-negative.send.json`.
- ctl-pq-second-spend second-spend `0x8fab5d12823dbd1341db729391bde60cf3bb001aa6de6e4109799173a9ed286d`: not included within 45s. Raw answer in `rpc/ctl-pq-second-spend-second-spend.send.json`.
- ctl-and-second-spend second-spend `0xde4f6176776ca1761578b6327dc48dd2b3fa3c866eb7ad4d431d538bef19ab89`: not included within 45s. Raw answer in `rpc/ctl-and-second-spend-second-spend.send.json`.

## Checks

- INFO funder holds 5943303775525420664 wei at the start; paymaster 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69 holds 294302215960115512 wei
- PASS ctl-pq: valid first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1
- PASS ctl-pq: code at the output equals the small MODE_PQ (165) runtime
- PASS ctl-pq: output nonce 2 after the first spend (1 from the creation, 1 from the tx)
- PASS ctl-pq: receipt payer is the paymaster
- PASS ctl-and: valid first spend [proof proof-k1 proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1
- PASS ctl-and: code at the output equals the small MODE_AND (197) runtime
- PASS ctl-and: output nonce 2 after the first spend (1 from the creation, 1 from the tx)
- PASS ctl-and: receipt payer is the paymaster
- PASS pq-proof-bytes: the leanSPHINCS proof no longer verifies locally
- PASS pq-proof-bytes: not included (rpc error: ""; eth_getTransactionByHash: {"blockHash":null,"blockNumber":null,"blockTimestamp":null,"chainId":"0x2a0f1895","from":"0xd9)
- PASS pq-proof-bytes: output nonce is still 0
- PASS pq-proof-bytes: output code unchanged (0 bytes)
- PASS pq-proof-other-msg: every proof verifies locally (the leanSPHINCS one for another message)
- PASS pq-proof-other-msg: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS pq-proof-other-msg: output nonce is still 0
- PASS pq-proof-other-msg: output code unchanged (0 bytes)
- PASS pq-wrong-key-data: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS pq-wrong-key-data: output nonce is still 0
- PASS pq-wrong-key-data: output code unchanged (0 bytes)
- PASS pq-wrong-key-claim: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS pq-wrong-key-claim: output nonce is still 0
- PASS pq-wrong-key-claim: output code unchanged (0 bytes)
- PASS and-no-k1: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS and-no-k1: output nonce is still 0
- PASS and-no-k1: output code unchanged (0 bytes)
- PASS and-wrong-k1: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS and-wrong-k1: output nonce is still 0
- PASS and-wrong-k1: output code unchanged (0 bytes)
- PASS and-wrong-pq-key: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS and-wrong-pq-key: output nonce is still 0
- PASS and-wrong-pq-key: output code unchanged (0 bytes)
- PASS and-prefix-octet-01: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS and-prefix-octet-01: output nonce is still 0
- PASS and-prefix-octet-01: output code unchanged (0 bytes)
- PASS pq-prefix-octet-02: included with all frame statuses 1: the small MODE_PQ program does not read the mode octet
- PASS pq-prefix-octet-02: code at the output is the MODE_PQ runtime
- PASS pq-replay-raw: send error rpc error -32603: Frame transaction violates the transaction pool policy (the first frame after the proof frames and an optional expiry verifier frame must be a self_verify frame targeting the sender), answer {"jsonrpc":"2.0","id":1,"error":{"code":-32603,"message":"Frame transaction violates the transaction pool policy (the first frame after the proof frames and an optional expiry verifier frame must be a; output nonce still 2
- PASS pq-replay-proof-old-msg: the old proof verifies for its explicit message (the old sig_hash)
- PASS pq-replay-proof-old-msg: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS pq-replay-proof-old-msg: output nonce is still 2
- PASS pq-replay-proof-old-msg: output code unchanged (165 bytes)
- PASS pq-replay-proof-canonical: the old proof does not verify for the new sig_hash locally
- PASS pq-replay-proof-canonical: not included (rpc error: "INVALID: rlp parse transaction: verification frame 0 failed: invalid native proof"; eth_getTransactionByHash: null)
- PASS pq-replay-proof-canonical: output nonce is still 2
- PASS pq-replay-proof-canonical: output code unchanged (165 bytes)
- PASS and-replay-proofs-old-msg: both old proofs verify for their explicit message (the old sig_hash)
- PASS and-replay-proofs-old-msg: not included (rpc error: ""; eth_getTransactionByHash: null)
- PASS and-replay-proofs-old-msg: output nonce is still 2
- PASS and-replay-proofs-old-msg: output code unchanged (197 bytes)
- FAIL ctl-pq-second-spend: valid spend with nonce 2 [proof proof-sponsor only_verify pay user_op] included with all frame statuses 1
- FAIL ctl-pq-second-spend: output nonce 3 afterwards
- FAIL ctl-and-second-spend: valid spend with nonce 2 [proof proof-k1 proof-sponsor only_verify pay user_op] included with all frame statuses 1
- FAIL ctl-and-second-spend: output nonce 3 afterwards
- PASS paymaster holds 294302215960115512 wei at the end, at least the 294302215960115512 wei of the start
- INFO funder nonce latest = pending = 157 at the end
- INFO funder holds 5940656440506889319 wei at the end (2647335018531345 wei less than at the start)

## Outputs

- paymaster: 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69
- ctl-and: 0xcAd55ebBe3d3b21919C96E18EC89C708CDC4B5b2
- pq-proof-other-msg: 0x3953142FB39e1Ea8Fff6a472731355BA34B4052f
- and-wrong-k1: 0x2d1cfe5Ffe0A50061620d527337125B0F1b20939
- and-wrong-pq-key: 0x874bB65Da390999b73E2bf39594d20f386C9d711
- ctl-pq: 0x1Fa7DAD3Db1E52C2Ce3810Dd3129C05d6Ed7f448
- pq-proof-bytes: 0xD98b23362c586Ab80963277926233b00C38Fda49
- pq-wrong-key-data: 0xb7901eAE75568C08130BE09f83B7876cB3078dfF
- pq-wrong-key-claim: 0x715570b4042756C75f3de7e68DF5AFad6a25Ad1b
- and-no-k1: 0xaF4Ee0eE1A946715878Aa83FC24Cd95C346755A7
- and-prefix-octet-01: 0x18a4984C81CA7D8e8dD9a1F5082B7d7b833C305B
- pq-prefix-octet-02: 0x7114368dAe88D4585eC70127C004976FBB04C59a
