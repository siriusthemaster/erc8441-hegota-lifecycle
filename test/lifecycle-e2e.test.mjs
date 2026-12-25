import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { E2E_PATH, SCAN_WINDOW, STATE_DIFF_PATH, runLifecycle } from '../src/lifecycle-e2e.ts';
import { DEFAULT_ACCOUNT_DELEGATION } from '../src/hegota-devnet1.ts';

const SINK = '0x' + '0'.repeat(36) + 'a004';
const SPONSOR = '0x' + '0'.repeat(36) + 'a003';

test('lifecycle e2e is deterministic and matches the committed artifacts', () => {
  const a = runLifecycle(), b = runLifecycle();
  assert.deepEqual(a, b);
  assert.deepEqual(JSON.parse(readFileSync(E2E_PATH, 'utf8')), JSON.parse(JSON.stringify(a.result)));
  assert.deepEqual(JSON.parse(readFileSync(STATE_DIFF_PATH, 'utf8')), JSON.parse(JSON.stringify(a.stateDiff)));
});

test('2000-block scan finds every payment, ignores decoys and out-of-window announcements', () => {
  const { scan } = runLifecycle().result;
  assert.equal(SCAN_WINDOW, 2000);
  assert.equal(scan.blocks, 2000);
  assert.equal(scan.matched, 3);
  assert.equal(scan.announcementsSeen, 6); // 3 own + 3 decoys inside the window
  assert.equal(scan.outsideWindowIgnored, 1);
});

test('sponsored sweeps move all funds to the sink and the sponsor pays exactly gas x price', () => {
  const { result } = runLifecycle();
  const fee = 568976n * 7n;
  assert.equal(result.totals.sweptWei, (3n * 200_000_000_000_000_000n).toString());
  assert.equal(result.totals.sinkBalance, result.totals.sweptWei);
  assert.equal(result.totals.sponsorSpent, (3n * fee).toString());
  assert.deepEqual(result.totals.stealthBalancesAfter, ['0', '0', '0']);
  for (const s of result.sweeps) assert.equal(s.feePaid, fee.toString());
  assert.equal(result.finalState[SINK].balance, result.totals.sweptWei);
  assert.equal(result.finalState[SPONSOR].nonce, 3);
});

test('state diff: migration sets the 0xef0101 delegation and binds the key, sweep only touches balances', () => {
  const { stateDiff } = runLifecycle();
  const boot = stateDiff.diffs.find((d) => d.id === 'bootstrap-0');
  const [acct] = Object.keys(boot.changes);
  assert.equal(boot.changes[acct].code.after, DEFAULT_ACCOUNT_DELEGATION);
  assert.equal(Object.keys(boot.changes[acct]).filter((k) => k.startsWith('storage:')).length, 2);
  const sweep = stateDiff.diffs.find((d) => d.id === 'sweep-0');
  for (const ch of Object.values(sweep.changes)) assert.deepEqual(Object.keys(ch).filter((k) => k !== 'balance' && k !== 'nonce'), []);
});

test('gas records: computed calldata gas is labelled, recorded gas comes from devnet-0', () => {
  const { steps } = runLifecycle().result;
  const by = Object.fromEntries(steps.map((s) => [s.id, s]));
  assert.equal(by.register.recordedDevnet0Gas, 539007);
  assert.equal(by['announce-2'].recordedDevnet0Gas, 105368);
  assert.equal(by['bootstrap-1'].recordedDevnet0Gas, 178040);
  assert.equal(by['sweep-2'].recordedDevnet0Gas, 568976);
  assert.equal(by['bootstrap-0'].calldataLabel, 'COMPUTED from calldata');
  assert.ok(by['bootstrap-0'].calldataGasEip2028 > 0);
});

test('an underfunded sponsor aborts the lifecycle without moving funds', () => {
  assert.throws(() => runLifecycle('.', { gasPrice: 10n ** 30n }), /sponsor/);
});
