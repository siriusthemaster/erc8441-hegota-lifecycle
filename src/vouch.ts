// EIP-8151 vouch: TSTORE rule (ethereum/EIPs 78597b80) against the VOUCH precompile of
// ethereum/EIPs PR 12949, measured on a devnet with the fixture in vouch/src/VouchFixture.sol.
//
//   node src/vouch.ts probe   read-only: what the devnet implements (no key, no funds)
//   node src/vouch.ts run     deploy the fixture, migrate a fresh throwaway EOA to it with
//                             EIP-7851, send one transaction per variant, write RUN_DIR
//
// Testnets only: chain id 1 is refused. Keys stay in KEYS_DIR (mode 600) and are never printed.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import {
  createPublicClient, createWalletClient, http, defineChain, concat, pad, toHex, keccak256, stringToHex,
  encodeFunctionData, decodeFunctionResult, decodeEventLog, formatEther, parseEther, parseGwei, getAddress,
  type Hex, type Address,
} from 'viem';
import { privateKeyToAccount, generatePrivateKey, sign } from 'viem/accounts';

const RPC_URL = process.env.RPC_URL ?? 'https://rpc.hegota-devnet-0.ethpandaops.io';
const CHAIN_ID = Number(process.env.CHAIN_ID ?? 705632405);
const EXPLORER = process.env.EXPLORER ?? 'https://dora.hegota-devnet-0.ethpandaops.io';
const KEYS_DIR = process.env.KEYS_DIR ?? '.secrets';
if (CHAIN_ID === 1) { console.error('refusing mainnet'); process.exit(2); }

const ECRECOVER: Address = '0x0000000000000000000000000000000000000001';
const VOUCH_ADDRESS: Address = '0x0000000000000000000000000000000000000012';
const MAX_FEE = parseGwei(process.env.MAX_FEE_GWEI ?? '20');
const TIP = parseGwei(process.env.TIP_GWEI ?? '2');
const ACCOUNT_FUND = parseEther('0.02');

// LeanMigrator without the key slot: only the account itself may call, then SETSELFDELEGATE(calldata[0:32]).
//   caller address eq push1 0x09 jumpi push0 push0 revert jumpdest push0 calldataload 0xa7
const MIGRATOR_RUNTIME: Hex = '0x3330146009575f5ffd5b5f35a7';
const MIGRATOR_INIT: Hex = concat(['0x600d600a5f39600d5ff3', MIGRATOR_RUNTIME]);

const VARIANTS = [
  'NONE', 'TSTORE', 'VOUCH', 'TSTORE_REVERTED', 'VOUCH_REVERTED', 'TSTORE_STATIC', 'VOUCH_STATIC',
  'VOUCH_DELEGATECALL', 'VOUCH_CALLCODE', 'TSTORE_CLEARED', 'VOUCH_LOW_GAS', 'TSTORE_OTHER_SIG',
  'VOUCH_OTHER_SIG', 'VOUCH_WARM',
] as const;

const artifact = JSON.parse(readFileSync('vouch/out/VouchFixture.sol/VouchFixture.json', 'utf8'));
const abi = artifact.abi;
const FIXTURE_INIT: Hex = artifact.bytecode.object;
const FIXTURE_RUNTIME: Hex = artifact.deployedBytecode.object;

const chain = defineChain({
  id: CHAIN_ID, name: 'devnet', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: { default: { http: [RPC_URL] } },
});
const transport = http(RPC_URL, { retryCount: 5, retryDelay: 1500, timeout: 30_000 });
const pub = createPublicClient({ chain, transport });

const t0 = Date.now();
const log = (s: string) => console.log(`[${((Date.now() - t0) / 1000).toFixed(1).padStart(6)}s] ${s}`);
const big = (_: string, v: unknown) => (typeof v === 'bigint' ? v.toString() : v);

type Result = { variant: number; vouchOk: boolean; vouchGas: bigint; len1: bigint; out1: Hex; gas1: bigint; len2: bigint; out2: Hex; gas2: bigint };

const HALT = (1n << 256n) - 1n;
function show(len: bigint, out: Hex, account: Address): string {
  if (len === HALT) return 'halt';
  if (len === 0n) return 'empty';
  return BigInt(out) === BigInt(account) ? 'account' : out;
}

