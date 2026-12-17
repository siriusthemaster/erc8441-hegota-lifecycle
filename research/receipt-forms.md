# Frame receipt forms on hegota-devnet-0: which client, which form, and the rule the tables use

The public RPC `https://rpc.hegota-devnet-0.ethpandaops.io` is an eRPC load balancer over 23 upstream nodes (seven execution clients). The per frame gas of an EIP-8141 receipt comes back in one of three forms. Earlier runs noted that some stored receipts show a frame's `gasUsed` as execution plus state ("combined form") and others not, without knowing what decides it. This note answers that and lists every stored receipt in the combined form.

## Result: the serving client decides, not the block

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
