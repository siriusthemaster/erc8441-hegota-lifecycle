# ERC-8441 stealth lifecycle on hegota-devnet-1

Native SET_KEY replaces the devnet-0 EIP-7702 + SETSELFDELEGATE migration.

Chain id 702633016. RPC https://rpc.hegota-devnet-1.ethpandaops.io . Explorer https://dora.hegota-devnet-1.ethpandaops.io .

Throwaway keys only. The runner refuses chain id 1.

## Build the frame helper

`devnet1/frames/main.go` builds signed EIP-8141 transactions and does not send them. Build it inside ethpandaops/spamoor at `eef5212` (PR #341, hegota-devnet-1):

```
git clone https://github.com/ethpandaops/spamoor /tmp/spamoor
cd /tmp/spamoor && git checkout eef5212
mkdir -p cmd/devnet1frames
cp /path/to/erc8441-hegota-lifecycle/devnet1/frames/main.go cmd/devnet1frames/main.go
go build -o /path/to/erc8441-hegota-lifecycle/bin/devnet1frames ./cmd/devnet1frames
```

## Run

```
npm ci
export RPC_URL=https://rpc.hegota-devnet-1.ethpandaops.io
export CHAIN_ID=702633016
export EXPLORER=https://dora.hegota-devnet-1.ethpandaops.io
export KEYS_DIR=.secrets
node src/devnet1-lifecycle.ts status
N=5 node src/devnet1-lifecycle.ts run
```

The funder is a throwaway key in `.secrets/funder.key`. Fund it from https://faucet.hegota-devnet-1.ethpandaops.io if needed.

If the canonical ERC-5564 announcer or ERC-6538 registry has no code, the runner deploys it through the CREATE2 factory with `deploy/announcer.create2.input.hex` and `deploy/registry.create2.input.hex`.

## Why registration was 4.56M gas

The first devnet-1 registration used 4,563,521 gas: [0xb9fe5b79](https://dora.hegota-devnet-1.ethpandaops.io/tx/0xb9fe5b7959b6d2d92690bac9bfee540eeb5e835d9629d42e328dfdeae833ac69).

The published devnet-0 lifecycle registration used 539,007 gas: [0xf1e5e83f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf1e5e83fd7eb7db2739082961c6014d601d754759eeec00b70b45ed0c37c2c60).

Those two receipts are not the same state change.

- Before block 5906 on devnet-1, the registrant `0x9e519A1c3fF2Ca07f65a55F7751c6E8a649736Aa` had no scheme 3 meta-address. The transaction wrote 1,250 bytes: one length slot plus 40 data words, 41 slots that were zero.
- Before block 2295 on devnet-0, the registrant `0x0ccc0a3f7ec8b9bf36068d73ab33732059266b95` already had a 1,250-byte scheme 3 meta-address, written by the fresh registration at block 2268. The published run replaced that value.

Devnet-0 itself shows both costs for the same 1,380-byte `registerKeys` calldata:

| block | kind | gas used | tx |
|---|---|---:|---|
| 1366 | fresh, storage empty before | 4,563,569 | [0x065a36a3](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x065a36a3682fb2b051f6cdad4c7069a35d4618ecd2e9ada8419c2d99fe5f6b76) |
| 1465 | same registrant, already stored | 539,007 | [0x040a81f4](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x040a81f43c6877cb80349ae14c0834e630611963c43dbff27d3d8b6866a887ba) |
| 2268 | fresh | 4,563,569 | [0x6245e2c7](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x6245e2c739170cfd39f552851f1504305e6d8c54f84e45fe0374ad04cb1bc0a3) |
| 2270 | same registrant, already stored | 538,935 | [0xbbbba024](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xbbbba024563bfe001b1a96578086eeaf473c925fb62af4afefa393e244f382b4) |
| 2295 | published lifecycle, already stored | 539,007 | [0xf1e5e83f](https://dora.hegota-devnet-0.ethpandaops.io/tx/0xf1e5e83fd7eb7db2739082961c6014d601d754759eeec00b70b45ed0c37c2c60) |
| 8471 | fresh | 4,563,581 | [0x2d91b3ff](https://dora.hegota-devnet-0.ethpandaops.io/tx/0x2d91b3ff33aa4097a11fc73582fba284f3466811a6a377b230c76ce3a912d755) |

The second devnet-1 registration, from the same registrant after the first run, used 538,995 gas: [0x3621bacb](https://dora.hegota-devnet-1.ethpandaops.io/tx/0x3621bacbfe30967300bf931351f2c770df62e37891dd3632bd8080b102ce9623). Storage already held 1,250 bytes at block 6415.

`eth_estimateGas` on devnet-1 agrees:

| case | estimate |
|---|---:|
| fresh registrant, first devnet-1 calldata | 4,563,521 |
| same registrant, same calldata already stored | 138,947 |
| same registrant, different 1,250-byte calldata | 539,007 |

The registry runtime differs between the two devnets only by the chain id immutable `0x29e15438` versus `0x2a0f1895` and the domain separator derived from it. The stored scheme 3 value is 1,250 bytes on both.

The gap between a fresh write and a replacing write is 4,563,521 - 539,007 = 4,024,514 gas. EIP-8037 charges `STORAGE_SET = 64 * 1530 = 97,920` state gas for each slot set from zero, in execution-specs bogota `src/ethereum/forks/bogota/vm/gas.py`. Forty-one new slots cost 4,014,720. The remaining 9,794 gas is the execution difference between those two writes. Public `debug_traceTransaction` is disabled on the load-balanced RPC, so the split is from storage before and after each transaction, later receipts, `eth_estimateGas`, and that spec constant. `trace_transaction` is available and reports the call gas, but it does not split execution gas from state gas.

## Runs

- [runs/devnet1-20261230T104116Z](../runs/devnet1-20261230T104116Z/report.md): first address, fresh registration.
- [runs/devnet1-n5-20261230T122434Z](../runs/devnet1-n5-20261230T122434Z/report.md): five more fresh stealth addresses, all checks passed. Registration in that run replaced the existing meta-address.