async function inputFor(tag: string, key: Hex): Promise<Hex> {
  const hash = keccak256(stringToHex(tag));
  const sig = await sign({ hash, privateKey: key });
  const v = sig.v ?? (sig.yParity === 0 ? 27n : 28n);
  return concat([hash, pad(toHex(v), { size: 32 }), sig.r, sig.s]);
}

const runData = (variant: number, input: Hex): Hex =>
  encodeFunctionData({ abi, functionName: 'run', args: [variant, ECRECOVER, input] });

async function simulate(to: Address, data: Hex, stateOverride?: any): Promise<Result | string> {
  try {
    const r = await pub.call({ to, data, gas: 1_000_000n, account: '0x000000000000000000000000000000000000dEaD', stateOverride });
    if (!r.data || r.data === '0x') return 'empty return';
    return decodeFunctionResult({ abi, functionName: 'run', data: r.data }) as Result;
  } catch (e: any) {
    return `error: ${String(e.shortMessage ?? e.message).slice(0, 160)}`;
  }
}

// ---- probe: no key, no funds. The account and its code exist only in the call's state override.

async function probe() {
  const chainId = await pub.getChainId();
  if (chainId !== CHAIN_ID) throw new Error(`chain id ${chainId}, expected ${CHAIN_ID}`);
  const out: any = { chainId, rpc: RPC_URL, block: Number(await pub.getBlockNumber()) };
  out.client = await pub.request({ method: 'web3_clientVersion' } as any);
  out.codeAt0x12 = await pub.getCode({ address: VOUCH_ADDRESS }) ?? '0x';
  try {
    const cfg: any = await pub.request({ method: 'eth_config' } as any);
    out.precompiles = cfg.current.precompiles;
    out.precompileAt0x12 = Object.entries(cfg.current.precompiles).find(([, a]) => BigInt(a as string) === 0x12n)?.[0] ?? null;
  } catch (e: any) { out.precompiles = `eth_config failed: ${e.shortMessage ?? e.message}`; }

  const key = keccak256(stringToHex('c-015 probe key, never funded'));
  const account = privateKeyToAccount(key).address;
  const template: Address = '0x00000000000000000000000000000000000C0155';
  const stateOverride = [
    { address: account, code: concat(['0xef0101', template]) },
    { address: template, code: FIXTURE_RUNTIME },
  ];
  out.account = account;
  out.variants = {};
  for (let v = 0; v < VARIANTS.length; v++) {
    const input = await inputFor(`c-015 probe ${v}`, key);
    let r: Result | string = 'not run';
    for (let i = 0; i < 4 && typeof r === 'string'; i++) r = await simulate(account, runData(v, input), stateOverride);
    out.variants[VARIANTS[v]] = typeof r === 'string' ? r
      : { vouchOk: r.vouchOk, vouchGas: r.vouchGas, first: show(r.len1, r.out1, account), gas1: r.gas1, second: show(r.len2, r.out2, account), gas2: r.gas2 };
    log(`${VARIANTS[v].padEnd(20)} ${JSON.stringify(out.variants[VARIANTS[v]], big)}`);
  }
  log(`0x12: code ${out.codeAt0x12}, in eth_config precompiles: ${out.precompileAt0x12 ?? 'no'}`);
  return out;
}

// ---- run

