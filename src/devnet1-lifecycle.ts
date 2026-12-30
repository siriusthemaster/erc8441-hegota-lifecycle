// ERC-8441 scheme 3 lifecycle on hegota-devnet-1, installing the per-address
// leanSPHINCS key with native SET_KEY. Testnets only. Throwaway keys only.
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import {
  createPublicClient, createWalletClient, http, formatEther, bytesToHex,
  type Hex,
} from 'viem';
import { privateKeyToAccount, generatePrivateKey } from 'viem/accounts';
import {
  DEFAULT_ACCOUNT_DELEGATION,
  LEANSPHINCS_VERIFIER,
  isDefaultKeyedAccountCode,
  keySlotAt,
  unpackKeySlots,
} from './hegota-devnet1.ts';
import {
  ANNOUNCER, REGISTRY, SCHEME_ID, deriveKeys, generateStealthAddress, encodeAnnounce, encodeRegisterKeys,
  encodeStealthMetaAddressOf, decodeStealthMetaAddressResult, decodeAnnouncementLog, bindScanner,
  scanAnnouncement, spendKey, decodeMetaAddress, encodeMetaAddress, nativeTransferMetadata,
} from 'erc8441-ts';
import { keccak256, concat, toBytes } from 'viem';

const LEAN_SEED_DOMAIN = 'ERC-8441/scheme-3/stealth-leanSPHINCS-seed/v1';
const leanSeedFor = (stealthKey: Uint8Array): Hex => keccak256(concat([toBytes(LEAN_SEED_DOMAIN), stealthKey]));

const RPC_URL = process.env.RPC_URL ?? 'https://rpc.hegota-devnet-1.ethpandaops.io';
const WANT = Number(process.env.CHAIN_ID ?? 702633016);
const EXPLORER = process.env.EXPLORER ?? 'https://dora.hegota-devnet-1.ethpandaops.io';
const KEYS_DIR = process.env.KEYS_DIR ?? '.secrets';
const N = Number(process.env.N ?? 1);
const AMOUNT = BigInt(process.env.AMOUNT_WEI ?? '200000000000000000');
const FRAMES = process.env.FRAMES_BIN ?? 'bin/devnet1frames';
const FACTORY = '0x4e59b44847b379578588920cA78FbF26c0B4956C' as Hex;
if (WANT === 1) throw new Error('refusing mainnet');

const t0 = Date.now();
const log = (s: string) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1).padStart(6) + 's] ' + s);
const json = (v: unknown) => JSON.stringify(v, (_k, x) => (typeof x === 'bigint' ? x.toString() : x), 2);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const link = (h: string) => EXPLORER + '/tx/' + h;

const pub = createPublicClient({ transport: http(RPC_URL, { timeout: 60_000, retryCount: 4, retryDelay: 800 }) });
const chainId = await pub.getChainId();
if (chainId === 1 || chainId !== WANT) throw new Error('RPC chain id ' + chainId + ' is not the expected test chain ' + WANT);
const chain = { id: chainId, name: 'hegota-devnet-1', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }, rpcUrls: { default: { http: [RPC_URL] } } } as const;

mkdirSync(KEYS_DIR, { recursive: true, mode: 0o700 });
const keyPath = (name: string) => KEYS_DIR + '/' + name + '.key';
const loadOrCreate = (name: string): Hex => {
  const p = keyPath(name);
  if (!existsSync(p)) writeFileSync(p, generatePrivateKey() + '\n', { mode: 0o600 });
  return readFileSync(p, 'utf8').trim() as Hex;
};
const walletOf = (pk: Hex) => createWalletClient({ account: privateKeyToAccount(pk), chain, transport: http(RPC_URL, { timeout: 60_000 }) });
const save = (path: string, body: string) => { mkdirSync(path.split('/').slice(0, -1).join('/'), { recursive: true, mode: 0o700 }); writeFileSync(path, body, { mode: 0o600 }); };

type Step = { id: string; actor: string; auth: string; tx: string; link: string; type: string; gasUsed: number; block: number; status?: string; note?: string; frames?: { status: string; gasUsed: number }[] };
const steps: Step[] = [];

async function fees() {
  const block = await pub.getBlock();
  const base = block.baseFeePerGas ?? 1_000_000_000n;
  const tip = 1_000_000n;
  return { maxFeePerGas: base * 3n + tip, maxPriorityFeePerGas: tip };
}

