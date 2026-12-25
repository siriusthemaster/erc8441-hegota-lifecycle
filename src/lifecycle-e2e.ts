// Deterministic offline end-to-end regression harness for the ERC-8441 scheme-3 lifecycle:
// register, pay, announce, 2000-block scan, bootstrap (EIP-7851 + SET_KEY), sponsored sweep.
// No network, no keys, no clock. The chain is a toy ledger; discovery uses a sha256 stand-in for the
// real hybrid ML-KEM-768 + secp256k1 scan (erc8441-ts), so it checks flow and accounting only.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import type { Hex } from 'viem';
import { LEANSPHINCS_VERIFIER } from './hegota-devnet1.ts';
import {
  bootstrap, boundKey, calldataGasEip2028, newAccount, sponsoredSweep, type Account,
} from './lifecycle-model.ts';

export const RECORDED_RUN = 'runs/20261214T190033Z/report.json';
export const E2E_PATH = 'reports/c219/lifecycle-e2e.json';
export const STATE_DIFF_PATH = 'reports/c219/state-diff.json';
export const SCAN_WINDOW = 2000; // blocks scanned, inclusive range [from, from + 1999]
export const START_BLOCK = 2295; // first block of the recorded devnet-0 run

const h = (s: string): string => createHash('sha256').update(s).digest('hex');
const addr = (n: number): Hex => ('0x' + n.toString(16).padStart(40, '0')) as Hex;
const SENDER = addr(0xa001), RECIPIENT = addr(0xa002), SPONSOR = addr(0xa003), SINK = addr(0xa004), ANNOUNCER = addr(0x5564);
const AMOUNT = 200_000_000_000_000_000n; // 0.2 ETH, same as the recorded run
const FIXED_PK: Hex = ('0x' + Array.from({ length: 40 }, (_, i) => ((i * 7 + 3) & 0xff).toString(16).padStart(2, '0')).join('')) as Hex;

type Ann = { block: number; stealth: Hex; tag: Hex };
const viewTag = (secret: string, stealth: Hex): Hex => ('0x' + h(secret + stealth).slice(0, 2)) as Hex;
const stealthFor = (secret: string, i: number): Hex => ('0x' + h(secret + ':' + i).slice(0, 40)) as Hex;

const snap = (accts: Account[]) => Object.fromEntries(accts.map((a) => [a.address, {
  balance: a.balance.toString(), nonce: a.nonce, code: a.code,
  storage: Object.fromEntries([...a.storage.entries()].sort(([x], [y]) => (x < y ? -1 : 1))),
}]));
type Snap = ReturnType<typeof snap>;
function diff(before: Snap, after: Snap) {
  const out: Record<string, Record<string, { before: unknown; after: unknown }>> = {};
  for (const a of Object.keys(after)) {
    const b = before[a] ?? { balance: '0', nonce: 0, code: '0x', storage: {} };
    const d: Record<string, { before: unknown; after: unknown }> = {};
    for (const f of ['balance', 'nonce', 'code'] as const) if (b[f] !== after[a][f]) d[f] = { before: b[f], after: after[a][f] };
    for (const k of new Set([...Object.keys(b.storage), ...Object.keys(after[a].storage)])) {
      if (b.storage[k] !== after[a].storage[k]) d['storage:' + k] = { before: b.storage[k] ?? null, after: after[a].storage[k] ?? null };
    }
    if (Object.keys(d).length) out[a] = d;
  }
  return out;
}

