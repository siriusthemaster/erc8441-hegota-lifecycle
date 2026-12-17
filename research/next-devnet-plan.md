# Frame transaction stealth spend: measurement plan for the next Hegota devnet

Status: plan, 17 December 2026. Author: Sirius (@siriusthemaster). No transaction was sent for this plan.

Labels used below:

- **devnet**: read from a stored receipt on hegota-devnet-0 (chain id 705632405); the run folder or tx hash is named.
- **PAPER**: computed, with the formula shown.
- **expected**: what the run should show if the stated assumption holds. It becomes a devnet number only when a receipt exists.
- **not measured yet**.
- **NEOVERENÉ**: read or inferred, not verified.

Nothing here is a mainnet number.

## 1. What the next devnet is, as far as public sources say

Sources read on 17 December 2026 (read only):

- `github.com/ethpandaops/hegota-devnets`, branch `master` at `7a37676` (14 Dec): only `network-configs/devnet-0`; the README lists only hegota-devnet-0.
- `notes.ethereum.org/@ethpandaops/hegota-devnet-0` (the spec page): the EIP list and pins below.
- `notes.ethereum.org/@ethpandaops/hegota-devnet-1`: HTTP 404. **The next devnet spec is not public.** This plan is written against the hegota-devnet-0 spec, with the changes the devnet-0 page and the EIPs repo already name as candidates, each marked as an assumption.
- EIPs repo, history of `EIPS/eip-8141.md`; the PRs named on the devnet-0 page.
- `ethereum/pm` issue 2336 (ACDE 251, 17 Dec 2026, 14:00 UTC): agenda only ("Hegotá"); no decisions were read.

hegota-devnet-0 pins that the runs so far depend on (from the spec page): EIP-8141 at EIPs `2a8d5a46` (leanSPHINCS, 5,646 byte signature, 36 byte public key, 21,200 gas, protocol verifiers `0x81a1` and `0x81a3`, `MAX_VERIFY_GAS` 100,000, all frame bytes priced at the floor), EIP-7851 (`SETSELFDELEGATE`, provisional `0xA7`), EIP-8151 at `78597b80` (TSTORE vouching), EIP-8483, EIP-8015, EIP-8365. Seven execution clients: geth, besu, nethermind, reth, erigon, ethrex, nimbus-eth1.

### Candidate changes and the assumption this plan makes for each

| id | change | public state on 17 Dec | effect on this repo's runs | assumption |
|---|---|---|---|---|
| A1 | EIP-8141 commit `17e50434` (17 Dec, after the devnet-0 pin): proof frame data becomes `k (1) \|\| m (1) \|\| key (k) \|\| msg (m) \|\| proof`; the leanSPHINCS key is the 36 byte public key itself, not `keccak256(pk)`; `HASCLAIM` takes `(verifier, offset, length)` and compares a claim in memory, cost `3 + 3 * ceil(length / 32)`; a 40 byte signing hash extension; the secp256k1 claim is `0x2020 \|\| key \|\| msg` | merged in EIPs `master`; not on the devnet-0 page; whether the next devnet pins it is not public | breaks the measurement account (`account.geas` uses the stack form of `HASCLAIM` with `key_id`), the reference paymaster build (its `pay` check is a `HASCLAIM`), and the tool's proof frame encoding and signing hash | **plan for both**: track T6 below is needed if the next devnet pins `17e50434` or later, and not needed if it stays at `2a8d5a46` |
| A2 | EIP-8141 SSZ encoding, PR 12845 (EELS 4145 draft) | open; the devnet-0 page says "moved to devnet-1" | changes the transaction encoding and hash; spamoor `txtypes` would need an upstream update and the patch a rebase | **assume not in the next devnet until its spec says so**; if it is, the run waits for a spamoor release that implements it (T7) |
| A3 | EIP-8151 PR 12854 "lower gas" | merged 15 Dec | changes vouch gas only; the PQSAB spend does not vouch | the vouch frames run (case V1) is re-measured; no PQSAB number depends on it |
| A4 | EIP-7851 opcode number (`0xA7` provisional), set to be finalised at ACDE 251 | open on 17 Dec | the E0 lifecycle run (`./run.sh`) and the vouch migration use `SETSELFDELEGATE` | the tool takes the opcode from spamoor upstream; no PQSAB case uses it |
| A5 | `MAX_VERIFY_STATE_GAS` 500,000 | in EIP-8141 since before devnet-0; devnet-0 did not enforce it (four inclusions with a 529,380 prefix state limit, sections 7 and 13 of `pqsab-devnet.md`) | the sponsored spend of an output that holds nothing needs 529,380 in its prefix | **expect either outcome**; case S2 is written so that both are a result |
| A6 | same seven execution clients behind an eRPC load balancer at `rpc.hegota-devnet-N.ethpandaops.io` | NEOVERENÉ | receipt form handling (section 4) | the preflight (R0) records the client list before any send |
| A7 | the EIP-7997 factory `0x4e59b44847b379578588920cA78FbF26c0B4956C` exists with `CALLVALUE` passed to `CREATE2` | devnet-0 only (code contains `34 f5`) | every PQSAB case | R0 checks the code; if absent, stop (blocked) |

