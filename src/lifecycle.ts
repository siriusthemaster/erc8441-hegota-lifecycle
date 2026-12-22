// ERC-8441 scheme 3 x hegota-devnet-0: one seed, full private payment lifecycle.
// Testnets only: chain id 1 is always refused. Keys are written to .secrets/ (mode 600) and never printed.
//
//   node src/lifecycle.ts keys     create throwaway sender / registrant / spamoor-root keys if missing, print addresses
//   node src/lifecycle.ts pay      register meta-address, pay N stealth addresses, announce, scan, derive keys
//   node src/lifecycle.ts verify   check migration, leanSPHINCS key binding, ECDSA rejection, collect gas from receipts
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import {
  createPublicClient, createWalletClient, http, formatEther, bytesToHex, hexToBytes,
  keccak256, concat, toBytes, type Hex,
} from 'viem';
import { privateKeyToAccount, generatePrivateKey } from 'viem/accounts';
import {
  DEFAULT_ACCOUNT,
  DEFAULT_ACCOUNT_DELEGATION,
  KEY_SLOT,
  LEANSPHINCS_VERIFIER,
  isDefaultKeyedAccountCode,
  keySlotAt,
  unpackKeySlots,
} from './hegota-devnet1.ts';
import {
  ANNOUNCER, REGISTRY, SCHEME_ID, deriveKeys, generateStealthAddress, encodeAnnounce, encodeRegisterKeys,
  encodeStealthMetaAddressOf, decodeStealthMetaAddressResult, decodeAnnouncementLog, bindScanner,
  scanAnnouncement, spendKey, decodeMetaAddress, encodeMetaAddress, nativeTransferMetadata, discoveryPrivacy,
} from 'erc8441-ts';

// Domain separation for the per-stealth-address leanSPHINCS seed (see README, "Derivation").
export const LEAN_SEED_DOMAIN = 'ERC-8441/scheme-3/stealth-leanSPHINCS-seed/v1';
export const leanSeedFor = (stealthKey: Uint8Array): Hex => keccak256(concat([toBytes(LEAN_SEED_DOMAIN), stealthKey]));

const cmd = process.argv[2] ?? '';
const t0 = Date.now();
const log = (s: string) => console.log('[' + ((Date.now() - t0) / 1000).toFixed(1).padStart(6) + 's] ' + s);
const json = (v: unknown) => JSON.stringify(v, (_k, x) => (typeof x === 'bigint' ? x.toString() : x), 2);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const RPC_URL = process.env.RPC_URL ?? 'https://rpc.hegota-devnet-0.ethpandaops.io';
const WANT = Number(process.env.CHAIN_ID ?? 705632405);
const EXPLORER = process.env.EXPLORER ?? 'https://dora.hegota-devnet-0.ethpandaops.io';
const KEYS_DIR = process.env.KEYS_DIR ?? '.secrets';
const RUN_ID = process.env.RUN_ID ?? '';
const RUN_DIR = process.env.RUN_DIR ?? ('runs/' + RUN_ID);
const SECRETS = process.env.RUN_SECRETS ?? (KEYS_DIR + '/run-' + RUN_ID);
const N = Number(process.env.N ?? 3);
const AMOUNT = BigInt(process.env.AMOUNT_WEI ?? '200000000000000000'); // 0.2 ETH per stealth address
if (WANT === 1) throw new Error('refusing mainnet');

const pub = createPublicClient({ transport: http(RPC_URL, { timeout: 60_000, retryCount: 4, retryDelay: 800 }) });
const chainId = await pub.getChainId();
if (chainId === 1 || chainId !== WANT) throw new Error('RPC chain id ' + chainId + ' is not the expected test chain ' + WANT);
const chain = { id: chainId, name: 'devnet-' + chainId, nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }, rpcUrls: { default: { http: [RPC_URL] } } } as const;
const link = (h: string) => EXPLORER + '/tx/' + h;

