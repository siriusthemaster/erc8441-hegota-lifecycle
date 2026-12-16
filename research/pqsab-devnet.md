# PQ Stealth Account Bootstrap first spend on hegota-devnet-0: data pack

Status: data pack for discussion, 16 December 2026. Every number below is a devnet number, read from a receipt on hegota-devnet-0 (chain id 705632405). Nothing here is a mainnet number and nothing here is post-quantum spending on mainnet.

## 1. What was measured

The draft ERC "PQ Stealth Account Bootstrap" makes a stealth output a `CREATE2` address under the EIP-7997 factory `0x4e59b44847b379578588920cA78FbF26c0B4956C`. The recipient deploys the account inside the first EIP-8141 frame transaction that spends the output. The question was what the deploy step costs and whether the validation prefix that contains it fits the node limits.

Layouts sent:

| layout | frames |
|---|---|
| self paid, `MODE_PQ` | `proof` (leanSPHINCS), `deploy`, `self_verify`, `user_op` |
| self paid, `MODE_AND` | `proof` (leanSPHINCS), `proof` (secp256k1), `deploy`, `self_verify`, `user_op` |
| sponsored | `proof`, `proof` of the sponsor (secp256k1), `deploy`, `only_verify`, `pay`, `user_op` |
| sponsored, `MODE_AND` | as sponsored, with the second `proof` of the account |

## 2. Method

- Tool: `cmd/pqsab` in the spamoor patch of this repo (`spamoor/spamoor-e6bc9fb.patch`, spamoor pinned at `e6bc9fb`). It builds and signs the frame transactions, sends them through the public RPC `https://rpc.hegota-devnet-0.ethpandaops.io`, waits for inclusion, and stores the signed transaction, the raw RPC answer and the receipt of every send.
- Keys: fresh throwaway keys per run, plus one throwaway funder key that holds devnet ETH from the faucet.
- Account: `cmd/pqsab/account.geas`, 226 bytes of runtime code (173 code, 53 immutable: `key_id`, `mode`, `ec_addr`).
- A number counts as measured only if it is in a stored receipt. A send counts as "not included" if no receipt came within the wait (45 s in the deploy frame runs, 90 s in the `MODE_AND` negative case).
- State gas is checked against EIP-8037 arithmetic: 1,530 per byte, a new account counted as 120 bytes.

### Commands

```
./run.sh pqsab-keys            # prints the throwaway funder address; fund it from the devnet faucet
./run.sh pqsab                 # deploy frame and validation prefix cases, writes runs/<id>-pqsab/
./run.sh pqsab-and-sponsored   # MODE_AND and sponsored cases, writes runs/<id>-pqsab-and-sponsored/
```

Each run folder holds `report.md`, `report.json`, `receipts/`, `txs/` (signed transactions) and `rpc/` (raw answers).

## 3. Runs

| run folder | command | started (UTC) | blocks | tool checks |
|---|---|---|---|---|
| `runs/20261216T183236Z-pqsab` | `./run.sh pqsab` | 18:32:36 | 16525 to 16540 | 10 PASS, 0 FAIL |
| `runs/20261216T204134Z-pqsab` | `./run.sh pqsab` (re-run) | 20:41:35 | 17169 to 17186 | 10 PASS, 0 FAIL |
| `runs/20261216T184121Z-pqsab-and-sponsored` | `./run.sh pqsab-and-sponsored` | 18:41:21 | 16568 to 16614 | 24 PASS, 0 FAIL |

An earlier run, `runs/20261216T182949Z-pqsab`, stopped at the 300,000 case on a fee pricing bug in the tool. It is kept in the repo and is not used in the tables.

## 4. Deploy frame (devnet)

The deploy frame is a `DEFAULT` frame that calls the factory with `salt || initcode` (269 bytes of frame data).