## 2. Cases

Every case below already has a devnet-0 number unless marked new. "Expected" is the devnet-0 number if A1 and A2 do not apply. Under A1 the numbers move; the PAPER column gives the parts that can be computed now.

PAPER effects of A1 on the calldata floor (EIP-8141 `4ac9c0fd`: every RLP byte of every frame at 64 gas, `txtypes.FloorGasPerByte`):

- leanSPHINCS proof frame data: 5,746 bytes now (`key 32 + msg 32 + pk 36 + sig 5,646`), 5,716 bytes under A1 (`2 + pk 36 + msg 32 + sig 5,646`). 30 bytes less, 30 x 64 = **1,920 gas less floor** per leanSPHINCS proof frame. The RLP length prefix is 3 bytes in both.
- secp256k1 proof frame data: 129 bytes now, 131 under A1 (`2 + 32 + 32 + 65`). **128 gas more floor** per secp256k1 proof frame.
- Account code and its init code change with the rebuild (T6). Each runtime byte is 1,530 state gas (EIP-8037) and each byte of `salt || initcode` in the `deploy` frame is 64 gas of floor. The size of the rebuilt account is **not known yet**, so the state gas of the deploy step under A1 is not computed here.

| id | case | command (tool) | expected on the next devnet (devnet-0 value, devnet) | PAPER under A1 | label of the result |
|---|---|---|---|---|---|
| R0 | preflight, read only: chain id, client versions per upstream, head age, factory code, funder nonce latest = pending | `./run.sh devnet-health` (C-072 branch) plus an `eth_getCode` of the factory | all seven clients at one head; factory code contains `34 f5` | | devnet (no tx) |
| P1 | deploy frame, output holds no ETH | `pqsab run` | 15,310 execution, 529,380 state (`0x12963a26…`, `0x4a57b27c…`) | state = (120 + new runtime bytes) x 1,530 | devnet |
| P2 | deploy frame, output holds ETH (first spend) | `pqsab run` | 15,310 / 345,780 | new runtime bytes x 1,530 | devnet |
| P3 | first spend, self paid, `MODE_PQ` | `pqsab run` | 757,716 tx gas; frames 21,300 / 15,310 / 389 / 12,295 | floor -1,920; code part unknown | devnet |
| P4 | prefix execution limit 43,588, 100,000, 100,001, 300,000, 300,001 | `pqsab run` | 100,000 included, 100,001 and above not accepted (`MAX_VERIFY_GAS` 100,000) | unchanged by A1 | devnet, with the RPC answer text per limit |
| P5 | `MODE_AND` self paid; `MODE_AND` without the secp256k1 proof | `pqsab run2` | 768,084 included; negative case not included, no code at the output | floor -1,920 + 128 | devnet; the negative case is "not included within 90 s" |
| S1 | sponsored first spend, output holds 1,000 wei | `pqsab run2` | 770,068, payer = paymaster | floor -1,920 + 128 | devnet |
| S2 | sponsored first spend, output holds nothing (prefix state 529,380 > 500,000) | `pqsab run2` | devnet-0: included at 948,164 (`0xb7491d89…`). Next devnet: **included or rejected**; a rejection would be the first sign that `MAX_VERIFY_STATE_GAS` is enforced | | devnet, with the RPC answer if rejected |
| S3 | sponsored `MODE_AND` | `pqsab run2` | 780,436 | floor -1,920 + 2 x 128 | devnet |
| M6 | spend after a third party deploy, funded x3, empty x1 | `pqsab run3` | deploy 377,118 / 560,718; spend 392,288 | spend floor -1,920 | devnet |
| B1 | born PQ: factory call with value, then spend without `deploy` | `pqsab run4` | 566,706 to 566,718 (zero byte count of the salt, C-039); spend 392,288 | payment: new account + code state gas; spend floor -1,920 | devnet |
| B2 | PQ account pays PQ account | `pqsab run5` | payment 939,268, spend 392,288 | payment floor -1,920 | devnet |
| T3 | sponsored token-only first spend, reimbursement in `user_op` and in `post_op` | `pqsab run7` | 1,056,196 / 1,066,052 / 1,076,868 | floor -1,920 + 128 each | devnet |
| W1 | paymaster withdrawal request, then execution after 12 hours | `pqsab withdraw` | request 350,236 (`0x945b9ca2…`); execution not measured yet | | devnet |
| V1 | EIP-8151 TSTORE vouch across frames | `pqsab run6` | 60,960 / 60,960 / 42,016; vouch dies at the frame boundary | changes under A3 (PR 12854), not computable here | devnet |
| N1 (new) | B3: B2 payment plus the ERC-8441 announcement in one batch | needs a `run8` (T8) and the announcer address on the next devnet | not measured yet | | devnet |
| N2 (new) | failure modes: payment to a wrong salt; factory call to an existing account with value; spend with nonce 0 after a deploy | `run8` (T8) | wrong salt: included, funds at an address with other code; existing account: `CREATE2` fails, the value must come back to the sender; wrong nonce: not included | | devnet, with RPC answers |
| N3 (new) | sponsored first spend after B1 (no `deploy` frame) and `MODE_AND` under B1 | `run8` (T8) | not measured yet | | devnet |
| R1 | per client receipt capture of every included frame tx of the run, read only | T3 | tx `gasUsed` equal from all seven clients; normalised frame gas equal from the six with frame receipts (as on devnet-0, C-040) | | devnet (no tx) |