async function send(pk: Hex, id: string, actor: string, to: Hex | undefined, data?: Hex, value = 0n, note?: string) {
  const f = await fees();
  let hash: Hex | undefined;
  for (let i = 0; i < 6 && !hash; i++) {
    try {
      hash = await walletOf(pk).sendTransaction({ to, data, value, ...f } as never);
    } catch (e) {
      if (i === 5) throw e;
      await sleep(3000 * (i + 1));
    }
  }
  const r = await pub.waitForTransactionReceipt({ hash: hash!, timeout: 300_000, pollingInterval: 3000 });
  if (r.status !== 'success') throw new Error(id + ' reverted: ' + hash);
  const s: Step = { id, actor, auth: 'secp256k1 (ECDSA)', tx: hash!, link: link(hash!), type: r.type, gasUsed: Number(r.gasUsed), block: Number(r.blockNumber), status: r.status, note };
  steps.push(s);
  log(id.padEnd(18) + ' gas ' + String(s.gasUsed).padStart(9) + '  ' + hash);
  return r;
}

async function sendRaw(raw: Hex, id: string, actor: string, auth: string, note?: string) {
  const hash = await pub.request({ method: 'eth_sendRawTransaction', params: [raw] } as never) as Hex;
  const r = await pub.waitForTransactionReceipt({ hash, timeout: 300_000, pollingInterval: 3000 });
  const rc = await pub.request({ method: 'eth_getTransactionReceipt', params: [hash] } as never) as Record<string, any>;
  const frames = (rc.frameReceipts ?? []).map((f: any) => ({ status: String(f.status), gasUsed: parseInt(f.gasUsed, 16) }));
  const s: Step = {
    id, actor, auth, tx: hash, link: link(hash), type: rc.type ?? r.type,
    gasUsed: Number(r.gasUsed), block: Number(r.blockNumber), status: rc.status ?? r.status,
    note: note ?? (frames.length ? 'frames ' + frames.map((f) => f.status).join(',') : undefined),
    frames,
  };
  steps.push(s);
  log(id.padEnd(18) + ' gas ' + String(s.gasUsed).padStart(9) + '  status ' + s.status + '  ' + hash + (frames.length ? '  frames ' + frames.map((f) => f.status + ':' + f.gasUsed).join(',') : ''));
  return { hash, receipt: r, rawReceipt: rc, step: s };
}

function buildFrame(args: string[]) {
  const out = execFileSync(FRAMES, args, { encoding: 'utf8' });
  return JSON.parse(out) as { raw: Hex; hash: string; maxGas: number; maxFee: string; publicKey?: string; mempool: string };
}

async function deployCanonical(pk: Hex, name: string, address: Hex, inputFile: string) {
  const code = await pub.getCode({ address });
  if (code && code !== '0x') {
    log(name + ' already deployed at ' + address + ' (' + ((code.length - 2) / 2) + ' bytes)');
    return;
  }
  let raw = readFileSync(inputFile, 'utf8').trim();
  if (!raw.startsWith('0x')) raw = '0x' + raw;
  await send(pk, 'deploy-' + name, 'funder', FACTORY, raw as Hex, 0n, 'CREATE2 replay of canonical ' + name);
  const after = await pub.getCode({ address });
  if (!after || after === '0x') throw new Error(name + ' still has no code at ' + address);
  log(name + ' deployed, runtime ' + ((after.length - 2) / 2) + ' bytes');
}

const cmd = process.argv[2] ?? 'run';

if (cmd === 'status') {
  const funder = privateKeyToAccount(loadOrCreate('funder')).address;
  console.log('chain', chainId, 'block', await pub.getBlockNumber());
  console.log('funder', funder, formatEther(await pub.getBalance({ address: funder })), 'ETH');
  for (const [n, a] of [['announcer', ANNOUNCER], ['registry', REGISTRY]] as const) {
    const c = await pub.getCode({ address: a as Hex });
    console.log(n, a, 'code', c && c !== '0x' ? ((c.length - 2) / 2) + ' bytes' : 'none');
  }
  process.exit(0);
}

if (cmd !== 'run') {
  console.log('usage: node src/devnet1-lifecycle.ts status|run');
  process.exit(2);
}