mkdirSync(KEYS_DIR, { recursive: true, mode: 0o700 });
const keyPath = (name: string) => KEYS_DIR + '/' + name + '.key';
const loadOrCreate = (name: string): Hex => {
  const p = keyPath(name);
  if (!existsSync(p)) writeFileSync(p, generatePrivateKey() + '\n', { mode: 0o600 });
  return readFileSync(p, 'utf8').trim() as Hex;
};
const walletOf = (pk: Hex) => createWalletClient({ account: privateKeyToAccount(pk), chain, transport: http(RPC_URL, { timeout: 60_000 }) });
const save = (path: string, body: string) => { mkdirSync(path.split('/').slice(0, -1).join('/'), { recursive: true, mode: 0o700 }); writeFileSync(path, body, { mode: 0o600 }); };

type Step = { id: string; actor: string; auth: string; tx: string; link: string; type: string; gasUsed: number; block: number; note?: string };
const steps: Step[] = [];
async function send(pk: Hex, id: string, actor: string, to: Hex, data?: Hex, value = 0n, note?: string) {
  let hash: Hex | undefined;
  for (let i = 0; i < 6 && !hash; i++) {
    try { hash = await walletOf(pk).sendTransaction({ to, data, value } as never); } catch (e) {
      if (i === 5) throw e; await sleep(3000 * (i + 1));
    }
  }
  const r = await pub.waitForTransactionReceipt({ hash: hash!, timeout: 300_000, pollingInterval: 3000 });
  if (r.status !== 'success') throw new Error(id + ' reverted: ' + hash);
  const s: Step = { id, actor, auth: 'secp256k1 (ECDSA)', tx: hash!, link: link(hash!), type: r.type, gasUsed: Number(r.gasUsed), block: Number(r.blockNumber), note };
  steps.push(s);
  log(id.padEnd(16) + ' gas ' + String(s.gasUsed).padStart(9) + '  ' + hash);
  return r;
}

if (cmd === 'keys') {
  for (const name of ['sender', 'registrant', 'spamoor-root']) {
    const a = privateKeyToAccount(loadOrCreate(name)).address;
    console.log(name.padEnd(13) + ' ' + a + '  ' + formatEther(await pub.getBalance({ address: a })) + ' ETH');
  }
  process.exit(0);
}

