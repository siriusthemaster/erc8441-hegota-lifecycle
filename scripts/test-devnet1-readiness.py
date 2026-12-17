#!/usr/bin/env python3
"""Offline tests of devnet1-readiness.py against a mock JSON-RPC server.

No network beyond 127.0.0.1. The run step is tested with a stub
run-devnet1.sh that only prints its environment and touches a marker file;
nothing is sent. Every case checks whether the stub ran (marker file), so
"check only is the default" and "--run without the matching typed chain id
refuses" are tested on the side effect, not only on the output text.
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


def run(env, args=(), stdin=""):
    srv = HTTPServer(("127.0.0.1", 0), Mock)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    e = dict(os.environ)
    for k in ("RPC_URL", "HEGOTA_DEVNET1_CHAIN_ID", "KEYFILE", "EXPECT_FUNDER", "PQ_MEASURE_DIR", "ALLOW_LOCAL_DEV"):
        e.pop(k, None)
    e.update(env, RPC_URL=f"http://127.0.0.1:{srv.server_port}")
    p = subprocess.run([sys.executable, SCRIPT, *args], env=e, input=stdin,
                       capture_output=True, text=True, timeout=60)
    srv.shutdown()
    return p


def main():
    tmp = tempfile.mkdtemp()
    key = os.path.join(tmp, "key")
    open(key, "w").close()
    stub_dir = os.path.join(tmp, "pqm", "eip8141", "stealth-sendall-demo")
    os.makedirs(stub_dir)
    marker = os.path.join(tmp, "stub-ran")
    with open(os.path.join(stub_dir, "run-devnet1.sh"), "w") as f:
        f.write(f'touch "{marker}"\n')
        f.write('echo "STUB RUN chain=$HEGOTA_DEVNET1_CHAIN_ID rpc=$RPC_URL"\n')
    ok_env = {"HEGOTA_DEVNET1_CHAIN_ID": "4242", "KEYFILE": key, "EXPECT_FUNDER": FUNDER,
              "PQ_MEASURE_DIR": os.path.join(tmp, "pqm")}
    R = ("--run",)
    # name, chain ids, frame support, env, args, typed stdin, exit, text, stub may run
    cases = [
        ("mainnet id refused", [1], True, ok_env, (), "", 2, "mainnet", False),
        ("devnet-0 refused", [705632405], True, ok_env, (), "", 2, "hegota-devnet-0", False),
        ("devnet-0 refused even as expected id", [705632405], True,
         dict(ok_env, HEGOTA_DEVNET1_CHAIN_ID="705632405"), R, "705632405\n", 2, "hegota-devnet-0", False),
        ("sepolia id refused", [11155111], True, ok_env, R, "11155111\n", 2, "sepolia", False),
        ("wrong chain id refused", [4243], True, ok_env, R, "4243\n", 2, "not the expected", False),
        ("public expected id refused", [1], True, dict(ok_env, HEGOTA_DEVNET1_CHAIN_ID="1"), R, "1\n", 2, "mainnet", False),
        ("no 8141 support", [4242], False, ok_env, R, "4242\n", 1, "eip-8141", False),
        ("missing keyfile", [4242], True, dict(ok_env, KEYFILE=os.path.join(tmp, "nope")), R, "4242\n", 1, "keyfile", False),
        ("default is check only, stub never runs", [4242], True, ok_env, (), "4242\n", 0, "ready (check only", False),
        ("--check-only, stub never runs", [4242], True, ok_env, ("--check-only",), "4242\n", 0, "ready (check only", False),
        ("--run without typed id refuses", [4242], True, ok_env, R, "", 2, "no chain id typed", False),
        ("--run with wrong typed id refuses", [4242], True, ok_env, R, "4243\n", 2, "does not match", False),
        ("--run with devnet-0 typed refuses", [4242], True, ok_env, R, "705632405\n", 2, "does not match", False),
        ("--run with hex typed id refuses", [4242], True, ok_env, R, "0x1092\n", 2, "not a decimal", False),
        ("--run and --check-only together refuse", [4242], True, ok_env, ("--run", "--check-only"), "4242\n", 2, "together", False),
        ("unknown argument refuses", [4242], True, ok_env, ("--go",), "4242\n", 2, "unknown argument", False),
        ("1337 never runs, even with --run", [1337], True, dict(ok_env, HEGOTA_DEVNET1_CHAIN_ID="1337"), R, "1337\n", 0, "local dev chain", False),
        ("chain id changes before run", [4242, 1], True, ok_env, R, "4242\n", 2, "refused before run", False),
        ("--run with matching typed id runs the stub", [4242], True, ok_env, R, "4242\n", 0, "STUB RUN chain=4242", True),
    ]
    fails = 0
    for name, ids, frame, env, args, stdin, want_code, want_text, may_run in cases:
        Mock.chain_ids, Mock.frame, Mock.calls = list(ids), frame, []
        if os.path.exists(marker):
            os.remove(marker)
        p = run(env, args, stdin)
        out = p.stdout + p.stderr
        ran = os.path.exists(marker)
        good = p.returncode == want_code and want_text in out and ran == may_run
        bad_methods = [m for m in Mock.calls if m.startswith("eth_send") or "sign" in m.lower()]
        if bad_methods:
            good = False
        print(f"{'ok  ' if good else 'FAIL'} {name}: exit {p.returncode}, stub ran {ran}, methods {sorted(set(Mock.calls))}")
        if not good:
            fails += 1
            print(out)
    print(f"{len(cases) - fails} of {len(cases)} pass")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