async function run() {
  const runDir = process.env.RUN_DIR;
  if (!runDir) throw new Error('RUN_DIR not set');
  mkdirSync(`${runDir}/receipts`, { recursive: true });
  const probeOut = await probe();
  writeFileSync(`${runDir}/probe.json`, JSON.stringify(probeOut, big, 2));

  const funderFile = process.env.FUNDER_KEY_FILE ?? `${KEYS_DIR}/pqsab-funder.key`;
  if (!existsSync(funderFile)) throw new Error(`no funder key at ${funderFile} (./run.sh pqsab-keys)`);
  const rawFunder = readFileSync(funderFile, 'utf8').trim();
  const funder = privateKeyToAccount((rawFunder.startsWith('0x') ? rawFunder : `0x${rawFunder}`) as Hex);
  const wallet = createWalletClient({ chain, transport, account: funder });
  const balanceBefore = await pub.getBalance({ address: funder.address });
  log(`funder ${funder.address} ${formatEther(balanceBefore)} ETH`);

  const secrets = `${KEYS_DIR}/vouch-${process.env.RUN_ID ?? 'run'}`;
  mkdirSync(secrets, { recursive: true, mode: 0o700 });
  const accountKey = generatePrivateKey();
  writeFileSync(`${secrets}/account.key`, accountKey, { mode: 0o600 });
  const acct = privateKeyToAccount(accountKey);
  const acctWallet = createWalletClient({ chain, transport, account: acct });
  const plainKey = generatePrivateKey(); // never funded, never has code: the permitted control
  const plain = privateKeyToAccount(plainKey).address;

  const txs: any[] = [];
  let nonce = await pub.getTransactionCount({ address: funder.address, blockTag: 'pending' });
  const latest = await pub.getTransactionCount({ address: funder.address, blockTag: 'latest' });
  if (nonce !== latest) throw new Error(`funder has pending transactions (latest ${latest}, pending ${nonce})`);

  async function mined(step: string, hash: Hex, extra: any = {}) {
    const rc = await pub.waitForTransactionReceipt({ hash, timeout: 240_000, pollingInterval: 2_000, retryCount: 20 });
    writeFileSync(`${runDir}/receipts/${hash}.json`, JSON.stringify(rc, big, 2));
    const row = { step, hash, block: Number(rc.blockNumber), status: rc.status, gasUsed: rc.gasUsed, effectiveGasPrice: rc.effectiveGasPrice, ...extra };
    txs.push(row);
    log(`${step}: ${rc.status} block ${rc.blockNumber} gas ${rc.gasUsed} ${hash}`);
    return rc;
  }
  const fee = { maxFeePerGas: MAX_FEE, maxPriorityFeePerGas: TIP };
  async function deploy(step: string, init: Hex): Promise<Address> {
    let gas = 8_000_000n;
    try { gas = (await pub.estimateGas({ account: funder.address, data: init })) * 12n / 10n; } catch { /* keep the fallback */ }
    const hash = await wallet.sendTransaction({ data: init, gas, nonce: nonce++, ...fee });
    const rc = await mined(step, hash);
    if (rc.status !== 'success' || !rc.contractAddress) throw new Error(`${step} failed`);
    return rc.contractAddress;
  }

  // 1. contracts and the account
  const template = await deploy('deploy VouchFixture (the template)', FIXTURE_INIT);
  const migrator = await deploy('deploy migrator', MIGRATOR_INIT);
  await mined('fund the account', await wallet.sendTransaction({ to: acct.address, value: ACCOUNT_FUND, gas: 300_000n, nonce: nonce++, ...fee }));

  // 2. EIP-7851 migration: the last ECDSA transaction of the account
  const acctNonce = await pub.getTransactionCount({ address: acct.address, blockTag: 'latest' });
  const authorization = await acctWallet.signAuthorization({ contractAddress: migrator, nonce: acctNonce + 1 });
  const migHash = await acctWallet.sendTransaction({
    to: acct.address, data: pad(template, { size: 32 }), authorizationList: [authorization], gas: 1_000_000n, nonce: acctNonce, ...fee,
  });
  await mined('EIP-7851 migration (type 4)', migHash);
  const wantCode = concat(['0xef0101', template]).toLowerCase();
  let code = '0x';
  for (let i = 0; i < 20 && code !== wantCode; i++) {
    code = ((await pub.getCode({ address: acct.address })) ?? '0x').toLowerCase();
    if (code !== wantCode) await new Promise((r) => setTimeout(r, 2000));
  }
  const checks: { name: string; pass: boolean; detail: string }[] = [];
  const check = (name: string, pass: boolean, detail = '') => { checks.push({ name, pass, detail }); log(`${pass ? 'PASS' : 'FAIL'} ${name} ${detail}`); };
  check('account code is 0xef0101 || template', code === wantCode, code);
  if (code !== wantCode) throw new Error('migration did not take effect');

  // 3. one transaction per variant, all through the same entry point of the same account
  const rows: any[] = [];
  async function measure(label: string, to: Address, variant: number, input: Hex, recovered: Address) {
    const hash = await wallet.sendTransaction({ to, data: runData(variant, input), gas: 400_000n, nonce: nonce++, ...fee });
    const rc = await mined(label, hash);
    let r: Result | undefined;
    for (const l of rc.logs) {
      try {
        const ev: any = decodeEventLog({ abi, data: l.data, topics: l.topics });
        if (ev.eventName === 'Measured') r = ev.args.r as Result;
      } catch { /* not ours */ }
    }
    if (!r) { rows.push({ label, hash, status: rc.status, txGas: rc.gasUsed }); return undefined; }
    const row = {
      label, to, variant: VARIANTS[variant], hash, block: Number(rc.blockNumber), status: rc.status, txGas: rc.gasUsed,
      vouchOk: r.vouchOk, vouchGas: r.vouchGas, first: show(r.len1, r.out1, recovered), gas1: r.gas1, second: show(r.len2, r.out2, recovered), gas2: r.gas2,
    };
    rows.push(row);
    return row;
  }

  const inputs: Hex[] = [];
  for (let v = 0; v < VARIANTS.length; v++) inputs.push(await inputFor(`c-015 ${process.env.RUN_ID} ${v}`, accountKey));
  const byName: Record<string, any> = {};
  for (let v = 0; v < VARIANTS.length; v++) byName[VARIANTS[v]] = await measure(VARIANTS[v], acct.address, v, inputs[v], acct.address);

  // 4. controls
  // the TSTORE vouch of an earlier transaction is gone
  const nextTx = await measure('NONE, input vouched by TSTORE in an earlier transaction', acct.address, 0, inputs[1], acct.address);
  // the template called directly: the recovered account is not the one executing, so it is cold
  const coldRejected = await measure('control: rejected account, cold then warm, no vouch', template, 0, inputs[0], acct.address);
  const coldPermitted = await measure('control: account without code, cold then warm', template, 0, await inputFor(`c-015 ${process.env.RUN_ID} plain`, plainKey), plain);
  // a stranger (the template under its own address) vouching for the account's signature
  const strangerT = await measure('control: another account TSTOREs the vouch slot', template, 1, inputs[0], acct.address);

  // 5. checks. What the TSTORE variants must do is fixed by the devnet's rule (78597b80).
  const supportsVouch = probeOut.precompileAt0x12 !== null;
  const t = byName, is = (n: string, a: string, b: string) => t[n] && t[n].first === a && t[n].second === b;
  check('NONE: empty, empty', is('NONE', 'empty', 'empty'));
  check('TSTORE: account, account', is('TSTORE', 'account', 'account'));
  check('TSTORE_REVERTED: empty, empty', is('TSTORE_REVERTED', 'empty', 'empty') && t.TSTORE_REVERTED.vouchOk === false);
  check('TSTORE_STATIC: halts, empty, empty', is('TSTORE_STATIC', 'empty', 'empty') && t.TSTORE_STATIC.vouchOk === false);
  check('TSTORE_CLEARED: account, then empty', is('TSTORE_CLEARED', 'account', 'empty'));
  check('TSTORE_OTHER_SIG: empty, empty', is('TSTORE_OTHER_SIG', 'empty', 'empty'));
  check('next transaction: empty, empty', !!nextTx && nextTx.first === 'empty' && nextTx.second === 'empty');
  check('another account cannot vouch: empty, empty', !!strangerT && strangerT.first === 'empty' && strangerT.second === 'empty');
  check('account without code: returned without a vouch', !!coldPermitted && coldPermitted.first === 'account' && coldPermitted.second === 'account');
  check('rejected account without a vouch, cold: empty', !!coldRejected && coldRejected.first === 'empty');
  const vouchNames = VARIANTS.filter((n) => n.startsWith('VOUCH'));
  if (!supportsVouch) {
    check('VOUCH variants do nothing here (0x12 is not a precompile on this chain)', vouchNames.every((n) => is(n, 'empty', 'empty')),
      vouchNames.map((n) => `${n}:${t[n]?.first}`).join(' '));
  } else {
    check('VOUCH: account, account', is('VOUCH', 'account', 'account'));
  }
  const allMined = txs.every((x) => x.status === 'success');
  check('every transaction succeeded', allMined);
  const pendingAfter = await pub.getTransactionCount({ address: funder.address, blockTag: 'pending' });
  let latestAfter = 0;
  for (let i = 0; i < 20; i++) {
    latestAfter = await pub.getTransactionCount({ address: funder.address, blockTag: 'latest' });
    if (latestAfter === nonce) break;
    await new Promise((r) => setTimeout(r, 2000));
  }
  check('funder has no pending transaction', latestAfter === nonce && pendingAfter <= nonce, `latest ${latestAfter}, next ${nonce}`);
  const balanceAfter = await pub.getBalance({ address: funder.address });

  // 6. report
  const report = {
    runId: process.env.RUN_ID, chainId: CHAIN_ID, rpc: RPC_URL, label: 'devnet', supportsVouch,
    funder: funder.address, account: acct.address, template: getAddress(template), migrator: getAddress(migrator), plain,
    spentEth: formatEther(balanceBefore - balanceAfter), funderBalanceAfterEth: formatEther(balanceAfter),
    probe: probeOut, txs, rows, checks,
  };
  writeFileSync(`${runDir}/report.json`, JSON.stringify(report, big, 2));
  const md: string[] = [];
  md.push(`# EIP-8151 vouch variants on chain ${CHAIN_ID} (run ${process.env.RUN_ID})`, '');
  md.push(`All numbers are devnet, read from receipts and from the \`Measured\` event of each transaction. Explorer: ${EXPLORER}`, '');
  md.push(`- account (0xef0101 || template): \`${acct.address}\``, `- template (VouchFixture): \`${getAddress(template)}\``, `- migrator: \`${getAddress(migrator)}\``);
  md.push(`- 0x12 in eth_config precompiles: ${probeOut.precompileAt0x12 ?? 'no'}; code at 0x12: \`${probeOut.codeAt0x12}\``);
  md.push(`- client that answered the probe: ${probeOut.client}`, `- funder spent ${report.spentEth} ETH (devnet)`, '');
  md.push('| run | vouch step ok | vouch step gas | first ecRecover | gas | second ecRecover | gas | tx gas used | block | tx |', '|---|---|---:|---|---:|---|---:|---:|---:|---|');
  for (const r of rows) {
    md.push(`| ${r.label} | ${r.vouchOk ?? ''} | ${r.vouchGas ?? ''} | ${r.first ?? ''} | ${r.gas1 ?? ''} | ${r.second ?? ''} | ${r.gas2 ?? ''} | ${r.txGas} | ${r.block ?? ''} | ${r.hash} |`);
  }
  md.push('', '| setup step | gas used | block | tx |', '|---|---:|---:|---|');
  for (const x of txs.slice(0, 4)) md.push(`| ${x.step} | ${x.gasUsed} | ${x.block} | ${x.hash} |`);
  md.push('', '## Checks', '');
  for (const c of checks) md.push(`- ${c.pass ? 'PASS' : 'FAIL'}: ${c.name}${c.detail && !c.pass ? ` (${c.detail})` : ''}`);
  md.push('', 'The "gas" of a step is a `gasleft()` difference around one instruction sequence inside the fixture, so it includes a few gas of stack handling (see vouch/README.md).', '');
  writeFileSync(`${runDir}/report.md`, md.join('\n'));
  const failed = checks.filter((c) => !c.pass).length;
  log(`checks: ${checks.length - failed} PASS, ${failed} FAIL; funder spent ${report.spentEth} ETH, balance ${report.funderBalanceAfterEth} ETH`);
  log(`report: ${runDir}/report.md`);
  if (failed) process.exit(1);
}

const cmd = process.argv[2] ?? 'probe';
(cmd === 'run' ? run() : probe().then((o) => { if (process.env.RUN_DIR) { mkdirSync(process.env.RUN_DIR, { recursive: true }); writeFileSync(`${process.env.RUN_DIR}/probe.json`, JSON.stringify(o, big, 2)); } }))
  .catch((e) => { console.error(`failed: ${e.shortMessage ?? e.message}`); process.exit(1); });
