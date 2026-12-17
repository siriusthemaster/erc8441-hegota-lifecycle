# PQSAB deploy frame measurement, run 20261217T141133Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-17T14:11:33Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 2000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| ctl-pq | first-spend | 0x6 | true | 22403 | 854770 | 76688 | 48628 | [0xde0a959378d66c8121fcc239d1a618c040cb08518ad4b18a688b84ed096297d6](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xde0a959378d66c8121fcc239d1a618c040cb08518ad4b18a688b84ed096297d6) |
| ctl-and | first-spend | 0x6 | true | 22404 | 916722 | 79788 | 51804 | [0x661c33ecb54b4a30461bea4b7621e06d57e837c974b244cfee274050bdea7058](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x661c33ecb54b4a30461bea4b7621e06d57e837c974b244cfee274050bdea7058) |
| pq-proof-bytes | negative | 0x6 | false |  |  | 76688 |  | `0x28abe07dac81ac1e988987b86a1f72b94c23635cce93a9a7e2e5ffa4ec254391` |
| pq-proof-other-msg | negative | 0x6 | false |  |  | 76688 |  | `0xc4647d40f2575c8f9febc3fc4043fc5b5eab531f4d64a64a9cd0e21f60a15d1b` |
| pq-wrong-key-data | negative | 0x6 | false |  |  | 76688 |  | `0x4e3b353555570a926335ac2ea50454bb915297b5a6197413356704cee9c5cf26` |
| pq-wrong-key-claim | negative | 0x6 | false |  |  | 76688 |  | `0x012d86b20c39656ba9b57c6ac2e4e7e4bf8059de8d5f0c032cd187a41c3bc756` |
| and-no-k1 | negative | 0x6 | false |  |  | 76688 |  | `0x003889e3b7d8a4ed5278c7f09686cd64ff6a7ee779d11ad5d0e8507d2bce9683` |
| and-wrong-k1 | negative | 0x6 | false |  |  | 79788 |  | `0x5df47b4dcc1ba48131330396f907c059e7cc6f91bd017b47a142c4cf52e795f1` |
| and-wrong-pq-key | negative | 0x6 | false |  |  | 79788 |  | `0x45b6c2d38fbb9906c49d603f8e9596c1df932991a22b12bbd2ecbfa6f2b28fa4` |
| and-prefix-octet-01 | negative | 0x6 | false |  |  | 76688 |  | `0xd3db243acbcfe24097ef9530f8975a6a05f3548e9cc9da5572956e6ade596885` |
| pq-prefix-octet-02 | first-spend | 0x6 | true | 22487 | 854770 | 76688 | 48628 | [0x0a39e39fa11648b7b179ca1539e7a52eb60737facac60c6dd846a1ac188f0b1d](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x0a39e39fa11648b7b179ca1539e7a52eb60737facac60c6dd846a1ac188f0b1d) |
| pq-replay-proof-old-msg | negative | 0x6 | false |  |  | 60400 |  | `0x36065b95fbf06e14c0e76a6c95ebc986971702741f97c86f009f5a335b7ec588` |
| pq-replay-proof-canonical | negative | 0x6 | false |  |  | 60400 |  | `0x00bed630ddcdb1002c76e57b25f616163036f45dc1bd2a78d912c2c5755993aa` |
| and-replay-proofs-old-msg | negative | 0x6 | false |  |  | 63500 |  | `0x8a847c06a2013117a8e13f788dc81245c665f49340b0c8fc9d20df864873b50a` |
| paymaster | top-up | 0x2 | true | 22503 | 21073 |  |  | [0x65f0886264f55c03977690b81257f23e3a372d403b58bc10035f23e21fccc631](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x65f0886264f55c03977690b81257f23e3a372d403b58bc10035f23e21fccc631) |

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

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| ctl-pq | 112554 | 418720 | 854770 | 854770 |
| ctl-and | 115473 | 431712 | 916722 | 916722 |
| pq-proof-bytes | 112566 | 418720 | 854770 | 0 |
| pq-proof-other-msg | 112950 | 418720 | 854770 | 0 |
| pq-wrong-key-data | 112566 | 418720 | 854770 | 0 |
| pq-wrong-key-claim | 112542 | 418720 | 854770 | 0 |
| and-no-k1 | 113462 | 421344 | 906354 | 0 |
| and-wrong-k1 | 115473 | 431712 | 916722 | 0 |
| and-wrong-pq-key | 115473 | 431712 | 916722 | 0 |
| and-prefix-octet-01 | 113210 | 421344 | 906354 | 0 |
| pq-prefix-octet-02 | 112806 | 418720 | 854770 | 854770 |
| pq-replay-proof-old-msg | 108463 | 399136 | 399136 | 0 |
| pq-replay-proof-canonical | 108079 | 399136 | 399136 | 0 |
| and-replay-proofs-old-msg | 110858 | 409504 | 409504 | 0 |