| case | execution gas | state gas | run 1 tx | run 2 tx |
|---|---:|---:|---|---|
| output holds no ETH | 15,310 | 529,380 | `0x12963a26ece30cd8199c15a19aeeef8f254eaabc060212b29a14a971e0526457` | `0x4a57b27c8dbd49870d021e747792c8b79230c383b066621ec8580ee0827cd8e8` |
| output already holds ETH (the first spend) | 15,310 | 345,780 | `0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396` | `0x885fc85038ac3853ea061f113b0fa26bed5c508923ee519a254e39c0e1802873` |

Both runs give the same numbers. 345,780 is 226 code bytes x 1,530. 529,380 adds the new account charge, 120 x 1,530 = 183,600. An output that already holds ETH exists as an account, so the first spend pays for the code only.

## 5. First spend, self paid, `MODE_PQ` (devnet)

| frame | execution gas used | state gas used |
|---|---:|---:|
| `proof` (leanSPHINCS) | 21,300 | 0 |
| `deploy` | 15,310 | 345,780 |
| `self_verify` | 389 | 0 |
| `user_op` (one ETH transfer) | 12,295 | 0 |
| whole transaction, `gasUsed` | 757,716 | |

Same in both runs. The validation prefix (`proof`, `deploy`, `self_verify`) used 36,999 execution gas.

## 6. Validation prefix against the limits (devnet)

The same first spend, with the execution limits of the prefix padded to a fixed sum.

| prefix execution limit | run 1 | run 2 |
|---:|---|---|
| 43,588 | included, block 16527, `0x2e49d68139f36c19795846a81021df832caeaf76326ad5c2e4e1fdc920182396` | included, block 17173, `0x885fc85038ac3853ea061f113b0fa26bed5c508923ee519a254e39c0e1802873` |
| 100,000 | included, block 16529, `0x436038bf826c867dfd4fe1666e1dd3c729fb79f65abbe23e21b1eaacd3cb79ed` | included, block 17175, `0x528829fb7f25e9d690d6cf4361fb90e4377101177ada8af7f2bc87eedb9db7ab` |
| 100,001 | RPC error, not included in 45 s | RPC error, not included in 45 s |
| 300,000 | RPC error, not included in 45 s | RPC error, not included in 45 s |
| 300,001 | RPC error, not included in 45 s | RPC error, not included in 45 s |

Top level error message of the public RPC answer (`error.message` in `rpc/cap-<limit>-first-spend.send.json`):

| limit | run 1 | run 2 |
|---:|---|---|
| 100,001 | "frame transaction validation prefix exceeds the node verification budget" | "INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit" |
| 300,000 | "`eth_sendRawTransaction` raised an exception" | "INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit" |
| 300,001 | "INVALID: rejected: rlp parse transaction: frame validation exceeds gas limit" | "frame validation prefix exceeds gas limit" |

The outcome is the same in both runs. The text differs because the public RPC forwards a send to several clients and returns one of their answers; the stored answers also list the errors of the other upstreams.

## 7. `MODE_AND` and the sponsored layout (devnet, one run)

Run `runs/20261216T184121Z-pqsab-and-sponsored`. The paymaster is one instance of the EIP-8141 reference `CanonicalPaymaster.sol` with its pay helper `CanonicalPaymasterPay.yul` (EIPs commit `2a8d5a46`, solc 0.8.30, optimizer 200 runs, no metadata), deployed by the run: helper `0x7F4cf5305f29cF8c501cD54CC641d369b0948415`, paymaster `0x912e15fdfdFBE4FA63c231D315d84489D57cAb69`.

