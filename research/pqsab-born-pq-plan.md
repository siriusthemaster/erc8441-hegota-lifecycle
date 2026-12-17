# Stealth output born as a PQ account: measurement plan and first devnet run

Status: plan plus one devnet run, 17 December 2026. Author: Sirius (@siriusthemaster).

Every number below carries one of three labels:

- **devnet**: read from a receipt on hegota-devnet-0 (chain id 705632405), with the tx hash or the run folder that holds it.
- **PAPER**: computed, with the formula shown.
- **not measured yet**.

Nothing here is a mainnet number.

## 1. Question

The draft ERC "PQ Stealth Account Bootstrap" (Ethereum Magicians topic 30803) already gives the recipient an output that has no secp256k1 spending path: a `CREATE2` address under the EIP-7997 factory whose init code commits to `key_id = keccak256(verifier || claim_key)`. The account is deployed by the recipient inside the first EIP-8141 frame transaction that spends the output, and the draft says the sender MUST NOT deploy it.

"Born as a PQ account" asks how far this can be pushed: can the one-time stealth address be a deployed PQ only account from the block in which it is paid, and what does each way of getting there cost, and who pays.

This repo's main run (`./run.sh`) is the other end: the output starts as a secp256k1 EOA (ERC-8441 scheme 3), is migrated with EIP-7851, and only then spends with leanSPHINCS. That path needs one ECDSA signature by the one-time key.

## 2. Variants

| id | how the output becomes a PQ account | ECDSA by the one-time key | who pays the account state gas | devnet today |
|---|---|---|---|---|
| E0 | EOA, migrated with EIP-7851, then leanSPHINCS spend (main run) | yes, the migration | recipient | yes, measured 15 Dec |
| B0 | counterfactual, recipient deploys in the first spend (`deploy` frame), the draft as written | never | sender pays the new account (transfer), recipient pays the code | yes, measured 16 Dec and in this run |
| B1 | sender deploys and funds in one call: a type 2 tx to the factory with `salt \|\| initcode` and the payment as value | never | sender pays both | yes, measured in this run |
| B1-M6 | a party that knows the salt deploys first, the output is funded or was funded before (run M6) | never | the deploying party | yes, measured 16 Dec |
| B2 | the sender is itself a PQ account and pays with a frame tx whose `SENDER` frame calls the factory with value (PQ to PQ, no ECDSA anywhere) | never | sender | yes, measured 17 Dec (`./run.sh pqsab-b2`, see below) |
| B3 | B1 or B2 plus the ERC-8441 announcement in the same transaction | never | sender | B2 plus announcement measured 17 Dec (`./run.sh pqsab-b3`, section 4c) |
| B4 | the address is derived from a per-output PQ key, so `key_id` does not link outputs | never | either | not possible today: needs a PQ public key derivation or key blinding the payer can compute without being able to sign; none is known for leanSPHINCS, FIPS 204 or FIPS 205 |

B1 is the reading of "born as a PQ account" that the devnet supports with the existing tool plus one command: the EIP-7997 factory passes `CALLVALUE` to `CREATE2` (devnet code at `0x4e59b44847b379578588920cA78FbF26c0B4956C` contains `34 f5`), and the account constructor does not reject value. So one call deploys the account and funds it, and the output is never an EOA and never counterfactual.

### Trade-off that the measurement does not change

In B1 (and B1-M6, B2, B3) the account code, and with it `key_id`, is on chain while the output is unspent. In the draft, `claim_key` and `verifier` are part of the registered meta-address, so `key_id` is computable from it. A deployed output is therefore linkable to the recipient's meta-address before it is spent, while a B0 output becomes linkable only at its first spend. This is why the draft forbids the sender to deploy. B1 trades that for a cheaper first spend; B4 would remove it and is not available.

## 3. What to measure

Per variant:

1. **Sender cost**: `gasUsed` of the payment transaction(s), including deploy if the sender deploys.
2. **Recipient first spend**: `gasUsed`, and per frame execution and state gas (`proof`, `deploy` if present, `verify`, `user_op`).
3. **State gas**: the split between new account (120 bytes) and code (226 bytes for the measurement build), checked against EIP-8037 arithmetic: 1,530 per byte.
4. **Validation prefix**: execution limit and execution used, against the 100,000 public RPC limit measured on 16 Dec.
5. **Who pays**: the receipt's payer per transaction.
6. **Total**: sender plus recipient, against B0.
7. **Failure modes**: payment to a wrong `salt` (funds go to an address whose code the recipient cannot match), deploy reverting at the factory (output not funded, value returned), spend with the wrong nonce after a deploy (nonce of a deployed account is 1), payment when the account already exists (factory `CREATE2` fails, the value must not be lost).

Method: `cmd/pqsab` of the spamoor patch, same account build as the 16 Dec runs, fresh throwaway leanSPHINCS keys per output, one throwaway devnet funder key as the sender. Receipts, signed transactions and RPC answers are stored per run.

