#!/usr/bin/env python3
"""hegota-devnet-1 readiness check for the C-126 stealth sweep run.

Read only until every check passes. Network calls before the run step:
DNS lookups, HTTP GET of the published genesis, and the JSON-RPC methods
eth_chainId, web3_clientVersion, eth_blockNumber, eth_getBlockByNumber,
eth_getBalance and eth_call (a call, not a transaction). The key file is
only tested for existence; it is never opened.

Steps:
  1. RPC: $RPC_URL, else the ethpandaops naming pattern
     https://rpc.hegota-devnet-1.ethpandaops.io (DNS, then eth_chainId).
  2. Expected chain id: $HEGOTA_DEVNET1_CHAIN_ID, else config.chainId of
     https://config.hegota-devnet-1.ethpandaops.io/el/genesis.json, else of
     network-configs/devnet-1/metadata/genesis.json in ethpandaops/hegota-devnets.
  3. Chain id guard: refuse hegota-devnet-0 (705632405), mainnet, public
     testnets and L2s, always; refuse any id that is not the expected one.
  4. Head is recent (default: younger than 300 s).
  5. EIP-8141: eth_call of the code PUSH1 0 TXPARAM (0x6000b0) with no `to`.
     A client with frame support answers with a frame context error (geth:
     "no frame transaction context", erigon: "opcode requires a frame
     transaction"). Otherwise the last $SCAN_BLOCKS blocks are scanned for a
     type 0x6 transaction. One of the two must hold.
  6. Run inputs: $KEYFILE exists (not opened), $EXPECT_FUNDER is an address
     with a balance above zero on this chain, $PQ_MEASURE_DIR holds
     eip8141/stealth-sendall-demo/run-devnet1.sh.
  7. Check only by default: the script stops here and prints the command.
     The run step needs both --run and a typed confirmation: the operator
     types the chain id on stdin and it must equal eth_chainId and the
     expected devnet-1 id. Then eth_chainId is checked once more and
     run-devnet1.sh is exec'd. Without --run the run script is never started.

Usage: devnet1-readiness.py [--check-only | --run]
  (no flag)     check only (default), nothing is sent
  --check-only  same as no flag, kept for older notes
  --run         after every check passes, ask for the chain id, then run

Exit codes: 0 not up yet, or all checks pass (check only, run started, or
local dev chain); 1 up but a check failed; 2 refused by the chain id guard,
by a missing or wrong typed confirmation, or by bad arguments.

ALLOW_LOCAL_DEV=1 accepts chain id 1337 (geth --dev) as a stand-in for
testing the checks. On chain id 1337 the run step is always skipped.
"""
import json
import os
import socket
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

DEVNET1_RPC = "https://rpc.hegota-devnet-1.ethpandaops.io"
DEVNET1_GENESIS = [
    "https://config.hegota-devnet-1.ethpandaops.io/el/genesis.json",
    "https://raw.githubusercontent.com/ethpandaops/hegota-devnets/master/network-configs/devnet-1/metadata/genesis.json",
    "https://raw.githubusercontent.com/ethpandaops/hegota-devnets/main/network-configs/devnet-1/metadata/genesis.json",
]
# Other names of the ethpandaops pattern; node names are the devnet-0 pairs.
DEVNET1_HOSTS = ["config.hegota-devnet-1.ethpandaops.io", "dora.hegota-devnet-1.ethpandaops.io"]
DEVNET1_NODE_RPCS = [f"https://rpc-{p}-1.srv.hegota-devnet-1.ethpandaops.io" for p in (
    "lighthouse-geth", "lighthouse-erigon", "prysm-reth", "ethlambda-nethermind",
    "ethlambda-ethrex", "teku-nimbusel", "nimbus-besu")]