Order of the cases inside one command is unchanged from the devnet-0 runs, so the run folders stay comparable.

## 3. Budget in devnet ETH

Fees of the devnet-0 runs, from the stored receipts (`sum(gasUsed x effectiveGasPrice)` per run folder; effective price about 1 gwei, fee cap 10 gwei in `report.json`):

| run folder (devnet) | txs | gas | fees |
|---|---:|---:|---:|
| `20261216T183236Z-pqsab` | 8 | 3,110,660 | 0.003111 ETH |
| `20261216T184121Z-pqsab-and-sponsored` (incl. helper 338,919 and paymaster 2,391,331 deploys) | 10 | 6,815,402 | 0.006815 ETH |
| `20261216T211158Z-pqsab-third-party` | 14 | 4,858,381 | 0.004858 ETH |
| `20261217T105630Z-pqsab-born-pq` | 8 | 3,839,310 | 0.003839 ETH |
| `20261217T112553Z-pqsab-b2` | 12 | 6,874,972 | 0.006875 ETH |
| `20261217T113317Z-vouch-frames` (incl. 5,402,484 fixture deploy) | 7 | 6,066,408 | 0.006066 ETH |
| `20261217T113910Z-pqsab-sponsor-reimburse` (incl. token and settler deploys) | 9 | 7,079,511 | 0.007080 ETH |
| `20261217T115013Z-pqsab-withdraw` | 1 | 350,236 | 0.000350 ETH |
| sum | 69 | 38,994,880 | 0.038994 ETH |

Plan for the next devnet (PAPER, from the table):

- **Fees at about 1 gwei**: one pass of P1 to W1 plus V1 is about 0.039 ETH; P1 to P4 are run twice (+0.0031); N1 to N3 are new, assume one more B2 sized run (+0.0069). About **0.05 ETH**.
- **Fees at the 10 gwei cap** (the tool never pays more than its cap): ten times that, about **0.5 ETH**. This is the bound to fund for.
- **Working capital, returned**: 0.05 ETH per open output (swept back in its spend), 0.23 ETH for the B2 sender account (swept back), about 0.3 ETH paymaster deposit (returned by W1 only after the 12 hour delay).
- **Funding request: 1.5 ETH devnet** for the funder of the next devnet: 0.5 fee bound + 0.6 working capital + margin for one failed deploy (the 3,000,000 gas fixture deploy of devnet-0 cost 0.003 ETH).

