# README claims checked against the run files

Every number, tx hash and address in `README.md` at commit 2ed33b6 was looked up in the files under `runs/` (and `corpus/slhdsa-128s/` for the corpus section). Method: a script took every number of three or more digits and every hex string from the README and searched the run files for it (decimal, and the `0x` hex form used in receipts); each hit was then checked to be in the run folder the README names, and each miss was looked at by hand. Line numbers refer to `README.md` at 2ed33b6. Runs added after 2ed33b6 on other branches are not covered.

Result: 4 claims do not match or are not supported by the run files, 8 are not in any run file (build facts, spec facts or session observations), the rest match. Derived numbers (differences and sums) recompute exactly.

## Mismatches and unsupported claims

| line | README says | run files say | file |
|---:|---|---|---|
| 70 | ECDSA after migration: upstreams answered with error texts (`sender not an eoa`, `sender is not an EOA`, `Sender account not authorized to send transactions`); "Once the RPC returned a hash instead" | `rpcReturnedHash: true` for all three stealth addresses (txs `0x9443a073…`, `0x1ca8843e…`, `0x049c0e4b…`), nonce 4 before and after, not seen on chain or in the pool. None of the three error texts is stored in the run folder. The conclusion (ECDSA blocked: nonce unchanged) matches; "once" does not. | `runs/20261214T190033Z/report.json` (`results[].ecdsaAfterMigration`) |
| 70 | a later resubmit got `txErrorReplacementGasTooLow` from one upstream | not stored | `runs/20261214T190033Z/` |
| 69 | the same receipt came back with top-level `status` 0x0 from some upstreams and 0x1 from others | the lifecycle run stores only 0x1 (`topLevelStatusField`). The claim is supported by later runs: 21 stored frame receipts from nimbus-el carry top-level 0x0 with all frame statuses 0x1 (see `research/receipt-forms.md` on branch `claude/c-C-040-receipt-forms`) | `runs/20261214T190033Z/report.json`; for example `runs/20261216T183236Z-pqsab/receipts/0x12963a26…json` |
| 125 | of the first spend receipts, one reports the combined `gasUsed`, "the others report 15,310 with the state gas in its own field" | true for run `20261216T183236Z-pqsab`, but some later stored receipts use a third form, `gasUsed` = [execution, state] (erigon), and seven more use the combined form | `research/receipt-forms.md` (branch `claude/c-C-040-receipt-forms`) |

## Not in any run file

| line | claim | where it comes from instead |
|---:|---|---|
| 41 | ERC-5564 announcer and ERC-6538 registry at `0x55649E01…5564` and `0x6538E6bf…6538` | canonical addresses; the lifecycle run files do not name the contracts they called |
| 56 | `registerKeys`, first entry for an address (earlier tx): 4,563,569 gas | an earlier tx outside the run folder; no hash in the README |
| 63 | leanSPHINCS proof frame "21,200 plus access" | the 21,300 total is in the run files; the 21,200 split is a spec value |
| 88 | runtime code 226 bytes "(173 code, 53 immutable)" | 226 and `initcodeBytes` 237 are in every pqsab `report.json`; the 173/53 split is from the account source (`cmd/pqsab/account.geas` in the patch) |
| 134 | reference paymaster from EIPs commit `2a8d5a46`, solc 0.8.30, optimizer 200 runs, no metadata | build facts; the run stores the addresses and sizes (85 and 1,338 bytes), which match |
| 117 to 119 | "(45 s wait)" for the three rejected sends | the run stores the error answers, which match; the wait time is not stored |
| 151 | inclusion of the sponsored sends about 260 s, 60 s and 70 s after the send, against about 13 s for self paid | blocks are stored, send times are not |
| 196 | the noble cross-check agrees on 38 of 38 cases | stated in `corpus/slhdsa-128s/README.md`; no output file of `noble_xcheck.mjs` is stored |

## Matches, by README section

