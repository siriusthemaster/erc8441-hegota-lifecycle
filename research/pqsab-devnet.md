# PQ Stealth Account Bootstrap first spend on hegota-devnet-0: data pack

Status: data pack for discussion, 16 December 2026. Every number below is a devnet number, read from a receipt on hegota-devnet-0 (chain id 705632405). Nothing here is a mainnet number and nothing here is post-quantum spending on mainnet.

## 1. What was measured

The draft ERC "PQ Stealth Account Bootstrap" makes a stealth output a `CREATE2` address under the EIP-7997 factory `0x4e59b44847b379578588920cA78FbF26c0B4956C`. The recipient deploys the account inside the first EIP-8141 frame transaction that spends the output. The question was what the deploy step costs and whether the validation prefix that contains it fits the node limits.

Layouts sent:

| layout | frames |
|---|---|
| self paid, `MODE_PQ` | `proof` (leanSPHINCS), `deploy`, `self_verify`, `user_op` |
| self paid, `MODE_AND` | `proof` (leanSPHINCS), `proof` (secp256k1), `deploy`, `self_verify`, `user_op` |
| sponsored | `proof`, `proof` of the sponsor (secp256k1), `deploy`, `only_verify`, `pay`, `user_op` |
| sponsored, `MODE_AND` | as sponsored, with the second `proof` of the account |
| after a third party deploy (M6), `MODE_PQ` | `proof` (leanSPHINCS), `self_verify`, `user_op` |

## 2. Method

- Tool: `cmd/pqsab` in the spamoor patch of this repo (`spamoor/spamoor-e6bc9fb.patch`, spamoor pinned at `e6bc9fb`). It builds and signs the frame transactions, sends them through the public RPC `https://rpc.hegota-devnet-0.ethpandaops.io`, waits for inclusion, and stores the signed transaction, the raw RPC answer and the receipt of every send.
- Keys: fresh throwaway keys per run, plus one throwaway funder key that holds devnet ETH from the faucet.
- Account: `cmd/pqsab/account.geas`, 226 bytes of runtime code (173 code, 53 immutable: `key_id`, `mode`, `ec_addr`).
- A number counts as measured only if it is in a stored receipt. A send counts as "not included" if no receipt came within the wait (45 s in the deploy frame runs, 90 s in the `MODE_AND` negative case).
- State gas is checked against EIP-8037 arithmetic: 1,530 per byte, a new account counted as 120 bytes.

### Commands

```
./run.sh pqsab-keys            # prints the throwaway funder address; fund it from the devnet faucet
./run.sh pqsab                 # deploy frame and validation prefix cases, writes runs/<id>-pqsab/
./run.sh pqsab-and-sponsored   # MODE_AND and sponsored cases, writes runs/<id>-pqsab-and-sponsored/
./run.sh pqsab-third-party     # spend after a third party deploy (M6), writes runs/<id>-pqsab-third-party/
./run.sh pqsab-b2              # PQ account pays PQ account (B2) with B0 and B1 controls, writes runs/<id>-pqsab-b2/
./run.sh pqsab-b3              # B2 payment plus the ERC-5564 announcement in the same batch (B3), writes runs/<id>-pqsab-b3/
./run.sh pqsab-pq-chain        # ECDSA free chain: a PQ account paid by a PQ account pays an output (B2), writes runs/<id>-pqsab-pq-chain/
./run.sh pqsab-repeat          # repeats of the cases with fewer than three outputs, writes runs/<id>-pqsab-repeat/
./run.sh pqsab-small-sizes     # sizes of the small account builds (local, no key, no network)
./run.sh pqsab-small           # devnet check of the small builds, writes runs/<id>-pqsab-small/
./run.sh pqsab-small-negative  # negative cases of the small builds (sponsored), writes runs/<id>-pqsab-small-negative/
./run.sh pqsab-small-replay    # replay cases of the small builds (self paid, with controls), writes runs/<id>-pqsab-small-replay/
./run.sh pqsab-sponsor-reimburse  # draft test case 3, sponsored token-only first spend with reimbursement
./run.sh pqsab-withdraw        # request the paymaster withdrawal, or execute it after the 12 hour delay
./run.sh vouch-verify-default  # EIP-8151 TSTORE vouch read from DEFAULT frames and a VERIFY (pay) frame, writes runs/<id>-vouch-verify-default/
./run.sh warm-split            # split of the 5,800 gas warm access saving of section 12, writes runs/<id>-warm-split/
./run.sh vouch-frames          # EIP-8151 TSTORE vouch across frames of a frame transaction, writes runs/<id>-vouch-frames/
```

Each run folder holds `report.md`, `report.json`, `receipts/`, `txs/` (signed transactions) and `rpc/` (raw answers).

## 3. Runs

| run folder | command | started (UTC) | blocks | tool checks |
|---|---|---|---|---|
| `runs/20261216T183236Z-pqsab` | `./run.sh pqsab` | 18:32:36 | 16525 to 16540 | 10 PASS, 0 FAIL |
| `runs/20261216T204134Z-pqsab` | `./run.sh pqsab` (re-run) | 20:41:35 | 17169 to 17186 | 10 PASS, 0 FAIL |
| `runs/20261216T184121Z-pqsab-and-sponsored` | `./run.sh pqsab-and-sponsored` | 18:41:21 | 16568 to 16614 | 24 PASS, 0 FAIL |
| `runs/20261216T211158Z-pqsab-third-party` | `./run.sh pqsab-third-party` (M6) | 21:11:59 | 17319 to 17338 | 14 PASS, 0 FAIL |
| `runs/20261217T112553Z-pqsab-b2` | `./run.sh pqsab-b2` (B2, 17 Dec) | 11:25:53 | 21574 to 21591 | 24 PASS, 0 FAIL |
| `runs/20261217T113317Z-vouch-frames` | `./run.sh vouch-frames` (17 Dec) | 11:33:17 | 21611 to 21617 | 10 PASS, 0 FAIL |
| `runs/20261217T113910Z-pqsab-sponsor-reimburse` | `./run.sh pqsab-sponsor-reimburse` (17 Dec) | 11:39:10 | 21641 to 21682 | 18 PASS, 0 FAIL; stopped at the last step (withdrawal request out of gas) |
| `runs/20261217T122730Z-pqsab-b3` | `./run.sh pqsab-b3` (B3, 17 Dec) | 12:27:30 | 21882 to 21896 | 26 PASS, 0 FAIL |
| `runs/20261217T123504Z-pqsab-pq-chain` | `./run.sh pqsab-pq-chain` (17 Dec) | 12:35:04 | 21920 to 21942 | 40 PASS, 0 FAIL |
| `runs/20261217T124431Z-vouch-verify-default` | `./run.sh vouch-verify-default` (17 Dec) | 12:44:31 | 21967 to 22001 | 16 PASS, 2 FAIL (the two VERIFY sends, not included) |
| `runs/20261217T125345Z-vouch-verify-default` | `VERIFY_ONLY=1 ./run.sh vouch-verify-default` (17 Dec) | 12:53:45 | 22013 to 22056 | 4 PASS, 0 FAIL; VERIFY send not included |
| `runs/20261217T130428Z-vouch-verify-default` | `VERIFY_ONLY=1 VERIFY_WAIT_S=180 ./run.sh vouch-verify-default` (17 Dec) | 13:04:28 | 22067 to 22123 | 8 PASS, 0 FAIL; VERIFY sends not included |
| `runs/20261217T132016Z-warm-split` | `./run.sh warm-split` (17 Dec) | 13:20:16 | 22146 to 22161 | 33 PASS, 0 FAIL |
| `runs/20261217T133032Z-pqsab-repeat` | `FEE_CAP_WEI=2000000000 ./run.sh pqsab-repeat` (17 Dec) | 13:30:32 | 22198 to 22263 | 45 PASS, 0 FAIL |
| `runs/20261217T134740Z-pqsab-small` | `FEE_CAP_WEI=2000000000 ./run.sh pqsab-small` (17 Dec) | 13:47:40 | 22282 to 22300 | 19 PASS, 0 FAIL |
| `runs/20261217T141133Z-pqsab-small-negative` | `FEE_CAP_WEI=2000000000 ./run.sh pqsab-small-negative` (17 Dec) | 14:11:33 | 22403 to 22503 | 45 PASS, 6 FAIL (replay rows sent with nonce 1, section 21) |
| `runs/20261217T143320Z-pqsab-small-negative` | `FEE_CAP_WEI=2000000000 ./run.sh pqsab-small-negative` (17 Dec) | 14:33:20 | 22513 to 22622 | 50 PASS, 4 FAIL (sponsored second spend controls not accepted, section 21) |
| `runs/20261217T174630Z-pqsab-small-replay` | `FEE_CAP_WEI=2000000000 ./run.sh pqsab-small-replay` (17 Dec) | 17:46:30 | 23474 to 23503 | 20 PASS, 0 FAIL |
| `runs/20261217T135349Z-warm-split` | `./run.sh warm-split` (rerun of 13:20:16, 17 Dec) | 13:53:49 | 22313 to 22328 | 33 PASS, 0 FAIL |
| `runs/20261217T115013Z-pqsab-withdraw` | `./run.sh pqsab-withdraw` (17 Dec) | 11:50:13 | 21696 | withdrawal requested |

`runs/20261217T113255Z-vouch-frames` stopped at its first step: the fixture deploy ran out of gas with a 3,000,000 limit (its 3,359 bytes of code need about 5.1M state gas), tx `0x93b10e9d88ee7dc075d43b7d465341038dd65033f97c9c44b507c3934b32afee`, status 0. It is kept and not used.

An earlier run, `runs/20261216T182949Z-pqsab`, stopped at the 300,000 case on a fee pricing bug in the tool. It is kept in the repo and is not used in the tables.

## 4. Deploy frame (devnet)

The deploy frame is a `DEFAULT` frame that calls the factory with `salt || initcode` (269 bytes of frame data).

