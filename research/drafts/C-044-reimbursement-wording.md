# Draft wording: the sponsor's reimbursement is a quote or a cap

For the draft ERC "PQ Stealth Account Bootstrap" (`ERCS/erc-draft_pq_stealth_account_bootstrap.md` in siriusthemaster/ERCs, branch `pq-stealth-account-bootstrap`). Not posted or pushed anywhere; Sirius decides where it goes. Source of the point: open point 4 of the sponsor reimbursement run (`runs/20261217T113910Z-pqsab-sponsor-reimburse`, research/pqsab-devnet.md section 13).

## Where

Specification, sponsored layout, as a new paragraph right after the paragraph that starts "`sig` signs `compute_sig_hash(tx)`, which commits to every frame".

## Proposed text

> The reimbursement is fixed when the recipient signs, because `sig` commits to every frame, and no frame can read the gas that the transaction is finally charged. It is therefore a quote, not an exact refund: either an amount the sponsor quoted before the recipient signs, or a cap computed from the declared gas limits of the frames and `max_fee_per_gas`. Under a cap the sponsor keeps the difference between the reimbursement and the fee it actually paid. Wallets SHOULD show the reimbursement to the user as a fixed amount before signing.

## Optional sentence for the Gas section (devnet numbers)

> On hegota-devnet-0 a sponsored first spend of a token-only output reimbursed the sponsor with a cap equal to the fee budget at a 10 gwei fee cap, counted one test token unit per wei. The cap was 11.4 times the fee the paymaster paid with the reimbursement in the `user_op` (block 21677, tx `0x09ac71f7ebe417ca904439c2ae0c57ab9c2f1d908598f9b37d040becbe3818d8`) and 12.3 times with a `post_op` frame (block 21681, tx `0xe9ea161a1b853ad418f9445597e274ee033c3eb48db682e24edc6387180f9d6c`).

Numbers (devnet, `runs/20261217T113910Z-pqsab-sponsor-reimburse/report.md` and the receipts in that folder): paymaster paid 1,066,052,007,462,364 wei and 1,076,868,007,538,076 wei; reimbursed 12,181,320,000,000,000 and 13,289,480,000,000,000 token units; ratios 11.43 and 12.34 (PAPER, division of the two). The one test token unit per wei rate is the test's assumption, not a market rate.

## Also to align

Test case 3 says "Expected: included, paymaster reimbursed from the sweep." With the text above it could read "Expected: included, the sponsor receives the reimbursement amount fixed in the `user_op`."