- Lifecycle table (lines 53 to 65), run `20261214T190033Z`: 539,007; 204,600; 105,368; 178,040; 385,184; 568,976 in `report.json` `steps`; frames 21,300 / 5,293 / 3,000 in `results[].frameReceipts`; refund "about 0.0058 ETH" = `stealthBalanceWei` 5,779,663,996,017,168 (address 0); 1,250 byte meta-address; tx `0x85d5f0fd…` and `0xf8f6bd07…`; `ok: true`.
- Deploy frame (lines 90 to 127), runs `20261216T183236Z-pqsab`, `20261216T182949Z-pqsab`, `20261216T204134Z-pqsab`: blocks 16525 to 16540 and 17169 to 17186; 15,310 / 529,380 (`0x12963a26…`), 15,310 / 345,780 (`0x2e49d681…`); 21,300, 389, 12,295, 757,716; prefix 36,999 of 43,588 (block 16527) and 100,000 (block 16529, `0x436038bf…`); the three rejection texts of 100,001, 300,000, 300,001 as stored `sendAnswer`; 361,090 combined; run `20261216T182949Z` ends after the 300,000 funding tx (block 16522); rerun with different error texts.
- MODE_AND and sponsored (lines 130 to 153), run `20261216T184121Z-pqsab-and-sponsored`: blocks 16568 to 16614; helper and paymaster addresses, 85 and 1,338 bytes; rows 768,084 / 40,141 / 46,688; 770,068 / 48,703 / 76,688; 948,164; 780,436 / 51,845 / 79,788; per frame 3,100, 431, 8,604, 170; paymaster balance falls 770,068,005,390,476 and 948,164,006,637,148 wei; the `MODE_AND` send without the secp256k1 proof: hash returned, not included within 1m30s, no code at the output; all four tx hashes.
- Third party deploy (lines 155 to 180), run `20261216T211158Z-pqsab-third-party`: blocks 17319 to 17338, all ten tx hashes, 377,118, 392,288, 21,689 / 27,300, 560,718, 21,041.
- B1 (line 184), run `20261217T105630Z-pqsab-born-pq`: blocks 21427 to 21437, 566,706 (twice) and 566,718, 392,288, 204,600 + 757,716, 362,106, 365,428.
- B2 (line 188), run `20261217T112553Z-pqsab-b2`: blocks 21574 to 21591, 939,268 three times, 392,288, 409,888, 529,380, totals 962,316 / 959,006 / 1,331,556.
- Sponsor reimbursement (line 192), runs `20261217T113910Z-pqsab-sponsor-reimburse` and `20261217T115013Z-pqsab-withdraw`: blocks 21641 to 21682, 1,056,196, 1,066,052, 1,076,868, `post_op` 22,132, withdrawal request 350,236, ready 12 hours after the request (unix 1797551424).
- Vouch across frames (line 47), run `20261217T113317Z-vouch-frames`: both tx hashes.
- Corpus (line 196): 38 cases, 32 valid and 6 negative (128 and 24 rows of `txpool_results.csv` over 4 budgets), 152 sends, none included (`results/summary.txt`).

## Derived numbers (PAPER, recomputed from the matched values)

10,368 = 768,084 - 757,716 (line 148). 365,428 = 757,716 - 392,288; 19,648 = 411,936 - 392,288 (line 176). 769,406 = 377,118 + 392,288; 11,690 = 769,406 - 757,716 (line 177). 183,600 = 560,718 - 377,118 = 120 x 1,530 (line 178). 9,856 = 1,066,052 - 1,056,196; 20,672 = 1,076,868 - 1,056,196 (line 192). 345,780 = 226 x 1,530; 529,380 = 345,780 + 183,600 (line 98). All exact.

## Suggested README edits (not made here)

1. Line 70: replace "Once the RPC returned a hash instead" with what the run stores: the RPC returned a hash for all three ECDSA attempts, none was found by hash and the nonce did not move. Drop the error texts and the `txErrorReplacementGasTooLow` sentence, or mark them as seen in the session log and not stored.
2. Line 56: give the tx hash of the 4,563,569 gas `registerKeys`, or mark it as not part of the run.
3. Line 125: mention the third receipt form and point to `research/receipt-forms.md`.
4. Line 151: mark the inclusion times as observed during the session, not stored.