const RUN_ID = process.env.RUN_ID ?? new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
const RUN_DIR = process.env.RUN_DIR ?? ('runs/' + RUN_ID);
const SECRETS = process.env.RUN_SECRETS ?? (KEYS_DIR + '/run-' + RUN_ID);
mkdirSync(RUN_DIR, { recursive: true });
mkdirSync(SECRETS, { recursive: true, mode: 0o700 });

const funderPk = loadOrCreate('funder');
const funder = privateKeyToAccount(funderPk).address;
const funderBal = await pub.getBalance({ address: funder });
log('funder ' + funder + ' ' + formatEther(funderBal) + ' ETH, chain ' + chainId);
if (funderBal < 10n ** 18n) throw new Error('funder has less than 1 ETH');

await deployCanonical(funderPk, 'announcer', ANNOUNCER as Hex, 'deploy/announcer.create2.input.hex');
await deployCanonical(funderPk, 'registry', REGISTRY as Hex, 'deploy/registry.create2.input.hex');

const senderPk = loadOrCreate('sender');
const regPk = loadOrCreate('registrant');
const sender = privateKeyToAccount(senderPk).address;
const registrant = privateKeyToAccount(regPk).address;
const needSender = AMOUNT * BigInt(N) + 2n * 10n ** 17n;
if ((await pub.getBalance({ address: sender })) < needSender) {
  await send(funderPk, 'fund-sender', 'funder', sender, undefined, needSender, 'throwaway sender');
}
if ((await pub.getBalance({ address: registrant })) < 5n * 10n ** 16n) {
  await send(funderPk, 'fund-registrant', 'funder', registrant, undefined, 10n ** 17n, 'gas for registration');
}

const master = crypto.getRandomValues(new Uint8Array(32));
save(SECRETS + '/master.hex', bytesToHex(master) + '\n');
const keys = deriveKeys(master);
log('scheme ' + SCHEME_ID + ' meta-address ' + keys.metaAddress.length + ' bytes');

await send(regPk, 'register', 'recipient', REGISTRY as Hex, encodeRegisterKeys(keys.metaAddress, SCHEME_ID) as Hex, 0n, 'ERC-6538 registerKeys(3, meta-address)');

let meta: Uint8Array | null = null;
for (let i = 0; i < 6 && !meta; i++) {
  const raw = await pub.call({ to: REGISTRY as Hex, data: encodeStealthMetaAddressOf(registrant, SCHEME_ID) as Hex });
  const m = decodeStealthMetaAddressResult((raw as { data?: string }).data ?? '0x');
  meta = m ? encodeMetaAddress(m) : null;
  if (!meta) await sleep(3000);
}
if (!meta || bytesToHex(meta) !== bytesToHex(keys.metaAddress)) throw new Error('registry read-back differs from the registered meta-address');
log('sender read the meta-address from ERC-6538');

const paid: { index: number; stealthAddress: string; pay: string; announce: string; sink: string }[] = [];
let firstBlock = 0n, lastBlock = 0n;
for (let i = 0; i < N; i++) {
  const p = generateStealthAddress(meta);
  await send(senderPk, 'pay-' + i, 'sender', p.stealthAddress as Hex, undefined, AMOUNT, 'ETH to fresh stealth address ' + i);
  const r = await send(senderPk, 'announce-' + i, 'sender', ANNOUNCER as Hex, encodeAnnounce({ schemeId: SCHEME_ID, stealthAddress: p.stealthAddress, ephemeralPubKey: p.ephemeralPubKey, metadata: nativeTransferMetadata(p.viewTag, AMOUNT) }) as Hex, 0n, 'ERC-5564 announce(3, ...)');
  if (!firstBlock) firstBlock = r.blockNumber;
  lastBlock = r.blockNumber;
  paid.push({ index: i, stealthAddress: p.stealthAddress, pay: steps.at(-2)!.tx, announce: steps.at(-1)!.tx, sink: '' });
}

const logs = await pub.getLogs({ address: ANNOUNCER as Hex, fromBlock: firstBlock, toBlock: lastBlock });
const scanner = bindScanner(keys.trackingKey, decodeMetaAddress(keys.metaAddress));
const decoded = logs.map(decodeAnnouncementLog).filter((x): x is NonNullable<typeof x> => x !== null);
const matches = decoded.map((a) => scanAnnouncement(scanner, a)).filter((m): m is NonNullable<typeof m> => !!m);
log('scanned ' + decoded.length + ' announcements in blocks ' + firstBlock + '..' + lastBlock + ', matched ' + matches.length);

