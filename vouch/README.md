# EIP-8151 vouch: TSTORE rule against the VOUCH precompile

EIP-8151 makes `ecRecover` return nothing for an account whose code is neither empty nor an EIP-7702 delegation. Such an account can still vouch for one signature. Two rules for that exist:

- **TSTORE rule**, in the EIP since ethereum/EIPs `78597b80`: the account holds a non-zero value in its own transient storage at `keccak256(keccak256("EIP-8151 vouch") || hash || v || r || s)`.
- **VOUCH rule**, proposed in ethereum/EIPs PR 12949 (head `dbd6e37f`, open on 17 Dec 2026): the account calls a new precompile at `0x12` with `hash || v || r || s`. The pair `(caller, keccak256(input))` goes into a per-transaction set. Price `VOUCH_GAS = 100`.

This folder runs both under one harness.

## Files

- `src/VouchFixture.sol`: one account code with 14 variants behind a single entry point `run(variant, ecRecover address, input)`. It measures the vouch step and two `ecRecover` calls with `gasleft()` differences and emits them. It has no authorization check, so it is a fixture for throwaway accounts, not an account.
- `src/Models.sol`: local models of `ecRecover` under each rule and of the VOUCH precompile, for an EVM that has neither.
- `test/VouchVsTstore.t.sol`: the same matrix against both rules (6 tests, no dependencies).
- `../src/vouch.ts`: the devnet run. It deploys the fixture, migrates a fresh EOA to it with EIP-7851 (`0xef0101 || fixture`), and sends one transaction per variant.

```
./run.sh vouch-test     # local, both rules
./run.sh vouch-probe    # devnet, read-only, state override, no key
./run.sh vouch          # devnet, needs the funded pqsab funder key
```

## Where each rule was measured

hegota-devnet-0 (chain 705632405, 17 Dec 2026) implements the TSTORE rule. It does not implement PR 12949: `eth_config` lists no precompile at `0x12`, and a call to `0x12` behaves as a call to an account without code (it succeeds in a static context and with 99 gas, and vouches for nothing). A GitHub search on 17 Dec 2026 found no client or spec implementation of the PR. So:

- TSTORE variants: **devnet**, run `../runs/20261217T104730Z-vouch/`, 22 transactions (4 setup, 14 variants, 4 controls), 14 checks pass.
- VOUCH variants: **local** (Foundry 1.10.1, revm, cancun), against the model in `src/Models.sol`. Behaviour is the model's reading of the PR text. Its gas is not the precompile's gas, so the VOUCH price below is PAPER.
- The TSTORE variants also run locally, and their outcomes there equal the devnet outcomes, which is the check that the harness and the `ecRecover` model are sound on the side that can be compared.

## Gas