if (cmd === 'pay') {
  if (!RUN_ID) throw new Error('RUN_ID is required');
  mkdirSync(RUN_DIR, { recursive: true });
  const senderPk = loadOrCreate('sender');
  const regPk = loadOrCreate('registrant');
  const sender = privateKeyToAccount(senderPk).address;
  const registrant = privateKeyToAccount(regPk).address;
  const need = AMOUNT * BigInt(N) + 10n ** 17n;
  const bal = await pub.getBalance({ address: sender });
  if (bal < need) throw new Error('fund the sender ' + sender + ' with at least ' + formatEther(need) + ' ETH (has ' + formatEther(bal) + ')');
  for (const a of [ANNOUNCER, REGISTRY]) {
    const c = await pub.getCode({ address: a as Hex });
    if (!c || c === '0x') throw new Error(a + ' has no code: deploy the canonical ERC-5564 / ERC-6538 contracts first (CREATE2 replay)');
  }

  // 1. recipient: one 32-byte master seed -> all scheme 3 keys (ERC-8441 deriveKeys)
  const master = crypto.getRandomValues(new Uint8Array(32));
  save(SECRETS + '/master.hex', bytesToHex(master) + '\n');
  const keys = deriveKeys(master);
  const privacy = discoveryPrivacy(SCHEME_ID);
  log('scheme ' + SCHEME_ID + ' meta-address ' + keys.metaAddress.length + ' bytes, discovery=' + privacy.discovery + ', spendingPostQuantum=' + privacy.spendingPostQuantum);

  if ((await pub.getBalance({ address: registrant })) < 5n * 10n ** 16n) {
    await send(senderPk, 'fund-registrant', 'sender', registrant, undefined, 10n ** 17n, 'gas for the recipient registration account');
  }
  await send(regPk, 'register', 'recipient', REGISTRY as Hex, encodeRegisterKeys(keys.metaAddress, SCHEME_ID) as Hex, 0n, 'ERC-6538 registerKeys(3, meta-address)');

  // 2. sender: look up the registry and pay N fresh stealth addresses
  let meta: Uint8Array | null = null;
  for (let i = 0; i < 6 && !meta; i++) {
    const raw = await pub.call({ to: REGISTRY as Hex, data: encodeStealthMetaAddressOf(registrant, SCHEME_ID) as Hex });
    const m = decodeStealthMetaAddressResult((raw as { data?: string }).data ?? '0x');
    meta = m ? encodeMetaAddress(m) : null;
    if (!meta) await sleep(3000);
  }
  if (!meta || bytesToHex(meta) !== bytesToHex(keys.metaAddress)) throw new Error('registry read-back differs from the registered meta-address');
  log('sender read the meta-address from ERC-6538');
  const paid: { stealthAddress: string; pay: string; announce: string }[] = [];
  let firstBlock = 0n, lastBlock = 0n;
  for (let i = 0; i < N; i++) {
    const p = generateStealthAddress(meta);
    await send(senderPk, 'pay-' + i, 'sender', p.stealthAddress as Hex, undefined, AMOUNT, 'ETH to fresh stealth address ' + i);
    const r = await send(senderPk, 'announce-' + i, 'sender', ANNOUNCER as Hex, encodeAnnounce({ schemeId: SCHEME_ID, stealthAddress: p.stealthAddress, ephemeralPubKey: p.ephemeralPubKey, metadata: nativeTransferMetadata(p.viewTag, AMOUNT) }) as Hex, 0n, 'ERC-5564 announce(3, ...)');
    if (!firstBlock) firstBlock = r.blockNumber;
    lastBlock = r.blockNumber;
    paid.push({ stealthAddress: p.stealthAddress, pay: steps.at(-2)!.tx, announce: steps.at(-1)!.tx });
  }

  // 3. recipient: scan the announcer logs with the tracking key, then derive each stealth key and its leanSPHINCS seed
  const logs = await pub.getLogs({ address: ANNOUNCER as Hex, fromBlock: firstBlock, toBlock: lastBlock });
  const scanner = bindScanner(keys.trackingKey, decodeMetaAddress(keys.metaAddress));
  const decoded = logs.map(decodeAnnouncementLog).filter((x): x is NonNullable<typeof x> => x !== null);
  const matches = decoded.map((a) => scanAnnouncement(scanner, a)).filter((m): m is NonNullable<typeof m> => !!m);
  log('scanned ' + decoded.length + ' announcements in blocks ' + firstBlock + '..' + lastBlock + ', matched ' + matches.length);
  const out = [];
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
    out.push({ index: i, ...paid[i], sink });
    log('addr ' + i + ' ' + paid[i].stealthAddress + ': stealth key and leanSPHINCS seed derived (not printed)');
  }
  writeFileSync(RUN_DIR + '/pay.json', json({ runId: RUN_ID, chainId, rpc: RPC_URL, scheme: SCHEME_ID, discovery: privacy.discovery, leanSeedDomain: LEAN_SEED_DOMAIN, registrant, sender, amountWei: AMOUNT, announcementsScanned: decoded.length, matched: matches.length, addresses: out, steps }));
  log('wrote ' + RUN_DIR + '/pay.json');
  process.exit(0);
}

