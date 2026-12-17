# PQSAB deploy frame measurement, run 20261217T125345Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: besu/v26.12-develop-fb840c4/linux-x86_64/openjdk-java-25. Started 2026-12-17T12:53:46Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| setup | create-verify-sender | 0x2 | true | 22013 | 204600 |  |  | [0x0d64e4e76c438caf09c7537df6952a275ff6d47b5bd2121312296c17283e5120](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x0d64e4e76c438caf09c7537df6952a275ff6d47b5bd2121312296c17283e5120) |
| setup | deploy-probe-verify-eoa | 0x2 | true | 22014 | 317593 |  |  | [0xdb46b204049fd31fe9c2eeb95747e61dda24cc5034d438c341264aaa4565b503](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xdb46b204049fd31fe9c2eeb95747e61dda24cc5034d438c341264aaa4565b503) |
| setup | fund-probe-verify-eoa | 0x2 | true | 22015 | 30137 |  |  | [0x4123f5cb6051feda7ddb251bf95d6fda6a4e9ae762bfc9a73a9ae73ea19609c3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x4123f5cb6051feda7ddb251bf95d6fda6a4e9ae762bfc9a73a9ae73ea19609c3) |
| verify-eoa-expect-0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79 | frame-tx | 0x6 | false |  |  | 58100 |  | `0x7991b427a57d50a657843b3947b8ca42476d3c127baaf46624759b757f0ab635` |
| setup | withdraw-0xa53BDDeB | 0x2 | true | 22056 | 15137 |  |  | [0xba3caa9e52eb21bbe14505375d653b4ab91bcd808798a15f4bf2d98e53ab0766](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xba3caa9e52eb21bbe14505375d653b4ab91bcd808798a15f4bf2d98e53ab0766) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|
| verify-eoa-expect-0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79 | 0 | proof-k1 | PROOF | 129 |  |  | 3100 |  | 0 |
| verify-eoa-expect-0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79 | 1 | only_verify | VERIFY | 0 |  |  | 25000 |  | 0 |
| verify-eoa-expect-0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79 | 2 | pay-probe | VERIFY | 160 |  |  | 30000 |  | 0 |
| verify-eoa-expect-0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79 | 3 | user_op | SENDER | 0 |  |  | 10000 |  | 0 |

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|
| verify-eoa-expect-0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79 | 17468 | 36128 | 85568 | 0 |

## Send answers of transactions that were not included

- verify-eoa-expect-0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79 frame-tx `0x7991b427a57d50a657843b3947b8ca42476d3c127baaf46624759b757f0ab635`: not included within 8m0s. Raw answer in `rpc/verify-eoa-expect-0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79-frame-tx.send.json`.

## Checks

- PASS fixture 0x2554385808112ABf01a534a1071E360657C1Ca86 has the runtime code of vouch/out
- PASS account 0xDe8dB0133bE401A9B575BB749833537a72343E45 code is 0xef0101 || fixture (run6 account)
- INFO eth_call ecRecover (0x01) of the rejected account's signature, outside a frame transaction: "0x"
- PASS probe 0xa53BDDeB7bF23A393347817F93E6c47CD0E45C4a for verify-eoa has the expected runtime (71 bytes)
- INFO verify-eoa: expectation 0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79 accepted at send but not included; sender nonce latest 0 pending 1
- INFO verify-account: skipped, the verify sender has a pending transaction (nonce latest 0 pending 1)
- INFO default-then-verify: skipped, the verify sender has a pending transaction (nonce latest 0 pending 1)
- INFO verify sender 0xAc79F2fEe0440997a4262c8a01491E6121E3d99b nonce latest 0 pending 1
- PASS probe 0xa53BDDeB7bF23A393347817F93E6c47CD0E45C4a: balance 0 wei returned to the funder

## Outputs

- probe-verify-eoa: 0xa53BDDeB7bF23A393347817F93E6c47CD0E45C4a
- vouch-account: 0xDe8dB0133bE401A9B575BB749833537a72343E45
- vouch-fixture: 0x2554385808112ABf01a534a1071E360657C1Ca86
- verify-sender: 0xAc79F2fEe0440997a4262c8a01491E6121E3d99b
- verify-control-eoa: 0xAdd2B8E728d931A76CFdd151004bbd4D62d72a79
