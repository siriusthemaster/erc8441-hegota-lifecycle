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

`./run.sh` builds [ethpandaops/spamoor](https://github.com/ethpandaops/spamoor) at `e6bc9fb` with the small patch in `spamoor/`. The patch adds `MIGRANT_KEY_FILE` (migrate a given EOA), `LEAN_SEED_FILE` (use the recipient-derived seed), `SWEEP_TO` (sweep to the recipient sink), a state-gas budget on the sweep frame so it can create the sink, frame-status-based sweep success, a log line with the migration tx hash, and `cmd/leanpk`. The ERC-5564 announcer and ERC-6538 registry must already be at their canonical addresses (`0x55649E01…5564`, `0x6538E6bf…6538`); on hegota-devnet-0 they are.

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