## 4. Run of 17 December: B0 control and B1, devnet

Command: `./run.sh pqsab-born-pq` (`pqsab run4`). Run folder `runs/20261217T105630Z-pqsab-born-pq`, blocks 21427 to 21437, all checks PASS. Each output was paid 0.05 ETH devnet and swept back to the funder in its first spend.

| case | step | gas used | block | tx |
|---|---|---:|---:|---|
| b0-control | plain transfer to the counterfactual address | 204,600 | 21427 | `0x5c3fbaf6eb122def3787b6c343295a1bb3b1a5d53ae47b5f0bc37cbcbd1320e7` |
| b0-control | first spend: `proof`, `deploy`, `self_verify`, `user_op` | 757,716 | 21428 | `0x720eff1d6da20c34c322410a0fe39e1c4ca2910fc42df257ac9b9b503d90e28a` |
| b1-1 | pay born PQ: factory call with value | 566,706 | 21429 | `0xdb81e373980553b2c20488b87991047c8f089577b3bdd58c50d41ad35599f541` |
| b1-1 | first spend: `proof`, `self_verify`, `user_op` | 392,288 | 21431 | `0x9db880c41a6ef00a8957c96be69dff205fe863db62e1c2e478ed1ab216e3691e` |
| b1-2 | pay born PQ | 566,706 | 21432 | `0x7307ff3523860bde1875356fa1214a14fe3e6c22dbbe09bb768362fdafe79da8` |
| b1-2 | first spend | 392,288 | 21434 | `0x7b87e19a870b9352e380c120aa6e7967ff3edcd89ec7c6b51a03fe4ed58a2ffc` |
| b1-3 | pay born PQ | 566,718 | 21435 | `0x9221bcfead280140c688d1c00d108e4a1debe0bbb63b74fd2826296ef38b0b8d` |
| b1-3 | first spend | 392,288 | 21437 | `0x35b17aa8b12b6df128c78d8dc50afb88df29d5d75b6b101eaddee5915559d859` |

Frames of the B1 first spend, the same in all three, every status 1 (devnet):

| frame | execution used / limit | state used |
|---|---:|---:|
| `proof` (leanSPHINCS) | 21,300 / 21,300 | 0 |
| `self_verify` | 389 / 6,000 | 0 |
| `user_op` (one ETH transfer) | 12,295 / 60,000 | 0 |

Validation prefix: limit 27,300, used 21,689 (devnet).

After each B1 payment the tool checked that the output held exactly the 0.05 ETH value, that its code equals the expected runtime code, and that its nonce is 1 (devnet, PASS in `report.md`).

### Comparison

| | sender | recipient | total | source |
|---|---:|---:|---:|---|
| B0 (draft as written) | 204,600 | 757,716 | 962,316 | devnet, this run |
| B1 (born PQ at payment) | 566,706 | 392,288 | 958,994 | devnet, this run |
| difference B1 minus B0 | +362,106 | -365,428 | -3,322 | PAPER, from the two rows |
| E0 (EOA, migrated) | 204,600 | 178,040 + 385,184 = 563,224 | 767,824 | PAPER sum of devnet numbers from the 15 Dec run in README |

- B1 moves the account cost from the recipient to the sender almost one to one. The total is 3,322 gas lower than B0 in this run.
- The B1 first spend is the same transaction shape and the same 392,288 gas as the spend after a third party deploy (M6, 16 Dec).
- E0 is cheaper in gas because the migrated EOA template is small and the payment already paid for the account, but it needs one ECDSA signature by the one-time key, which reveals the one-time public key. B0 and B1 never sign with it.
- The announcement (105,368 devnet, 15 Dec) is outside all rows; it is the same in every variant except B3.

### State gas (PAPER)

- New account plus code: 120 x 1,530 + 226 x 1,530 = 183,600 + 345,780 = 529,380.
- The B1 payment receipt gives one `gasUsed` (566,706) with no split into execution and state, so 566,706 - 529,380 = 37,326 is the rest of the transaction only if all of the 529,380 is charged, which the receipt cannot show.
- The third party deploy of an empty output without value (M6, 16 Dec) used 560,718. B1 with value used 5,988 more. The B1 receipt carries two ETH transfer logs (funder to factory, factory to account, emitted by `0xffff...fffe`) that the zero value deploy does not have; at 375 + 3 x 375 + 32 x 8 = 1,756 gas per log that would be 3,512 (PAPER, NEOVERENÉ). The other 2,476 are not explained.
- b1-3 used 12 gas more than b1-1 and b1-2. One more zero byte in the random salt would explain it (16 against 4 gas per calldata byte), not checked (NEOVERENÉ).

## 4b. Run of 17 December: B2, PQ account pays PQ account, devnet