| case | execution gas | state gas | run 1 tx | run 2 tx |
|---|---:|---:|---|---|
| output holds no ETH | 15,310 | 529,380 | `0x12963a26ece30cd8199c15a19aeeef8f254eaabc060212b29a14a971e0526457` | `0x4a57b27c8dbd49870d021e747792c8b79230c383b066621ec8580ee0827cd8e8` |
| output already holds ETH (the first spend) | 15,310 | 345,780 | `0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396` | `0x885fc85038ac3853ea061f113b0fa26bed5c508923ee519a254e39c0e1802873` |

Both runs give the same numbers. 345,780 is 226 code bytes x 1,530. 529,380 adds the new account charge, 120 x 1,530 = 183,600. An output that already holds ETH exists as an account, so the first spend pays for the code only.

## 5. First spend, self paid, `MODE_PQ` (devnet)

| frame | execution gas used | state gas used |
|---|---:|---:|
| `proof` (leanSPHINCS) | 21,300 | 0 |
| `deploy` | 15,310 | 345,780 |
| `self_verify` | 389 | 0 |
| `user_op` (one ETH transfer) | 12,295 | 0 |
| whole transaction, `gasUsed` | 757,716 | |

Same in both runs. The validation prefix (`proof`, `deploy`, `self_verify`) used 36,999 execution gas.

## 6. Validation prefix against the limits (devnet)

The same first spend, with the execution limits of the prefix padded to a fixed sum.

| prefix execution limit | run 1 | run 2 |
|---:|---|---|
| 43,588 | included, block 16527, `0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396` | included, block 17173, `0x885fc85038ac3853ea061f113b0fa26bed5c508923ee519a254e39c0e1802873` |
| 100,000 | included, block 16529, `0x436038bf826c867dfd4fe1666e1dd3c729fb79f65abbe23e21b1eaacd3cb79ed` | included, block 17175, `0x528829fb7f25e9d690d6cf4361fb90e4377101177ada8af7f2bc87eedb9db7ab` |
| 100,001 | RPC error, not included in 45 s | RPC error, not included in 45 s |
| 300,000 | RPC error, not included in 45 s | RPC error, not included in 45 s |
| 300,001 | RPC error, not included in 45 s | RPC error, not included in 45 s |

Top level error message of the public RPC answer (`error.message` in `rpc/cap-<limit>-first-spend.send.json`):

| limit | run 1 | run 2 |
|---:|---|---|
| 100,001 | "frame transaction validation prefix exceeds the node verification budget" | "INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit" |
| 300,000 | "`eth_sendRawTransaction` raised an exception" | "INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit" |
| 300,001 | "INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit" | "frame validation prefix exceeds gas limit" |

The outcome is the same in both runs. The text differs because the public RPC forwards a send to several clients and returns one of their answers; the stored answers also list the errors of the other upstreams.

## 7. `MODE_AND` and the sponsored layout (devnet, one run)

Run `runs/20261216T184121Z-pqsab-and-sponsored`. The paymaster is one instance of the EIP-8141 reference `CanonicalPaymaster.sol` with its pay helper `CanonicalPaymasterPay.yul` (EIPs commit `2a8d5a46`, solc 0.8.30, optimizer 200 runs, no metadata), deployed by the run: helper `0x7F4cf5305f29cF8c501cD54CC641d369b0948415`, paymaster `0x912e15fdfdFBE4FA63c231D315d84489D57cAb69`.

| case | output held | included | tx gas used | prefix execution used / limit | deploy state gas | tx |
|---|---:|---|---:|---:|---:|---|
| `MODE_AND`, self paid | 0.05 ETH | block 16569 | 768,084 | 40,141 / 46,688 | 345,780 | `0x916e3beb0cd4b1ec43a30364bf89d80808ede4913c0b6a828cea2f2cd4ffdf4a` |
| `MODE_AND` without the secp256k1 proof | 0.05 ETH | no, 90 s wait, no code at the output | | | | `0x3c4e6cd4c6651ef010d95559575b7498242c90bf80915a117e3a67fedcb0663a` (hash returned by the send) |
| sponsored | 1,000 wei | block 16602 | 770,068 | 48,703 / 76,688 | 345,780 | `0x9e9808c7282cf937394c796b83e7844d4a06f2496d0cc7fb7edc41bc7e91fa32` |
| sponsored, output holds nothing | 0 | block 16607 | 948,164 | 48,703 / 76,688 | 529,380 | `0xb7491d89960a4f56e561ee715925830893c1d25bfcf6b06af80d64c46567bd9f` |
| sponsored `MODE_AND` | 1,000 wei | block 16614 | 780,436 | 51,845 / 79,788 | 345,780 | `0xc508a96a6e941afacf22f983a37658221b7dd5f1604f36f6cf2ff2f8d3037536` |

Per frame execution gas in that run: leanSPHINCS proof 21,300; secp256k1 proof 3,100 each; deploy 15,310; verify frame 389 in `MODE_PQ` and 431 in `MODE_AND`; `pay` 8,604; `user_op` 12,295 for one ETH transfer and 170 for an empty batch. The receipt names the paymaster as payer in the three sponsored cases.

These cases were run once. They were not repeated in the re-run.

## 8. Spend after a third party deployed the account, M6 (devnet, one run)

Run `runs/20261216T211158Z-pqsab-third-party`. The factory call is open to anyone who knows `salt || initcode`. The funder EOA of the tool played the third party and deployed the account with a type 2 transaction to the factory. The owner then spent without a `deploy` frame, with the current nonce of the output, which is 1 after the deploy. `m2-control` is a first spend with its `deploy` frame, sent in the same run for the difference.

| case | output held at the deploy | third party deploy, tx gas | deploy tx | owner spend, tx gas | prefix execution used / limit | spend tx |
|---|---:|---:|---|---:|---:|---|
| `m2-control` (deploy frame in the spend) | 0.05 ETH | | | 757,716 | 36,999 / 43,588 | block 17321, `0x03cab5630b15e988e27469277ab08378739998ec9a5660007c6cb325c631a694` |
| `m6-1` | 0.05 ETH | 377,118 | block 17323, `0x374e57030ae7d944d6936cd4c73e40af6d2587eb6fc955a880158646cb23efac` | 392,288 | 21,689 / 27,300 | block 17325, `0x2bcc615efb09b3f312b820f434e2a0375cf2ec48c46851716f07f3e83e190ac9` |
| `m6-2` | 0.05 ETH | 377,118 | block 17327, `0xa1fc6918c0ad196b1eb41ca2869d4a0248778cfb024da55a2932568d84d67049` | 392,288 | 21,689 / 27,300 | block 17329, `0xcd02791c4a8fd68fabd133f2a36c9ece97d7320285b3c407fd796c4119a54af3` |
| `m6-3` | 0.05 ETH | 377,118 | block 17331, `0xb2e7cbb0818ec38ffb404f99fc54dad08e940f1c9d5bf149cf378ddecbca990f` | 392,288 | 21,689 / 27,300 | block 17333, `0x998f2ed6f44dbc85582fc3f965f37ae680d190b5f9f8d7c37fe3382f8748f7f2` |
| `m6-empty` | 0 | 560,718 | block 17334, `0x1847ee863580c1fc09c8e7c242f5fd392f6f42298bbcc7bfba9c86624e4bab76` | 392,288 | 21,689 / 27,300 | block 17338, `0x46038d824c2b2168b302df8448455a4285d8acbc42622a22aa0b3b156e185ad3` |

Frames of the owner spend, the same in all four, every status 1:

| frame | execution gas used | state gas used |
|---|---:|---:|
| `proof` (leanSPHINCS) | 21,300 | 0 |
| `self_verify` | 389 | 0 |
| `user_op` (one ETH transfer) | 12,295 | 0 |
| whole transaction, `gasUsed` | 392,288 | |

- The spend costs 365,428 gas less than the first spend with its `deploy` frame (757,716 - 392,288). That is the 345,780 state gas of the code plus 19,648 of calldata floor (411,936 against 392,288). The 15,310 execution gas of the `deploy` frame is not in the difference, because the transaction pays the calldata floor, which is above the standard side.
- The third party pays 377,118 gas when the output holds ETH. Deploy and spend together are 769,406 gas, 11,690 more than one first spend that deploys itself.
- When the output holds nothing, the third party pays 560,718, which is 183,600 more: the state gas of a new account, 120 x 1,530. The later payment to that output then used 21,041 gas instead of 204,600.
- These deploys are plain type 2 transactions. Their receipts give one `gasUsed` with no split into execution and state; the 183,600 is the difference of two receipts.

## 9. What the data supports

1. With the factory call inside the validation prefix, the prefix used 36,999 execution gas (`MODE_PQ`, self paid) and at most 51,845 (sponsored `MODE_AND`). All are below the 100,000 the public RPC accepted.
2. A prefix execution limit of exactly 100,000 was accepted and included; 100,001 was not. A limit of 300,000 was not accepted in either run.
3. The deploy frame costs 15,310 execution gas for this account. Its state gas is 345,780 when the output already holds ETH and 529,380 when it holds nothing.
4. 529,380 is above the 500,000 `MAX_VERIFY_STATE_GAS` of EIP-8141. A self paid first spend always spends an output that holds ETH, so it needs 345,780. The sponsored spend of an output that holds nothing was sent with a prefix state limit of 529,380 and was included.
5. After a third party deployed the account, the owner spend without a `deploy` frame was included in four of four sends at 392,288 gas, 365,428 less than the first spend that deploys. The third party paid 377,118 gas for an output that held ETH and 560,718 for one that held nothing.

## 10. Limits and threats to validity

