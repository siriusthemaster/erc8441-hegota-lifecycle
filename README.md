# erc8441-hegota-lifecycle

One ERC-8441 scheme 3 seed, one full private payment lifecycle on Ethereum's **hegota-devnet-0**:

register, pay, announce, scan, derive, migrate the stealth address off ECDSA with **EIP-7851**, then move the funds only with **leanSPHINCS** frame transactions (**EIP-8141**).

Testnets only. Chain id 1 is refused. Every key is a throwaway generated on the machine and stays in `.secrets/` (mode 600, gitignored, never printed).

## What it shows

1. The recipient makes all scheme 3 keys from one 32-byte master seed (`deriveKeys` from [erc8441-ts](https://github.com/siriusthemaster/erc8441-ts)) and registers the 1,250-byte meta-address in the ERC-6538 registry.
2. The sender reads the meta-address from the registry, pays N fresh stealth addresses and announces each through the ERC-5564 announcer (schemeId 3).
3. The recipient scans the announcements with the tracking key (hybrid discovery: ML-KEM-768 + secp256k1), derives each one-time stealth key, and from it a **per-address leanSPHINCS key** (below).
4. Each stealth address migrates with EIP-7851: one last ECDSA-signed EIP-7702 transaction delegates to a migrator that stores `keccak256(leanSPHINCS pk)` and runs `SETSELFDELEGATE`. The account code becomes `0xef0101 || template`, an ECDSA-disabled delegation.
5. From then on the address only moves with frame transactions whose `PROOF` frame is checked by the leanSPHINCS protocol verifier `0x81a3`: one transfer, then a sweep of the balance to a fresh recipient address.
6. Verification: account code, `slot0 == keccak256(pk)` recomputed independently from the recipient-derived seed (`bin/leanpk`), an ECDSA transaction signed with the stealth key does not get on chain (nonce unchanged), the sink received the funds, and gas from every receipt.

## Derivation

```
keys      = ERC-8441 deriveKeys(master32)                        // scheme 3 meta-address, spending_sk, tracking key
sk_i      = spendKey(spending_sk, scan match i)                  // one-time secp256k1 key of stealth address i
seed_i    = keccak256(utf8("ERC-8441/scheme-3/stealth-leanSPHINCS-seed/v1") || sk_i)   // 32 bytes
leanKey_i = leanSPHINCS.NewKey(seed_i)                           // spamoor txtypes/leansphincs, leanVM bindings-v0.23.0-beta.3
```

Only a holder of `spending_sk` can compute `sk_i`, so only the recipient can derive `leanKey_i`. A scanning service holding just the tracking key can find payments but cannot derive either key. The sender knows the stealth address but not `sk_i`. Each one-time address gets its own leanSPHINCS key, so the PQ keys do not link the payments to each other.

## Run it

Needs Node 23.6+ (runs the .ts directly), Go 1.24+ and git.

```
npm ci
./run.sh keys      # prints throwaway sender / registrant / spamoor-root addresses
                   # fund sender (about N x 0.2 + 0.2 ETH) and spamoor-root (a few ETH) from
                   # https://faucet.hegota-devnet-0.ethpandaops.io
./run.sh           # N=3 by default; writes runs/<id>/report.md and report.json
```

`./run.sh` builds [ethpandaops/spamoor](https://github.com/ethpandaops/spamoor) at `e6bc9fb` with the small patch in `spamoor/`. The patch adds `MIGRANT_KEY_FILE` (migrate a given EOA), `LEAN_SEED_FILE` (use the recipient-derived seed), `SWEEP_TO` (sweep to the recipient sink), a state-gas budget on the sweep frame so it can create the sink, frame-status-based sweep success, a log line with the migration tx hash, `cmd/leanpk`, and `cmd/pqsab` (the deploy frame measurement below). The ERC-5564 announcer and ERC-6538 registry must already be at their canonical addresses (`0x55649E01…5564`, `0x6538E6bf…6538`, as the two ERCs give them; the lifecycle run files do not name the contracts they called). On hegota-devnet-0 they are: the lifecycle run registered and announced through them, and the B3 run stores `Announcement` events from `0x55649E01B5Df198D18D95b5cc5051630cfD45564` (`runs/20261217T122730Z-pqsab-b3/report.md`).

## EIP-8151 vouch: TSTORE rule against the VOUCH precompile

`vouch/` holds one account fixture that vouches for an `ecRecover` input both ways: the transient storage slot that EIP-8151 specifies today, and the `VOUCH` precompile proposed in ethereum/EIPs PR 12949. hegota-devnet-0 implements the first only, so the TSTORE variants were measured there (run `runs/20261217T104730Z-vouch/`) and the VOUCH variants in a local EVM against a model. Table, commands and limits: [vouch/README.md](vouch/README.md).

`./run.sh vouch-frames` checks the TSTORE rule across the frames of an EIP-8141 frame transaction: a vouch written in one `SENDER` frame is gone in the next frame, also inside one atomic batch, so `ecRecover` returns empty there (devnet, run `runs/20261217T113317Z-vouch-frames`, txs `0x53390c34086f84795e8bfd1f3d2c9a9f574f0e32c01ee00c1ae7f2135b2c792e` and `0xb5d7c794c039758779a7a7e86d84b7a241ebfb98877b501e6d6ac919a8a7fc98`). Section 12 of [research/pqsab-devnet.md](research/pqsab-devnet.md) has the numbers. `./run.sh vouch-verify-default` adds `DEFAULT` frames (caller `ENTRY_POINT`): a vouch covers an `ecRecover` in the same `DEFAULT` frame and is gone in the next frame for every `SENDER`/`DEFAULT` pair (devnet, run `runs/20261217T124431Z-vouch-verify-default`). The `VERIFY` frame case was tried with a probe paymaster and could not be observed: the probe-paid sends were accepted by the RPC but not included within the wait (section 16; runs `runs/20261217T124431Z-vouch-verify-default`, `runs/20261217T125345Z-vouch-verify-default`, `runs/20261217T130428Z-vouch-verify-default`). `./run.sh warm-split` splits the 5,800 execution gas a later frame saves when an earlier frame already called the account: 2,900 for the account address and 2,900 for its delegation target, a cold minus warm access of 3,000 - 100 each (PAPER: the access prices; the 2,900 differences are devnet, run `runs/20261217T132016Z-warm-split`, three repeats of five variants, section 17). A rerun with the same inputs (`runs/20261217T135349Z-warm-split`) gave the same gas and frame values in 16 of 16 transactions (`scripts/compare-runs.py`, section 20).

## Result on hegota-devnet-0 (run 20261214T190033Z, chain 705632405)

All checks passed for 3 stealth addresses. Full table with links: [runs/20261214T190033Z/report.md](runs/20261214T190033Z/report.md).

| step | auth | gas used (each) |
|---|---|---:|
| registerKeys(3, 1,250 B), overwriting an existing entry | ECDSA (recipient) | 539,007 |
| registerKeys, first entry for an address (earlier tx, not part of this run; receipt not stored here, not verified) | ECDSA | 4,563,569 |
| pay a fresh stealth address | ECDSA (sender) | 204,600 |
| announce(3, …) | ECDSA (sender) | 105,368 |
| EIP-7851 migration (type 4) | ECDSA, the last one for that address | 178,040 |
| leanSPHINCS frame transfer (type 6) | leanSPHINCS | 385,184 |
| leanSPHINCS frame sweep to a fresh address (type 6) | leanSPHINCS | 568,976 |

Each frame transaction: `PROOF` frame 21,300 gas (PAPER split: 21,200 for the leanSPHINCS verifier as the devnet spec prices it, the rest for the access), `VERIFY` 5,293, `SENDER` 3,000. Most of the ~385k is the EIP-8141 calldata floor on the 5,746-byte proof frame (PAPER: the floor is not stored for this run; later pqsab runs store it, 411,936 for the same proof frame size in a four frame first spend). The sweep is higher because creating the fresh sink account costs state gas. After each sweep about 0.0058 ETH of unused fee budget is refunded to the stealth address and stays there.

Examples: migration https://dora.hegota-devnet-0.ethpandaops.io/tx/0x85d5f0fd03d8121f130fd08b22b2de6467d0e2326a63710a04f684f39953051f , leanSPHINCS sweep https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf8f6bd078283af259f0e0602044e06b81b53d0bcc944fc4a873da8d33f4aff80

## Notes found on the way

- **Top-level receipt `status` of frame transactions.** EIP-8141's consensus receipt has no transaction-level status, only per-frame statuses, and says an interface should derive one. Behind the public load-balanced RPC, frame transaction receipts come back with `"status":"0x0"` from some upstream clients and `"0x1"` from others while every frame status is `0x1`. The lifecycle run stores only `0x1` (`topLevelStatusField` in `runs/20261214T190033Z/report.json`); of the 108 frame transaction receipts stored by the later runs in `runs/*/receipts/`, 37 carry top-level `0x0` with every frame status `0x1`, all of them in the split receipt form (below). spamoor trusts a reported top-level status, so it flagged successful sweeps as failed; the patch judges by the frame statuses instead.
- **ECDSA after migration.** For each of the three stealth addresses the verifier sent a transfer signed with the stealth key. In the stored run the RPC returned a hash for all three (`0x9443a073…`, `0x1ca8843e…`, `0x049c0e4b…`), none of them was seen on chain or in the pool, and the nonce stayed at 4 (`results[].ecdsaAfterMigration` in `runs/20261214T190033Z/report.json`). The verifier therefore counts ECDSA as blocked only when the tx is not found and the nonce did not move. Error texts that upstreams gave during development (`sender not an eoa` and similar, and a `txErrorReplacementGasTooLow` on a resubmit) were not stored and are not evidence here.
- A plain ETH transfer to a fresh address used 204,600 gas on this devnet (observed from receipts, not explained here).

## PQ Stealth Account Bootstrap: deploy frame measurement

`./run.sh pqsab` measures the first spend of the draft ERC "PQ Stealth Account Bootstrap" on hegota-devnet-0: a stealth output that is a `CREATE2` address under the EIP-7997 factory `0x4e59b44847b379578588920cA78FbF26c0B4956C` and is deployed inside the recipient's first frame transaction (`proof`, `deploy`, `self_verify`, `user_op`).

```
./run.sh pqsab-keys   # prints the throwaway funder address; fund it with about 1 ETH from the faucet
./run.sh pqsab        # writes runs/<id>-pqsab/report.md, report.json, receipts/, txs/, rpc/
```

What it sends, all with fresh throwaway keys:

1. `unfunded`: a frame transaction of the funder EOA with a `DEFAULT` frame that calls the factory for an output that holds no ETH. Its frame receipt gives the execution gas of the factory call and the state gas of the account code plus the new account.
2. `funded`: the funder pays an output, then the output spends itself with `proof` (leanSPHINCS), `deploy`, `self_verify`, `user_op`, with frame budgets set close to the usage of step 1. The deploy frame receipt gives the state gas when the output already held ETH.
3. `cap-100000`, `cap-100001`, `cap-300000`, `cap-300001`: the same first spend with the execution budgets of the validation prefix padded to exactly that sum, to see what the public RPC accepts today.

The account is `cmd/pqsab/account.geas` in the spamoor patch: a measurement build written for this run, not a reviewed reference implementation. Its runtime code is 226 bytes (173 code, 53 immutable: `key_id`, `mode`, `ec_addr`; 226 and 53 are in every pqsab `report.md`, 173 is the difference). `./bin/pqsab initcode` prints the init code prefix and its hash. Dry checks done without funds, through `eth_call` on the devnet: the factory call returns the expected `CREATE2` address, and the batch path of the account runs one and two calls and reverts when a call fails.

### Result (devnet, 16 December 2026)

Run `runs/20261216T183236Z-pqsab` on hegota-devnet-0 (chain id 705632405), blocks 16525 to 16540. Every number is read from a devnet receipt of that run; the full report, receipts, signed transactions and raw RPC answers are in the run folder. Account runtime code: 226 bytes.

Deploy frame (the `DEFAULT` frame that calls the factory with `salt || initcode`):

| case | execution gas | state gas | what the state gas is | tx |
|---|---:|---:|---|---|
| output holds no ETH | 15,310 | 529,380 | 226 code bytes x 1,530 = 345,780 plus new account 120 x 1,530 = 183,600 | [`0x12963a26…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x12963a26ece30cd8199c15a19aeeef8f254eaabc060212b29a14a971e0526457) |
| output already holds ETH (the first spend) | 15,310 | 345,780 | 226 code bytes x 1,530; no account charge | [`0x2e49d681…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396) |

First spend of a funded output (`proof` leanSPHINCS, `deploy`, `self_verify`, `user_op` sweeping to one address), all four frame statuses 1:

| frame | execution gas used | state gas used |
|---|---:|---:|
| proof | 21,300 | 0 |
| deploy | 15,310 | 345,780 |
| self_verify | 389 | 0 |
| user_op | 12,295 | 0 |
| whole transaction (`gasUsed`) | 757,716 | |

Validation prefix (`proof` + `deploy` + `self_verify`): 36,999 execution gas used. The same first spend with the prefix execution limits padded to a fixed sum:

| prefix execution limit | public RPC answer | included | tx |
|---:|---|---|---|
| 43,588 (close to usage) | accepted | yes, block 16527 | [`0x2e49d681…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396) |
| 100,000 | accepted | yes, block 16529 | [`0x436038bf…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x436038bf826c867dfd4fe1666e1dd3c729fb79f65abbe23e21b1eaacd3cb79ed) |
| 100,001 | error, "validation prefix exceeds the node verification budget" | no (45 s wait) | |
| 300,000 | error, `txErrorVerifyGasExceeded` | no (45 s wait) | |
| 300,001 | error, "frame validation exceeds gas limit" | no (45 s wait) | |

Reading: with the factory call included the validation prefix uses 36,999 of the 100,000 execution gas the public RPC accepts today, and a limit sum of 300,000 is not accepted on this devnet. The state gas limit of the prefix in these sends was 500,000; the deploy frame needs 345,780 for this account, so it fits, while an output that holds no ETH would need 529,380 and would not.

Notes on the data:

- The first spend receipts were served by different clients behind the public RPC, and the clients encode frame gas in three forms: split (`gasUsed` is execution, state in `stateGasUsed`), combined (`gasUsed` is execution plus state, with `executionGasUsed` and `stateGasUsed`) and pair (`gasUsed` is [execution, state]). The stored receipt of `0x2e49d681…` is combined: its deploy frame `gasUsed` is 361,090 = 15,310 + 345,780. Of the 108 frame transaction receipts stored in `runs/`, 37 are split, 35 combined and 36 pair (`TestStoredReceiptForms` in the spamoor patch). The tables above use execution and state separately. The run tool of 16 December stored the combined value as execution gas; the four run reports this affected were corrected offline from their stored receipts (`scripts/correct-combined-reports.py`, receipts unchanged), and each corrected `report.md` ends with a Corrections section listing the old and new values.
- An earlier run the same day, `runs/20261216T182949Z-pqsab`, stopped at the 300,000 case on a fee pricing bug in the tool (fixed in the patch). Its `unfunded`, `funded`, `cap-100000` and `cap-100001` results are the same numbers.
- A re-run about two hours later, `runs/20261216T204134Z-pqsab` (blocks 17169 to 17186), gave the same execution and state gas numbers and the same accepted and rejected limits; the error texts of the rejected sends differ. Both runs side by side, with method and limits: [research/pqsab-devnet.md](research/pqsab-devnet.md).
- This is one account build on one devnet on one day.

### MODE_AND and the sponsored layout (devnet, 16 December 2026)

`./run.sh pqsab-and-sponsored` sends the first spend in the other layouts of the draft. Run `runs/20261216T184121Z-pqsab-and-sponsored`, blocks 16568 to 16614, same account build (226 bytes runtime; in `MODE_AND` the immutable `ec_addr` is the address of a second throwaway secp256k1 key). All numbers are read from devnet receipts of that run.

The paymaster is one instance of the EIP-8141 reference `CanonicalPaymaster.sol` with its pay helper `CanonicalPaymasterPay.yul` (EIPs commit `2a8d5a46`, compiled with solc 0.8.30, optimizer 200 runs, no metadata; these build inputs are not stored in the run files, the deployed addresses and sizes are), deployed by the run: helper `0x7F4cf5305f29cF8c501cD54CC641d369b0948415` (85 bytes), paymaster `0x912e15fdfdFBE4FA63c231D315d84489D57cAb69` (1,338 bytes), owner the throwaway funder key. The sponsor's claim is a secp256k1 `proof` frame signed by that owner. Whether the nodes classify this build as a canonical instance cannot be seen from outside; what the run shows is that the public RPC accepted the transactions and they were included.

| case | frames | output held | included | tx gas used | prefix execution used / limit | deploy state gas | tx |
|---|---|---:|---|---:|---:|---:|---|
| `MODE_AND`, self paid | proof, proof-k1, deploy, self_verify, user_op | 0.05 ETH | block 16569 | 768,084 | 40,141 / 46,688 | 345,780 | [`0x916e3beb…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x916e3beb0cd4b1ec43a30364bf89d80808ede4913c0b6a828cea2f2cd4ffdf4a) |
| `MODE_AND` without the secp256k1 proof | proof, deploy, self_verify, user_op | 0.05 ETH | no (send returned a hash, not included in 90 s, no code at the output) | | | | |
| sponsored, output exists | proof, proof-sponsor, deploy, only_verify, pay, user_op | 1,000 wei | block 16602 | 770,068 | 48,703 / 76,688 | 345,780 | [`0x9e9808c7…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x9e9808c7282cf937394c796b83e7844d4a06f2496d0cc7fb7edc41bc7e91fa32) |
| sponsored, output holds nothing | same | 0 | block 16607 | 948,164 | 48,703 / 76,688 | 529,380 | [`0xb7491d89…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb7491d89960a4f56e561ee715925830893c1d25bfcf6b06af80d64c46567bd9f) |
| sponsored `MODE_AND` | proof, proof-k1, proof-sponsor, deploy, only_verify, pay, user_op | 1,000 wei | block 16614 | 780,436 | 51,845 / 79,788 | 345,780 | [`0xc508a96a…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xc508a96a6e941afacf22f983a37658221b7dd5f1604f36f6cf2ff2f8d3037536) |

Per frame execution gas: leanSPHINCS proof 21,300; secp256k1 proof 3,100 each; deploy 15,310; `self_verify` or `only_verify` 389 in `MODE_PQ` and 431 in `MODE_AND`; `pay` 8,604; `user_op` 12,295 for one ETH transfer and 170 for an empty batch. In every sponsored case the receipt names the paymaster as payer and its balance fell (770,068,005,390,476 wei and 948,164,006,637,148 wei in the two `MODE_PQ` cases).

Reading and limits:

- `MODE_AND` adds 3,100 execution gas for the second proof and 42 in the verify frame, and 10,368 to the transaction gas (768,084 against 757,716).
- The sponsored layout adds a 3,100 proof of the sponsor and an 8,604 `pay` frame; the prefix stays below 100,000 in all cases.
- The sponsored spend of an output that holds nothing was sent with a prefix state limit of 529,380, above the 500,000 `MAX_VERIFY_STATE_GAS` of EIP-8141, and was still included. So this devnet did not enforce that cap on this path on that day. The run does not show which node accepted it.
- Inclusion of the sponsored sends seemed slower than the self paid ones (about 260 s, 60 s and 70 s after the send, against about 13 s). These times were watched during the run and are not verified: the run files store the blocks, not the send times.
- Not measured: reimbursement of the sponsor in the `user_op` (the outputs held no token; the sponsored `user_op` moves the 1,000 wei or nothing), a `post_op` frame, and the withdrawal path of the paymaster. About 0.2975 ETH devnet stays in the paymaster.
- The rejected `MODE_AND` send shows only that the transaction was not included in 90 s; no error text came back.

### Spend after a third party deployed the account (devnet, 16 December 2026)

`./run.sh pqsab-third-party` is run M6 of the draft's measurement plan. Anyone can call the factory with the `salt || initcode` of an output. Here the funder EOA plays that third party and deploys the account with a plain type 2 transaction; then the owner spends without a `deploy` frame (`proof`, `self_verify`, `user_op`), using the current nonce of the output, which is 1 after the deploy. Run `runs/20261216T211158Z-pqsab-third-party`, blocks 17319 to 17338, same account build (226 bytes runtime). All numbers are read from devnet receipts of that run.

| case | output held at the deploy | third party deploy, tx gas | deploy tx | owner spend, tx gas | prefix execution used / limit | spend tx |
|---|---:|---:|---|---:|---:|---|
| `m2-control` (deploy frame in the spend) | 0.05 ETH | | | 757,716 | 36,999 / 43,588 | block 17321, [`0x03cab563…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x03cab5630b15e988e27469277ab08378739998ec9a5660007c6cb325c631a694) |
| `m6-1` | 0.05 ETH | 377,118 | block 17323, [`0x374e5703…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x374e57030ae7d944d6936cd4c73e40af6d2587eb6fc955a880158646cb23efac) | 392,288 | 21,689 / 27,300 | block 17325, [`0x2bcc615e…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2bcc615efb09b3f312b820f434e2a0375cf2ec48c46851716f07f3e83e190ac9) |
| `m6-2` | 0.05 ETH | 377,118 | block 17327, [`0xa1fc6918…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xa1fc6918c0ad196b1eb41ca2869d4a0248778cfb024da55a2932568d84d67049) | 392,288 | 21,689 / 27,300 | block 17329, [`0xcd02791c…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xcd02791c4a8fd68fabd133f2a36c9ece97d7320285b3c407fd796c4119a54af3) |
| `m6-3` | 0.05 ETH | 377,118 | block 17331, [`0xb2e7cbb0…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xb2e7cbb0818ec38ffb404f99fc54dad08e940f1c9d5bf149cf378ddecbca990f) | 392,288 | 21,689 / 27,300 | block 17333, [`0x998f2ed6…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x998f2ed6f44dbc85582fc3f965f37ae680d190b5f9f8d7c37fe3382f8748f7f2) |
| `m6-empty` | 0 | 560,718 | block 17334, [`0x1847ee86…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x1847ee863580c1fc09c8e7c242f5fd392f6f42298bbcc7bfba9c86624e4bab76) | 392,288 | 21,689 / 27,300 | block 17338, [`0x46038d82…`](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x46038d824c2b2168b302df8448455a4285d8acbc42622a22aa0b3b156e185ad3) |

All four spends were included with every frame status 1. Their frames, the same in all four:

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
- This run covers only the layout without the `deploy` frame. One account build, one devnet, one run with three repeats of the funded case and one of the empty case.

### Stealth output born as a PQ account (devnet, 17 December 2026)

`./run.sh pqsab-born-pq` measures variant B1 of [research/pqsab-born-pq-plan.md](research/pqsab-born-pq-plan.md): the sender pays the output with one call to the EIP-7997 factory that carries `salt || initcode` and the payment as value, so the output is a deployed PQ only account from its first block; the recipient then spends without a `deploy` frame. Run `runs/20261217T105630Z-pqsab-born-pq`, blocks 21427 to 21437, same account build. B1 payment 566,706 gas (twice) and 566,718, first spend 392,288 in three of three; the B0 control in the same run (transfer, then a first spend that deploys) was 204,600 + 757,716. B1 moves 362,106 gas to the sender and saves the recipient 365,428. The deployed code puts `key_id` on chain while the output is unspent, which links it to the meta-address before the spend; the plan lists this trade-off and the variants not measured yet.

### PQ account pays PQ account, variant B2 (devnet, 17 December 2026)

`./run.sh pqsab-b2` measures variant B2 of [research/pqsab-born-pq-plan.md](research/pqsab-born-pq-plan.md): a deployed PQ only account pays a fresh output with a frame transaction (`proof` leanSPHINCS, `self_verify`, `user_op`) whose batch has one entry `factory, value, salt || initcode`, so the output is deployed and funded in that call, and the recipient spends without a `deploy` frame. Neither transaction carries a secp256k1 proof. Run `runs/20261217T112553Z-pqsab-b2`, blocks 21574 to 21591, B0 and B1 controls in the same run. B2 payment 939,268 gas in three of three, recipient first spend 392,288. The payment pays the calldata floor (409,888, set by the 5,746 byte leanSPHINCS proof) plus the state gas of the new account and its code (529,380); its execution side stays below the floor. Totals, sender plus recipient: B0 962,316, B1 959,006, B2 1,331,556. Details in [research/pqsab-devnet.md](research/pqsab-devnet.md), section 11.

### Payment and announcement in one transaction, variant B3 (devnet, 17 December 2026)

`./run.sh pqsab-b3` measures variant B3: the B2 payment with the ERC-5564 announcement (`announce(3, output, ephemeralPubKey, metadata)`, 1,121 byte key field, 57 byte metadata) as a second entry of the same `user_op` batch, so deploy, funding and announcement are one leanSPHINCS signed transaction with no secp256k1 proof. Run `runs/20261217T122730Z-pqsab-b3`, blocks 21882 to 21896. B3 payment 1,035,012 gas in three of three, B2 control in the same run 939,268, first spend 392,288 in all four. The +95,744 (1,035,012 - 939,268) is the calldata floor of the 1,496 extra batch bytes (PAPER: 1,496 x 64 = 95,744); the announcer's 20,814 execution gas (PAPER: `user_op` frame 45,473 minus 24,659 in the B2 control) stays under the floor. Each payment's `user_op` receipt holds the `Announcement` event. Details in [research/pqsab-devnet.md](research/pqsab-devnet.md), section 14.

### ECDSA free chain (devnet, 17 December 2026)

`./run.sh pqsab-pq-chain` measures a B2 payment whose sender was itself created and funded by another PQ account with a B2 payment: root (one B1 setup call by the funder EOA, the only ECDSA step), then root pays hop, hop pays output, output spends; three repeats. Run `runs/20261217T123504Z-pqsab-pq-chain`, blocks 21920 to 21942. Hop payment 939,268 and output first spend 392,288 in three of three, the same as section 11's B2 with an EOA-created sender; no secp256k1 proof after the root setup. Details in [research/pqsab-devnet.md](research/pqsab-devnet.md), section 15.

### Sponsored first spend of a token-only output, sponsor reimbursed (devnet, 17 December 2026)

`./run.sh pqsab-sponsor-reimburse` runs the draft's test case 3: the output holds only a devnet test token (`sponsor/src/TestToken.sol`), no ETH and no account; the first spend is sponsored by the reference paymaster of the 16 Dec run (`proof`, sponsor `proof`, `deploy`, `only_verify`, `pay`, `user_op`). Run `runs/20261217T113910Z-pqsab-sponsor-reimburse`, blocks 21641 to 21682. Sweep only: 1,056,196 gas. Reimbursement as a second token transfer in the `user_op`: 1,066,052. Reimbursement pulled by a `post_op` frame (`sponsor/src/Settler.sol`) after an approval in the `user_op`: 1,076,868, `post_op` 22,132 execution gas. All three pay the calldata floor plus state gas, so the reimbursement adds only its calldata (9,856 and 20,672). The paymaster withdrawal was requested (`runs/20261217T115013Z-pqsab-withdraw`, 350,236 gas) and can be executed after 12 hours with `./run.sh pqsab-withdraw`. Details in [research/pqsab-devnet.md](research/pqsab-devnet.md), section 13.

### Three outputs per case (devnet, 17 December 2026)

`./run.sh pqsab-repeat` repeats the bootstrap cases that had fewer than three outputs: the factory call of an output that never held ETH, `MODE_AND` self paid, the three sponsored cases and the third party deploy of an empty output. Run `runs/20261217T133032Z-pqsab-repeat`, blocks 22198 to 22263, 45 PASS, 0 FAIL. Every case now has three outputs and every value repeats to the gas unit (572,164; 768,084; 770,068; 948,164; 780,436; 560,718 and 392,288). The sponsored spends use the paymaster of the 16 Dec run, which the run tops up by what they took because its withdrawal is pending. Details in [research/pqsab-devnet.md](research/pqsab-devnet.md), section 18.

### Small account builds under 206 octets (local build and devnet, 17 December 2026)

`./run.sh pqsab-small-sizes` assembles one program per mode with `key_id` (and `ec_addr`) inlined and patched in by the constructor: 165 octets for `MODE_PQ`, 197 for `MODE_AND`, both under the 206 octet limit of a token-only output (226 before). `./run.sh pqsab-small` checked them on the devnet (run `runs/20261217T134740Z-pqsab-small`, 19 PASS, 0 FAIL): self-paid first spends 664,322 (`MODE_PQ`) and 726,274 (`MODE_AND`) gas, sponsored first spends of outputs that held nothing 854,770 and 916,722 with prefix state limits 436,050 and 485,010, within `MAX_VERIFY_STATE_GAS`. Details in [research/pqsab-devnet.md](research/pqsab-devnet.md), section 19.

### Token-only output: measurement plan

[research/token-only-plan.md](research/token-only-plan.md) lists the cases for a token-only output under the 206 octet limit of `MAX_VERIFY_STATE_GAS` (226 build, small builds, a token plus 1 wei, reimbursement, a cap probe) with expected values (PAPER). Not run yet.

## SLH-DSA-SHA2-128s corpus and txpool test

[corpus/slhdsa-128s](corpus/slhdsa-128s) holds 38 SLH-DSA-SHA2-128s cases (32 valid, 6 negative), a cross-check script with `@noble/post-quantum` 0.8.0 (it agrees with the expected result on 38 of 38 cases with the layout `pk | msg | sig`, local run of 17 December 2026 stored in [runs/20261217T180045Z-noble-xcheck](runs/20261217T180045Z-noble-xcheck) with node, npm and noble versions and the input hashes), and the recorded results of sending them as contract-verified EIP-8141 proof frames to the public hegota-devnet-0 RPC on 15 December 2026: 38 cases at 4 validation prefix budgets, 152 sends, and none of the 152 was included on chain. All signed transactions, raw RPC answers and a tx hash per send are included, with offline scripts to recompute the summary.

## Scope and honesty

- Discovery in scheme 3 is hybrid (ML-KEM-768 + secp256k1). Scheme 3 itself spends with secp256k1.
- On hegota-devnet-0 the spend after migration is leanSPHINCS, through EIP-7851 and EIP-8141. Those EIPs are devnet scope, not mainnet. On mainnet today nothing here is post-quantum spending.
- The migration transaction itself is ECDSA-signed. It is the last ECDSA action of each stealth address.
- leanSPHINCS parameters follow the devnet spec (`lean-sphincs@e03316d`, leanVM `bindings-v0.23.0-beta.3`); the scheme is still under review upstream. This repo is a demo; its code has had no external review.
- The author is an independent ERC-8441 implementer, not the author of ERC-8441, EIP-8141 or EIP-7851.

## Credits and license

MIT. spamoor is © ethPandaOps / pk910, MIT (`spamoor/LICENSE-spamoor`). Devnet: https://hegota-devnet-0.ethpandaops.io , spec https://notes.ethereum.org/@ethpandaops/hegota-devnet-0