## Send answers of transactions that were not included

- pq-proof-bytes negative `0x28abe07dac81ac1e988987b86a1f72b94c23635cce93a9a7e2e5ffa4ec254391`: not included within 1m30s. Raw answer in `rpc/pq-proof-bytes-negative.send.json`.
- pq-proof-other-msg negative `0xc4647d40f2575c8f9febc3fc4043fc5b5eab531f4d64a64a9cd0e21f60a15d1b`: not included within 1m30s. Raw answer in `rpc/pq-proof-other-msg-negative.send.json`.
- pq-wrong-key-data negative `0x4e3b353555570a926335ac2ea50454bb915297b5a6197413356704cee9c5cf26`: not included within 1m30s. Raw answer in `rpc/pq-wrong-key-data-negative.send.json`.
- pq-wrong-key-claim negative `0x012d86b20c39656ba9b57c6ac2e4e7e4bf8059de8d5f0c032cd187a41c3bc756`: not included within 1m30s. Raw answer in `rpc/pq-wrong-key-claim-negative.send.json`.
- and-no-k1 negative `0x003889e3b7d8a4ed5278c7f09686cd64ff6a7ee779d11ad5d0e8507d2bce9683`: not included within 1m30s. Raw answer in `rpc/and-no-k1-negative.send.json`.
- and-wrong-k1 negative `0x5df47b4dcc1ba48131330396f907c059e7cc6f91bd017b47a142c4cf52e795f1`: not included within 1m30s. Raw answer in `rpc/and-wrong-k1-negative.send.json`.
- and-wrong-pq-key negative `0x45b6c2d38fbb9906c49d603f8e9596c1df932991a22b12bbd2ecbfa6f2b28fa4`: not included within 1m30s. Raw answer in `rpc/and-wrong-pq-key-negative.send.json`.
- and-prefix-octet-01 negative `0xd3db243acbcfe24097ef9530f8975a6a05f3548e9cc9da5572956e6ade596885`: not included within 1m30s. Raw answer in `rpc/and-prefix-octet-01-negative.send.json`.
- pq-replay-proof-old-msg negative `0x36065b95fbf06e14c0e76a6c95ebc986971702741f97c86f009f5a335b7ec588`: not included within 45s. Raw answer in `rpc/pq-replay-proof-old-msg-negative.send.json`.
- pq-replay-proof-canonical negative `0x00bed630ddcdb1002c76e57b25f616163036f45dc1bd2a78d912c2c5755993aa`: not included within 45s. Raw answer in `rpc/pq-replay-proof-canonical-negative.send.json`.
- and-replay-proofs-old-msg negative `0x8a847c06a2013117a8e13f788dc81245c665f49340b0c8fc9d20df864873b50a`: not included within 45s. Raw answer in `rpc/and-replay-proofs-old-msg-negative.send.json`.

## Checks

