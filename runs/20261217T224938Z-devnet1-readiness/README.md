# hegota-devnet-1 readiness check: test runs (17 Dec 2026, nothing sent)

`scripts/devnet1-readiness.py` decides whether the C-126 stealth sweep run (pq-measure branch `claude/c-C-126-stealth-sendall-demo` fe04d0c, `eip8141/stealth-sendall-demo/run-devnet1.sh`) may start, and starts it only when every check passes. Each `N-*.txt` file holds the command and its full output. Local home and scratch paths are shortened to `~` and `$SCRATCH`.

No transaction was sent in any of these runs and no key was read: the `KEYFILE` used in the local tests is an empty file that the script only tests for existence. Labels: devnet (hegota-devnet-0, read only), local (geth --dev from the hegota-devnet-0 client 189a6185, anvil), mock (`scripts/test-devnet1-readiness.py`).

| file | target | result | exit |
|---|---|---|---|
| `1-default-devnet1-detect.txt` | ethpandaops names for devnet-1: `rpc.`, `config.`, `dora.` and the seven `rpc-<cl>-<el>-1.srv.` node names of devnet-0 | no DNS record for any of them: not up yet | 0 |
| `2-devnet0-as-expected.txt` | devnet RPC, `HEGOTA_DEVNET1_CHAIN_ID=705632405` | refused, chain id is hegota-devnet-0 | 2 |
| `3-devnet0-other-expected.txt` | devnet RPC, expected id 705632406, all run inputs set | refused, chain id is hegota-devnet-0 | 2 |
| `4-devnet0-no-expected.txt` | devnet RPC, no expected id (genesis for devnet-1 not published: config host has no DNS record, hegota-devnets has no `network-configs/devnet-1`) | refused | 2 |
| `5-geth-dev-no-local-flag.txt` | local geth --dev, no expected id, no `ALLOW_LOCAL_DEV` | refused | 2 |
| `6-geth-dev-local.txt` | local geth --dev, `ALLOW_LOCAL_DEV=1`, run inputs set | all checks pass, TXPARAM probe answers "no frame transaction context", run step skipped on chain id 1337 | 0 |
| `7-geth-dev-as-expected-1337.txt` | local geth --dev with 1337 given as the devnet-1 id | all checks pass, run step skipped on chain id 1337 | 0 |
| `8-anvil-no-8141.txt` | local anvil, chain id 4242 given as the devnet-1 id | EIP-8141 check fails (opcode not found, no type 0x6 tx in 8 blocks) | 1 |
| `offline-tests.txt` | mock RPC, 12 cases, among them chain id 1, Sepolia, devnet-0, an id that changes between the first check and the run, and the full pass case, which runs a stub `run-devnet1.sh` that only prints | 12 of 12 pass; the mock saw no `eth_send*` or sign method | 0 |

`txparam-probe-devnet0.tsv` (devnet, read only): the EIP-8141 probe `eth_call {data: 0x6000b0}` sent to each client behind the devnet-0 RPC. Only geth ("no frame transaction context") and erigon ("opcode requires a frame transaction") name the frame context. besu, reth, nimbus-el, nethermind and ethrex return a generic invalid opcode or bad instruction error, although all seven serve frame transactions on devnet-0. eRPC returned no `x-erpc-upstream` header on these error answers, so the client of each line is unconfirmed (the messages are client specific). This is why the script falls back to a scan of recent blocks for a type 0x6 transaction, and why the RPC for the run should be a geth node (the C-126 tool is built on the geth client).
