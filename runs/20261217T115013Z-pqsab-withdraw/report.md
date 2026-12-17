# PQSAB deploy frame measurement, run 20261217T115013Z

Chain 705632405 (devnet), RPC https://rpc.hegota-devnet-0.ethpandaops.io, client answering web3_clientVersion: erigon/3.10.0-dev-5b0d880c/linux-amd64/go1.27.5. Started 2026-12-17T11:50:13Z UTC.

Reference account (measurement build, not reviewed): init code 237 bytes, runtime code 226 bytes (53 immutable). keccak256(ACCOUNT_INITCODE_PREFIX) = 0xc0037922731a9050799ff10c8a2212eea06fe86620c6ed2a1be1954c92d19f28. Factory 0x4e59b44847b379578588920cA78FbF26c0B4956C. Fee cap 10000000000 wei, tip cap 1000000000 wei.

All numbers below are read from devnet receipts of this run. The top-level status of a frame transaction is not part of the EIP-8141 receipt, so success is judged by the frame statuses.

## Transactions

| case | step | type | included | block | gas used | prefix exec limit | prefix exec used | tx |
|---|---|---|---|---:|---:|---:|---:|---|
| paymaster | request-withdrawal | 0x2 | true | 21696 | 350236 |  |  | [0x945b9ca2ca9c795d975886842d42cb76d4c7f869dcd0fe3dd017c8ffadf7f580](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x945b9ca2ca9c795d975886842d42cb76d4c7f869dcd0fe3dd017c8ffadf7f580) |

## Frames

| case | frame | kind | mode | data bytes | status | execution used | execution limit | state used | state limit |
|---|---:|---|---|---:|---:|---:|---:|---:|---:|

## Frame transaction gas terms (computed from the transaction, EIP-8141 formulas)

| case | intrinsic | calldata floor | max gas | gas used |
|---|---:|---:|---:|---:|

## Send answers of transactions that were not included


## Checks

- INFO paymaster: withdrawal of 294302215960115512 wei to the funder requested, ready at unix 1797551424 (2026-12-17T23:50:24Z UTC); run `pqsab withdraw` after that
- INFO paymaster: executeWithdrawal now (eth_call without a sender) answers: rpc error 3: execution reverted

## Outputs