for (let i = 0; i < N; i++) {
  const m = matches.find((x) => x.stealthAddress.toLowerCase() === paid[i].stealthAddress.toLowerCase());
  if (!m) throw new Error('scan did not find stealth address ' + i);
  const sk = spendKey(keys.masterKey, m);
  if (privateKeyToAccount(bytesToHex(sk)).address.toLowerCase() !== paid[i].stealthAddress.toLowerCase()) throw new Error('derived key does not control stealth address ' + i);
  const seed = leanSeedFor(sk);
  const sinkPk = generatePrivateKey();
  const sink = privateKeyToAccount(sinkPk).address;
  save(SECRETS + '/addr-' + i + '/stealth.key', bytesToHex(sk) + '\n');
  save(SECRETS + '/addr-' + i + '/lean.seed', seed + '\n');
  save(SECRETS + '/addr-' + i + '/sink.key', sinkPk + '\n');
  save(SECRETS + '/addr-' + i + '/sink.addr', sink + '\n');
  paid[i].sink = sink;
  log('addr ' + i + ' ' + paid[i].stealthAddress + ': stealth key and leanSPHINCS seed derived (not printed), sink ' + sink);
}

const f = await fees();
const feeCap = f.maxFeePerGas.toString();
const tip = f.maxPriorityFeePerGas.toString();
const results: Record<string, any>[] = [];

