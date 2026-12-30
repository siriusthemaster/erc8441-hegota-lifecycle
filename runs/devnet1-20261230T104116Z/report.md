# ERC-8441 stealth lifecycle on hegota-devnet-1

Live run on chain 702633016, 30 Dec 2026. Throwaway keys and faucet test ETH only. No mainnet, no push, no post.

One fresh ERC-8441 scheme 3 stealth address completed the lifecycle. The leanSPHINCS key was installed with native SET_KEY, not with the devnet-0 EIP-7702 + SETSELFDELEGATE migration.

## Result

all checks: PASS, with one nuance on the plain ECDSA probe.

| check | result |
|---|---|
| announcer and registry deployed by CREATE2, announcer runtime matches devnet-0 | yes |
| registry runtime differs from devnet-0 in 36 bytes, same length 3147; register and read-back still matched | noted |
| payment announced and scanned | 1 announcement, 1 match |
| derived stealth key controls the paid address | yes |
| SET_KEY receipt status | 0x1, all 4 frames 0x1 |
| code after SET_KEY | `0xef01010000000000000000000000000000000000008141` (23 bytes: `0xef0101 \|\| 0x8141`) |
| stored key | verifier `0x81a3`, length 40, public key equals the recipient-derived leanSPHINCS key |
| leanSPHINCS spend | status 0x1 |
| leanSPHINCS sweep to sink | status 0x1 |
| ECDSA proof frame after SET_KEY | rejected: `Frame transaction validation-prefix simulation failed: validation prefix frame 1 failed` |
| plain ECDSA transfer after SET_KEY | RPC returned hash `0xeb3a3e95275acc649195c65b2dbfc7d9b2871396749dbc908e632885714c0adc`, tx stayed without a block, receipt null, nonce stayed 3 |

The repository constant `DEFAULT_ACCOUNT_DELEGATION` is one zero byte too long (`0xef0101` plus 21 bytes). The chain wrote the 23-byte indicator. The runner now compares against the 23-byte form.

SET_KEY requires a proof of the sender's current key and a proof of the new key. For a fresh stealth EOA that means one secp256k1 proof and one leanSPHINCS proof in the same transaction.

## Transactions

