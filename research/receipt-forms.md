# Frame receipt forms on hegota-devnet-0: which client, which form, and the rule the tables use

**Two deployments.** The execution clients of hegota-devnet-0 were redeployed on 17 December 2026 between 13:53 and 17:55 UTC. The C-040 sections below (table 1, "Result" to "Limits") are kept as written: they describe the clients before the redeploy. Table 2 at the end ([after the redeploy](#table-2-after-the-redeploy-of-17-december-2026-c-130)) is a fresh read of the same three transactions. The normalisation rule is the same for both.

The public RPC `https://rpc.hegota-devnet-0.ethpandaops.io` is an eRPC load balancer over 23 upstream nodes (seven execution clients). The per frame gas of an EIP-8141 receipt comes back in one of three forms. Earlier runs noted that some stored receipts show a frame's `gasUsed` as execution plus state ("combined form") and others not, without knowing what decides it. This note answers that and lists every stored receipt in the combined form.

## Result: the serving client decides, not the block

### Table 1: before the redeploy (C-040, fetched 17 December 2026 before 12:31 UTC)

The same receipt (same tx, same block) was fetched once from each execution client on 17 December 2026 with eRPC directives (`X-ERPC-Use-Upstream: *-<client>-1*`, `X-ERPC-Skip-Cache-Read: true`; the answering upstream is in the `x-erpc-upstream` response header). Three txs: `0x720eff1d…` (first spend with a deploy frame), `0x7cf8ed41…` (B2 payment, state gas in the `user_op`), `0xe9ea161a…` (sponsored spend with `post_op`). All 21 answers are in [evidence/C-040/](evidence/C-040/).

| client (upstream) | frame receipt form | example: deploy frame of `0x720eff1d…` | top-level `status` | `payer` and `frameReceipts` |
|---|---|---|---|---|
| geth (`rpc-lighthouse-geth-1`) | combined: `gasUsed` = execution + state, plus `executionGasUsed` and `stateGasUsed` | `gasUsed` 0x58282 (361,090), `executionGasUsed` 0x3bce (15,310), `stateGasUsed` 0x546b4 (345,780) | 0x1 | yes |
| nethermind (`rpc-ethlambda-nethermind-1`) | combined, same fields | same | 0x1 | yes |
| reth (`rpc-prysm-reth-1`) | combined, same fields | same | 0x1 | yes |
| ethrex (`rpc-ethlambda-ethrex-1`) | combined, same fields | same | 0x1 | yes |
| erigon (`rpc-lighthouse-erigon-1`) | pair: `gasUsed` = [execution, state] | `gasUsed` [0x3bce, 0x546b4] | 0x1 | yes |
| nimbus-el (`rpc-teku-nimbusel-1`) | split: `gasUsed` = execution, `stateGasUsed` = state | `gasUsed` 0x3bce, `stateGasUsed` 0x546b4 | **0x0** although every frame status is 0x1 | yes |
| besu (`rpc-nimbus-besu-1`) | no frame receipts | | 0x1 | no |

For each of the three txs, the transaction `gasUsed` is the same from all seven clients (757,716; 939,268; 1,076,868), and after normalising to (execution, state) the frame values of the six clients that return frame receipts are identical. So the numbers agree and only the encoding differs. Since all seven answers describe the same tx in the same block, the block (and the client that built it) does not choose the form; the client that serves the receipt does.

Two side findings from the same answers: the top-level `status` 0x0 that the README notes for some upstreams comes from nimbus-el, which reports 0x0 for frame transactions whose frames all succeeded; and besu drops `payer` and `frameReceipts` entirely, so a tool that reads frames must not accept a besu answer.

## Stored receipts in runs/

`python3 scripts/receipt-forms.py` lists all 37 frame receipts stored under `runs/*/receipts/` (state at commit 2ed33b6) with their form and the client guessed from the key order of the stored JSON (the tools saved the answer as served, and each client orders the top-level keys in its own way; the evidence answers give the reference order). Count: split from nimbus-el 21, pair from erigon 8, combined from reth 7, combined from geth 1.

The receipts in the combined form (`python3 scripts/receipt-forms.py combined`), frames as execution/state:

| run | tx | block | form | client (key order) | top-level status | tx gasUsed | frames, execution/state |
|---|---|---:|---|---|---|---:|---|
| 20261216T183236Z-pqsab | 0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396 | 16527 | combined | geth | 0x1 | 757,716 | 21300/0 15310/345780 389/0 12295/0 |
| 20261217T105630Z-pqsab-born-pq | 0x720eff1d6da20c34c322410a0fe39e1c4ca2910fc42df257ac9b9b503d90e28a | 21428 | combined | reth | 0x1 | 757,716 | 21300/0 15310/345780 389/0 12295/0 |
| 20261217T105630Z-pqsab-born-pq | 0x9db880c41a6ef00a8957c96be69dff205fe863db62e1c2e478ed1ab216e3691e | 21431 | combined | reth | 0x1 | 392,288 | 21300/0 389/0 12295/0 |
| 20261217T112553Z-pqsab-b2 | 0x1cbeecb0a42fb4fcede1243ca64f615a7880c2543d517113a32c97ad668e8287 | 21579 | combined | reth | 0x1 | 392,288 | 21300/0 389/0 12295/0 |
| 20261217T112553Z-pqsab-b2 | 0xabc8a0f82af82de67aa4906d6718256cd44da72f0c3b9db3c0311f298c9c9419 | 21588 | combined | reth | 0x1 | 939,268 | 21300/0 389/0 24659/529380 |
| 20261217T112553Z-pqsab-b2 | 0xbb793b0494c5e4d66cbada84c678ffe013417e00d889bf18d301a5f413e4e197 | 21576 | combined | reth | 0x1 | 757,716 | 21300/0 15310/345780 389/0 12295/0 |
| 20261217T112553Z-pqsab-b2 | 0xe37fb2e282c486e4e0977f842cb84d271df07fdfd367217ffea2c27d934388e4 | 21591 | combined | reth | 0x1 | 392,288 | 21300/0 389/0 12295/0 |
| 20261217T113317Z-vouch-frames | 0x89323eebfd488312759295d5b111bfab59dff191016ead7aa37786f685ed0279 | 21617 | combined | reth | 0x1 | 42,016 | 3100/0 100/0 17741/0 |

frame receipts: 37; combined from geth: 1; combined from reth: 7; pair from erigon: 8; split from nimbus-el: 21

Only four of the eight carry state gas in a frame, so only for those does the combined `gasUsed` differ from the execution gas: `0x2e49d681…` and `0x720eff1d…` and `0xbb793b04…` (deploy frame 361,090 = 15,310 + 345,780) and `0xabc8a0f8…` (b2-3 `user_op` 554,039 = 24,659 + 529,380).

## The rule the tables use

Per frame: execution gas = `executionGasUsed` if the field is present, else the first element of `gasUsed` if it is a list, else `gasUsed`. State gas = `stateGasUsed`, or the second element of a `gasUsed` list. This is the "split form" the README and `research/pqsab-devnet.md` tables use; `scripts/receipt-forms.py` applies it and checks that `gasUsed` = execution + state wherever `executionGasUsed` is present.

The run tool (`cmd/pqsab` in the spamoor patch) decodes frame gas through spamoor's `txtypes.Receipt` and does not apply this rule: for a combined form receipt it records the combined value as execution gas. That is why `report.md` in three run folders shows a deploy frame "execution" of 361,090 and a prefix "used" of 382,779 (instead of 36,999), and why b2-3 shows 554,039 for its `user_op`. The check line "validation prefix execution limits 43588 (used 382779)" in `runs/20261216T183236Z-pqsab/report.md` is marked PASS with that combined value; the limit check itself does not depend on it. The run folders are left as recorded; the README and research tables already use the rule above.

## Limits

- One answer per client per tx, one node per client (the eRPC upstream named in the header), fetched on 17 December 2026. Client versions behind each upstream were not read here.
- The client guess for stored receipts rests on the key order and is a fingerprint, not a header; the stored answers did not keep the `x-erpc-upstream` header.

## Table 2: after the redeploy of 17 December 2026 (C-130)

Fetched 17 December 2026, 18:00:21 to 18:01:06 UTC, with `./bin/pqsab receipts` (the tool of C-108 and C-119, which sends the same eRPC directives as C-040 and checks that the `X-Erpc-Upstream` header names a node of the client asked), read only: no key, no signing, no transaction. Output in `runs/20261217T180009Z-receipt-forms-devnet/` (devnet): every stored frame transaction of three runs (`20261217T105630Z-pqsab-born-pq`, `20261217T112553Z-pqsab-b2`, `20261217T113910Z-pqsab-sponsor-reimburse`), 16 txs x 7 clients = 112 answers, every pin confirmed, all 16 txs agree. The three txs of table 1 are among them.

| client (upstream) | frame receipt form | example: deploy frame of `0x720eff1d…` | top-level `status` | `payer` and `frameReceipts` |
|---|---|---|---|---|
| geth (`rpc-lighthouse-geth-1`) | combined: `gasUsed` = execution + state, plus `executionGasUsed` and `stateGasUsed` | `gasUsed` 0x58282 (361,090), `executionGasUsed` 0x3bce (15,310), `stateGasUsed` 0x546b4 (345,780) | 0x1 | yes |
| nethermind (`rpc-ethlambda-nethermind-1`) | combined, same fields | same | 0x1 | yes |
| reth (`rpc-prysm-reth-1`) | combined, same fields | same | 0x1 | yes |
| ethrex (`rpc-ethlambda-ethrex-1`) | combined, same fields | same | 0x1 | yes |
| erigon (`rpc-lighthouse-erigon-1`) | combined, same fields (was pair) | same | 0x1 | yes |
| nimbus-el (`rpc-teku-nimbusel-1`) | combined, same fields (was split) | same | 0x1 (was 0x0) | yes |
| besu (`rpc-nimbus-besu-1`) | no frame receipts (unchanged) | | 0x1 | no |

Transaction `gasUsed` from all seven clients: 757,716 (`0x720eff1d…`), 939,268 (`0x7cf8ed41…`), 1,076,868 (`0xe9ea161a…`), the same as in table 1. Normalised frame values agree across the six clients with frame receipts for all 16 txs. nimbus-el also writes frame `status` as the string `0x1` now (table 1 evidence: the number 1). So after the redeploy only two forms are served: combined from six clients, none from besu. The pair and split forms remain in the stored receipts of runs up to 20261217T135349Z (`runs/*/receipts/`), which keep the form they were fetched in.

### Client versions of the two deployments

`web3_clientVersion` per client, one node per client as picked by `X-ERPC-Use-Upstream: *-<client>-1*` (devnet).

| client | table 1 deployment: C-072 health check, 17 Dec 12:33:13 UTC (branch `claude/c-C-072-devnet-health`) | table 2 deployment: 17 Dec 18:00:10 and 18:03:00 UTC (`versions.tsv`, `versions-after.tsv`), same as C-119 at 17:56:27 UTC |
|---|---|---|
| geth | Geth/v1.17.12-unstable-cdc57cb5-20261215 | Geth/v1.17.12-unstable-189a6185-20261217 |
| nethermind | Nethermind/v2.4.0-preview+21bb37f3 | Nethermind/v2.4.0-preview+21bb37f3 (unchanged) |
| reth | reth/v2.12.1-0799c5a | reth/v2.12.1-329a28b |
| ethrex | ethrex/v33.0.0-hegota-devnet-0-0972f6ab | ethrex/v33.0.0-hegota-devnet-0-0972f6ab (unchanged) |
| erigon | erigon/3.10.0-dev-5b0d880c | erigon/3.10.0-dev-251ceb6c |
| nimbus-el | Nimbus/v0.4.5-2bf755e8 | Nimbus/v0.4.5-26a0bc8a |
| besu | besu/v26.12-develop-fb840c4 | besu/v26.12-develop-a11401a |

C-040 did not read client versions. The table 1 column is the closest read: C-072, about two minutes after the C-040 commit (12:31 UTC). For geth, besu and nimbus-el the C-072 read came from another node of the same client than the C-040 answers (`prysm-geth-1`, `prysm-besu-1`, `silver-nimbusel-1`). Clients with an unchanged version (nethermind, ethrex) also kept their form.

### Redeploy window

The last stored run with pair and split receipts started at 13:53:49 UTC (`20261217T135349Z-warm-split`); the first answers with every client combined are C-119's at 17:55:44 UTC. The redeploy lies between; no read in this repo falls inside that window.

### Tests per deployment

`TestStoredReceiptForms` (spamoor patch, `cmd/pqsab/receipts_test.go`) now holds both deployments (`devnetDeployments`: time bounds, version commit and form per client, top-level status flag) and checks, offline:

- every stored receipt in `runs/*/receipts/` is in a form that some client of the deployment of its run time served (108 receipts, all before the redeploy);
- every per-client answer under `runs/` has the form and status flag of its client in the deployment of its fetch time (238 answers after the redeploy: C-119 and C-130), and the C-040 evidence in `research/evidence/C-040/` those of the first deployment (21 answers);
- every `runs/*/versions.tsv` names the commits of the deployment of its read time; a future read with other commits fails until a third deployment is added;
- a fetch time between the two deployments fails as not attributable.
