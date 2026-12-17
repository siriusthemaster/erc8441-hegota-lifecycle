#!/usr/bin/env bash
# One command: ERC-8441 scheme 3 private payment lifecycle on hegota-devnet-0, ending in leanSPHINCS spends.
#   ./run.sh keys    create throwaway keys if missing and print their addresses (fund sender + spamoor-root)
#   ./run.sh         full run: build spamoor (patched), pay N stealth addresses, migrate each with EIP-7851,
#                    spend + sweep each with leanSPHINCS frame txs, verify, write runs/<id>/report.md
#   ./run.sh pqsab-keys   create the throwaway pqsab funder key if missing and print its address (fund it, about 1 ETH)
#   ./run.sh pqsab        measure the deploy frame of the PQ Stealth Account Bootstrap first spend,
#                         write runs/<id>-pqsab/report.md, report.json and the raw receipts
#   ./run.sh pqsab-and-sponsored   measure MODE_AND and the sponsored (paymaster) first spend, write runs/<id>-pqsab-and-sponsored/
#   ./run.sh pqsab-third-party     measure the spend after a third party deployed the account (M6), write runs/<id>-pqsab-third-party/
#   ./run.sh pqsab-born-pq         measure variant B1 of research/pqsab-born-pq-plan.md (sender deploys and funds the account
#                                  in one factory call, recipient spends without a deploy frame), write runs/<id>-pqsab-born-pq/
#   ./run.sh pqsab-b2              measure variant B2 (a deployed PQ account pays a fresh output with a SENDER frame batch
#                                  entry to the factory, no secp256k1 proof in payment or spend), B0 and B1 controls,
#                                  write runs/<id>-pqsab-b2/
#   ./run.sh pqsab-b3              measure variant B3 (the B2 payment plus the ERC-5564 announcement as a second entry of the
#                                  same SENDER batch, no secp256k1 proof), B2 control, write runs/<id>-pqsab-b3/
#   ./run.sh pqsab-pq-chain        ECDSA free chain: a PQ account created by another PQ account (B2) pays a fresh output (B2),
#                                  three repeats, write runs/<id>-pqsab-pq-chain/
#   ./run.sh pqsab-repeat          repeats of the bootstrap cases that had fewer than three outputs (M1, MODE_AND,
#                                  the three sponsored cases, M6 with an empty output), write runs/<id>-pqsab-repeat/
#   ./run.sh pqsab-small-sizes     print sizes and hashes of the small account builds (one program per mode, under 206
#                                  octets), local only: no key, no network
#   ./run.sh pqsab-small           devnet check of the small builds: self-paid and sponsored (output held nothing) first
#                                  spends per mode, write runs/<id>-pqsab-small/
#   ./run.sh pqsab-small-negative  negative cases of the small builds (wrong proof, wrong key, wrong mode octet, replay),
#                                  sponsored outputs that hold nothing, write runs/<id>-pqsab-small-negative/
#   ./run.sh pqsab-small-replay    replay cases of the small builds in the self-paid layout, with a valid spend at the
#                                  same nonce as control, write runs/<id>-pqsab-small-replay/
#   ./run.sh pqsab-sponsor-reimburse   draft test case 3: sponsored first spend of a token-only output, sponsor reimbursed
#                                      in the user_op or by a post_op frame, then a paymaster withdrawal request (needs Foundry),
#                                      write runs/<id>-pqsab-sponsor-reimburse/
#   ./run.sh pqsab-withdraw    request a withdrawal of the paymaster balance, or execute it after its 12 hour delay
#   ./run.sh vouch-frames  EIP-8151 TSTORE vouch across EIP-8141 frames: vouch in one SENDER frame, ecRecover in the next,
#                          with and without an atomic batch, write runs/<id>-vouch-frames/ (needs Foundry)
#   ./run.sh vouch-verify-default  EIP-8151 TSTORE vouch read from DEFAULT frames and from a VERIFY (pay) frame, reusing the
#                                  vouch-frames account, write runs/<id>-vouch-verify-default/ (needs Foundry)
#   ./run.sh warm-split    split of the warm access saving between frames: the account's run(NONE) frame after DEFAULT
#                          frames that warm the account, the fixture, both, or a run(TSTORE) frame, write runs/<id>-warm-split/
#   ./run.sh vouch-test    EIP-8151 vouch, TSTORE rule against the VOUCH precompile of EIPs PR 12949, both in a local EVM (needs Foundry)
#   ./run.sh vouch-probe   read-only: which of the two the devnet implements (no key, no funds)
#   ./run.sh vouch         measure the vouch variants on the devnet with the pqsab funder key, write runs/<id>-vouch/
# Testnets only. Chain id 1 is refused. Keys stay in .secrets/ (mode 600) and are never printed.
set -euo pipefail
cd "$(dirname "$0")"
export RPC_URL="${RPC_URL:-https://rpc.hegota-devnet-0.ethpandaops.io}"
export CHAIN_ID="${CHAIN_ID:-705632405}"
export EXPLORER="${EXPLORER:-https://dora.hegota-devnet-0.ethpandaops.io}"
export KEYS_DIR="${KEYS_DIR:-.secrets}"
export N="${N:-3}"
SPAMOOR_SEED="${SPAMOOR_SEED:-erc8441-lifecycle}"
[ "$CHAIN_ID" = "1" ] && { echo "refusing mainnet"; exit 2; }
umask 077