if (cmd === 'verify') {
  const pay = JSON.parse(readFileSync(RUN_DIR + '/pay.json', 'utf8'));
  const template = (process.env.TEMPLATE ?? DEFAULT_ACCOUNT).toLowerCase();
  const rows: Step[] = [...pay.steps];
  const results = [];
  const rawReceipt = async (h: string) => pub.request({ method: 'eth_getTransactionReceipt', params: [h] } as never) as Promise<Record<string, any>>;
  for (const a of pay.addresses) {
    const pq = JSON.parse(readFileSync(RUN_DIR + '/pq-' + a.index + '.json', 'utf8'));
    const addr = a.stealthAddress as Hex;
    const code = ((await pub.getCode({ address: addr })) ?? '0x').toLowerCase();
    const keyWord0 = ((await pub.getStorageAt({ address: addr, slot: keySlotAt(0) })) ?? ('0x' + '00'.repeat(32))) as Hex;
    const keyWord1 = ((await pub.getStorageAt({ address: addr, slot: keySlotAt(1) })) ?? ('0x' + '00'.repeat(32))) as Hex;
    const expectedCode = '0xef0101' + template.replace(/^0x/, '');
    let unpackedKey: { verifier: Hex; key: Hex } | null = null;
    try {
      const kByte = parseInt(keyWord0.slice(42, 44), 16);
      if (kByte > 43 && kByte <= 64) {
        const keyWord2 = ((await pub.getStorageAt({ address: addr, slot: keySlotAt(2) })) ?? ('0x' + '00'.repeat(32))) as Hex;
        unpackedKey = unpackKeySlots([keyWord0, keyWord1, keyWord2]);
      } else {
        unpackedKey = unpackKeySlots([keyWord0, keyWord1]);
      }
    } catch {
      unpackedKey = null;
    }
    const expectedPk = (pq.leanpk?.pk ?? '').toLowerCase();
    const keySlotMatches = !!unpackedKey
      && unpackedKey.verifier.toLowerCase() === LEANSPHINCS_VERIFIER.toLowerCase()
      && (expectedPk ? unpackedKey.key.toLowerCase() === expectedPk : unpackedKey.key.length === 82);
    const r: Record<string, any> = {
      index: a.index,
      stealthAddress: addr,
      code,
      codeIsEcdsaDisabledDelegation: code.startsWith('0xef0101'),
      codeIsDefaultKeyedAccount: isDefaultKeyedAccountCode(code),
      codeMatchesTemplate: !!template && code === expectedCode,
      keySlot: KEY_SLOT,
      keyWords: [keyWord0, keyWord1],
      unpackedKey,
      expectedPk: expectedPk || undefined,
      slot0MatchesRecipientDerivedKey: keySlotMatches,
      defaultAccountDelegation: DEFAULT_ACCOUNT_DELEGATION,
    };
    const pqTxs: [string, string, string][] = [['migrate-' + a.index, pq.migrationTx, 'secp256k1 (ECDSA), EIP-7702 auth + SETSELFDELEGATE, the last ECDSA act of this address'], ...pq.frameTxs.map((h: string, j: number) => ['frame-' + a.index + '-' + j, h, 'leanSPHINCS PROOF frame (0x81a3)'] as [string, string, string])];
    if (pq.sweepTx) pqTxs.push(['sweep-' + a.index, pq.sweepTx, 'leanSPHINCS PROOF frame (0x81a3), balance to the recipient sink']);
    r.frameReceipts = [];
    for (const [id, h, auth] of pqTxs) {
      if (!h) continue;
      const rc = await rawReceipt(h);
      const frames = (rc.frameReceipts ?? []).map((f: any) => ({ status: f.status, gasUsed: parseInt(f.gasUsed, 16) }));
      rows.push({ id, actor: 'recipient (stealth address ' + a.index + ')', auth, tx: h, link: link(h), type: rc.type, gasUsed: parseInt(rc.gasUsed, 16), block: parseInt(rc.blockNumber, 16), note: frames.length ? 'frames ' + frames.map((f: any) => f.status).join(',') + ', top-level status field ' + rc.status : 'status ' + rc.status });
      if (frames.length) r.frameReceipts.push({ tx: h, topLevelStatusField: rc.status, frames, payer: rc.payer });
    }
    // ECDSA after migration: sign a plain transfer with the stealth key and try to submit it
    const sk = readFileSync(SECRETS + '/addr-' + a.index + '/stealth.key', 'utf8').trim() as Hex;
    const nonce = await pub.getTransactionCount({ address: addr });
    const fees = await pub.estimateFeesPerGas();
    const rawTx = await privateKeyToAccount(sk).signTransaction({ chainId, type: 'eip1559', to: '0x000000000000000000000000000000000000dEaD', value: 1n, nonce, gas: 60_000n, maxFeePerGas: fees.maxFeePerGas! * 2n, maxPriorityFeePerGas: fees.maxPriorityFeePerGas! });
    // Some upstreams behind a load-balanced RPC may hand back a hash without pooling the tx, so the
    // result counts as blocked only if the tx never shows up and the nonce does not move.
    let submit: Record<string, any>;
    try {
      const h = await pub.request({ method: 'eth_sendRawTransaction', params: [rawTx] } as never);
      submit = { rpcReturnedHash: true, tx: h };
    } catch (e) {
      const msg = String((e as any).details ?? (e as Error).message ?? e);
      submit = { rpcReturnedHash: false, error: (msg.match(/sender not an eoa[^"]*/i) ?? [msg.slice(0, 200)])[0] };
    }
    await sleep(Number(process.env.ECDSA_WAIT_MS ?? 40_000));
    const nonceAfter = await pub.getTransactionCount({ address: addr });
    const seen = submit.tx ? await pub.request({ method: 'eth_getTransactionByHash', params: [submit.tx] } as never).catch(() => null) : null;
    r.ecdsaAfterMigration = { ...submit, nonceBefore: nonce, nonceAfter, seenOnChainOrPool: !!seen, accepted: !!seen || nonceAfter !== nonce };
    const sinkBal = await pub.getBalance({ address: a.sink as Hex });
    r.sink = a.sink; r.sinkBalanceWei = sinkBal; r.stealthBalanceWei = await pub.getBalance({ address: addr });
    results.push(r);
    log('addr ' + a.index + ': code ' + (r.codeMatchesTemplate ? 'ok' : 'CHECK') + ', key binding ' + (r.slot0MatchesRecipientDerivedKey ? 'ok' : 'CHECK') + ', ecdsa ' + (r.ecdsaAfterMigration.accepted ? 'ACCEPTED' : 'rejected') + ', sink ' + formatEther(sinkBal) + ' ETH');
  }
  const okAll = results.every((r) => r.codeMatchesTemplate && r.slot0MatchesRecipientDerivedKey && !r.ecdsaAfterMigration.accepted && r.sinkBalanceWei > 0n);
  writeFileSync(RUN_DIR + '/report.json', json({ ok: okAll, runId: pay.runId, chainId, template, leanSeedDomain: LEAN_SEED_DOMAIN, results, steps: rows }));
  const md = ['# Run ' + pay.runId + ' on chain ' + chainId, '', 'all checks: ' + (okAll ? 'PASS' : 'FAIL'), '', '| step | actor | auth | type | gas used | tx |', '|---|---|---|---|---:|---|',
    ...rows.map((s) => '| ' + s.id + ' | ' + s.actor + ' | ' + s.auth + ' | ' + s.type + ' | ' + s.gasUsed.toLocaleString('en-US') + ' | [' + s.tx.slice(0, 10) + '](' + s.link + ') |'),
    '', '| addr | stealth address | code = 0xef0101 \\|\\| template | slot0 = keccak(pk) from recipient seed | ECDSA tx after migration | swept to sink |', '|---|---|---|---|---|---|',
    ...results.map((r) => '| ' + r.index + ' | ' + r.stealthAddress + ' | ' + r.codeMatchesTemplate + ' | ' + r.slot0MatchesRecipientDerivedKey + ' | ' + (r.ecdsaAfterMigration.accepted ? 'ACCEPTED' : (r.ecdsaAfterMigration.rpcReturnedHash ? 'not included, nonce unchanged (RPC returned a hash, tx never pooled)' : 'rejected: ' + r.ecdsaAfterMigration.error)) + ' | ' + formatEther(r.sinkBalanceWei) + ' ETH |')].join('\n');
  writeFileSync(RUN_DIR + '/report.md', md + '\n');
  log('wrote ' + RUN_DIR + '/report.md, all checks ' + (okAll ? 'PASS' : 'FAIL'));
  process.exit(okAll ? 0 : 1);
}

console.log('usage: node src/lifecycle.ts keys|pay|verify');
process.exit(2);