for (let i = 0; i < N; i++) {
  const addr = paid[i].stealthAddress as Hex;
  const dir = SECRETS + '/addr-' + i;
  const sink = paid[i].sink as Hex;
  const nonce0 = await pub.getTransactionCount({ address: addr });
  const codeBefore = ((await pub.getCode({ address: addr })) ?? '0x').toLowerCase();
  log('addr ' + i + ' before SET_KEY: nonce ' + nonce0 + ', code ' + (codeBefore === '0x' ? 'empty' : codeBefore));

  const setkey = buildFrame(['setkey', '--stealth-key', dir + '/stealth.key', '--lean-seed', dir + '/lean.seed', '--nonce', String(nonce0), '--chain-id', String(chainId), '--fee-cap', feeCap, '--tip', tip]);
  if (setkey.mempool !== 'ok') throw new Error('setkey mempool: ' + setkey.mempool);
  const setRes = await sendRaw(setkey.raw, 'setkey-' + i, 'recipient (stealth address ' + i + ')', 'secp256k1 proof of the stealth key + leanSPHINCS proof of the new key, native SET_KEY', 'native SET_KEY, signed by both keys');
  const setFramesOk = (setRes.step.frames ?? []).every((fr) => fr.status === '0x1' || fr.status === '1' || fr.status === 'success');
  if (setRes.receipt.status !== 'success' && !setFramesOk) {
    log('SET_KEY receipt status ' + setRes.step.status);
  }

  const code = ((await pub.getCode({ address: addr })) ?? '0x').toLowerCase();
  const w0 = ((await pub.getStorageAt({ address: addr, slot: keySlotAt(0) })) ?? ('0x' + '00'.repeat(32))) as Hex;
  const w1 = ((await pub.getStorageAt({ address: addr, slot: keySlotAt(1) })) ?? ('0x' + '00'.repeat(32))) as Hex;
  let unpacked: { verifier: Hex; key: Hex } | null = null;
  try { unpacked = unpackKeySlots([w0, w1]); } catch { unpacked = null; }
  const pkInfo = JSON.parse(execFileSync(FRAMES, ['pubkey', dir + '/lean.seed'], { encoding: 'utf8' }));
  const keyOk = !!unpacked && unpacked.verifier.toLowerCase() === LEANSPHINCS_VERIFIER.toLowerCase() && unpacked.key.toLowerCase() === String(pkInfo.pk).toLowerCase();
  const expectedKeyed = ('0xef0101' + '00'.repeat(18) + '8141');
  const codeOk = code === expectedKeyed || isDefaultKeyedAccountCode(code);
  log('addr ' + i + ' after SET_KEY: code ' + code + ' defaultKeyed=' + codeOk + ' keyBound=' + keyOk);

  const nonce1 = await pub.getTransactionCount({ address: addr });
  const spend = buildFrame(['spend', '--lean-seed', dir + '/lean.seed', '--sender', addr, '--to', sink, '--value', '1000000000000000', '--nonce', String(nonce1), '--chain-id', String(chainId), '--fee-cap', feeCap, '--tip', tip, '--state-gas', '250000']);
  if (spend.mempool !== 'ok') throw new Error('spend mempool: ' + spend.mempool);
  await sendRaw(spend.raw, 'spend-' + i, 'recipient (stealth address ' + i + ')', 'leanSPHINCS PROOF frame (0x81a3)', '0.001 ETH to the recipient sink');

  const nonce2 = await pub.getTransactionCount({ address: addr });
  const bal = await pub.getBalance({ address: addr });
  const probe = buildFrame(['spend', '--lean-seed', dir + '/lean.seed', '--sender', addr, '--to', sink, '--value', '1', '--nonce', String(nonce2), '--chain-id', String(chainId), '--fee-cap', feeCap, '--tip', tip, '--state-gas', '250000']);
  const maxFee = BigInt(probe.maxFee);
  const margin = 10n ** 12n;
  const sweepValue = bal > maxFee + margin ? bal - maxFee - margin : 0n;
  log('addr ' + i + ' balance ' + formatEther(bal) + ' ETH, sweep value ' + formatEther(sweepValue) + ' ETH, maxFee ' + maxFee);
  if (sweepValue > 0n) {
    const sweep = buildFrame(['spend', '--lean-seed', dir + '/lean.seed', '--sender', addr, '--to', sink, '--value', sweepValue.toString(), '--nonce', String(nonce2), '--chain-id', String(chainId), '--fee-cap', feeCap, '--tip', tip, '--state-gas', '250000']);
    await sendRaw(sweep.raw, 'sweep-' + i, 'recipient (stealth address ' + i + ')', 'leanSPHINCS PROOF frame (0x81a3), balance to the recipient sink', 'sweep');
  }

  // ECDSA after SET_KEY: plain transfer signed by the stealth key
  const nonceE = await pub.getTransactionCount({ address: addr });
  const ef = await fees();
  const rawTx = await privateKeyToAccount(readFileSync(dir + '/stealth.key', 'utf8').trim() as Hex).signTransaction({
    chainId, type: 'eip1559', to: '0x000000000000000000000000000000000000dEaD', value: 1n, nonce: nonceE,
    gas: 60_000n, maxFeePerGas: ef.maxFeePerGas, maxPriorityFeePerGas: ef.maxPriorityFeePerGas,
  });
  let submit: Record<string, any>;
  try {
    const h = await pub.request({ method: 'eth_sendRawTransaction', params: [rawTx] } as never);
    submit = { rpcReturnedHash: true, tx: h };
  } catch (e) {
    const msg = String((e as any).details ?? (e as Error).message ?? e);
    submit = { rpcReturnedHash: false, error: msg.slice(0, 300) };
  }
  await sleep(Number(process.env.ECDSA_WAIT_MS ?? 24000));
  const nonceAfter = await pub.getTransactionCount({ address: addr });
  const seen = submit.tx ? await pub.request({ method: 'eth_getTransactionByHash', params: [submit.tx] } as never).catch(() => null) : null;
  const ecdsaPlain = { ...submit, nonceBefore: nonceE, nonceAfter, seenOnChainOrPool: !!seen, accepted: nonceAfter !== nonceE, seenByHash: !!seen, included: false };

  // ECDSA proof frame after SET_KEY
  const eframe = buildFrame(['ecdsa', '--stealth-key', dir + '/stealth.key', '--sender', addr, '--to', sink, '--value', '1', '--nonce', String(nonceE), '--chain-id', String(chainId), '--fee-cap', feeCap, '--tip', tip]);
  let frameSubmit: Record<string, any>;
  try {
    const h = await pub.request({ method: 'eth_sendRawTransaction', params: [eframe.raw] } as never) as Hex;
    frameSubmit = { rpcReturnedHash: true, tx: h };
    await sleep(Number(process.env.ECDSA_WAIT_MS ?? 24000));
    const rc = await pub.request({ method: 'eth_getTransactionReceipt', params: [h] } as never).catch(() => null) as any;
    frameSubmit.receiptStatus = rc?.status ?? null;
    frameSubmit.included = !!rc;
    if (rc) {
      frameSubmit.frameStatuses = (rc.frameReceipts ?? []).map((fr: any) => fr.status);
      frameSubmit.gasUsed = parseInt(rc.gasUsed, 16);
    }
  } catch (e) {
    const msg = String((e as any).details ?? (e as Error).message ?? e);
    frameSubmit = { rpcReturnedHash: false, error: msg.slice(0, 300), included: false };
  }
  const nonceAfterFrame = await pub.getTransactionCount({ address: addr });
  frameSubmit.nonceBefore = nonceE;
  frameSubmit.nonceAfter = nonceAfterFrame;
  frameSubmit.accepted = !!frameSubmit.included && nonceAfterFrame !== nonceE && frameSubmit.receiptStatus === '0x1';

  const sinkBal = await pub.getBalance({ address: sink });
  const stealthBal = await pub.getBalance({ address: addr });
  results.push({
    index: i,
    stealthAddress: addr,
    sink,
    codeBefore,
    code,
    codeIsDefaultKeyedAccount: codeOk,
    expectedCode: DEFAULT_ACCOUNT_DELEGATION,
    keyWords: [w0, w1],
    unpackedKey: unpacked,
    expectedPk: pkInfo.pk,
    keyBoundToRecipientDerivedKey: keyOk,
    setKeyFramesOk: setFramesOk,
    ecdsaPlainAfterSetKey: ecdsaPlain,
    ecdsaFrameAfterSetKey: frameSubmit,
    sinkBalanceWei: sinkBal,
    stealthBalanceWei: stealthBal,
  });
  log('addr ' + i + ': sink ' + formatEther(sinkBal) + ' ETH, stealth left ' + formatEther(stealthBal) + ' ETH, ecdsa plain accepted=' + ecdsaPlain.accepted + ', ecdsa frame accepted=' + frameSubmit.accepted);
}

