# devnet1-readiness.py: check only by default (17 December 2026)

`scripts/devnet1-readiness.py` no longer starts `run-devnet1.sh` on its own. Without arguments (or with `--check-only`) it stops after the checks and prints the command it would run. The run step needs `--run` and a chain id typed on stdin that equals both `eth_chainId` and the expected devnet-1 id; then `eth_chainId` is checked once more. An empty, wrong, hex or devnet-0 value refuses with exit 2. `--run` together with `--check-only`, or an unknown argument, refuses with exit 2. Chain id 1337 never runs.

Nothing was sent. No key file was opened.

- `offline-tests.txt`: 19 mock cases, 19 pass. Each case checks whether the stub `run-devnet1.sh` ran (it touches a marker file); only the case with `--run` and the matching typed id runs it.
- `1-default-devnet1-detect.txt`: default run on 17 Dec 22:53 UTC; no devnet-1 name resolves, "not up yet", exit 0.
- `2-devnet0-run-refused.txt`: `--run` against the hegota-devnet-0 RPC with empty stdin; refused by the chain id guard before any other call, exit 2.