- **The account is a measurement build, not the reference account.** It was written for these runs and has not been reviewed. Code size sets the state gas (1,530 per byte), so a reference account of another size gives another number. The 226 byte figure is this build only.
- **Receipts differ by client.** The public RPC is load balanced over several execution clients. One stored receipt (the first spend `0x2e49d681…` of run 1) reports the deploy frame `gasUsed` as 361,090, which is 15,310 + 345,780, execution and state together. The other receipts, including all of run 2, report 15,310 with the state gas in its own field. The tables use the split form. The run does not show which client served which receipt.
- **The 300,000 limit was tested only through the public RPC.** The runs show that the public RPC did not accept it on that day. They do not show the configured limit of each client, and no node was run locally.
- **"Not included" is a timeout.** It means no receipt within 45 s or 90 s. For the `MODE_AND` case without the secp256k1 proof the RPC returned a hash and no error, so the only evidence is the missing receipt and the missing code at the output.
- **Canonical status of the paymaster is not shown.** Nodes recognise canonical paymaster instances by exact runtime code. The run deployed a build of the reference sources and its sends were accepted and included. Whether the nodes classified that instance as canonical cannot be seen from outside.
- **The state gas cap observation is one transaction.** One sponsored send with a 529,380 prefix state limit was included. Which client built that block is not recorded.
- **Sponsored inclusion was slower.** About 260 s, 60 s and 70 s after the send, against about 13 s for self paid sends. Three samples, no cause established.
- **Not measured** in these runs: reimbursement of the sponsor from the swept value, a `post_op` frame, the paymaster withdrawal path (measured on 17 December, section 13, except the withdrawal execution); any account other than this build, any network other than hegota-devnet-0.
- **The third party is the funder of the same tool.** The factory call does not depend on the caller, but no independent party took part. M6 covers only a spend without the `deploy` frame, self paid, in `MODE_PQ`, sent after the deploy was visible through the RPC.
- **Sample size.** Two runs of the deploy frame cases about two hours apart on one day, one run of the `MODE_AND` and sponsored cases, one run of M6 with three repeats of the funded case and one of the empty case. The devnet pins EIP-8141 at EIPs commit `2a8d5a46`; limits and receipt formats can change with the next devnet.

## 11. PQ account pays PQ account, variant B2 (devnet, 17 December 2026)

Run `runs/20261217T112553Z-pqsab-b2`, command `./run.sh pqsab-b2` (`pqsab run5`), blocks 21574 to 21591, 24 PASS, 0 FAIL. Variant B2 of `research/pqsab-born-pq-plan.md`.

Setup (ECDSA, not part of the comparison): the funder EOA created the sender account `0x802A7e0dd04c356B0fBfD45718B6AcA5F1032D68`, a PQSAB account of the same build, with a factory call carrying 0.23 ETH devnet (566,694 gas, block 21580, `0x0f1f898ede34cdfd4124d6f49ff7beeda4dbaf972393a9b0429a41cf54d5a05b`).