- INFO funder holds 5945951110543952009 wei at the start; paymaster 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69 holds 294302215960115512 wei
- PASS ctl-pq: valid first spend [proof proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1
- PASS ctl-pq: code at the output equals the small MODE_PQ (165) runtime
- FAIL ctl-pq: output nonce 1 after the first spend
- PASS ctl-pq: receipt payer is the paymaster
- PASS ctl-and: valid first spend [proof proof-k1 proof-sponsor deploy only_verify pay user_op] included with all frame statuses 1
- PASS ctl-and: code at the output equals the small MODE_AND (197) runtime
- FAIL ctl-and: output nonce 1 after the first spend
- PASS ctl-and: receipt payer is the paymaster
- PASS pq-proof-bytes: the leanSPHINCS proof no longer verifies locally
- PASS pq-proof-bytes: not included (rpc error: "")
- PASS pq-proof-bytes: output nonce is still 0
- PASS pq-proof-bytes: output code unchanged (0 bytes)
- PASS pq-proof-other-msg: every proof verifies locally (the leanSPHINCS one for another message)
- PASS pq-proof-other-msg: not included (rpc error: "")
- PASS pq-proof-other-msg: output nonce is still 0
- PASS pq-proof-other-msg: output code unchanged (0 bytes)
- PASS pq-wrong-key-data: not included (rpc error: "")
- PASS pq-wrong-key-data: output nonce is still 0
- PASS pq-wrong-key-data: output code unchanged (0 bytes)
- PASS pq-wrong-key-claim: not included (rpc error: "")
- PASS pq-wrong-key-claim: output nonce is still 0
- PASS pq-wrong-key-claim: output code unchanged (0 bytes)
- PASS and-no-k1: not included (rpc error: "")
- PASS and-no-k1: output nonce is still 0
- PASS and-no-k1: output code unchanged (0 bytes)
- PASS and-wrong-k1: not included (rpc error: "")
- PASS and-wrong-k1: output nonce is still 0
- PASS and-wrong-k1: output code unchanged (0 bytes)
- PASS and-wrong-pq-key: not included (rpc error: "")
- PASS and-wrong-pq-key: output nonce is still 0
- PASS and-wrong-pq-key: output code unchanged (0 bytes)
- PASS and-prefix-octet-01: not included (rpc error: "")
- PASS and-prefix-octet-01: output nonce is still 0
- PASS and-prefix-octet-01: output code unchanged (0 bytes)
- PASS pq-prefix-octet-02: included with all frame statuses 1: the small MODE_PQ program does not read the mode octet
- PASS pq-prefix-octet-02: code at the output is the MODE_PQ runtime
- PASS pq-replay-raw: send answer "{\"jsonrpc\":\"2.0\",\"id\":1,\"error\":{\"data\":\"txErrorNonceTooSmall\",\"code\":-32603,\"message\":\"`eth_sendRawTransaction` raised an exception\"}}", output nonce still 1
- FAIL pq-replay-raw: output nonce still 1 after the resend
- PASS pq-replay-proof-old-msg: the old proof verifies for its explicit message (the old sig_hash)
- PASS pq-replay-proof-old-msg: not included (rpc error: "nonce too low: address 0x05ab0e37ff29dc7EAe33F5B81fa0914DA01F4860, tx: 1 state: 2")
- FAIL pq-replay-proof-old-msg: output nonce is still 1
- PASS pq-replay-proof-old-msg: output code unchanged (165 bytes)
- PASS pq-replay-proof-canonical: the old proof does not verify for the new sig_hash locally
- PASS pq-replay-proof-canonical: not included (rpc error: "`eth_sendRawTransaction` raised an exception")
- FAIL pq-replay-proof-canonical: output nonce is still 1
- PASS pq-replay-proof-canonical: output code unchanged (165 bytes)
- PASS and-replay-proofs-old-msg: both old proofs verify for their explicit message (the old sig_hash)
- PASS and-replay-proofs-old-msg: not included (rpc error: "Nonce for account too low")
- FAIL and-replay-proofs-old-msg: output nonce is still 1
- PASS and-replay-proofs-old-msg: output code unchanged (197 bytes)
- PASS paymaster holds 294302215960115512 wei at the end, at least the 294302215960115512 wei of the start
- INFO funder nonce latest = pending = 156 at the end
- INFO funder holds 5943303775525420664 wei at the end (2647335018531345 wei less than at the start)

## Outputs

- pq-proof-other-msg: 0xb457472d73B4DE11341f557a4B978f62e817C2C1
- and-wrong-k1: 0x622746B421c59964B91CE01011f6c4A8D9707dcc
- and-prefix-octet-01: 0x46C30132340c7D417a4aCF3E9a4F53764A6087C6
- pq-prefix-octet-02: 0xDcF949DeF9116Be971B1aDFd19CDd40a3e1D1a79
- ctl-and: 0x2FCb75daD9654697732F8ADCA102a8CBb8bE56E2
- pq-proof-bytes: 0x98C0806FF558007DC4117b8CA480aE07C624cD4F
- pq-wrong-key-data: 0x60c69BB2d332B400805B4687f548FFb2e795eA11
- pq-wrong-key-claim: 0xDaB7c8A748587e8282105abC25430B79788baEF7
- and-no-k1: 0x3EAA7a3692424F3a3091f29bc2Fbb323573b80B7
- and-wrong-pq-key: 0x730b893D1Cf1aeC135DDd4c3e4fb3EB56838F0EA
- paymaster: 0x912e15fdfdFBE4FA63c231D315d84489D57cAb69
- ctl-pq: 0x05ab0e37ff29dc7EAe33F5B81fa0914DA01F4860
