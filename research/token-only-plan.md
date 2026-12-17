# Token-only output: measurement plan (row C-046)

Status: plan, 17 December 2026. Nothing in this file is measured. Expected values are PAPER (EIP-8037 and EIP-8141 arithmetic on the devnet receipts named below). The run waits: see "Before the run".

## Why

A token-only output has never held ETH, so it is not an account yet. Its first spend has to create the account inside the `deploy` frame, which costs `1,530 x (L + 120)` state gas, where `L` is the runtime size of the account. The validation prefix may declare at most `MAX_VERIFY_STATE_GAS` = 500,000 state gas, so `L` must be at most 206 octets (B-022). The 226 octet measurement build needs 529,380. On hegota-devnet-0 that cap was not enforced in the transactions sent so far (sections 7 and 13 of `pqsab-devnet.md`), so "included" with the 226 build says nothing about a network that enforces it.

## What exists already (devnet)

- `runs/20261217T113910Z-pqsab-sponsor-reimburse` (C-023): three sponsored token-only first spends with the 226 build, one output each. Sweep-only control 1,056,196 gas = calldata floor 428,896 + `deploy` state 529,380 + one token balance slot 97,920. Prefix state limit 529,380, included.
- Row C-047 (stacked on this branch): small builds, 165 octets (`MODE_PQ`) and 197 octets (`MODE_AND`), to be checked on the devnet with a sponsored first spend of an output that holds nothing per build. That case has the same `deploy` state gas as a token-only output (code plus new account) but no token.
- Fixtures on the devnet that the run can reuse: test token `0x231D235f487c368D2492F9d461AA6f44e9DA1bf3`, settler `0x5F8Ae8625b2260c4CDCa3Eb0311e524Dd749da7F`, reference paymaster build `0x912e15fdfdFBE4FA63c231D315d84489D57cAb69` (owner = funder).

## Cases

Every case: a fresh output receives 100 token units from the funder (no ETH unless the case says so), then a sponsored first spend through the paymaster: `proof` (leanSPHINCS), `proof` of the sponsor (secp256k1), `deploy`, `only_verify`, `pay`, `user_op`. Three outputs per case (method point 1 of the draft's measurement plan).

| case | account | output holds | `user_op` | prefix state limit (PAPER) | `deploy` state gas (PAPER) | expected result |
|---|---|---|---|---:|---:|---|
| T1 | 226 build | 100 tokens | `transfer(sink, 100)` | 529,380 | 529,380 | above the cap: included on devnet-0 as in C-023 (devnet), rejected where the cap is enforced (PAPER) |
| T2 | small `MODE_PQ`, 165 | 100 tokens | `transfer(sink, 100)` | 436,050 | 436,050 | within the cap; transaction gas about 962,802 = 1,056,196 - 93,330 state - 64 floor for one init code octet less (PAPER) |
| T3 | small `MODE_AND`, 197 | 100 tokens | `transfer(sink, 100)` | 485,010 | 485,010 | within the cap; gas not computed (one more proof frame and 40 more init code octets in the floor), NEOVERENÉ |
| T4 | 226 build | 100 tokens and 1 wei | `transfer(sink, 100)`, ETH sweep | 345,780 | 345,780 | B-022 option 4: within the cap; the 183,600 of the new account moves to the sender's 1 wei transfer (PAPER) |
| T5 | small `MODE_PQ`, 165 | 100 tokens | `transfer(sink, 100 - fee)`, `transfer(owner, fee)` | 436,050 | 436,050 | C-023 `reimburse-userop` with the small build; about 972,658 = 1,066,052 - 93,330 - 64 (PAPER) |
| T6 | small `MODE_PQ`, 165 | 100 tokens | as T2 | 500,001 (`deploy` limit padded) | 436,050 | probe of cap enforcement: one send only; "not included" is a timeout, not a proof of rejection |

Values to record per transaction: block, hash, gas used, calldata floor, frame statuses, execution and state gas per frame (read with the C-040 rule; the tool records the receipt form), prefix execution and state limits, payer, the RPC answer of every send. Per case: the spread over three outputs, or "identical in three of three".

## Labels

- Numbers from receipts of the run: devnet, with the tx hash.
- The "expected" columns above: PAPER. T3 total gas: NEOVERENÉ until measured.
- Cap enforcement (T1, T6): only what the public RPC answered on that day. A node configuration is not observed.

## Budget (devnet ETH)

Per output: one token transfer (140,718 gas, funder) and one sponsored spend (about 0.96M to 1.07M gas, paid by the paymaster). 16 outputs with T6 (5 cases x 3 plus one probe), so 16 token transfers and 16 spends, about 18M gas, about 0.02 ETH at the 1 gwei tip that the devnet-0 receipts show. T4 adds 1 wei per output. The paymaster is topped up by what the spends take, as in C-045 and C-047.

## Before the run

1. Stream B row B-076 (the plan of record for this case set) is open. C-046 says: if B-076 wrote a plan, run it. It has not, so this file is the plan and the run waits for B-076 or for Sirius to accept this file instead.
2. The paymaster `0x912e…` has a withdrawal of its whole balance pending (ready 2026-12-17 23:50 UTC; a scheduled job executes it at 01:07 Europe/Bratislava). After that it holds nothing. A sponsored run after the withdrawal needs a new deposit, at least 0.05 ETH devnet, which comes back only through another 12 hour withdrawal.
3. T6 can leave a transaction of the output in some mempool. It is sent last and its output receives no ETH.

## Tooling

`run7` (C-023) has the token, settler and reimbursement code; `run13` (C-047) has the small builds. A `run14` combines them: `newSmallOutput` for T2, T3, T5 and T6, the `run7` token transfer and batches, a 1 wei transfer for T4, `REPEATS` (default 3). Not written yet.