DEVNET0_CHAIN_ID = 705632405
LOCAL_DEV_CHAIN_ID = 1337
# Never send here: mainnet, public testnets, common L2s and their testnets.
REFUSED = {
    1: "mainnet", 5: "goerli", 11155111: "sepolia", 17000: "holesky", 560048: "hoodi",
    10: "optimism", 8453: "base", 42161: "arbitrum one", 42170: "arbitrum nova",
    137: "polygon", 1101: "polygon zkevm", 324: "zksync era", 59144: "linea",
    534352: "scroll", 81457: "blast", 7777777: "zora", 100: "gnosis", 56: "bnb",
    43114: "avalanche", 250: "fantom", 11155420: "op sepolia", 84532: "base sepolia",
    421614: "arbitrum sepolia", 80002: "polygon amoy",
    DEVNET0_CHAIN_ID: "hegota-devnet-0",
}
READ_ONLY = {"eth_chainId", "web3_clientVersion", "eth_blockNumber",
             "eth_getBlockByNumber", "eth_getBalance", "eth_call"}
TXPARAM_PROBE = "0x6000b0"  # PUSH1 0, TXPARAM (EIP-8141 opcode 0xb0)
FRAME_ERR_HINTS = ("frame",)
EXIT_NOT_UP, EXIT_FAIL, EXIT_REFUSED = 0, 1, 2

report = {"checks": []}


def log(name, ok, detail):
    report["checks"].append({"check": name, "pass": ok, "detail": detail})
    print(f"{'PASS' if ok else ('INFO' if ok is None else 'FAIL')}  {name}: {detail}")


def finish(code, verdict):
    report["verdict"] = verdict
    report["exit"] = code
    out = os.environ.get("READINESS_OUT")
    if out:
        with open(out, "w") as f:
            json.dump(report, f, indent=1)
            f.write("\n")
    print(f"verdict: {verdict} (exit {code})")
    sys.exit(code)