Payment: a frame transaction of the sender account with `proof` (leanSPHINCS of the sender's key), `self_verify` and one `user_op` whose batch holds one entry, `factory, 0.05 ETH, salt || initcode` of the output (353 bytes of frame data). The factory passes the value to `CREATE2`, so the output is deployed and funded by that call. The recipient then spends without a `deploy` frame. No frame of either transaction is a secp256k1 proof (checked by the tool); both are type 0x6 frame transactions.

| case | step | block | gas used | tx |
|---|---|---:|---:|---|
| b0-control | transfer to the counterfactual address | 21574 | 204,600 | `0x75cc30061e098061e741b7fbc6dd4d9bf796a4bec7c7f051c0804b30653d4857` |
| b0-control | first spend with `deploy` frame | 21576 | 757,716 | `0xbb793b0494c5e4d66cbada84c678ffe013417e00d889bf18d301a5f413e4e197` |
| b1-control | factory call with value from the funder EOA | 21577 | 566,718 | `0x23279d4bd375d1080b5a755d26b81589be8ea31e6dd03400f8d5a33d46eee6f2` |
| b1-control | first spend, no `deploy` frame | 21579 | 392,288 | `0x1cbeecb0a42fb4fcede1243ca64f615a7880c2543d517113a32c97ad668e8287` |
| b2-1 | payment from the PQ account | 21582 | 939,268 | `0x7cf8ed41d5f0a0cd49de7bbd8f21ef53c5da94e5e03d511405084bef88071f34` |
| b2-1 | first spend | 21584 | 392,288 | `0x41eb3a20f7f7a96d5084b634362547d4e9ca1585121ec3b13e83cb934f5e1762` |
| b2-2 | payment from the PQ account | 21585 | 939,268 | `0xb7d60518217dfa8037d12c6941ed10f060dc273ad0bc80cdfa464ce8b950b357` |
| b2-2 | first spend | 21587 | 392,288 | `0x5019e7edafc8f137d021428d2c29b96c19f873ab3f2cb7eb8763d9421bfe34bf` |
| b2-3 | payment from the PQ account | 21588 | 939,268 | `0xabc8a0f82af82de67aa4906d6718256cd44da72f0c3b9db3c0311f298c9c9419` |
| b2-3 | first spend | 21590 | 392,288 | `0x534cd6ad98b42451b8ff4bbc009130634469275edd9b1a9b03ff9ef21ee90380` |
| b2-sender | sweep of the rest back to the funder | 21591 | 392,288 | `0xe37fb2e282c486e4e0977f842cb84d271df07fdfd367217ffea2c27d934388e4` |

Frames of the B2 payment, every status 1 (devnet):

| frame | execution used / limit | state used / limit |
|---|---:|---:|
| `proof` (leanSPHINCS) | 21,300 / 21,300 | 0 |
| `self_verify` | 389 / 6,000 | 0 |
| `user_op` (batch entry: factory call with value, `CREATE2`) | 24,659 / 120,000 | 529,380 / 529,380 |

The `user_op` receipt of b2-3 reports 554,039 execution gas, which is 24,659 + 529,380, execution and state together, the combined form seen before for the `deploy` frame (section 10). b2-1 and b2-2 report the split form. Validation prefix of the payment: limit 27,300, used 21,689. The recipient's first spend has the same frames and gas as the B1 spend (21,300, 389, 12,295; 392,288).

Comparison (devnet, this run; differences PAPER):

| variant | sender | recipient | total | ECDSA |
|---|---:|---:|---:|---|
| B0, draft as written | 204,600 | 757,716 | 962,316 | sender (type 2 transfer) |
| B1, born PQ, EOA sender | 566,718 | 392,288 | 959,006 | sender (type 2 factory call) |
| B2, born PQ, PQ sender | 939,268 | 392,288 | 1,331,556 | none |
| B2 minus B1 | +372,550 | 0 | +372,550 | |
| B2 minus B0 | +734,668 | -365,428 | +369,240 | |

Reading the 939,268 (PAPER, from the receipt fields and the EIP-8141 formulas the tool prints):

- The payment pays the calldata floor plus the state gas: 409,888 + 529,380 = 939,268. The standard side, intrinsic 110,269 plus execution used 46,348 = 156,617, is below the floor, so the execution gas of the factory call adds nothing.
- The floor is set by the 5,746 byte leanSPHINCS proof, as in every PQ spend: a PQ spend with an 84 byte `user_op` pays 392,288; the payment's 353 byte batch adds 17,600 of floor.
- 529,380 is 120 x 1,530 (new account) + 226 x 1,530 (code), the same state gas the B1 factory call pays inside its 566,718.
- So the extra 372,550 of B2 over B1 is the price of a PQ signature instead of an ECDSA one on the sender side, not of the deploy: a type 2 factory call pays 37,338 outside the state gas, the PQ frame transaction 409,888.

Limits: one run, three repeats, one day; the sender account was created by the funder EOA (ECDSA) before the measured pair; the account is the unreviewed 226 byte measurement build; B3 (payment and ERC-8441 announcement in one batch) is not measured yet. The trade-off of section 2 of the plan (code and `key_id` on chain before the spend) applies to B2 as to B1.

## 12. EIP-8151 TSTORE vouch across frames (devnet, 17 December 2026)

Run `runs/20261217T113317Z-vouch-frames`, command `./run.sh vouch-frames` (`pqsab run6`), blocks 21611 to 21617, 10 PASS, 0 FAIL. Not a PQSAB measurement: it uses the same tool and funder for the vouch fixture of `vouch/`.

Setup (devnet): fixture `0x2554385808112ABf01a534a1071E360657C1Ca86` (5,402,484 gas, `0xdaf8086bf3ebaa83bd150d1b046d6e10a9b0dec3550877f4d8ce7ef29fff95c1`), migrator (227,888, `0xeeb60e6d24e7953fb5c3dd2746a6c6553e46024a7a909cdbaad236c37651e1e2`), account `0xDe8dB0133bE401A9B575BB749833537a72343E45` funded (204,600, `0x089b54326530a40cf9f8e48d49d0bd8ce7e695642e3fa3efb3711c43ec3e9413`) and migrated with EIP-7851 to `0xef0101 || fixture` (type 4, 67,500, `0xd02ca7b19279c50413659ea62242f69868f3dd860498dae1dc2a691e0985da03`).

Frame transactions of the funder EOA: `proof` (secp256k1, 3,100), `self_verify` (default code, 100), then `SENDER` frames to the account.

| tx | gas used | frame 2: `run(TSTORE)` | frame 3: `run(NONE)`, same signature |
|---|---:|---|---|
| cross-frame, block 21615, `0x53390c34086f84795e8bfd1f3d2c9a9f574f0e32c01ee00c1ae7f2135b2c792e` | 60,960 | ecRecover account, account; 18,074 execution | ecRecover empty, empty; 11,941 execution |
| cross-frame-batch (frames 2 and 3 atomic batch), block 21616, `0xb5d7c794c039758779a7a7e86d84b7a241ebfb98877b501e6d6ac919a8a7fc98` | 60,960 | account, account; 18,074 | empty, empty; 11,941 |
| no-vouch control (frame 2 only, `run(NONE)`), block 21617, `0x89323eebfd488312759295d5b111bfab59dff191016ead7aa37786f685ed0279` | 42,016 | empty, empty; 17,741 | |

The devnet discards transient storage between frames, inside an atomic batch too, as EIP-8141 specifies. A TSTORE vouch is only good for an `ecRecover` in the same frame. This replaces the PAPER cross-frame row of the TSTORE rule in `vouch/README.md`. The VOUCH precompile row (PR 12949, "still set") stays PAPER; the devnet does not implement it.

## 13. Sponsored first spend of a token-only output with the sponsor reimbursed (devnet, 17 December 2026)

Test case 3 of the draft: "Sponsored first spend with the canonical paymaster and a token-only output. Expected: included, paymaster reimbursed from the sweep." Run `runs/20261217T113910Z-pqsab-sponsor-reimburse`, command `./run.sh pqsab-sponsor-reimburse` (`pqsab run7`), 18 PASS, 0 FAIL.

Setup (devnet): test token `0x231D235f487c368D2492F9d461AA6f44e9DA1bf3` (`sponsor/src/TestToken.sol`, plain ERC-20, 2,363,654 gas, `0x2087b28a22b20d13e7f0f8d965e842e8bfa6114fc1b7f0ffd493b09f45fe7ee9`), settler `0x5F8Ae8625b2260c4CDCa3Eb0311e524Dd749da7F` (`sponsor/src/Settler.sol`, 894,587 gas, `0xddc3d061d727ab10e9c56c9c10e8e694b9a815dafde87b8bbd2ef9fd7ac54ce9`). Paymaster: the reference build of section 7, `0x912e15fdfdFBE4FA63c231D315d84489D57cAb69`, owner the funder, 0.2975 ETH devnet at the start. Each output received 100 token units from the funder (140,718 gas each) and held no ETH, no code and nonce 0 before its spend. Each output's tokens go to a fresh sink address.

The reimbursement is the transaction's fee budget (`max_fee`, in wei) counted 1:1 in token units, fixed before signing. The rate is an assumption of the test; the token has no price.

| case | `user_op` batch | `post_op` | block | gas used | tx |
|---|---|---|---:|---:|---|
| sweep-only (control) | `transfer(sink, 100)` | | 21663 | 1,056,196 | `0xc55f05e1ce1a3e63e2484fda755be26fe937934fa10f9aa674f845d1b3bf0c30` |
| reimburse-userop | `transfer(sink, 100 - fee)`, `transfer(owner, fee)` | | 21677 | 1,066,052 | `0x09ac71f7ebe417ca904439c2ae0c57ab9c2f1d908598f9b37d040becbe3818d8` |
| reimburse-postop | `transfer(sink, 100 - fee)`, `approve(settler, fee)` | `settler.settle(token, A, owner, fee)` (`DEFAULT`) | 21681 | 1,076,868 | `0xe9ea161a1b853ad418f9445597e274ee033c3eb48db682e24edc6387180f9d6c` |

Frames (devnet, every status 1, the receipt names the paymaster as payer in all three):

| frame | sweep-only | reimburse-userop | reimburse-postop |
|---|---:|---:|---:|
| `proof` (leanSPHINCS) | 21,300 | 21,300 | 21,300 |
| `proof` of the sponsor (secp256k1) | 3,100 | 3,100 | 3,100 |
| `deploy`, execution / state | 15,310 / 529,380 | 15,310 / 529,380 | 15,310 / 529,380 |
| `only_verify` | 389 | 389 | 389 |
| `pay` | 8,604 | 8,604 | 8,604 |
| `user_op`, execution / state | 30,467 / 97,920 | 45,855 / 97,920 | 45,220 / 97,920 |
| `post_op`, execution / state | | | 22,132 / 0 |
| prefix execution used / limit | 48,703 / 76,688 | 48,703 / 76,688 | 48,703 / 76,688 |

Paymaster and owner (devnet balances read by the tool):

| case | paymaster paid (wei) | fee budget = reimbursement (token units) | owner received (token units) |
|---|---:|---:|---:|
| sweep-only | 1,056,196,007,393,372 | (12,082,760,000,000,000, not reimbursed) | 0 |
| reimburse-userop | 1,066,052,007,462,364 | 12,181,320,000,000,000 | 12,181,320,000,000,000 |
| reimburse-postop | 1,076,868,007,538,076 | 13,289,480,000,000,000 | 13,289,480,000,000,000 |

Reading (PAPER, from the receipts and the EIP-8141 formulas the tool prints):

- Every case pays calldata floor plus state gas: 428,896 + 529,380 + 97,920 = 1,056,196; 438,752 + 529,380 + 97,920 = 1,066,052; 449,568 + 529,380 + 97,920 = 1,076,868. The standard side (intrinsic plus execution) is below the floor in all three.
- So the reimbursement costs only its calldata: +9,856 gas in the `user_op` (one more 152 byte batch entry), +20,672 with the `post_op` (the 132 bytes of `settle` data plus the frame). The extra execution gas, 15,388 in the `user_op` and 14,753 + 22,132 for approve plus `post_op`, stays under the floor and costs nothing here.
- 97,920 is one new storage slot (64 x 1,530), the sink's token balance. The approval slot of the `post_op` case was charged in the `user_op` and given back when `settle` cleared it, so the `post_op` shows 0 state gas and the `user_op` 97,920, as EIP-8141 describes for later frames that refill an earlier frame's state gas.
- The reimbursement is fixed before inclusion, so it equals the fee budget at the 10 gwei fee cap, about 11.4 to 12.3 times what the paymaster paid at an effective price of about 1 gwei. Neither the `user_op` nor the `post_op` can read the final gas of the transaction, so an exact reimbursement needs a quote or a cap in the signed data.
- The prefix state limit is 529,380, above `MAX_VERIFY_STATE_GAS` (500,000), and all three were included, as in section 7. The devnet still did not enforce that cap for these transactions.
- Sponsored sends were included 229 s, 152 s and 39 s after the send (tool log), the slower inclusion seen in section 7.

Paymaster withdrawal (devnet): the request in this run ran out of gas at a 200,000 limit (`0x2f41adef0aa2c064c9b5727d58411549d7d3a6a5d7f21542e104eb170c19b57f`, status 0): it writes three new storage slots, 3 x 64 x 1,530 = 293,760 state gas. The tool now uses 500,000. `./run.sh pqsab-withdraw` then requested the withdrawal of 294,302,215,960,115,512 wei to the funder: 350,236 gas, block 21696, `0x945b9ca2ca9c795d975886842d42cb76d4c7f869dcd0fe3dd017c8ffadf7f580`, run `runs/20261217T115013Z-pqsab-withdraw`. It is ready at unix 1797551424 (2026-12-17 23:50:24 UTC); before that `executeWithdrawal` from the owner reverts with `WithdrawalNotReady()` (`0x0f2ca6e7`, eth_call). The execution is not measured yet.

Limits: one run, one output per case; the token and the settler are measurement fixtures (the settler lets anyone settle an approval given to it); the 1:1 rate is an assumption; the paymaster is the unconfirmed reference build of section 7.

## 14. Payment and ERC-8441 announcement in one transaction, variant B3 (devnet, 17 December 2026)

Run `runs/20261217T122730Z-pqsab-b3`, command `./run.sh pqsab-b3` (`pqsab run8`), blocks 21882 to 21896, 26 PASS, 0 FAIL. Variant B3 of `research/pqsab-born-pq-plan.md`: the B2 payment of section 11 with a second batch entry that calls the ERC-5564 announcer at its canonical address `0x55649E01B5Df198D18D95b5cc5051630cfD45564` (code present on the devnet, used for the 15 Dec announcements). The sender is a PQSAB account of the same 226 byte build, created by the funder EOA with a B1 call (setup, the only ECDSA step). No secp256k1 proof in any payment or spend.

The announcement is `announce(3, output, ephemeralPubKey, metadata)`: schemeId 3, the output's account address as `stealthAddress`, an `ephemeralPubKey` of 1,121 bytes (the length of the scheme 3 field in the 15 Dec announcement `0x0c290e427cc0a46ad6ebeb472cd8edef490df8fdb9acd725b9b547f88fbffb8c`) and the 57 byte native transfer metadata (view tag, `0xee` x 24, amount). The key bytes and the view tag are random: the run measures the cost and the event, not discovery. How a recipient scans a born-PQ output from a scheme 3 announcement is not specified and not tested.

| case | step | block | gas used | tx |
|---|---|---:|---:|---|
| b3-sender | setup: B1 call creating the sender account (funder EOA) | 21882 | 566,718 | `0x82c935a4293c076526a22ae82eeb5c382cabe1ec17d576bedf2eae11b06f256f` |
| b2-control | payment, factory entry only | 21884 | 939,268 | `0x6c066827d626fe7669ad2fcaeffe29adcde2ecc492dc0557998a771a66e1587d` |
| b2-control | first spend | 21886 | 392,288 | `0xccf2cd38ab15a7a4c68a3204d85199931827fd82df360464744e866fbf3de6d8` |
| b3-1 | payment and announcement | 21887 | 1,035,012 | `0x44d88a5468b50db12868a8a75966918282565ce2aaa00d0fd6a1de13de64746f` |
| b3-1 | first spend | 21889 | 392,288 | `0xafeb51be3e321404fd3ec8cf6b5d7b604199e4142a5144ca9b0072fb7901ce53` |
| b3-2 | payment and announcement | 21890 | 1,035,012 | `0xe9834855762d39602d1dd99a41a750ad33b3ee902e59e2d4f34ecb9ae24f9b51` |
| b3-2 | first spend | 21892 | 392,288 | `0xc38f4a83a31fbbebd0b3c3f7d3a54b476d75ec32d19355ca0b4cf92b3bf21425` |
| b3-3 | payment and announcement | 21893 | 1,035,012 | `0x89d1be9be0dd031b75a778bfb2b67ec603fd27075a28997327113dd67b536649` |
| b3-3 | first spend | 21895 | 392,288 | `0x38252fb7624795de4e6191e1376ea0d410426169aae3c26cffeb317d0d48ff25` |
| b3-sender | sweep of the rest to the funder | 21896 | 392,288 | `0x47308feb4df86c4bf9d0f652756f399cb7f55611a6fe52cc5408adfe8ded4b3e` |

Frames of the payment (devnet, every status 1):

| frame | B2 control | B3 (three of three) |
|---|---:|---:|
| `proof` (leanSPHINCS) | 21,300 | 21,300 |
| `self_verify` | 389 / 6,000 | 389 / 6,000 |
| `user_op` data bytes | 353 | 1,849 |
| `user_op` execution / limit | 24,659 / 120,000 | 45,473 / 160,000 |
| `user_op` state | 529,380 | 529,380 |

In each B3 payment the `user_op` frame receipt holds the announcer's `Announcement` event with schemeId 3, the output as `stealthAddress`, the sender account as `caller`, and the sent key and metadata bytes (tool check).

Reading (PAPER, from the receipts and the EIP-8141 formulas the tool prints):

- B3 pays calldata floor plus state gas: 505,632 + 529,380 = 1,035,012, the receipt. The standard side (intrinsic 130,641 to 130,677 plus 67,162 execution) stays below the floor.
- B3 minus B2: +95,744 gas, all of it floor: the announcer batch entry is 1,496 bytes (84 entry header plus 1,412 calldata), 1,496 x 64 = 95,744. The announcer's 20,814 execution gas (45,473 minus 24,659) stays under the floor and costs nothing here.
- The recipient side does not change: 392,288 in three of three.
- A separate announcement signed by the same PQ account would be its own frame transaction paying its own leanSPHINCS floor, about 392,288 - 84 x 64 + 1,496 x 64 = 482,656 (PAPER, not sent). In one batch the announcement costs 95,744. The 105,368 of the 15 Dec announcement is an ECDSA sender and not comparable for a PQ only sender.

Limits: one run, three repeats and one B2 control, one day; random key bytes of the scheme 3 length; unreviewed 226 byte measurement build; the `key_id`-before-spend trade-off of B1 applies to B3 as well, and the announcement in the same transaction as the deploy names the output in an event at the block it becomes a known PQSAB account.

## 15. ECDSA free chain: a PQ account paid by a PQ account pays an output (devnet, 17 December 2026)

Run `runs/20261217T123504Z-pqsab-pq-chain`, command `./run.sh pqsab-pq-chain` (`pqsab run9`), blocks 21920 to 21942, 40 PASS, 0 FAIL. Closes the gap of section 11 that the B2 sender itself was created by the funder EOA. Here a root PQSAB account is created once by the funder EOA (B1 call, setup, the only ECDSA step). The root then creates and funds each hop account with a B2 payment, and each hop account pays a fresh output with a B2 payment. The output spends without a `deploy` frame. No transaction after the root setup carries a secp256k1 proof (tool check on every payment and spend), so the measured payment comes from an account whose creation was also ECDSA free.

| case | step | block | gas used | tx |
|---|---|---:|---:|---|
| root | setup: B1 call creating the root account (funder EOA, only ECDSA step) | 21920 | 566,718 | `0x65010edc34f0c68e4af7793074c98a843b073a78b1e2534595eb0c14e64da8c2` |
| hop-1 | root pays hop (B2, 0.07 ETH) | 21922 | 939,268 | `0x395e9c738507a7e87efdbedfafe74ca7dcafcf63f8902c37695017092c372509` |
| out-1 | hop pays output (B2, 0.05 ETH) | 21924 | 939,268 | `0x5b206f143aa0358768d62338293fedac4ce768ed3eaefe1f8a8d90c28de4e527` |
| out-1 | output first spend | 21926 | 392,288 | `0xefcb3ef9c789c494d7689853facc8d245f5eb9b5bf5a2c441a651e5f4f822b47` |
| hop-1 | sweep back | 21927 | 392,288 | `0x938d1053c099e5849453e0771330835e54ee7a06dc25b91c02920f90e897b2ca` |
| hop-2 | root pays hop | 21928 | 939,268 | `0xd2baba6678c63df66b181549fe73d9a98e94cc2470da7b7aa84b0570015af56b` |
| out-2 | hop pays output | 21931 | 939,268 | `0xd5d126a8798fdafa5a0a8d7041f41b7543179eb5cd25fdfbe9fd0534a4e433a6` |
| out-2 | output first spend | 21934 | 392,288 | `0xd39c6681bad232bd703445dca1239d9896083a4972160d14bc4fd671bef63cfc` |
| hop-2 | sweep back | 21935 | 392,288 | `0x5b43d1be73567fe070be3164e008bf536a61dfd405ae5d44f8cdec432edc4e79` |
| hop-3 | root pays hop | 21936 | 939,268 | `0x574a646d5d848f886727f1b0ba79d50420327eaed61664f144d0c802054054c7` |
| out-3 | hop pays output | 21938 | 939,268 | `0x0cfdebcd45a3334ed0167eebfebde0d35a61da2332cac2acdf15e0e4e7d082ff` |
| out-3 | output first spend | 21940 | 392,288 | `0xe960ae3eb8480754119c0c08fd8f4fb9664f6ad1d34a306ec51fbc4ce3083098` |
| hop-3 | sweep back | 21941 | 392,288 | `0xf9ac8dccebe5f8d4cb908278a584b36237a8ef48e0037c3e5a40ec77b06552c0` |
| root | sweep back | 21942 | 392,288 | `0x9c05946e443e512ae5e4d0e324f797dd279e667dec650aae7639a86057fecb80` |

Frames (devnet, every status 1): each B2 payment `proof` 21,300, `self_verify` 389, `user_op` 24,659 execution and 529,380 state; each spend `proof` 21,300, `self_verify` 389, `user_op` 12,295.

Reading: the hop payment is 939,268 in three of three and the output spend 392,288 in three of three, the same as the B2 payment of section 11 whose sender was created by an EOA. How the paying account was created does not change the cost of its payment (devnet, this build). As in section 11, the payment is calldata floor 409,888 plus 529,380 state gas (PAPER sum, equal to the receipt).

The `user_op` frame receipts of root pays hop 2 and 3 report 554,039 execution gas (24,659 + 529,380, the combined form), the client difference of sections 10 and 11; the tables use the split form. The transaction `gasUsed` is the same in all six B2 payments.

Limits: one run, three repeats, one day; the root still needs one ECDSA step to enter the chain; unreviewed 226 byte build.

## 16. EIP-8151 TSTORE vouch read from DEFAULT and VERIFY frames (devnet, 17 December 2026)

Command `./run.sh vouch-verify-default` (`pqsab run10`). Extends section 12, which used `SENDER` frames only. Same account `0xDe8dB0133bE401A9B575BB749833537a72343E45` (`0xef0101 || fixture 0x2554385808112ABf01a534a1071E360657C1Ca86`, set up in section 12, reused; the tool checks both codes before sending).

### DEFAULT frames (devnet)

Run `runs/20261217T124431Z-vouch-verify-default`, blocks 21967 to 21971. Frame transactions of the funder EOA: `proof` (secp256k1, 3,100), `self_verify` (default code, 100), then frames that call the account's `run`. A `DEFAULT` frame runs with caller `ENTRY_POINT`. Values are what `ecRecover` returned for the account's signature, read from the fixture's `Measured` event in each frame receipt.

| tx | gas used | frame 2: `run(TSTORE)` | frame 3: `run(NONE)`, same signature |
|---|---:|---|---|
| default-same: frame 2 `DEFAULT`, block 21967, `0x7ebbd83d2166a921213bbbfec987951ccae013f05997209c220564f3add32f73` | 42,016 | account, account; 18,074 | |
| sender-then-default: `SENDER`, `DEFAULT`, block 21969, `0x19428129c5fc74c72833e6e493b9de5e7bcc211cc57fb013340198439e2cd733` | 60,960 | account, account; 18,074 | empty, empty; 11,941 |
| default-then-sender: `DEFAULT`, `SENDER`, block 21970, `0x53e143d00bb6edca2a182ee88f76f61f12991534eb5e72b9e27de1e5a86f77c0` | 60,960 | account, account; 18,074 | empty, empty; 11,941 |
| default-then-default: `DEFAULT`, `DEFAULT`, block 21971, `0x5e5351f5819a129f60ab2dc02cb9a5a1baf6d4f28c8051d567028ac7a942b318` | 60,960 | account, account; 18,074 | empty, empty; 11,941 |

Reading (devnet): a vouch written in a `DEFAULT` frame covers an `ecRecover` in the same frame, as in a `SENDER` frame; the caller (`ENTRY_POINT` or the sender) does not change it. Across a frame boundary the vouch is gone in all four mode pairs. Frame gas is the same in both modes (18,074 and 11,941, as in section 12).

### VERIFY frames (not observed: blocked by the tooling on this devnet)

A `VERIFY` frame cannot write the vouch (it runs as `STATICCALL`, where TSTORE halts), so the only open question is what `ecRecover` returns there, with and without a vouch written by an earlier `DEFAULT` frame. A `VERIFY` frame cannot emit logs, so the tool used a probe paymaster (71 bytes of geas in `c041.go`): its `pay` frame calls `ecRecover` with the 128 byte input in its frame data and calls `APPROVE(PAYMENT)` only if the answer equals the expected word that follows; inclusion would be the observation. Senders were throwaway EOAs (default code, `only_verify`), funded with 10^12 wei so they exist; the funder nonce was never at risk.

Result, three attempts (devnet sends, none included):

| run | case | expectation | send answer | included |
|---|---|---|---|---|
| `20261217T124431Z` | EOA signature (control) | the EOA | accepted (hash returned) | no, 3 min wait |
| `20261217T124431Z` | account signature | empty | rejected: "validation-prefix simulation failed, validation prefix frame reverted" | no |
| `20261217T124431Z` | DEFAULT vouch, then VERIFY | empty, then the account | rejected: "insufficient funds for gas * price + value" (both) | no |
| `20261217T125345Z` | EOA signature (control) | the EOA | accepted | no, 8 min wait |
| `20261217T130428Z` | EOA signature | empty (wrong on purpose) | accepted | no, 3 min wait |
| `20261217T130428Z` | account signature | the account (wrong under EIP-8151) | accepted | no, 3 min wait |
| `20261217T130428Z` | DEFAULT vouch, then VERIFY | the account | accepted | no, 3 min wait |

Why this is not a result: no probe-paid transaction was included in seven sends, with waits up to 8 minutes, while every self-paid frame transaction of the same runs was included within about 30 s. The public RPC accepted sends whose expectation is wrong by construction (an EOA signature expected empty), so acceptance at send does not show what `ecRecover` returned. The one rejection with "validation prefix frame reverted" came while another send to the same sender and a probe was pending, and the RPC is load balanced over several clients; it cannot be attributed to the probe's comparison. The likely cause of non-inclusion is the non-canonical paymaster (EIP-8141 lets nodes hold at most one pending transaction per non-canonical paymaster and gives no inclusion guarantee), but the runs do not show it. Outside any frame transaction, `eth_call` of `ecRecover` with the account's signature returned empty (`0x`).

After each run the probes were emptied to the funder (five withdrawals, 15,137 gas each, listed in the run reports); a send whose probe is empty fails revalidation. The senders of the first two runs showed latest = pending nonce 0 afterwards; one sender of the third run still showed a pending send right after the run (`0x878cD4201318Cbc5dEBc1c872a5CB9288Cc5DFb7`, nonce 0); it holds 10^12 wei and its probe is empty, so the send cannot pay.

Limits: one run of the DEFAULT cases, one account, one fixture build. The tool in the repo is the one of the second and third attempts (one probe and one sender per case, the failing expectation first, waits set by `VERIFY_WAIT_S`); the first attempt used one probe and one sender for all three cases.

## 17. Split of the warm access saving between frames (devnet, 17 December 2026)

Run `runs/20261217T132016Z-warm-split`, command `./run.sh warm-split` (`pqsab run11`), blocks 22146 to 22161, 33 PASS, 0 FAIL. In section 12 the `SENDER` frame `run(NONE)` used 11,941 execution gas after a `run(TSTORE)` frame of the same transaction and 17,741 with nothing before it: 5,800 less, because EIP-8141 shares the warm/cold journal across frames. This run splits the 5,800 by what is warm when the measured frame starts.

Method: funder EOA frame transactions (`proof` secp256k1, `self_verify`), optional warming frames, then the measured `SENDER` frame `run(NONE)` to the account `0xDe8dB0133bE401A9B575BB749833537a72343E45` (`0xef0101 || fixture 0x2554385808112ABf01a534a1071E360657C1Ca86`, section 12). Warming frames are `DEFAULT` frames to a 4 byte helper `0x2c7031342c39dd54eF58D3912D3DD68a9fd04066` (deployed in this run, `0x5f353100` = `BALANCE(calldata[0:32])`, setup tx `0x9940354b32f099bac0d9927af347d6b92cf296cdcabfd05a60132b57ee756a26`), which warms one address without loading or running its code. Five variants, interleaved, three repeats each.

| variant | warm when the measured frame starts | warming frames, execution | measured frame execution (3 of 3) | cold minus variant | tx gas used | txs |
|---|---|---|---:|---:|---:|---|
| cold | nothing (control) | | 17,741 | 0 | 42,016 | `0xf4fa4776...`, `0xebc7a2a7...`, `0x3594f35b...` |
| account | account address | 6,005 | 14,841 | 2,900 | 46,112 | `0xc4e86cef...`, `0xf086eec7...`, `0xe15b5e73...` |
| fixture | delegation target (fixture) | 6,005 | 14,841 | 2,900 | 46,112 | `0xd6fa9d3f...`, `0x16fa8b67...`, `0x69a61454...` |
| both | account and fixture | 6,005 + 3,105 | 11,941 | 5,800 | 50,208 | `0x812d7104...`, `0xd8d97cf2...`, `0x20935fe1...` |
| tstore | `run(TSTORE)` frame before (section 12 shape) | 18,074 | 11,941 | 5,800 | 60,960 | `0x79ab9101...`, `0x3e16343d...`, `0xd304606f...` |

Full hashes are in the run's `report.md` and `warm.json`. The fixture's own `ecRecover` gas (`gas1`, `gas2`) was 3,325 in every variant: the recovered account is the frame target and already warm when the code runs.

Reading (devnet, with PAPER arithmetic): the 5,800 is two equal parts of 2,900. One part is the measured frame's entry charge for its target, the account address; the other is the charge for resolving its EIP-7702 style delegation to the fixture. Each is the difference between a cold and a warm account access on this devnet, 3,000 - 100 = 2,900 (the helper frames show the same 3,000: the first one pays 6,005 for its own cold entry plus a cold `BALANCE`, the second 3,105 for a warm entry plus a cold `BALANCE`). Between the frames of section 12, frame 2 pays both cold charges (its 18,074 includes them) and frame 3 pays neither; warming either address alone moves exactly half. No storage slot or other access contributes.

Limits: one run, one account and fixture, one day; the cold access price (3,000) is this devnet's and can change with the next devnet.

## 18. Three outputs per case: repeats of the bootstrap cases (devnet, 17 December 2026)

The draft's measurement plan asks for every case on at least three different outputs (B-005 open point 2). On 16 December the factory call of section 4 had two outputs, and `MODE_AND`, the three sponsored cases and M6 with an empty output had one each. Run `runs/20261217T133032Z-pqsab-repeat`, command `FEE_CAP_WEI=2000000000 ./run.sh pqsab-repeat` (`pqsab run12`), blocks 22198 to 22263, 45 PASS, 0 FAIL, adds one output to the factory call and two to each of the others. Same 226 byte build, same frame layouts and limits as sections 4, 7 and 8; only the fee cap is lower (2 gwei instead of 10, the base fee was 7 wei), which changes no gas value. The sponsored cases reuse the paymaster `0x912e15fdfdFBE4FA63c231D315d84489D57cAb69` of section 7; it has a withdrawal of a fixed amount pending (section 13), so the run topped it up at the end by exactly what the six sponsored spends took (`0xb2616ca0a1e6c36c9b83908b32b11e8ff4f571dff4aa333bcd665d8cfb369ebf`); it holds 294,302,215,960,115,512 wei as before.

Frame gas is read with the rule of `research/receipt-forms.md` (the tool now decodes `executionGasUsed` and the pair form, fix of C-097 ported to this branch). The 11 frame transaction receipts of this run came in three forms (combined 7, split 3, pair 1), and every value below is the same in all three.

| case | 16 Dec output(s) | new outputs (block, tx) | tx gas | prefix execution used / limit | `deploy` state gas | outputs now |
|---|---|---|---:|---:|---:|---:|
| M1 factory call, output never held ETH | 16525, 17169 | 22198 `0xcf1a5cdc5821ee0ce1d4b6a909ebf46976e7c054f1ef56269c0d34f69ba17df9` | 572,164 | | 529,380 | 3 |
| M5 `MODE_AND`, self paid | 16569 | 22200 `0x31bc36b5bf2e2da07469141a6d9caec8650c5ea17aeb317c0c0cc6273f8d2bfd`, 22203 `0x09a0c280811da7c748ce9a238adfc55f6af6eebd064cd0e00ff3a3b2e3913d14` | 768,084 | 40,141 / 46,688 | 345,780 | 3 |
| M4 sponsored, `A` held 1,000 wei | 16602 | 22205 `0x310a5067f1d12ab66d553888e19ee86c73b16150dd0614b5125b2eca433560a5`, 22207 `0x5365984b2c5da42b22cffbbfdec98029f0baf72120e84f20c129794a20e068b2` | 770,068 | 48,703 / 76,688 | 345,780 | 3 |
| M4 sponsored, `A` held nothing | 16607 | 22222 `0xe5a94f40b2e8df63b7ac448a2f02026a4525a310213517d09dabf7ff63fad7a9`, 22239 `0xf642a82701e6689f01e60d71b01dc8ad246fe410461090d8b098560451e560cc` | 948,164 | 48,703 / 76,688 | 529,380 | 3 |
| M4 + M5 sponsored `MODE_AND` | 16614 | 22247 `0x06ed137bc3e1bd450001ca46a893534a6132ebaafa864e773c811b544e6ae97f`, 22254 `0x08e4b2b0154bc2f66a4cc9b8fbd3641e5f194bc118c7bad5aeed6fb8aa932ae0` | 780,436 | 51,845 / 79,788 | 345,780 | 3 |
| M6, third party deploys an empty output, owner spends | 17334 / 17338 | deploys 22255 `0x27faaeafd8c88fd9fad8478d75fca9eaabc5199b51296c24ff239562b92be712`, 22259 `0xcbd7e37fd20998a6200e710d17f5eaa6c093cb09c2d0d1e8a7e6e4f29b617e3c`; spends 22258 `0xe1a5ff5fb8136d21f8e76a6449259d903dbe595bf1fefd467391b4bc6d169fe9`, 22262 `0x9d2fe99e328b0571845a3024b0ffad6ec13c30e3c674f2d4992bfbc50c798898` | deploy 560,718, spend 392,288 | 21,689 / 27,300 | | 3 |

Per frame execution gas, identical to sections 4, 7 and 8 in every new transaction: leanSPHINCS proof 21,300, secp256k1 proof 3,100, `deploy` 15,310, `VERIFY` 389 (`MODE_PQ`) and 431 (`MODE_AND`), `pay` 8,604, `user_op` 12,295 (one ETH transfer) or 170 (empty batch). The funding of an output after a third party deploy used 21,041 again. All frame statuses 1; the receipt names the paymaster as payer in the six sponsored spends.

Reading (devnet): every case of the bootstrap table now has three outputs, and the three agree to the gas unit in each case, across two days (16 and 17 December) and three receipt forms. With M2 (five outputs, sections 4 to 6) and M6 with a funded output (three, section 8), method point 1 of the draft is met for this build. The sponsored spend of an output that held nothing was included in three of three with a prefix state limit of 529,380, above `MAX_VERIFY_STATE_GAS`; the cap was still not enforced for these transactions. The two new sends of that case were included about 180 s and 205 s after the send, sponsored `MODE_AND` about 85 s and 58 s, sponsored with 1,000 wei about 14 s and 11 s, self paid 10 s to 23 s (tool log times, approximate): the slower sponsored inclusion of sections 7 and 13 again, here only for some sends.

Not repeated: the `MODE_AND` send without the secp256k1 proof (a negative case; a send that is never included can stay in a mempool) and the prefix limits of section 6 (two runs already, and the three rejected sends strand their outputs' ETH).

Limits: the 226 byte measurement build only; one network; repeats one day apart; whether the paymaster is classified as canonical is still not shown.

## 19. Small account builds under the 206 octet limit (local build and devnet check, 17 December 2026)

A token-only output has no account, so its `deploy` frame pays `1,530 x (L + 120)` state gas and `L` must be at most 206 octets to stay within `MAX_VERIFY_STATE_GAS` (500,000). The 226 byte build is 20 over. Following options 2 and 3 of the B-022 analysis, `cmd/pqsab/account_pq.geas` and `cmd/pqsab/account_and.geas` are one program per mode, with `key_id` (and in `MODE_AND` `ec_addr`) as `PUSH32` / `PUSH20` operands. The constructor (`cmd/pqsab/c047.go`) copies the program and writes those operands from the last 53 bytes of the init code, which keep the layout `key_id || mode || ec_addr`, so the address is derived as before with one `ACCOUNT_INITCODE_PREFIX` per mode. The runtime has no appended immutables. Behaviour is that of `account.geas` with the mode fixed: the PQ build never checks a secp256k1 claim, the AND build always checks both.

Build (local, `./run.sh pqsab-small-sizes`, geas v0.3.3 through the spamoor patch):

| build | runtime octets | init code prefix | init code | keccak256(prefix) | `deploy` state, `A` held ETH | `deploy` state, `A` held nothing |
|---|---:|---:|---:|---|---:|---:|
| 226 build (both modes) | 226 | 184 | 237 | `0xc0037922...` | 345,780 | 529,380 (over the cap) |
| small `MODE_PQ` | 165 | 183 | 236 | `0x47c709d02e0cb5a813ae1083f24fc88115e74f190be441186ad7cfeeb44225d2` | 252,450 | 436,050 |
| small `MODE_AND` | 197 | 224 | 277 | `0x6c2be8a4dab37f45f8fc1328cde0b5e0dfea9a34c5d7d61fba1303ffffc83229` | 301,410 | 485,010 |

B-022 estimated 165 and 196 from the disassembly; the assembled AND build is 197. `TestSmallBuildConstructor` runs both constructors in a local EVM (standard opcodes only) and checks that the deployed code is the program with the operands written and no placeholder left.

Devnet check, run `runs/20261217T134740Z-pqsab-small`, `pqsab run13`, one output per case, all frame statuses 1, code at each output equals the expected runtime:

| case | block | tx gas | 226 build, same case | prefix execution used / limit | prefix state limit | `deploy` execution / state | `VERIFY` | tx |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| small `MODE_PQ`, self paid | 22283 | 664,322 | 757,716 | 36,924 / 43,588 | 252,450 | 15,301 / 252,450 | 323 | `0x7032aaee048ca8dfaf242078bbd833d5bfc40aed23b66e82efa343fbeea93f63` |
| small `MODE_AND`, self paid | 22285 | 726,274 | 768,084 | 40,100 / 46,688 | 301,410 | 15,347 / 301,410 | 353 | `0xff776de661da6ae5cf621454c125372da60d77445e7d38e1814dc67612ca0096` |
| small `MODE_PQ`, sponsored, `A` held nothing | 22290 | 854,770 | 948,164 | 48,628 / 76,688 | 436,050 | 15,301 / 436,050 | 323 | `0x7230381864c9e0d4ed325e8ce093cb6fbfecc1b7069fe1dc017f95ad75e1ffb3` |
| small `MODE_AND`, sponsored, `A` held nothing | 22299 | 916,722 | (not run) | 51,804 / 79,788 | 485,010 | 15,347 / 485,010 | 353 | `0x2e7d9019ce191c4d54fbbe0c49ad76d07e5847c8569581863c89f04a53f180d8` |

The receipt names the paymaster `0x912e…` as payer in both sponsored cases; the run topped it up by what it paid (`0x2d542a232e1d00845ff0a0653e47b4a46b98eab2b0ead184b6af79afa088f622`).

Reading (devnet, with PAPER arithmetic): the transaction still pays the calldata floor plus state gas. Small `MODE_PQ` saves 93,394 gas per first spend = 61 octets x 1,530 (93,330) plus 64 of floor for the one init code octet less (floor 411,872 against 411,936). Small `MODE_AND` saves 41,810 = 29 x 1,530 (44,370) minus 2,560 of floor, because its init code is 40 octets longer (the prefix carries the AND program and a bigger constructor). Both small builds create a new account inside the `deploy` frame with a prefix state limit under 500,000 (436,050 and 485,010), which the 226 build cannot (529,380). That is the state gas of a token-only output; a run with a token is planned in `research/token-only-plan.md`.

Limits: one output per case, no negative case (a wrong `key_id`, a missing secp256k1 proof) was sent for the small builds; both programs are measurement builds and not reviewed; the constructor does not check the mode octet of the init code against its build.

## 20. Run reproducibility: the warm access split run again (devnet, 17 December 2026)

`./run.sh warm-split` (section 17) was run again with the same inputs: same command, same account `0xDe8dB0133bE401A9B575BB749833537a72343E45` and fixture, same five variants and three repeats, same fee cap (10 gwei) and tip (1 gwei). Run `runs/20261217T135349Z-warm-split`, blocks 22313 to 22328, 33 PASS, 0 FAIL, 34 minutes after the first run (blocks 22146 to 22161). The tool binary differs from the first run only in receipt decoding (the C-040 fix, section 18), not in what it sends. The helper is deployed again by each run, so its address differs (`0xF742C67448b36084cafD8d6cbDc9cC5281c7a8A9`, setup `0xa2df8b47884fadcccb9499a6dc31b75d492bee319b5bfb1d4ba22432573006f4`).

`python3 scripts/compare-runs.py runs/20261217T132016Z-warm-split runs/20261217T135349Z-warm-split` matches the 16 transactions by case and step and compares tx gas and every frame's status, execution and state gas: 16 of 16 identical, 0 differ. Measured frame execution 17,741 (cold), 14,841 (account), 14,841 (fixture), 11,941 (both), 11,941 (tstore) in three of three again; tx gas 213,925, 42,016, 46,112, 46,112, 50,208, 60,960. The receipts of the rerun came in three forms (pair 7, combined 5, split 3); the values agree in all of them.

The same script on the two `./run.sh pqsab` runs of 16 December (section 4) finds 10 of 11 identical and one difference: the `deploy` frame of `0x2e49d681…` recorded as 361,090 execution gas in run 1, the combined receipt form that the tool of that day stored as execution (C-040); 15,310 + 345,780 in every other receipt. With the normalisation rule of `research/receipt-forms.md` the two runs agree.

Reading (devnet): with the same inputs the devnet gives the same gas to the unit across reruns, here 34 minutes apart and, for sections 4 to 8 and 18, one day apart. Differences seen so far come from the tooling (receipt form decoding), not from the chain.

## 21. Small account builds: review against the plan and negative cases (devnet, 17 December 2026)

Review of the code that `./run.sh pqsab-small-sizes` assembles (disassembled from the init code prefixes, `keccak256` as in section 19) against options 2 and 3 of the B-022 analysis. Both builds still are measurement builds; this is a reading by the author's tooling, not an independent review.

Checks the runtime makes, in order (offsets are code offsets of `MODE_PQ` / `MODE_AND`):

| # | where | check | on failure | negative case |
|---|---|---|---|---|
| 1 | 0 to 13 | `CALLER == 0xaa` (ENTRY_POINT) goes to `entry`; `CALLER == ADDRESS` goes to `exec`; anything else | `STOP` (no effect, the account can receive ETH) | none (no state to protect) |
| 2 | 14 to 27 | `FRAMEPARAM(TXPARAM(CURRENT_FRAME_INDEX), MODE) == VERIFY` | `STOP` without `APPROVE`, so the transaction has no sender approval | none |
| 3 | 28 to 36 | `CALLDATASIZE == 52` | `REVERT` | none |
| 4 | 37 to 83 | `keccak256(frame.data) == key_id`, `key_id` a `PUSH32` operand at offset 47 | `REVERT` | `pq-wrong-key-data` |
| 5 | 84 to 99 | `HASCLAIM(verifier, claim_key, sig_hash)`, verifier and claim key from `frame.data` (bound by check 4), `sig_hash` from `TXPARAM 0x08` | `REVERT` | `pq-wrong-key-claim`, `pq-proof-other-msg`, `and-wrong-pq-key`, the `replay-old-msg` cases |
| 6 | `MODE_AND` only, 100 to 131 | `HASCLAIM(0x81a1, ec_addr, sig_hash)`, `ec_addr` a `PUSH20` operand at offset 104 | `REVERT` | `and-no-k1`, `and-wrong-k1`, `and-prefix-octet-01` |
| 7 | 100 / 132 to 141 | `APPROVE(0, 0, FRAMEPARAM(index, ALLOWED_SCOPE))`, the scope the frame allows | (halts) | the controls |
| 8 | 142 / 110 | `fail`: `REVERT(0, 0)`, also reached if `APPROVE` returned | | |
| 9 | 114 / 146 to end | `exec`: batch `target (20) \|\| value (32) \|\| length (32) \|\| data`, `REVERT` if a call fails; no bounds check, an entry past the end of the data reads zeros | `REVERT` | none (only the account itself reaches it, in a SENDER frame it approved) |

The proof frame itself is checked by the protocol, not by the account: a proof that does not verify makes the transaction invalid before any account code runs (`pq-proof-bytes`, the `replay-canonical` cases).

Constructor (18 octets in `MODE_PQ`, 27 in `MODE_AND`): copies the program to memory, writes `key_id` from init code bytes `[size-53, size-21)` over offset 47 and in `MODE_AND` `ec_addr` from the last 20 bytes over offset 104, returns 165 / 197 octets. It checks nothing: not the init code length, not the mode octet (byte `size-21`), not that `ec_addr` is non-zero.

Against the plan: one program per mode and the operands inlined, as options 2 and 3; the init code layout `key_id || mode || ec_addr` is unchanged, so there are two `ACCOUNT_INITCODE_PREFIX` values. Sizes add up as 173 - 30 (AND branch) - 8 (immutables copy) - 3 (`key_id` load) + 33 (`PUSH32`) = 165 and 173 - 13 (mode test) - 8 - 3 + 33 + 15 (the secp256k1 check with a `PUSH20` operand instead of the `MLOAD`) = 197; B-022's 196 was a counting difference. Observations (no change made):

- The mode octet is in the init code (so in the address) but no build reads it. With a prefix and an octet that disagree, the program decides: `pq-prefix-octet-02` below was spendable with the leanSPHINCS proof alone. A wallet must take the mode from the prefix it used, not from the octet.
- A `MODE_AND` output with a zero `ec_addr` can never be spent (no secp256k1 proof exists for address zero); the constructor does not refuse it. `and-prefix-octet-01` is such an output.
- The `approve:` `JUMPDEST` is no longer a jump target in either build (one octet each; removing it gives 164 and 196).
- The verifier is not pinned to leanSPHINCS: `key_id` binds whichever verifier the recipient chose, as in the 226 byte build.

Negative cases, devnet, hegota-devnet-0. Runs `runs/20261217T141133Z-pqsab-small-negative` and `runs/20261217T143320Z-pqsab-small-negative` (`FEE_CAP_WEI=2000000000 ./run.sh pqsab-small-negative`, `pqsab run14`): sponsored layout, outputs that hold nothing, so a rejected send strands no ETH; each run first sends one valid control per build with the same layout (included). Run `runs/20261217T174630Z-pqsab-small-replay` (`FEE_CAP_WEI=2000000000 ./run.sh pqsab-small-replay`, `pqsab run15`): the replay cases in the self-paid layout, each followed by a valid spend at the same nonce with doubled fee caps as control.

| case | build | targets check | second run tx (run 1 tx) | answer | included |
|---|---|---|---|---|---|
| control `ctl-pq` | PQ | all | `0x358a35e5212acdb5fe0ca4a99723e15057ecd6c03ef2a3c6a941fa65a5b47f63` (`0xde0a9593…`) | hash | yes, 854,770 gas, blocks 22513 (22403) |
| control `ctl-and` | AND | all | `0xc2f371b57b1c8be506bf730c08e3c23e55f05b8caf9462b615204050fc30d8f9` (`0x661c33ec…`) | hash | yes, 916,722 gas, blocks 22515 (22404) |
| `pq-proof-bytes`: one bit of the leanSPHINCS signature flipped | PQ | proof frame | `0x9ecfd0bf2d3242ae1ec40764057b077be81a567f748c2b1efd774e519887f761` (`0x28abe07d…`) | hash | no |
| `pq-proof-other-msg`: valid proof of the right key for another message | PQ | 5 | `0xdd7aa1f2344cbe1e3c1d9d519bcff3ffc63077c5b0c7867707f2386ce53b85fb` (`0xc4647d40…`) | hash | no |
| `pq-wrong-key-data`: proof and VERIFY data of another key | PQ | 4 | `0xbb06e1c58a4d538fb3b24e0169dac8f5a336bff998ee086be6effc3c550742a9` (`0x4e3b3535…`) | hash | no |
| `pq-wrong-key-claim`: right VERIFY data, proof of another key | PQ | 5 | `0x322fcc1df75b9f5e1ae43e90e6c4e18740a94df72eafc8a2ef221e446bb6a06f` (`0x012d86b2…`) | hash | no |
| `and-no-k1`: leanSPHINCS proof only | AND | 6 | `0xaf37ae0603599847850d5d47eac785c009d7410b79540eb5e6516da749381b48` (`0x003889e3…`) | hash | no |
| `and-wrong-k1`: secp256k1 proof of another key | AND | 6 | `0xf4e59569f79634349949659bd0ec2b9666fff47dbfee4cd985d9cc819117dab6` (`0x5df47b4d…`) | hash | no |
| `and-wrong-pq-key`: right secp256k1 proof, leanSPHINCS proof of another key | AND | 5 | `0xd57f5061d4e5f01fc6040b5ac3413f90d337ae5ef991816756d1ab78697a67d8` (`0x45b6c2d3…`) | hash | no |
| `and-prefix-octet-01`: AND program, octet 0x01, `ec_addr` zero, spent as PQ | AND | 6 | `0xbec55be29762f92e0bfb219fa6376130ad9389ecc3bf55fa1adf3c8814c45b3c` (`0xd3db243a…`) | hash | no |
| `pq-prefix-octet-02`: PQ program, octet 0x02 with an `ec_addr`, leanSPHINCS proof only | PQ | (mode octet) | `0x6a67f34fb629b85d75bc2b6744bf81230d158c5809a4de2040075e38cb3efff9` (`0x0a39e39f…`) | hash | yes, 854,770 gas: the octet is ignored |
| `pq-replay-raw`: the included control sent again byte for byte | PQ | nonce | `0x358a35e5…` (`0xde0a9593…`) | RPC error, nonce stays 2 | once, in its own block |
| `pq-self-replay-old-msg`: new tx at nonce 2, the first spend's proof claimed for the old `sig_hash` | PQ | 5 | `0xabd7172b63ffe710e75a7b3f836f7d38cdba2410ddd941b21f7daf1ad1e06cd0` | hash | no |
| `pq-self-replay-canonical`: same proof for the new `sig_hash` | PQ | proof frame | `0xb8f107dd4d834e396cfe15cbd3ff9de208e20b03af69453417d306c3b53fc508` | RPC error `INVALID: rlp parse transaction: verification frame 0 failed: invalid native proof` | no |
| `and-self-replay-old-msg`: both proofs claimed for the old `sig_hash` | AND | 5, 6 | `0xfe91f49bfd159f3b559a265b5154e87c3e5572ebf7662033aa1fc9ecc94eceb2` | hash | no |
| `and-self-replay-canonical`: both proofs for the new `sig_hash` | AND | proof frame | `0x82af7f0557ec7ee6e3f80d848486bdda33381c9909879b714be78413244abe6e` | RPC error (`eth_sendRawTransaction` raised an exception) | no |
| replay control `pq-self` at nonce 2 | PQ | all | `0xa36d7b57469391fbed2aa223eec9df0de7072f58d5a0df173d27b54f32b43b19` | hash | yes, block 23488, 392,288 gas |
| replay control `and-self` at nonce 2 | AND | all | `0x76828a7c1aa5267937ebe98426807ca40412e7550585e5ff4ad25363a2a9bfd3` | hash | yes, block 23503, 402,656 gas |

"hash" means the public RPC answered with the transaction hash and the transaction was not included within 90 seconds (resent every 24 seconds); in runs 2 and 3 `eth_getTransactionByHash` answered `null` afterwards (run 1 did not ask), except for `pq-proof-bytes` of run 2, which the answering client still returned without a block (not mined; `null` when asked again at 17:53 UTC), and the output kept nonce 0 and no code (nonce 2 and its code for the replays). The public RPC is load balanced over several clients and answers with the hash even when the transaction is not kept, so the evidence is "not included" next to a control of the same layout that was included; an RPC error names the reason only where the answering client checked at send.

Run 1 and run 2 also sent replay rows in the sponsored layout. They have no control: run 1 assumed nonce 1 (a deployed output has nonce 2 after its first spend, 1 from the creation and 1 from the transaction), and in run 2 the valid sponsored second spends at nonce 2 were not accepted either (raw answers in `rpc/ctl-*-second-spend-second-spend.send.json`; one client's pool requires a `self_verify` frame first after the proof frames). Run 3 replaces those rows. Tool checks: run 1 45 PASS, 6 FAIL (the nonce 1 assumption), run 2 50 PASS, 4 FAIL (the two sponsored second spend controls), run 3 20 PASS, 0 FAIL.

The self-paid first spends of run 3 keep the ETH (empty batch): 658,818 (`MODE_PQ`) and 720,770 (`MODE_AND`) gas, 5,504 less than section 19 for the 84 octet sweep entry they leave out. Each self-paid output kept about 0.0008 ETH devnet of unused fee budget after its sweep. The paymaster was topped up by what each sponsored run took (`0x65f0886264f55c03977690b81257f23e3a372d403b58bc10035f23e21fccc631`, `0xeabd7317b15220582ca160e6255ff724db7f341ed5cfd18f496ea8c42e29492c`) and holds 294,302,215,960,115,512 wei as before.

Reading (devnet): each check that guards a spend (4, 5, 6 and the protocol's proof check) was made to fail at least once per build where it applies, and none of those transactions was included, while a valid transaction of the same layout was. A proof is bound to the `sig_hash` of its transaction: an old proof claimed for its old message is a valid claim, and the account still refuses it because it asks `HASCLAIM` for the current `sig_hash`. Limits: one devnet, one or two outputs per case, no case for checks 1 to 3 and 9, and the rejection reason is visible only where a client refused at send.