One caveat from the stored files: the receipts of `runs/20261217T104730Z-vouch` (the TypeScript vouch tool, not `cmd/pqsab`) carry `effectiveGasPrice` 137,438,953,479 wei, which would make that run's fees 13.3 ETH; the funder balances in the reports (about 6.1 ETH) do not fit that. Not explained, NEOVERENÉ. That tool has no fee cap check like `cmd/pqsab`; it is not part of this plan, and it should not be run on the next devnet before it gets one.

## 4. Receipt forms per client (from C-040) and what the tool does with them

The public RPC is load balanced; the client that serves the receipt decides its form (C-040, `research/receipt-forms.md` on branch `claude/c-C-040-receipt-forms`, 21 answers in `research/evidence/C-040/`).

| client | frame gas form | top-level status | frame fields | tool behaviour after this branch |
|---|---|---|---|---|
| geth, nethermind, reth, ethrex | combined: `gasUsed` = execution + state, plus `executionGasUsed`, `stateGasUsed` | correct | yes | execution from `executionGasUsed`, state from `stateGasUsed` (fixed here, T1) |
| erigon | pair: `gasUsed` = [execution, state] | correct | yes | first and second element (already correct) |
| nimbus-el | split: `gasUsed` = execution, `stateGasUsed` = state | **0x0** while every frame is 0x1 | yes | execution and state read as is; the row gets `receiptForm` "split" and a note naming the status mismatch (T2) |
| besu | none: no `payer`, no `frameReceipts` | correct | no | row note "receipt has no usable frame receipts (form none)"; frame checks then FAIL as before. Refetch from another client is T3, not done |

Rules for the next run, whatever client set it has:

1. Frame gas is read with the normalisation rule: execution = `executionGasUsed` if present, else `gasUsed[0]` if a list, else `gasUsed`; state = `stateGasUsed`, else `gasUsed[1]`. Done in the decoder (T1).
2. Every frame tx row records `receiptForm` (combined, pair, split, single, none) in `report.json` (T2).
3. A receipt without frame receipts is never used for frame numbers; tx `gasUsed` from it may be used.
4. The top-level `status` of a frame receipt is not used for success; the frame statuses are. A 0x0 with all frames 0x1 is recorded as a note.
5. R1 fetches each included frame tx once per client and stores the answers with the `x-erpc-upstream` header, as C-040 did by hand.

## 5. Tooling changes

| id | change | state |
|---|---|---|
| T1 | **C-040 execution gas fix.** `txtypes/frame_receipt.go` (`frameGasUsed`): a plain number `gasUsed` no longer overwrites an `executionGasUsed` or `regularGasUsed` sibling. Before, a combined receipt stored the sum as execution gas (361,090 for the deploy frame, 554,039 for the b2-3 `user_op`, prefix "used" 382,779). | **done in this branch** (spamoor patch) |
| T1 test | `txtypes/frame_receipt_forms_test.go`: the deploy frame of `0x720eff1d…` in all four encodings must decode to 15,310 / 345,780. `cmd/pqsab/receipts_test.go` `TestStoredReceiptForms`: decodes every stored frame receipt in `runs/*/receipts` with the tool's decoder and compares each frame with the normalisation rule computed from the raw JSON; pins the four combined receipts that carry state gas. Offline, no key, no network. | **done**; both fail without T1 and pass with it (section 6) |
| T2 | `cmd/pqsab`: `receiptForm()` classifies each frame receipt; `txRow.receiptForm` in `report.json`; note on a top-level status 0x0 with all frames 0x1; the "no usable frame receipts" note names the form | **done**; unit test `TestReceiptForm` |
| T2b | `scripts/build-spamoor.sh`: the binaries are reused only if `bin/.patch-sha256` matches the patch; otherwise `vendor-src/spamoor` is reset to the pinned commit and the current patch applied. Before, a machine with existing `bin/pqsab` kept the old decoder, and a changed patch could not be applied on top of the old one. | **done** |
| T3 | receipt refetch per client: after inclusion, fetch `eth_getTransactionReceipt` once per client with `X-ERPC-Use-Upstream: *-<client>-1*` and `X-ERPC-Skip-Cache-Read: true`, store each answer under `receipts/<hash>.<client>.json`, and take frame numbers from a client with frame receipts when the first answer is besu | not done: needs network to test; read only calls, no key |
| T4 | parameterise per devnet: `RPC_URL`, `CHAIN_ID`, `EXPLORER` are already environment variables of `run.sh` and `cmd/pqsab`; the defaults stay devnet-0. For the next devnet set the three; the tool refuses a chain id mismatch | exists |
| T5 | preflight: `./run.sh devnet-health` (C-072) before every send block, plus the factory code check of A7 | script exists on the C-072 branch; factory check not done |
| T6 | only under A1: account rebuild (`account.geas`: claim in memory, `HASCLAIM(verifier, offset, length)`, store the 36 byte public key, which changes the immutables and the runtime size), paymaster rebuild from the reference sources at the pinned commit, proof frame encoding and 40 byte signing hash in the tool. Check offline against the `tests-hegota-devnet` release of the next devnet before any send | not done; depends on the next devnet's pin |
| T7 | only under A2: spamoor upstream release with SSZ frame transactions, then rebase the patch | not done; depends on upstream |
| T8 | `run8` for N1 to N3 (B3 with the announcer call, failure modes, sponsored after B1, `MODE_AND` under B1) | not done |
| T9 | after the runs: regenerate `runs/INDEX.md` (`scripts/runs-index.py`, C-073 branch) and `scripts/receipt-forms.py` (C-040 branch) over the new run folders | scripts exist on their branches |

