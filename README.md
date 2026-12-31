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

`./run.sh` builds [ethpandaops/spamoor](https://github.com/ethpandaops/spamoor) at `e6bc9fb` with the small patch in `spamoor/`. The patch adds `MIGRANT_KEY_FILE` (migrate a given EOA), `LEAN_SEED_FILE` (use the recipient-derived seed), `SWEEP_TO` (sweep to the recipient sink), a state-gas budget on the sweep frame so it can create the sink, frame-status-based sweep success, a log line with the migration tx hash, `cmd/leanpk`, and `cmd/pqsab` (the deploy frame measurement below). The ERC-5564 announcer and ERC-6538 registry must already be at their canonical addresses (`0x55649E01…5564`, `0x6538E6bf…6538`); on hegota-devnet-0 they are.

## Result on hegota-devnet-0 (run 20261214T190033Z, chain 705632405)

All checks passed for 3 stealth addresses. Full table with links: [runs/20261214T190033Z/report.md](runs/20261214T190033Z/report.md).

| step | auth | gas used (each) |
|---|---|---:|
| registerKeys(3, 1,250 B), overwriting an existing entry | ECDSA (recipient) | 539,007 |
| registerKeys, first entry for an address (earlier tx) | ECDSA | 4,563,569 |
| pay a fresh stealth address | ECDSA (sender) | 204,600 |
| announce(3, …) | ECDSA (sender) | 105,368 |
| EIP-7851 migration (type 4) | ECDSA, the last one for that address | 178,040 |
| leanSPHINCS frame transfer (type 6) | leanSPHINCS | 385,184 |
| leanSPHINCS frame sweep to a fresh address (type 6) | leanSPHINCS | 568,976 |

Each frame transaction: `PROOF` frame 21,300 gas (leanSPHINCS 21,200 plus access), `VERIFY` 5,293, `SENDER` 3,000. Most of the ~385k is the EIP-8141 calldata floor on the 5,746-byte proof frame. The sweep is higher because creating the fresh sink account costs state gas. After each sweep about 0.0058 ETH of unused fee budget is refunded to the stealth address and stays there.

Examples: migration https://dora.hegota-devnet-0.ethpandaops.io/tx/0x85d5f0fd03d8121f130fd08b22b2de6467d0e2326a63710a04f684f39953051f , leanSPHINCS sweep https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf8f6bd078283af259f0e0602044e06b81b53d0bcc944fc4a873da8d33f4aff80

## Notes found on the way

- **Top-level receipt `status` of frame transactions.** EIP-8141's consensus receipt has no transaction-level status, only per-frame statuses, and says an interface should derive one. Behind the public load-balanced RPC, the same receipt came back with `"status":"0x0"` from some upstream clients and `"0x1"` from others while every frame status was `0x1`. spamoor trusts a reported top-level status, so it flagged successful sweeps as failed; the patch judges by the frame statuses instead.
- **ECDSA after migration.** Upstreams answered a stealth-key-signed transfer with `sender not an eoa`, `sender is not an EOA` or `Sender account not authorized to send transactions`. Once the RPC returned a hash instead; that tx never showed up by hash and the nonce stayed unchanged, and a later resubmit got `txErrorReplacementGasTooLow` from one upstream, which suggests that one node kept it in its local pool. The verifier therefore counts ECDSA as blocked only when the tx is not found and the nonce did not move.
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

The account is `cmd/pqsab/account.geas` in the spamoor patch: a measurement build written for this run, not a reviewed reference implementation. Its runtime code is 226 bytes (173 code, 53 immutable: `key_id`, `mode`, `ec_addr`). `./bin/pqsab initcode` prints the init code prefix and its hash. Dry checks done without funds, through `eth_call` on the devnet: the factory call returns the expected `CREATE2` address, and the batch path of the account runs one and two calls and reverts when a call fails.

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

- The first spend receipts were served by different clients behind the public RPC. One of them (the stored receipt of `0x2e49d681…`) reports the deploy frame `gasUsed` as 361,090, which is 15,310 + 345,780, execution and state together; the others report 15,310 with the state gas in its own field. The tables above use the split form. `report.md` in the run folder shows the stored values as they came.
- An earlier run the same day, `runs/20261216T182949Z-pqsab`, stopped at the 300,000 case on a fee pricing bug in the tool (fixed in the patch). Its `unfunded`, `funded`, `cap-100000` and `cap-100001` results are the same numbers.
- A re-run about two hours later, `runs/20261216T204134Z-pqsab` (blocks 17169 to 17186), gave the same execution and state gas numbers and the same accepted and rejected limits; the error texts of the rejected sends differ. Both runs side by side, with method and limits: [research/pqsab-devnet.md](research/pqsab-devnet.md).
- This is one account build on one devnet on one day.

### MODE_AND and the sponsored layout (devnet, 16 December 2026)

`./run.sh pqsab-and-sponsored` sends the first spend in the other layouts of the draft. Run `runs/20261216T184121Z-pqsab-and-sponsored`, blocks 16568 to 16614, same account build (226 bytes runtime; in `MODE_AND` the immutable `ec_addr` is the address of a second throwaway secp256k1 key). All numbers are read from devnet receipts of that run.

The paymaster is one instance of the EIP-8141 reference `CanonicalPaymaster.sol` with its pay helper `CanonicalPaymasterPay.yul` (EIPs commit `2a8d5a46`, compiled with solc 0.8.30, optimizer 200 runs, no metadata), deployed by the run: helper `0x7F4cf5305f29cF8c501cD54CC641d369b0948415` (85 bytes), paymaster `0x912e15fdfdFBE4FA63c231D315d84489D57cAb69` (1,338 bytes), owner the throwaway funder key. The sponsor's claim is a secp256k1 `proof` frame signed by that owner. Whether the nodes classify this build as a canonical instance cannot be seen from outside; what the run shows is that the public RPC accepted the transactions and they were included.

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
- Inclusion of the sponsored sends took longer than the self paid ones (about 260 s, 60 s and 70 s after the send, against about 13 s).
- Not measured: reimbursement of the sponsor in the `user_op` (the outputs held no token; the sponsored `user_op` moves the 1,000 wei or nothing), a `post_op` frame, and the withdrawal path of the paymaster. About 0.2975 ETH devnet stays in the paymaster.
- The rejected `MODE_AND` send shows only that the transaction was not included in 90 s; no error text came back.

## SLH-DSA-SHA2-128s corpus and txpool test

[corpus/slhdsa-128s](corpus/slhdsa-128s) holds 38 SLH-DSA-SHA2-128s cases (32 valid, 6 negative), a cross-check with `@noble/post-quantum` 0.8.0 that agrees on 38 of 38, and the recorded results of sending them as contract-verified EIP-8141 proof frames to the public hegota-devnet-0 RPC on 15 December 2026: 38 cases at 4 validation prefix budgets, 152 sends, and none of the 152 was included on chain. All signed transactions, raw RPC answers and a tx hash per send are included, with offline scripts to recompute the summary.

## Scope and honesty

- Discovery in scheme 3 is hybrid (ML-KEM-768 + secp256k1). Scheme 3 itself spends with secp256k1.
- On hegota-devnet-0 the spend after migration is leanSPHINCS, through EIP-7851 and EIP-8141. Those EIPs are devnet scope, not mainnet. On mainnet today nothing here is post-quantum spending.
- The migration transaction itself is ECDSA-signed. It is the last ECDSA action of each stealth address.
- leanSPHINCS parameters follow the devnet spec (`lean-sphincs@e03316d`, leanVM `bindings-v0.23.0-beta.3`); the scheme is still under review upstream. This repo is a demo, not audited code.
- The author is an independent ERC-8441 implementer, not the author of ERC-8441, EIP-8141 or EIP-7851.


## Hegota devnet-1

The same lifecycle on hegota-devnet-1 installs the per-address leanSPHINCS key with native SET_KEY. See [devnet1/README.md](devnet1/README.md).

## Implementations tested

- **GHOST (offline adapter, 5f40db4):** [vincenzofamoso/ghost at 5f40db4](https://github.com/vincenzofamoso/ghost/blob/5f40db44038f8325b38a837a76e658041023daaf/docs/interoperability.md) against the fixtures pinned at [`339b51f`](https://github.com/siriusthemaster/erc8441-hegota-lifecycle/tree/339b51f6cd1e332f171da11ed0a9d6c23667f0f6/fixtures/interop). In Node and headless Chrome, the adapter matched all 14 ML-KEM-1024 derivation vectors, 18 explicit-target frame vectors and 36 synthetic receipt vectors, including rejection of the SENDER no-op with `transfer_not_executed`. Unknown and mixed profiles were refused, and the original ML-KEM-768 GHOST profile and its legacy backup restore remained separate. The core tests (105) and extension tests (90) passed, as did 74 headless Chrome checks. This is offline compatibility only: frame gas is modelled, and this did not test live ML-KEM-1024 receiving or spending, or inclusion on hegota-devnet-2.

## Credits and license

MIT. spamoor is © ethPandaOps / pk910, MIT (`spamoor/LICENSE-spamoor`). Devnet: https://hegota-devnet-0.ethpandaops.io , spec https://notes.ethereum.org/@ethpandaops/hegota-devnet-0