export function runLifecycle(root = '.', opts: { payments?: number; secret?: string; gasPrice?: bigint; sweepGas?: bigint } = {}) {
  const n = opts.payments ?? 3, secret = opts.secret ?? 'c219-fixed-secret', gasPrice = opts.gasPrice ?? 7n;
  const rec = JSON.parse(readFileSync(root + '/' + RECORDED_RUN, 'utf8'));
  const recGas = (id: string): number | null => rec.steps.find((s: any) => s.id === id)?.gasUsed ?? null;

  const sender = newAccount(SENDER, 10n * 10n ** 18n);
  const sponsor = newAccount(SPONSOR, 10n ** 18n);
  const sink = newAccount(SINK);
  const registry = { registered: null as Hex | null };
  const stealthAccts = new Map<Hex, Account>();
  const announcements: Ann[] = [];
  const steps: any[] = [];
  const diffs: any[] = [];
  let block = START_BLOCK;
  const everyone = () => [sender, sponsor, sink, ...stealthAccts.values()];
  const record = (id: string, kind: string, calldata: Hex | null, recordedId: string | null, before: Snap, extra: object = {}) => {
    const after = snap(everyone());
    steps.push({
      id, kind, block,
      calldataGasEip2028: calldata ? calldataGasEip2028(calldata) : null,
      calldataLabel: calldata ? 'COMPUTED from calldata' : null,
      recordedDevnet0Gas: recordedId ? recGas(recordedId) : null,
      recordedLabel: recordedId ? 'devnet (hegota-devnet-0), read from ' + RECORDED_RUN : null,
      ...extra,
    });
    diffs.push({ id, block, changes: diff(before, after) });
    block += 1;
  };

  // 1. register the meta-address (ERC-6538 stand-in)
  const meta: Hex = ('0x' + h(secret)) as Hex;
  let before = snap(everyone());
  registry.registered = meta;
  record('register', 'registry', meta, 'register', before);

  // 2. pay and announce n stealth addresses; decoy announcements for other recipients are interleaved
  const paid: Hex[] = [];
  for (let i = 0; i < n; i++) {
    const s = stealthFor(secret, i);
    before = snap(everyone());
    const acct = newAccount(s);
    stealthAccts.set(s, acct);
    sender.balance -= AMOUNT; sender.nonce += 1; acct.balance += AMOUNT;
    record('pay-' + i, 'transfer', null, i === 0 ? 'pay-0' : 'pay-' + i, before);
    before = snap(everyone());
    announcements.push({ block, stealth: s, tag: viewTag(secret, s) });
    sender.nonce += 1;
    record('announce-' + i, 'announce', s, 'announce-' + i, before, { announcer: ANNOUNCER });
    paid.push(s);
    // a decoy for someone else, a few blocks later, inside the window
    announcements.push({ block: block + 3, stealth: stealthFor('other', i), tag: viewTag('other', stealthFor('other', i)) });
  }
  // decoys beyond the scan window must never be matched or counted
  announcements.push({ block: START_BLOCK + SCAN_WINDOW + 50, stealth: stealthFor(secret, 99), tag: viewTag(secret, stealthFor(secret, 99)) });

  // 3. recipient scans a fixed 2000-block window starting at START_BLOCK
  const from = START_BLOCK, to = START_BLOCK + SCAN_WINDOW - 1;
  const inWindow = announcements.filter((a) => a.block >= from && a.block <= to);
  const matched = inWindow.filter((a) => a.tag === viewTag(secret, a.stealth) && stealthFor(secret, paid.indexOf(a.stealth)) === a.stealth && paid.includes(a.stealth));
  const scan = { fromBlock: from, toBlock: to, blocks: to - from + 1, announcementsSeen: inWindow.length, matched: matched.length, outsideWindowIgnored: announcements.length - inWindow.length };
  block = to + 1;

  // 4. bootstrap each matched stealth account, then sponsored sweep to the sink
  const sweeps: any[] = [];
  const gas = opts.sweepGas ?? BigInt(recGas('sweep-0') ?? 568976);
  matched.forEach((m, i) => {
    const a = stealthAccts.get(m.stealth)!;
    before = snap(everyone());
    const { setKeyCalldata } = bootstrap(a, FIXED_PK);
    record('bootstrap-' + i, 'migrate+setkey', setKeyCalldata, 'migrate-' + i, before, { boundVerifier: boundKey(a)!.verifier });
    before = snap(everyone());
    const r = sponsoredSweep(a, sponsor, sink, { proofVerifier: LEANSPHINCS_VERIFIER, gas, gasPrice });
    record('sweep-' + i, 'sponsored-sweep', null, 'sweep-' + i, before, { frames: r.frames.map((f) => f.kind), payer: r.payer, swept: r.swept.toString(), feePaid: r.feePaid.toString() });
    sweeps.push({ stealth: m.stealth, swept: r.swept.toString(), feePaid: r.feePaid.toString() });
  });

  const final = snap(everyone());
  const result = {
    task: 'C-219',
    label: 'offline deterministic model; recorded gas is devnet (hegota-devnet-0); sponsored sweep on chain is NEOVERENÉ (not run)',
    discoveryStandIn: 'sha256 view tag; not the real hybrid ML-KEM-768 + secp256k1 scan',
    chainId: rec.chainId,
    registered: registry.registered,
    payments: n,
    scan,
    steps,
    sweeps,
    totals: {
      sweptWei: sweeps.reduce((s, x) => s + BigInt(x.swept), 0n).toString(),
      sinkBalance: sink.balance.toString(),
      sponsorSpent: (10n ** 18n - sponsor.balance).toString(),
      stealthBalancesAfter: [...stealthAccts.values()].map((a) => a.balance.toString()),
    },
    finalState: final,
  };
  return { result, stateDiff: { task: 'C-219', diffs } };
}