| step | type | status | gas used | tx |
|---|---|---|---:|---|
| deploy announcer | 0x2 | 0x1 | 1,307,680 | [0xd5ee5e77](https://dora.hegota-devnet-1.ethpandaops.io/tx/0xd5ee5e770b418de8f7ecc25a4dac663bc086327c4866e8c44c80a4ff4e830cb0) |
| deploy registry | 0x2 | 0x1 | 5,078,870 | [0x3d2d2bf1](https://dora.hegota-devnet-1.ethpandaops.io/tx/0x3d2d2bf18b9408a2462534cffd2610830d624a866615cfbe1a0e68f829201cbe) |
| fund sender | 0x2 | 0x1 | 204,600 | [0x59cee6f0](https://dora.hegota-devnet-1.ethpandaops.io/tx/0x59cee6f00d777768b701d1d1bb8c2d7d5aab9574f7da6a28b23998375ca0cb89) |
| fund registrant | 0x2 | 0x1 | 204,600 | [0xa429a093](https://dora.hegota-devnet-1.ethpandaops.io/tx/0xa429a0933c9ec469912ed74e085d952d50260c9880c0fd3b8133fcb9b030f44b) |
| register | 0x2 | 0x1 | 4,563,521 | [0xb9fe5b79](https://dora.hegota-devnet-1.ethpandaops.io/tx/0xb9fe5b7959b6d2d92690bac9bfee540eeb5e835d9629d42e328dfdeae833ac69) |
| pay-0 | 0x2 | 0x1 | 204,600 | [0xa039308c](https://dora.hegota-devnet-1.ethpandaops.io/tx/0xa039308c849ce38e5960161d0948bc516e2d0129752eeccb80411c55e09270d8) |
| announce-0 | 0x2 | 0x1 | 105,368 | [0xce136156](https://dora.hegota-devnet-1.ethpandaops.io/tx/0xce136156bbb7a13c53f859a9d36e9eaeb6dc68a1a6a97aad5d866c81c9920f8b) |
| setkey-0 | 0x6 | 0x1 | 590,726 | [0x360bc21d](https://dora.hegota-devnet-1.ethpandaops.io/tx/0x360bc21df9d25a47e598b20af250dba942dc7de89cc825e637da470d6eddf8a7) |
| spend-0 | 0x6 | 0x1 | 531,472 | [0x072cd29f](https://dora.hegota-devnet-1.ethpandaops.io/tx/0x072cd29f4e40661ac33b7fca643991d3876b2b9d0914614aa6f3f1268bad68be) |
| sweep-0 | 0x6 | 0x1 | 347,936 | [0x535d5421](https://dora.hegota-devnet-1.ethpandaops.io/tx/0x535d5421eaa23bb4fdf34432c8b33caa523e8e1a9ee8f7997edeb3a475864f5f) |

Stealth address: `0x587B60DAab3538D6B97E017086BE4A54c983d302`
Sink: `0x2c9e5271B2496a7F6c70F07f373e58c52296B4AA`, final balance 0.19999728035759871 ETH.
Stealth address left 0.000001249498110352 ETH, the sweep cushion.

### Frame gas

setkey-0 frames: secp256k1 proof 3,100; leanSPHINCS proof 23,600; verify 100; SET_KEY 264,330 (execution 33,300 + state 231,030).

spend-0 frames: leanSPHINCS proof 23,600; verify 4,300; transfer 186,600 (execution 3,000 + state 183,600, new sink).

sweep-0 frames: leanSPHINCS proof 23,600; verify 4,300; transfer 3,000 (sink already exists).

## Comparison with devnet-0 run 20261214T190033Z

| step | devnet-0 | devnet-1 |
|---|---:|---:|
| register | 539,007 | 4,563,521 |
| pay | 204,600 | 204,600 |
| announce | 105,368 | 105,368 |
| install PQ control | 178,040 (type 0x4, EIP-7702 + SETSELFDELEGATE) | 590,726 (type 0x6, native SET_KEY, both proofs) |
| leanSPHINCS spend | 385,184 | 531,472 (includes sink creation state gas 183,600) |
| leanSPHINCS sweep | 568,976 | 347,936 (sink already exists) |

Pay and announce are unchanged. Registration gas is much higher on this devnet-1 receipt; the cause was not isolated. The first lean spend on devnet-1 created the sink, so it is not the same state change as a spend to an existing account. The sweep, which pays an existing sink, is the closer leanSPHINCS transfer comparison: 347,936 against the devnet-0 spend of 385,184.

## How to run again

Working tree: `/tmp/devnet1`. Funder key is the throwaway key already in `.secrets/funder.key`. Do not use real keystores.

```
cd /tmp/devnet1
cd vendor-src/spamoor && go build -o ../../bin/devnet1frames ./cmd/devnet1frames && cd ../..
RPC_URL=https://rpc.hegota-devnet-1.ethpandaops.io CHAIN_ID=702633016 N=1 node src/devnet1-lifecycle.ts status
RPC_URL=https://rpc.hegota-devnet-1.ethpandaops.io CHAIN_ID=702633016 N=1 node src/devnet1-lifecycle.ts run
```

The first live sweep attempt failed because `balance - maxFee` was 512,010,752 wei short of the node's reservation. The runner now keeps a 0.000001 ETH cushion. The successful sweep was sent by `src/finish-devnet1.ts` after that failure.

## Draft reply from @SiriusTheMaster

```
measured erc-8441 stealth on hegota-devnet-1 with native set_key.

set_key on a funded stealth address took 590,726 gas and needed both proofs: the current ecdsa key and the new leanSPHINCS key. after that the code was 0xef0101 || 0x8141, the stored key matched the recipient-derived public key, and the next spend used only the leanSPHINCS proof.

an ecdsa proof frame was then rejected in validation. a plain ecdsa transfer got a hash back from the rpc, but it was never included and the nonce did not move.

https://dora.hegota-devnet-1.ethpandaops.io/tx/0x360bc21df9d25a47e598b20af250dba942dc7de89cc825e637da470d6eddf8a7
```
