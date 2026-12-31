import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { LEANSPHINCS_VERIFIER, SECP256K1_VERIFIER, KEY_SLOT, keySlotAt, encodeSetKey, encodeSetDelegate } from '../src/hegota-devnet1.ts';
import {
  applyDefaultCall, bootstrap, boundKey, calldataFloorGas, calldataGasEip2028, calldataTokens,
  ecdsaTxAllowed, newAccount, sponsoredSweep,
} from '../src/lifecycle-model.ts';
import { PROFILE_PATH, buildProfile } from '../src/gas-profile.ts';

const PK = '0x' + 'ab'.repeat(40);
const STEALTH = '0x00000000000000000000000000000000000000a1';
const SPONSOR = '0x00000000000000000000000000000000000000b2';
const SINK = '0x00000000000000000000000000000000000000c3';

test('bootstrap: migrates off ECDSA then binds a leanSPHINCS key into KEY_SLOT words', () => {
  const a = newAccount(STEALTH, 10n ** 18n);
  assert.equal(ecdsaTxAllowed(a), true);
  bootstrap(a, PK);
  assert.equal(a.code, '0xef0101000000000000000000000000000000000000008141');
  assert.equal(ecdsaTxAllowed(a), false);
  assert.equal(a.nonce, 1);
  assert.deepEqual(boundKey(a), { verifier: LEANSPHINCS_VERIFIER, key: PK });
  assert.ok(a.storage.has(KEY_SLOT));
  assert.equal(a.storage.size, 2);
});

test('bootstrap cannot run twice and default calls need the default delegation', () => {
  const a = newAccount(STEALTH);
  assert.throws(() => applyDefaultCall(a, encodeSetKey(LEANSPHINCS_VERIFIER, PK)));
  bootstrap(a, PK);
  assert.throws(() => bootstrap(a, PK));
  assert.throws(() => applyDefaultCall(a, '0x7f'));
});

test('key rotation to a 64B key uses three words, then back to 40B frees the third', () => {
  const a = newAccount(STEALTH);
  bootstrap(a, PK);
  applyDefaultCall(a, encodeSetKey(LEANSPHINCS_VERIFIER, '0x' + 'cd'.repeat(64)));
  assert.equal(a.storage.size, 3);
  assert.ok(a.storage.has(keySlotAt(2)));
  applyDefaultCall(a, encodeSetKey(LEANSPHINCS_VERIFIER, PK));
  assert.equal(a.storage.size, 2);
});

test('sponsored sweep: sponsor pays the fee, stealth balance moves in full', () => {
  const a = newAccount(STEALTH, 5n * 10n ** 17n);
  const sponsor = newAccount(SPONSOR, 10n ** 18n);
  const sink = newAccount(SINK);
  bootstrap(a, PK);
  const r = sponsoredSweep(a, sponsor, sink, { proofVerifier: LEANSPHINCS_VERIFIER, gas: 600_000n, gasPrice: 7n });
  assert.equal(r.swept, 5n * 10n ** 17n);
  assert.equal(r.feePaid, 4_200_000n);
  assert.equal(a.balance, 0n);
  assert.equal(sink.balance, 5n * 10n ** 17n);
  assert.equal(sponsor.balance, 10n ** 18n - 4_200_000n);
  assert.deepEqual(r.frames.map((f) => f.kind), ['VERIFY', 'SENDER']);
  assert.equal(r.payer, SPONSOR);
});

test('sweep rejects a wrong verifier, an unbound account and an underfunded sponsor', () => {
  const a = newAccount(STEALTH, 1n);
  const sponsor = newAccount(SPONSOR, 100n);
  const sink = newAccount(SINK);
  const opts = { proofVerifier: LEANSPHINCS_VERIFIER, gas: 10n, gasPrice: 1n };
  assert.throws(() => sponsoredSweep(a, sponsor, sink, opts), /no key bound/);
  bootstrap(a, PK);
  assert.throws(() => sponsoredSweep(a, sponsor, sink, { ...opts, proofVerifier: SECP256K1_VERIFIER }), /verifier/);
  assert.throws(() => sponsoredSweep(a, newAccount(SPONSOR, 5n), sink, opts), /sponsor/);
  assert.equal(a.balance, 1n); // nothing moved on failure
  assert.equal(sink.balance, 0n);
});

test('calldata gas arithmetic: zero byte 1 token, nonzero 4 tokens, EIP-2028 x4, EIP-7623 floor x10', () => {
  assert.equal(calldataTokens('0x00ff'), 5);
  assert.equal(calldataGasEip2028('0x00ff'), 20);
  assert.equal(calldataFloorGas('0x00ff'), 50);
  // 0x00 || 20 nonzero bytes: 1 + 80 tokens
  assert.equal(calldataTokens(encodeSetDelegate('0x1111111111111111111111111111111111111111')), 81);
});

test('gas profile is deterministic, matches the recorded devnet-0 run, and the JSON report is current', () => {
  const p1 = buildProfile();
  const p2 = buildProfile();
  assert.deepEqual(p1, p2);
  assert.equal(p1.chainId, 705632405);
  assert.deepEqual(p1.recordedDevnet0.migrationGas, [178040, 178040, 178040]);
  assert.deepEqual(p1.recordedDevnet0.frameTransferGas, [385184, 385184, 385184]);
  assert.deepEqual(p1.recordedDevnet0.sweepGas, [568976, 568976, 568976]);
  for (const f of p1.recordedDevnet0.frameGasPerTx) assert.equal(f.frameGas.length, 3);
  const setKey = p1.computed.find((c) => c.name.startsWith('SET_KEY'));
  assert.equal(setKey.bytes, 61);
  assert.equal(setKey.calldataGasEip2028, setKey.tokens * 4);
  const onDisk = JSON.parse(readFileSync(PROFILE_PATH, 'utf8'));
  assert.deepEqual(onDisk, JSON.parse(JSON.stringify(p1)));
});