Command `./run.sh pqsab-b2` (`pqsab run5`), run folder `runs/20261217T112553Z-pqsab-b2`, blocks 21574 to 21591, all checks PASS. The sender is a PQSAB account (created beforehand by the funder EOA with a B1 call, the only ECDSA step); it pays each output with a frame transaction whose `user_op` batch holds `factory, 0.05 ETH, salt || initcode`. No secp256k1 proof in the payment or in the recipient's spend.

| variant | sender | recipient | total | source |
|---|---:|---:|---:|---|
| B0 | 204,600 | 757,716 | 962,316 | devnet, `0x75cc3006...`, `0xbb793b04...` |
| B1 | 566,718 | 392,288 | 959,006 | devnet, `0x23279d4b...`, `0x1cbeecb0...` |
| B2 | 939,268 | 392,288 | 1,331,556 | devnet, three of three, e.g. `0x7cf8ed41d5f0a0cd49de7bbd8f21ef53c5da94e5e03d511405084bef88071f34`, `0x41eb3a20f7f7a96d5084b634362547d4e9ca1585121ec3b13e83cb934f5e1762` |

Gas per frame of the B2 payment: `proof` 21,300, `self_verify` 389, `user_op` 24,659 execution and 529,380 state (devnet). The payment pays the calldata floor 409,888 plus the 529,380 state gas (PAPER sum, equal to the receipt): B2 costs 372,550 more than B1, all on the sender side, which is the floor of the PQ signature, not the deploy. Full tables in `research/pqsab-devnet.md`, section 11.

## 4c. Run of 17 December: B3, B2 payment plus the announcement in one batch, devnet

Command `./run.sh pqsab-b3` (`pqsab run8`), run folder `runs/20261217T122730Z-pqsab-b3`, blocks 21882 to 21896, 26 PASS, 0 FAIL. The B2 sender's `user_op` batch holds two entries: `factory, 0.05 ETH, salt || initcode` and `announcer, 0, announce(3, output, ephemeralPubKey, metadata)` with a 1,121 byte key field (random bytes, the length of the 15 Dec scheme 3 announcement) and 57 byte metadata. Each payment's `user_op` receipt holds the `Announcement` event.

| variant | sender | recipient | total | source |
|---|---:|---:|---:|---|
| B2 (control, same run) | 939,268 | 392,288 | 1,331,556 | devnet, `0x6c066827d626fe7669ad2fcaeffe29adcde2ecc492dc0557998a771a66e1587d` |
| B3 | 1,035,012 | 392,288 | 1,427,300 | devnet, three of three, e.g. `0x44d88a5468b50db12868a8a75966918282565ce2aaa00d0fd6a1de13de64746f`, `0xafeb51be3e321404fd3ec8cf6b5d7b604199e4142a5144ca9b0072fb7901ce53` |

B3 minus B2 is +95,744 gas, which is the floor price of the 1,496 extra batch bytes (x 64); the announcer's 20,814 execution gas stays under the floor (PAPER). B1 plus announcement from an EOA sender was not run. Full table in `research/pqsab-devnet.md`, section 14.

## 4d. Run of 17 December: ECDSA free chain, devnet

Command `./run.sh pqsab-pq-chain` (`pqsab run9`), run folder `runs/20261217T123504Z-pqsab-pq-chain`, 40 PASS, 0 FAIL. A root PQ account (one B1 setup call by the funder EOA) creates three hop accounts with B2 payments; each hop pays a fresh output with a B2 payment. Hop payment 939,268 and output first spend 392,288 in three of three (devnet, e.g. `0x5b206f143aa0358768d62338293fedac4ce768ed3eaefe1f8a8d90c28de4e527`, `0xefcb3ef9c789c494d7689853facc8d245f5eb9b5bf5a2c441a651e5f4f822b47`), equal to B2 with an EOA-created sender. Details in `research/pqsab-devnet.md`, section 15.

## 5. Not measured yet

- B1 plus announcement from an ECDSA sender in one transaction (B3 was measured with the B2 sender only, section 4c). Scanning a born-PQ output from a scheme 3 announcement.
- Sponsored first spend after B1 (basic sponsored prefix, no `deploy` frame).
- Failure modes of section 3, item 7: wrong salt, payment to an existing account through the factory, wrong nonce after deploy.
- `MODE_AND` under B1.
- Any account build other than the 226 byte measurement build, any network other than hegota-devnet-0.

## 6. Limits

- One run, three B1 repeats and one B0 control, about two minutes on one day. The devnet pins EIP-8141 at EIPs commit `2a8d5a46`.
- The B0 control's `deploy` frame receipt again reports 361,090 (execution and state together) as on 16 Dec run 1, because the public RPC is load balanced over several clients; the transaction `gasUsed` (757,716) is the same as on 16 Dec.
- The sender is the funder EOA of the tool, so B1 here is "ECDSA sender, PQ only recipient". Only B2 removes ECDSA from both sides; it is measured in section 4b.
- The account is a measurement build that has not been reviewed.