def rpc(url, method, params, timeout=15):
    if method not in READ_ONLY:
        raise SystemExit(f"{method} is not on the read only list")
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params}).encode()
    req = urllib.request.Request(url, data=body, headers={
        "Content-Type": "application/json", "User-Agent": "devnet1-readiness"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:  # eRPC returns JSON-RPC errors with HTTP 4xx/5xx
        try:
            return json.loads(e.read())
        except ValueError:
            raise e


def http_json(url, timeout=15):
    req = urllib.request.Request(url, headers={"User-Agent": "devnet1-readiness"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read())


def resolves(url):
    host = urllib.parse.urlparse(url).hostname
    try:
        return sorted({a[4][0] for a in socket.getaddrinfo(host, 443)})
    except socket.gaierror as e:
        return str(e)


def chain_id(url):
    r = rpc(url, "eth_chainId", [])
    return int(r["result"], 16)


def guard(cid, expected, local_dev):
    """Return None if cid may be used, else the reason to refuse."""
    if local_dev and cid == LOCAL_DEV_CHAIN_ID:
        return None
    if cid in REFUSED:
        return f"chain id {cid} is {REFUSED[cid]}; never sent to"
    if expected is None:
        return "no expected devnet-1 chain id"
    if expected in REFUSED:
        return f"expected chain id {expected} is {REFUSED[expected]}; never sent to"
    if cid != expected:
        return f"eth_chainId {cid} is not the expected devnet-1 id {expected}"
    return None


def parse_args(argv):
    """Return True if the run step is wanted. Check only is the default."""
    known = {"--check-only", "--run"}
    bad = [a for a in argv if a not in known]
    if bad:
        print(f"unknown argument {bad[0]}; usage: devnet1-readiness.py [--check-only | --run]")
        sys.exit(EXIT_REFUSED)
    if "--run" in argv and "--check-only" in argv:
        print("--run and --check-only together; refusing")
        sys.exit(EXIT_REFUSED)
    return "--run" in argv


def typed_confirmation(cid, expected):
    """Ask for the chain id on stdin. Return None if it matches, else the reason."""
    sys.stderr.write(f"About to run run-devnet1.sh on chain id {cid}. "
                     f"Type the chain id to confirm: ")
    sys.stderr.flush()
    line = sys.stdin.readline() if sys.stdin and not sys.stdin.closed else ""
    typed = line.strip()
    if not typed:
        return "no chain id typed"
    try:
        n = int(typed, 10)
    except ValueError:
        return f"typed value {typed!r} is not a decimal chain id"
    if n != cid or n != expected:
        return f"typed chain id {n} does not match eth_chainId {cid} / expected {expected}"
    return None


def main():
    want_run = parse_args(sys.argv[1:])
    local_dev = os.environ.get("ALLOW_LOCAL_DEV") == "1"
    max_age = int(os.environ.get("MAX_HEAD_AGE", "300"))
    scan = int(os.environ.get("SCAN_BLOCKS", "64"))
    report["started"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())

    # 1. RPC
    url = os.environ.get("RPC_URL")
    if url:
        log("rpc", True, f"RPC_URL given: {url}")
    else:
        found = {}
        for u in [DEVNET1_RPC] + [f"https://{h}" for h in DEVNET1_HOSTS] + DEVNET1_NODE_RPCS:
            a = resolves(u)
            found[u] = a if not isinstance(a, str) else None
            log("dns", None, f"{urllib.parse.urlparse(u).hostname}: {', '.join(a) if not isinstance(a, str) else 'no record'}")
        report["dns"] = found
        # the public eRPC endpoint first, else a geth node (the C-126 tool is built on geth)
        url = DEVNET1_RPC if found[DEVNET1_RPC] else next(
            (u for u in DEVNET1_NODE_RPCS if found[u] and "-geth-" in u), None)
        if not url:
            log("rpc", False, "no devnet-1 RPC name resolves")
            finish(EXIT_NOT_UP, "not up yet: devnet-1 RPC does not resolve")
        log("rpc", True, f"{url} resolves")
    report["rpc"] = url
    try:
        cid = chain_id(url)
    except Exception as e:  # noqa: BLE001 (any network error means not reachable)
        log("chain id", False, f"eth_chainId failed: {e}")
        finish(EXIT_NOT_UP if not os.environ.get("RPC_URL") else EXIT_FAIL,
               "not up yet: RPC does not answer eth_chainId" if not os.environ.get("RPC_URL")
               else "RPC_URL does not answer eth_chainId")
    report["chainId"] = cid

    # 2. expected chain id
    expected = os.environ.get("HEGOTA_DEVNET1_CHAIN_ID")
    if expected:
        expected = int(expected, 0)
        log("expected chain id", True, f"HEGOTA_DEVNET1_CHAIN_ID {expected}")
    elif local_dev and cid == LOCAL_DEV_CHAIN_ID:
        expected = None
        log("expected chain id", None, "local dev chain, no devnet-1 id needed")
    else:
        expected = None
        for g in DEVNET1_GENESIS:
            try:
                expected = int(http_json(g)["config"]["chainId"])
                log("expected chain id", True, f"{expected} from {g}")
                break
            except Exception as e:  # noqa: BLE001
                log("expected chain id", None, f"{g}: {e}")
        if expected is None:
            log("expected chain id", False, "no devnet-1 genesis published and HEGOTA_DEVNET1_CHAIN_ID not set")
    report["expectedChainId"] = expected

    # 3. guard (before anything else touches this chain)
    reason = guard(cid, expected, local_dev)
    if reason:
        log("chain id guard", False, reason)
        if cid in REFUSED or (expected is not None and expected in REFUSED):
            finish(EXIT_REFUSED, "refused: " + reason)
        if expected is None and not os.environ.get("RPC_URL"):
            finish(EXIT_NOT_UP, "not up yet: devnet-1 chain id not published")
        finish(EXIT_REFUSED, "refused: " + reason)
    log("chain id guard", True, f"eth_chainId {cid} allowed")

    failed = []
    ver = rpc(url, "web3_clientVersion", []).get("result", "?")
    log("client", None, ver)
    report["clientVersion"] = ver

    # 4. head age
    head = rpc(url, "eth_getBlockByNumber", ["latest", False])["result"]
    age = int(time.time()) - int(head["timestamp"], 16)
    ok = age <= max_age
    log("head", ok, f"block {int(head['number'], 16)}, {age} s old (limit {max_age})")
    if not ok:
        failed.append("head")

    # 5. EIP-8141
    probe = rpc(url, "eth_call", [{"data": TXPARAM_PROBE}, "latest"])
    msg = json.dumps(probe.get("error") or probe.get("result"))
    by_opcode = any(h in msg.lower() for h in FRAME_ERR_HINTS)
    log("eip-8141 opcode probe", by_opcode or None, f"eth_call {TXPARAM_PROBE} -> {msg}")
    found = None
    if not by_opcode:
        n = int(head["number"], 16)
        for b in range(n, max(-1, n - scan), -1):
            blk = rpc(url, "eth_getBlockByNumber", [hex(b), True])["result"] or {}
            for tx in blk.get("transactions", []):
                if tx.get("type") == "0x6":
                    found = (b, tx["hash"])
                    break
            if found:
                break
        log("eip-8141 type 0x6 scan", bool(found) or None,
            f"block {found[0]} tx {found[1]}" if found else f"none in the last {scan} blocks")
    ok = by_opcode or bool(found)
    log("eip-8141", ok, "supported" if ok else "no frame opcode and no type 0x6 tx seen")
    report["eip8141"] = {"opcodeProbe": by_opcode, "type6Tx": found}
    if not ok:
        failed.append("eip-8141")

    # 6. run inputs (existence and balance only)
    keyfile = os.environ.get("KEYFILE")
    funder = os.environ.get("EXPECT_FUNDER")
    pqm = os.environ.get("PQ_MEASURE_DIR")
    run_sh = os.path.join(pqm, "eip8141/stealth-sendall-demo/run-devnet1.sh") if pqm else None
    if keyfile and os.path.isfile(keyfile):
        log("keyfile", True, "exists (not opened)")
    else:
        log("keyfile", False, "KEYFILE not set or not a file")
        failed.append("keyfile")
    if funder and len(funder) == 42 and funder.startswith("0x"):
        bal = int(rpc(url, "eth_getBalance", [funder, "latest"])["result"], 16)
        log("funder balance", bal > 0, f"{funder} holds {bal} wei")
        if bal <= 0:
            failed.append("funder balance")
    else:
        log("funder balance", False, "EXPECT_FUNDER not set")
        failed.append("funder")
    if run_sh and os.path.isfile(run_sh):
        log("run script", True, run_sh)
    else:
        log("run script", False, "PQ_MEASURE_DIR/eip8141/stealth-sendall-demo/run-devnet1.sh not found")
        failed.append("run script")

    if failed:
        finish(EXIT_FAIL, "devnet up, not ready: " + ", ".join(failed))

    cmd = ["bash", run_sh]
    if cid == LOCAL_DEV_CHAIN_ID:
        log("run", None, "local dev chain: run step skipped; would run " + " ".join(cmd))
        finish(0, "all checks pass on the local dev chain (nothing sent)")
    if not want_run:
        log("run", None, "check only (default; --run to start): would run " + " ".join(cmd))
        finish(0, "ready (check only, nothing sent)")

    # 7. typed confirmation, last guard, then hand over to the run script
    reason = typed_confirmation(cid, expected)
    if reason:
        log("typed confirmation", False, reason)
        finish(EXIT_REFUSED, "refused: " + reason)
    log("typed confirmation", True, f"chain id {cid} confirmed")
    cid2 = chain_id(url)
    reason = guard(cid2, expected, False)
    if reason or cid2 != cid:
        log("chain id guard (before run)", False, reason or f"chain id changed {cid} -> {cid2}")
        finish(EXIT_REFUSED, "refused before run")
    env = dict(os.environ, RPC_URL=url, HEGOTA_DEVNET1_CHAIN_ID=str(expected))
    report["verdict"] = "ready: running " + " ".join(cmd)
    report["exit"] = "exit code of run-devnet1.sh"
    if os.environ.get("READINESS_OUT"):
        with open(os.environ["READINESS_OUT"], "w") as f:
            json.dump(report, f, indent=1)
            f.write("\n")
    print(report["verdict"], flush=True)
    os.execvpe("bash", cmd, env)


if __name__ == "__main__":
    main()