case "${1:-run}" in
  keys) node src/lifecycle.ts keys; exit 0 ;;
  pqsab-keys) ./scripts/build-spamoor.sh; ./bin/pqsab keys; exit 0 ;;
  pqsab) ./scripts/build-spamoor.sh; ./bin/pqsab run; exit $? ;;
  pqsab-and-sponsored) ./scripts/build-spamoor.sh; ./bin/pqsab run2; exit $? ;;
  pqsab-third-party) ./scripts/build-spamoor.sh; ./bin/pqsab run3; exit $? ;;
  pqsab-born-pq) ./scripts/build-spamoor.sh; ./bin/pqsab run4; exit $? ;;
  pqsab-b2) ./scripts/build-spamoor.sh; ./bin/pqsab run5; exit $? ;;
  pqsab-b3) ./scripts/build-spamoor.sh; ./bin/pqsab run8; exit $? ;;
  pqsab-pq-chain) ./scripts/build-spamoor.sh; ./bin/pqsab run9; exit $? ;;
  pqsab-repeat) ./scripts/build-spamoor.sh; ./bin/pqsab run12; exit $? ;;
  pqsab-small-sizes) ./scripts/build-spamoor.sh; ./bin/pqsab initcode-small; exit $? ;;
  pqsab-small) ./scripts/build-spamoor.sh; ./bin/pqsab run13; exit $? ;;
  pqsab-small-negative) ./scripts/build-spamoor.sh; ./bin/pqsab run14; exit $? ;;
  pqsab-small-replay) ./scripts/build-spamoor.sh; ./bin/pqsab run15; exit $? ;;
  pqsab-sponsor-reimburse) forge build --root sponsor --silent; ./scripts/build-spamoor.sh; ./bin/pqsab run7; exit $? ;;
  pqsab-withdraw) ./scripts/build-spamoor.sh; ./bin/pqsab withdraw; exit $? ;;
  vouch-frames) forge build --root vouch --silent; ./scripts/build-spamoor.sh; ./bin/pqsab run6; exit $? ;;
  vouch-verify-default) forge build --root vouch --silent; ./scripts/build-spamoor.sh; ./bin/pqsab run10; exit $? ;;
  warm-split) forge build --root vouch --silent; ./scripts/build-spamoor.sh; ./bin/pqsab run11; exit $? ;;
  vouch-test) forge test --root vouch -vv; exit $? ;;
  vouch-probe) forge build --root vouch --silent; node src/vouch.ts probe; exit $? ;;
  vouch)
    forge build --root vouch --silent
    [ -d node_modules ] || npm ci --silent
    export RUN_ID="$(date -u +%Y%m%dT%H%M%SZ)"
    export RUN_DIR="runs/$RUN_ID-vouch"
    mkdir -p "$RUN_DIR"
    node src/vouch.ts run 2>&1 | tee "$RUN_DIR/run.log"; exit "${PIPESTATUS[0]}" ;;
  run) ;;
  *) sed -n '2,43p' "$0"; exit 2 ;;
esac

[ -d node_modules ] || npm ci --silent
./scripts/build-spamoor.sh
node src/lifecycle.ts keys

export RUN_ID="$(date -u +%Y%m%dT%H%M%SZ)"
export RUN_DIR="runs/$RUN_ID" RUN_SECRETS="$KEYS_DIR/run-$RUN_ID"
mkdir -p "$RUN_DIR"
node src/lifecycle.ts pay 2>&1 | tee "$RUN_DIR/pay.log"
[ -f "$RUN_DIR/pay.json" ] || { echo "pay step failed"; exit 1; }

ROOT_KEY="$(cat "$KEYS_DIR/spamoor-root.key")"
TEMPLATE=""
for i in $(seq 0 $((N - 1))); do
  S="$RUN_SECRETS/addr-$i"
  echo "== addr $i: migrate with EIP-7851, then spend and sweep with leanSPHINCS"
  MIGRANT_KEY_FILE="$S/stealth.key" LEAN_SEED_FILE="$S/lean.seed" SWEEP_TO="$(cat "$S/sink.addr")" \
    ./bin/spamoor frametx-lean -p "$ROOT_KEY" -h "$RPC_URL" --account-mode migrate -c 1 --shapes transfer \
      --max-wallets 1 --account-fund 0.05 --account-refill 0.001 --refill-amount 1 --refill-balance 1 \
      --state-gas 250000 --basefee 10 --tipfee 1 -v --timeout 6m -s "$SPAMOOR_SEED" > "$RUN_DIR/spamoor-$i.log" 2>&1 || true
  ./bin/leanpk "$S/lean.seed" > "$RUN_DIR/leanpk-$i.tmp"
  node scripts/parse-spamoor.cjs "$RUN_DIR/spamoor-$i.log" "$RUN_DIR/leanpk-$i.tmp" "$RUN_DIR/pq-$i.json"
  rm -f "$RUN_DIR/leanpk-$i.tmp"
  T="$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).template||"")' "$RUN_DIR/pq-$i.json")"
  [ -n "$T" ] && TEMPLATE="$T"
done
TEMPLATE="$TEMPLATE" node src/lifecycle.ts verify 2>&1 | tee "$RUN_DIR/verify.log"
echo "report: $RUN_DIR/report.md"