| case | output held | included | tx gas used | prefix execution used / limit | deploy state gas | tx |
|---|---:|---|---:|---:|---:|---|
| `MODE_AND`, self paid | 0.05 ETH | block 16569 | 768,084 | 40,141 / 46,688 | 345,780 | `0x916e3beb0cd4b1ec43a30364bf89d80808ede4913c0b6a828cea2f2cd4ffdf4a` |
| `MODE_AND` without the secp256k1 proof | 0.05 ETH | no, 90 s wait, no code at the output | | | | `0x3c4e6cd4c6651ef010d95559575b7498242c90bf80915a117e3a67fedcb0663a` (hash returned by the send) |
| sponsored | 1,000 wei | block 16602 | 770,068 | 48,703 / 76,688 | 345,780 | `0x9e9808c7282cf937394c796b83e7844d4a06f2496d0cc7fb7edc41bc7e91fa32` |
| sponsored, output holds nothing | 0 | block 16607 | 948,164 | 48,703 / 76,688 | 529,380 | `0xb7491d89960a4f56e561ee715925830893c1d25bfcf6b06af80d64c46567bd9f` |
| sponsored `MODE_AND` | 1,000 wei | block 16614 | 780,436 | 51,845 / 79,788 | 345,780 | `0xc508a96a6e941afacf22f983a37658221b7dd5f1604f36f6cf2ff2f8d3037536` |

Per frame execution gas in that run: leanSPHINCS proof 21,300; secp256k1 proof 3,100 each; deploy 15,310; verify frame 389 in `MODE_PQ` and 431 in `MODE_AND`; `pay` 8,604; `user_op` 12,295 for one ETH transfer and 170 for an empty batch. The receipt names the paymaster as payer in the three sponsored cases.

These cases were run once. They were not repeated in the re-run.

## 8. What the data supports

1. With the factory call inside the validation prefix, the prefix used 36,999 execution gas (`MODE_PQ`, self paid) and at most 51,845 (sponsored `MODE_AND`). All are below the 100,000 the public RPC accepted.
2. A prefix execution limit of exactly 100,000 was accepted and included; 100,001 was not. A limit of 300,000 was not accepted in either run.
3. The deploy frame costs 15,310 execution gas for this account. Its state gas is 345,780 when the output already holds ETH and 529,380 when it holds nothing.
4. 529,380 is above the 500,000 `MAX_VERIFY_STATE_GAS` of EIP-8141. A self paid first spend always spends an output that holds ETH, so it needs 345,780. The sponsored spend of an output that holds nothing was sent with a prefix state limit of 529,380 and was included.

## 9. Limits and threats to validity

- **The account is a measurement build, not the reference account.** It was written for these runs and has not been reviewed. Code size sets the state gas (1,530 per byte), so a reference account of another size gives another number. The 226 byte figure is this build only.
- **Receipts differ by client.** The public RPC is load balanced over several execution clients. One stored receipt (the first spend `0x2e49d681…` of run 1) reports the deploy frame `gasUsed` as 361,090, which is 15,310 + 345,780, execution and state together. The other receipts, including all of run 2, report 15,310 with the state gas in its own field. The tables use the split form. The run does not show which client served which receipt.
- **The 300,000 limit was tested only through the public RPC.** The runs show that the public RPC did not accept it on that day. They do not show the configured limit of each client, and no node was run locally.
- **"Not included" is a timeout.** It means no receipt within 45 s or 90 s. For the `MODE_AND` case without the secp256k1 proof the RPC returned a hash and no error, so the only evidence is the missing receipt and the missing code at the output.
- **Canonical status of the paymaster is not shown.** Nodes recognise canonical paymaster instances by exact runtime code. The run deployed a build of the reference sources and its sends were accepted and included. Whether the nodes classified that instance as canonical cannot be seen from outside.
- **The state gas cap observation is one transaction.** One sponsored send with a 529,380 prefix state limit was included. Which client built that block is not recorded.
- **Sponsored inclusion was slower.** About 260 s, 60 s and 70 s after the send, against about 13 s for self paid sends. Three samples, no cause established.
- **Not measured:** reimbursement of the sponsor from the swept value (the outputs held no token), a `post_op` frame, the paymaster withdrawal path, any account other than this build, any network other than hegota-devnet-0.
- **Sample size.** Two runs of the deploy frame cases about two hours apart on one day, one run of the `MODE_AND` and sponsored cases. The devnet pins EIP-8141 at EIPs commit `2a8d5a46`; limits and receipt formats can change with the next devnet.
