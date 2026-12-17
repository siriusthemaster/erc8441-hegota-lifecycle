// Read-only devnet health check. No key, no signing, no transaction: only JSON-RPC reads.
//   node scripts/devnet-health.cjs            write runs/<id>-devnet-health/report.json and report.md
// Env: RPC_URL (default hegota-devnet-0 public RPC), CHAIN_ID (expected, default 705632405),
//      FUNDER_ADDRESS (default: the "funder" field of the newest runs/*/report.json, a public address).
// Per execution client it asks the eRPC balancer for one upstream of that client
// (X-ERPC-Use-Upstream: *-<client>-1*, X-ERPC-Skip-Cache-Read: true) and records the upstream the
// balancer names in its x-erpc-upstream header (credentials after '#' are dropped).
const fs = require('fs');
const path = require('path');

const ROOT = path.dirname(__dirname);
const RPC = process.env.RPC_URL || 'https://rpc.hegota-devnet-0.ethpandaops.io';
const EXPECT = BigInt(process.env.CHAIN_ID || '705632405');
const CLIENTS = ['geth', 'besu', 'nethermind', 'erigon', 'reth', 'ethrex', 'nimbusel'];
if (EXPECT === 1n) { console.error('refusing mainnet'); process.exit(2); }

function funderAddress() {
  if (process.env.FUNDER_ADDRESS) return process.env.FUNDER_ADDRESS;
  const runs = fs.readdirSync(path.join(ROOT, 'runs')).sort().reverse();
  for (const d of runs) {
    const p = path.join(ROOT, 'runs', d, 'report.json');
    if (!fs.existsSync(p)) continue;
    const r = JSON.parse(fs.readFileSync(p, 'utf8'));
    if (r.funder) return r.funder;
  }
  return null;
}

let id = 0;
async function rpc(method, params = [], client) {
  const headers = { 'content-type': 'application/json' };
  if (client) { headers['X-ERPC-Use-Upstream'] = `*-${client}-1*`; headers['X-ERPC-Skip-Cache-Read'] = 'true'; }
  const t0 = Date.now();
  try {
    const res = await fetch(RPC, { method: 'POST', headers, body: JSON.stringify({ jsonrpc: '2.0', id: ++id, method, params }), signal: AbortSignal.timeout(20000) });
    const body = await res.json();
    const upstream = (res.headers.get('x-erpc-upstream') || '').split('#')[0] || null;
    return { result: body.result ?? null, error: body.error ? (body.error.message || JSON.stringify(body.error)).slice(0, 200) : null, upstream, ms: Date.now() - t0 };
  } catch (e) {
    return { result: null, error: String(e.message || e).slice(0, 200), upstream: null, ms: Date.now() - t0 };
  }
}

const big = (h) => (h == null ? null : BigInt(h));
const eth = (wei) => (wei == null ? null : (Number(wei / 10n ** 12n) / 1e6).toFixed(6));

(async () => {
  const started = new Date();
  const runId = started.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const funder = funderAddress();

  const chainId = await rpc('eth_chainId');
  const head = await rpc('eth_getBlockByNumber', ['latest', false]);
  const clientVersion = await rpc('web3_clientVersion');
  const syncing = await rpc('eth_syncing');
  const gasPrice = await rpc('eth_gasPrice');
  let funderInfo = null;
  if (funder) {
    const bal = await rpc('eth_getBalance', [funder, 'latest']);
    const nLatest = await rpc('eth_getTransactionCount', [funder, 'latest']);
    const nPending = await rpc('eth_getTransactionCount', [funder, 'pending']);
    funderInfo = {
      address: funder, balanceWei: bal.result ? big(bal.result).toString() : null, balanceEth: bal.result ? eth(big(bal.result)) : null,
      nonceLatest: nLatest.result ? Number(big(nLatest.result)) : null, noncePending: nPending.result ? Number(big(nPending.result)) : null,
      errors: [bal.error, nLatest.error, nPending.error].filter(Boolean),
    };
  }

  const clients = [];
  for (const c of CLIENTS) {
    const v = await rpc('web3_clientVersion', [], c);
    const b = await rpc('eth_blockNumber', [], c);
    clients.push({ client: c, upstream: v.upstream || b.upstream, version: v.result, versionError: v.error, block: b.result ? Number(big(b.result)) : null, blockError: b.error, ms: v.ms + b.ms });
  }

  const headNum = head.result ? Number(big(head.result.number)) : null;
  const headTs = head.result ? Number(big(head.result.timestamp)) : null;
  const report = {
    kind: 'devnet-health', readOnly: true, runId, startedUTC: started.toISOString().replace(/\.\d+Z$/, 'Z'), rpc: RPC,
    chainId: chainId.result ? big(chainId.result).toString() : null, chainIdExpected: EXPECT.toString(),
    chainIdOk: chainId.result ? big(chainId.result) === EXPECT : false,
    head: { number: headNum, hash: head.result ? head.result.hash : null, timestamp: headTs, ageSeconds: headTs ? Math.round(started.getTime() / 1000) - headTs : null, upstream: head.upstream },
    defaultClientVersion: clientVersion.result, defaultClientUpstream: clientVersion.upstream,
    syncing: syncing.result, gasPriceWei: gasPrice.result ? big(gasPrice.result).toString() : null,
    funder: funderInfo, clients,
  };

  const dir = path.join(ROOT, 'runs', `${runId}-devnet-health`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify(report, null, 2) + '\n');

  const md = [];
  md.push(`# Devnet health check, run ${runId}`, '');
  md.push(`Read only: JSON-RPC reads against ${RPC}, no key, no transaction. All values are devnet, as answered at ${report.startedUTC}.`, '');
  md.push(`- chain id: ${report.chainId} (expected ${report.chainIdExpected}, ${report.chainIdOk ? 'ok' : 'MISMATCH'})`);
  md.push(`- latest block: ${headNum} (timestamp ${headTs}, ${report.head.ageSeconds} s old when asked), hash ${report.head.hash}`);
  md.push(`- eth_syncing: ${JSON.stringify(report.syncing)}; eth_gasPrice: ${report.gasPriceWei} wei`);
  md.push(`- web3_clientVersion without directive: ${report.defaultClientVersion} (upstream ${report.defaultClientUpstream})`);
  if (funderInfo) md.push(`- funder ${funderInfo.address}: balance ${funderInfo.balanceEth} ETH devnet (${funderInfo.balanceWei} wei), nonce latest ${funderInfo.nonceLatest}, pending ${funderInfo.noncePending}${funderInfo.nonceLatest === funderInfo.noncePending ? ' (nothing pending)' : ' (pending txs)'}`);
  else md.push('- funder: no address found (set FUNDER_ADDRESS)');
  md.push('', '| client | upstream (eRPC header) | web3_clientVersion | eth_blockNumber | head read first minus this (negative: this node is newer) |', '|---|---|---|---:|---:|');
  for (const c of clients) {
    md.push(`| ${c.client} | ${c.upstream || ''} | ${c.version || 'error: ' + c.versionError} | ${c.block ?? 'error: ' + c.blockError} | ${c.block != null && headNum != null ? headNum - c.block : ''} |`);
  }
  md.push('', 'One upstream per client, the one the balancer picked for the pattern `*-<client>-1*`; other nodes of the same client are not asked.');
  fs.writeFileSync(path.join(dir, 'report.md'), md.join('\n') + '\n');
  console.log(md.join('\n'));
  console.log(`\nwrote ${path.relative(ROOT, dir)}/report.md and report.json`);
  if (!report.chainIdOk) process.exit(1);
})();
