#!/usr/bin/env python3
"""Offline tests of devnet1-readiness.py against a mock JSON-RPC server.

No network beyond 127.0.0.1. The run step is tested with a stub
run-devnet1.sh that only prints its environment; nothing is sent.
"""
import json
import os
import subprocess
import sys
import tempfile
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "devnet1-readiness.py")
FUNDER = "0x" + "11" * 20


class Mock(BaseHTTPRequestHandler):
    chain_ids = [4242]   # answers in order, the last one repeats
    frame = True
    calls = []

    def log_message(self, *a):
        pass

    def do_POST(self):
        req = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        m = req["method"]
        Mock.calls.append(m)
        res, err = None, None
        if m == "eth_chainId":
            cid = Mock.chain_ids.pop(0) if len(Mock.chain_ids) > 1 else Mock.chain_ids[0]
            res = hex(cid)
        elif m == "web3_clientVersion":
            res = "mock/v0"
        elif m == "eth_getBlockByNumber":
            res = {"number": "0x10", "timestamp": hex(int(time.time())), "transactions": []}
        elif m == "eth_call":
            err = {"code": -32000, "message": "no frame transaction context" if Mock.frame else "invalid opcode: opcode 0xb0 not defined"}
        elif m == "eth_getBalance":
            res = hex(10**18)
        else:
            err = {"code": -32601, "message": "not allowed in mock"}
        body = {"jsonrpc": "2.0", "id": req["id"]}
        body["error" if err else "result"] = err or res
        data = json.dumps(body).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


def run(env, args=()):
    srv = HTTPServer(("127.0.0.1", 0), Mock)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    e = dict(os.environ)
    for k in ("RPC_URL", "HEGOTA_DEVNET1_CHAIN_ID", "KEYFILE", "EXPECT_FUNDER", "PQ_MEASURE_DIR", "ALLOW_LOCAL_DEV"):
        e.pop(k, None)
    e.update(env, RPC_URL=f"http://127.0.0.1:{srv.server_port}")
    p = subprocess.run([sys.executable, SCRIPT, *args], env=e, capture_output=True, text=True, timeout=60)
    srv.shutdown()
    return p


def main():
    tmp = tempfile.mkdtemp()
    key = os.path.join(tmp, "key")
    open(key, "w").close()
    stub_dir = os.path.join(tmp, "pqm", "eip8141", "stealth-sendall-demo")
    os.makedirs(stub_dir)
    with open(os.path.join(stub_dir, "run-devnet1.sh"), "w") as f:
        f.write('echo "STUB RUN chain=$HEGOTA_DEVNET1_CHAIN_ID rpc=$RPC_URL"\n')
    ok_env = {"HEGOTA_DEVNET1_CHAIN_ID": "4242", "KEYFILE": key, "EXPECT_FUNDER": FUNDER,
              "PQ_MEASURE_DIR": os.path.join(tmp, "pqm")}
    cases = [
        ("mainnet id refused", [1], True, ok_env, (), 2, "mainnet"),
        ("devnet-0 refused", [705632405], True, ok_env, (), 2, "hegota-devnet-0"),
        ("devnet-0 refused even as expected id", [705632405], True,
         dict(ok_env, HEGOTA_DEVNET1_CHAIN_ID="705632405"), (), 2, "hegota-devnet-0"),
        ("sepolia id refused", [11155111], True, ok_env, (), 2, "sepolia"),
        ("wrong chain id refused", [4243], True, ok_env, (), 2, "not the expected"),
        ("public expected id refused", [1], True, dict(ok_env, HEGOTA_DEVNET1_CHAIN_ID="1"), (), 2, "mainnet"),
        ("no 8141 support", [4242], False, ok_env, (), 1, "eip-8141"),
        ("missing keyfile", [4242], True, dict(ok_env, KEYFILE=os.path.join(tmp, "nope")), (), 1, "keyfile"),
        ("check only", [4242], True, ok_env, ("--check-only",), 0, "ready (check only"),
        ("1337 never runs", [1337], True, dict(ok_env, HEGOTA_DEVNET1_CHAIN_ID="1337"), (), 0, "local dev chain"),
        ("chain id changes before run", [4242, 1], True, ok_env, (), 2, "refused before run"),
        ("all pass runs the stub", [4242], True, ok_env, (), 0, "STUB RUN chain=4242"),
    ]
    fails = 0
    for name, ids, frame, env, args, want_code, want_text in cases:
        Mock.chain_ids, Mock.frame, Mock.calls = list(ids), frame, []
        p = run(env, args)
        out = p.stdout + p.stderr
        good = p.returncode == want_code and want_text in out
        bad_methods = [m for m in Mock.calls if m.startswith("eth_send") or "sign" in m.lower()]
        if bad_methods:
            good = False
        print(f"{'ok  ' if good else 'FAIL'} {name}: exit {p.returncode}, methods {sorted(set(Mock.calls))}")
        if not good:
            fails += 1
            print(out)
    print(f"{len(cases) - fails} of {len(cases)} pass")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