const okAll = results.every((r) => r.codeIsDefaultKeyedAccount && r.keyBoundToRecipientDerivedKey && !r.ecdsaPlainAfterSetKey.accepted && r.sinkBalanceWei > 0n);
const report = {
  ok: okAll,
  runId: RUN_ID,
  chainId,
  rpc: RPC_URL,
  explorer: EXPLORER,
  scheme: SCHEME_ID,
  leanSeedDomain: LEAN_SEED_DOMAIN,
  announcementsScanned: decoded.length,
  matched: matches.length,
  addresses: paid,
  steps,
  results,
};
writeFileSync(RUN_DIR + '/report.json', json(report));
const md = [
  '# Run ' + RUN_ID + ' on hegota-devnet-1 chain ' + chainId,
  '',
  'all checks: ' + (okAll ? 'PASS' : 'FAIL'),
  '',
  '| step | actor | auth | type | status | gas used | tx |',
  '|---|---|---|---|---|---:|---|',
  ...steps.map((s) => '| ' + s.id + ' | ' + s.actor + ' | ' + s.auth + ' | ' + s.type + ' | ' + (s.status ?? '') + ' | ' + s.gasUsed.toLocaleString('en-US') + ' | [' + s.tx.slice(0, 10) + '](' + s.link + ') |'),
  '',
  '| addr | stealth address | code = 0xef0101 \\|\\| 0x8141 | stored key = recipient-derived leanSPHINCS key | ECDSA plain tx after SET_KEY | ECDSA proof frame after SET_KEY | swept to sink |',
  '|---|---|---|---|---|---|---|',
  ...results.map((r) => '| ' + r.index + ' | ' + r.stealthAddress + ' | ' + r.codeIsDefaultKeyedAccount + ' | ' + r.keyBoundToRecipientDerivedKey + ' | ' + (r.ecdsaPlainAfterSetKey.accepted ? 'ACCEPTED' : 'rejected') + ' | ' + (r.ecdsaFrameAfterSetKey.accepted ? 'ACCEPTED' : 'rejected') + ' | ' + formatEther(r.sinkBalanceWei) + ' ETH |'),
].join('\n');
writeFileSync(RUN_DIR + '/report.md', md + '\n');
log('wrote ' + RUN_DIR + '/report.md, all checks ' + (okAll ? 'PASS' : 'FAIL'));
process.exit(okAll ? 0 : 1);
