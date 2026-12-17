# Offline tooling for the next devnet (C-108)

Items T1 to T9 of `research/next-devnet-plan.md` (branch `claude/c-C-097-next-devnet-plan`, section 5), as far as they need no transaction and no spec of the next devnet. Each item done here has an offline test against the stored runs in `runs/`. No transaction was sent and no key was read for this work.

| id | item | state on this branch | offline test |
|---|---|---|---|
| T1 | frame receipt execution gas fix (combined form) | done before this branch (C-097, ported by C-045) | `TestFrameGasForms`, `TestStoredReceiptForms` |
| T2 | `receiptForm` per tx row, status mismatch note | done before this branch (C-097, ported by C-045) | `TestReceiptForm`, `TestStoredReceiptForms` |
| T2b | `scripts/build-spamoor.sh` rebuilds when the patch changes | done before this branch | build script run, see C-108 report |
| T3 | receipt per client through the eRPC balancer | **done here**: `pqsab receipts <run-dir>` and the send path fallback | `TestRefetchStoredRuns`, `TestRefetchDisagreement`, `TestSendPathFallback`, `TestRefetchEvidence` |
| T4 | `RPC_URL`, `CHAIN_ID`, `EXPLORER` per devnet; refuse a chain id mismatch | existed; **added here**: `chainGuard` test and a preflight check that `EXPLORER` was set when `RPC_URL` was | `TestChainGuard`, `TestPreflight` |
| T5 | preflight with the factory code check (A7) | **done here**: `pqsab preflight` | `TestPreflight` |
| T6 | account, paymaster and proof encoding rebuild under A1 | left: depends on the EIPs commit the next devnet pins | |
| T7 | spamoor release with SSZ frame transactions (A2) | left: depends on upstream spamoor and on the next devnet spec | |
| T8 | new run command for N1 to N3 (B3 with announcer, failure modes, sponsored after B1, `MODE_AND` under B1) | left: every case is a send whose result only the devnet gives; an offline test could only check that transactions are built, not the expected inclusion or failure | |
| T9 | regenerate `runs/INDEX.md` and the receipt form table after the runs | left: the scripts are on the C-073 and C-040 branches and run after the next devnet runs (and after those branches are merged) | |

## T3: receipts per client

`./bin/pqsab receipts runs/<run-dir>` (after `./scripts/build-spamoor.sh`) reads every stored frame transaction receipt `runs/<run-dir>/receipts/<hash>.json` and asks each execution client once for it, with `X-ERPC-Use-Upstream: *-<client>-1*` and `X-ERPC-Skip-Cache-Read: true`, as C-040 did by hand. It writes `runs/<run-dir>/receipts-per-client/<hash>.<client>.json` (the answer with the `x-erpc-upstream` header, credentials after `#` dropped), `summary.json` and `summary.md`, and exits 1 if the clients differ. The check is case R1 of the plan: tx `gasUsed` equal in every answer, frame status and normalised frame gas equal in every answer that has frame receipts. The answers go to their own folder, not to `receipts/`, so `TestStoredReceiptForms` keeps reading one receipt per transaction.

Send path: when the default upstream still answers without frame receipts (besu form) after the six retries, the run tool now asks geth, nethermind, reth, ethrex, erigon and nimbus-el in that order and takes the first answer with frame receipts. The tx row records the client in `receiptClient`.

Tests (local, no network: a local HTTP server plays the balancer):

- `TestRefetchStoredRuns`: every stored frame receipt with frame receipts, served in the form each devnet-0 client used (combined, pair, split, none). Checks per tx: seven answers, the form per client, the upstream header, frames from geth, agreement, and frame gas equal to the stored receipt under the normalisation rule.
- `TestRefetchDisagreement`: one client with other frame state gas, one with other tx `gasUsed`; both are reported.
- `TestSendPathFallback`: default upstream, geth and nethermind answer in the besu form; the fallback returns the reth answer. All in besu form: no receipt.
- `TestRefetchEvidence` (reads `research/evidence/C-040`, on this branch since C-130; `PQSAB_EVIDENCE` overrides it): the 21 stored devnet-0 answers of C-040 (3 txs x 7 clients) agree; nimbus-el is flagged for top-level status 0x0.

## T5: preflight

`./bin/pqsab preflight` (read only; optional `FUNDER_ADDRESS`, a public address, and `RUN_DIR` to write `preflight.json`) prints PASS or FAIL per check and exits 1 on any FAIL:

- chain id equals `CHAIN_ID`, never 1;
- `EXPLORER` was changed when `RPC_URL` was;
- head age at most `PREFLIGHT_MAX_HEAD_AGE_S` (120);
- head per client behind the balancer: spread at most `PREFLIGHT_MAX_SPREAD` (4) blocks;
- factory `0x4e59b44847b379578588920cA78FbF26c0B4956C` has code that contains CALLVALUE CREATE2 (`34 f5`), A7;
- funder nonce latest = pending.

`TestPreflight` runs it against a fake devnet with all checks good, then with one fault at a time (wrong chain, chain 1, no factory code, factory code without `34 f5`, stale head, one client 100 blocks behind, no client answers, a pending tx, devnet-0 explorer with a new RPC); each fault fails exactly its check. It also checks that every stored run report names the factory the preflight checks. The client version list of `./run.sh devnet-health` (C-072 branch) is not repeated here.

Run the tests: `./scripts/build-spamoor.sh && (cd vendor-src/spamoor && go test ./cmd/pqsab ./txtypes)`.

## C-119: first live read-only run on hegota-devnet-0 (devnet)

Both commands were run once against `https://rpc.hegota-devnet-0.ethpandaops.io` (chain id 705632405) on 17 Dec 2026, read only: no transaction, no signing, no key file read (`KEYS_DIR` pointed at a folder that does not exist, the funder was given only as the public address in `FUNDER_ADDRESS`).

Header handling fix. The balancer honoured `X-ERPC-Use-Upstream` for every request (each `X-Erpc-Upstream` named a node of the client asked), but neither command checked that. An ignored pin or an eRPC failover would have labelled another client's answer with the client asked. Now:

- each per-client answer carries `pin`: `confirmed` (the named upstream is a node of the client, `-<client>-` in its URL), `unconfirmed` (no `X-Erpc-Upstream` header, so the pin cannot be checked), or `other upstream`;
- an `other upstream` receipt is an error for that client and is never compared or used by the send path fallback; `summary.md` and `summary.json` count the answers that were not confirmed;
- preflight leaves an `other upstream` head out of the spread (named in the detail), names clients without the header, stores `upstreamsPerClient` in `preflight.json`, and names the number of pending txs when the funder nonce pending is above latest.

Offline tests: `TestUpstreamPin` (the seven upstream names returned live), `TestRefetchPinIgnored`, `TestPreflightPin`. Removing either check makes its test fail.

Live output (devnet), saved in `runs/`:

| folder | what |
|---|---|
| `20261217T175146Z-preflight-devnet` | preflight, binary before the pin fix: all six checks PASS |
| `20261217T175422Z` to `20261217T175520Z-preflight-devnet` (4) | preflight after the fix, 15 to 20 s apart: all PASS, heads spread 0, all seven pins confirmed, funder nonce latest 159 = pending 159 in every sample |
| `20261217T113910Z-pqsab-sponsor-reimburse/receipts-per-client` | 3 frame txs x 7 clients: all agree, every pin confirmed |
| `20261217T135349Z-warm-split/receipts-per-client` | 15 frame txs x 7 clients: all agree, every pin confirmed |
| `20261217T175627Z-client-versions-devnet` | `web3_clientVersion` per client with the answering upstream |

Receipt forms changed since C-040: erigon (was `pair`) and nimbus-el (was `split`, with top-level status 0x0) now answer in the combined form, and nimbus-el's top-level status is no longer flagged. besu still answers without frame receipts. The client versions differ from the C-072 health check of 12:33 UTC for geth (cdc57cb5 to 189a6185), besu (fb840c4 to a11401a), erigon (5b0d880c to 251ceb6c), reth (0799c5a to 329a28b) and nimbus-el (2bf755e8 to 26a0bc8a); nethermind and ethrex are unchanged. The stored receipts in `runs/*/receipts/` keep the form they were fetched in; the per-client tables of C-040 describe the clients as they were when C-040 fetched its evidence.

## C-130: receipt forms after the redeploy (devnet)

`RECEIPTS_OUT=<folder> ./bin/pqsab receipts runs/<run-dir>` writes the per-client answers to another folder than `runs/<run-dir>/receipts-per-client`, so that a later read of the same run does not overwrite an earlier one. A fresh read of three runs (16 frame txs x 7 clients, 17 Dec 2026 18:00 UTC, read only) is in `runs/20261217T180009Z-receipt-forms-devnet/`, with `web3_clientVersion` before and after. Result and the dated table next to the C-040 one: `research/receipt-forms.md`, table 2. `TestStoredReceiptForms` now checks stored receipts, per-client answers and `versions.tsv` files against the deployment of their time (`devnetDeployments`).