| quantity | TSTORE rule | VOUCH rule |
|---|---:|---:|
| vouch step, as measured by the fixture | 171 devnet, 171 local | 225 PAPER (125 + 100) |
| the same without the fixture's stack handling | 160 PAPER: KECCAK256 of 160 bytes 60, TSTORE 100 | 200 PAPER: warm call 100, VOUCH_GAS 100 |
| withdraw the vouch | one more TSTORE; the transaction with it used 313 gas more (devnet, two receipts with different input bytes) | not possible |
| `ecRecover` of a vouched signature (the account is warm) | 3,325 devnet (3,200 by the EIP, plus the fixture's call handling) | same lookup, "adds no gas" by the PR; not measured |
| `ecRecover`, recovered account cold | 6,225 devnet, with or without code | unchanged by the PR |
| a frame calling the account after another frame warmed it | 5,800 less execution gas: 2,900 for the account address, 2,900 for its delegation target (devnet, run `runs/20261217T132016Z-warm-split`, three repeats) | same |
| a call to `0x12` today | cold 3,025 devnet, 2,625 local; warm 125 devnet, 125 local | |

The 125 is a warm `CALL` to `0x12` with 128 bytes of input, measured on the devnet where `0x12` is still an empty account (variant `VOUCH_WARM`). A precompile is always warm, so a `VOUCH` call should cost that plus `VOUCH_GAS`: 225. That number is PAPER until a client implements the precompile. The local model at `0x12` used 745 gas warm; that is the cost of its Solidity code and says nothing about the precompile.

Per vouch the VOUCH rule costs about 54 gas more than the TSTORE rule (PAPER, 225 against 171). Both are small next to the 3,200 of the `ecRecover` call they enable.

## Semantics and failure modes

Outcome of `ecRecover` for the account's signature after each vouch step. "devnet" means a transaction on hegota-devnet-0, "local" the Foundry test, "PAPER" the EIP or PR text only.

| case | TSTORE rule | VOUCH rule |
|---|---|---|
| vouch, then recover twice | account, account (devnet, local) | account, account (local) |
| no vouch | empty (devnet, local) | empty (local) |
| vouch for another signature over the same hash | empty (devnet, local) | empty (local) |
| another account vouches for the signature | empty (devnet, local) | empty (local) |
| any caller asks while the vouch is set | account (local) | account (local) |
| vouch in a sub-call that reverts | gone (devnet, local) | gone (local) |
| vouch in a static context | TSTORE halts, the sub-call loses its gas (devnet, local) | the precompile halts, the sub-call loses its gas (local) |
| `DELEGATECALL` or `CALLCODE` to `0x12` | not applicable | vouches for nothing, call succeeds (local) |
| less than 100 gas sent to `0x12` | not applicable | call fails, no vouch (local, threshold approximate) |
| withdraw before the transaction ends | TSTORE 0, next recover is empty (devnet, local) | not possible (PAPER, PR text) |
| next transaction | gone (devnet, local) | gone (local) |
| next frame of an EIP-8141 frame transaction | gone (devnet, run `runs/20261217T113317Z-vouch-frames`, tx 0x53390c34...) | still set (PAPER) |
| next frame inside one atomic batch | gone (devnet, tx 0xb5d7c794...) | still set (PAPER) |
| vouch and recover in one `DEFAULT` frame (caller `ENTRY_POINT`) | account, account (devnet, run `runs/20261217T124431Z-vouch-verify-default`, tx 0x7ebbd83d...) | account (PAPER) |
| next frame, `SENDER` to `DEFAULT`, `DEFAULT` to `SENDER`, `DEFAULT` to `DEFAULT` | gone in all three (devnet, txs 0x19428129..., 0x53e143d0..., 0x5e5351f5...) | still set (PAPER) |
| recover in a `VERIFY` frame | not observed: probe paymaster sends were never included (research/pqsab-devnet.md section 16) | not observed |
| the vouch step of the other rule | a call to `0x12` does nothing (devnet, local) | a TSTORE of the slot does nothing (local) |
| code run by `DELEGATECALL` from the account | can vouch (PAPER) | can vouch (PAPER) |
| a contract that already calls `0x12` | no effect | now pays 100 gas, and halts if the call is static (PAPER; devnet today: static call succeeds) |

## Limits

- One devnet run, one account, one fixture build. The `ecRecover` and vouch step numbers were the same in every transaction of the run.
- The fixture's numbers include a few gas of `PUSH`, `GAS` and `SUB` around the measured instruction: 11 for the TSTORE step, 25 for a call.
- The TSTORE cross-frame rows were measured on the devnet on 17 December (`./run.sh vouch-frames`, see below). The VOUCH cross-frame rows are from the PR 12949 text.
- The local `ecRecover` model reads the account's transient storage through a view function of the fixture. The real precompile reads it directly.
- The local VOUCH model treats its own transient storage as the per-transaction set. That gives the three properties the PR names (transaction lifetime, rollback with a reverting scope, halt in a static context), but not the price and not the "always warm" status.
- The RPC endpoint balances between clients (erigon and geth answered `web3_clientVersion`). Receipts do not say which client built a block.

## Across frames (devnet, 17 December 2026)

`./run.sh vouch-frames` (`pqsab run6` in the spamoor patch) deploys the fixture, migrates a fresh throwaway EOA to it with EIP-7851 (`0xef0101 || fixture`), then sends frame transactions of the funder EOA (default code: secp256k1 `proof`, `self_verify`) whose `SENDER` frames call the account. The fixture's `Measured` event in each frame receipt gives what `ecRecover` (0x01) returned for the account's own signature. Run `runs/20261217T113317Z-vouch-frames`, all frame statuses 1, all checks PASS.

| tx | frame | call | vouch step | ecRecover, then again | execution gas of the frame |
|---|---:|---|---|---|---:|
| cross-frame, block 21615, `0x53390c34086f84795e8bfd1f3d2c9a9f574f0e32c01ee00c1ae7f2135b2c792e` | 2 | `run(TSTORE)` | ok, 171 | account (3,325), account (3,325) | 18,074 |
| | 3 | `run(NONE)`, same input | none | empty (3,325), empty (3,325) | 11,941 |
| cross-frame-batch (frames 2 and 3 in one atomic batch), block 21616, `0xb5d7c794c039758779a7a7e86d84b7a241ebfb98877b501e6d6ac919a8a7fc98` | 2 | `run(TSTORE)` | ok, 171 | account, account | 18,074 |
| | 3 | `run(NONE)`, same input | none | empty, empty | 11,941 |
| no-vouch control, block 21617, `0x89323eebfd488312759295d5b111bfab59dff191016ead7aa37786f685ed0279` | 2 | `run(NONE)` | none | empty, empty | 17,741 |

The vouch written in one frame is not visible in the next frame, also not inside one atomic batch: the devnet discards transient storage between frames, as EIP-8141 says ("Discard the TSTORE and TLOAD transient storage between frames"). Under the TSTORE rule a vouch therefore only works for an `ecRecover` in the same frame. Frame 3 used 5,800 execution gas less than the control's only `SENDER` frame (11,941 against 17,741): the account was already warm from frame 2, since the warm and cold journal is shared across frames (EIP-8141). How the 5,800 splits is not measured. Frame 2 with the vouch used 333 more than the control frame; 171 of it is the vouch step.