## 6. Checks of this branch (no transaction)

- `go test ./cmd/pqsab ./txtypes` in a clean clone of spamoor `e6bc9fb` with the regenerated patch: ok.
- `TestStoredReceiptForms` over the 37 stored frame receipts: by form combined 8, pair 8, split 21 (the C-040 count); 21 with top-level status 0x0 and all frames 1 (all nimbus-el). With the old `frame_receipt.go` the same test reports 4 frame errors (361,090 and 554,039 as execution).
- `TestFrameGasForms`: the combined cases fail with the old decoder (execution 361,090) and pass with T1.
- `gofmt -l` and `go vet` on `cmd/pqsab`, `cmd/leanpk`, `txtypes`: clean.

Run: `./scripts/build-spamoor.sh && (cd vendor-src/spamoor && go test ./cmd/pqsab ./txtypes)`.

## 7. Run order on the next devnet

1. Read the next devnet spec when it is public; set A1 and A2 to yes or no. If A2 is yes, stop until T7.
2. R0 preflight (read only). Stop if the factory is missing (A7) or the chain id does not match.
3. Under A1: T6, then the offline check against the devnet test release. No send before it passes.
4. Fund a new throwaway funder from the faucet (1.5 ETH devnet, section 3). Use a key made for that devnet only; nothing is shared with another agent's sends. Check funder nonce latest = pending before each block.
5. P1 to P4 (`./run.sh pqsab`), twice, some hours apart.
6. P5, S1 to S3 (`./run.sh pqsab-and-sponsored`); deploys the paymaster used by T3 and W1.
7. M6 (`./run.sh pqsab-third-party`).
8. B1 (`./run.sh pqsab-born-pq`), B2 (`./run.sh pqsab-b2`).
9. T3 (`./run.sh pqsab-sponsor-reimburse`), which ends with the W1 withdrawal request.
10. N1 to N3, once T8 exists.
11. V1 (`./run.sh vouch-frames`).
12. R1 per client receipts over all included frame txs (T3 tool, or by hand as in C-040).
13. W1 execution after the 12 hour delay (`./run.sh pqsab-withdraw`).
14. T9; then a data pack section per run with devnet numbers next to the devnet-0 numbers, labelled per network.

## 8. Limits

- The next devnet spec is not public on 17 December 2026; A1 to A7 are assumptions. The ACDE 251 outcome was not read.
- The budget is PAPER from devnet-0 receipts at about 1 gwei; base fee on another devnet can differ.
- The account is the unreviewed 226 byte measurement build; under A1 it has to be rebuilt and every state gas number of the deploy step changes.
- Receipt forms are those of the devnet-0 client builds (C-072: Geth v1.17.12-unstable, besu v26.12-develop, Nethermind v2.4.0-preview, erigon 3.10.0-dev, reth v2.12.1, ethrex v33.0.0, Nimbus v0.4.5); new builds may change them, which is why T2 records the form per row.
