import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  DEFAULT_ACCOUNT,
  DEFAULT_ACCOUNT_DELEGATION,
  ECDSA_DISABLED_DELEGATION_MARKER,
  KEY_SLOT,
  LEANSPHINCS_VERIFIER,
  SECP256K1_VERIFIER,
  SET_DELEGATE_DATA_LENGTH,
  SET_DELEGATE_SELECTOR,
  SET_KEY_SELECTOR,
  VOUCH_DATA_LENGTH,
  VOUCH_SELECTOR,
  encodeSetDelegate,
  encodeSetKey,
  encodeVouch,
  isDefaultKeyedAccountCode,
  keySlotAt,
  packKeySlots,
  unpackKeySlots,
} from '../src/hegota-devnet1.ts';

test('Hegota devnet-1 KEY_SLOT and DEFAULT_ACCOUNT delegation constants match execution-specs', () => {
  assert.equal(KEY_SLOT, '0x4cf110af0614b7abfdf5bfd60516d2af6541bc1d8bea938b4179b8d8c495c500');
  assert.equal(keySlotAt(0), KEY_SLOT);
  assert.equal(keySlotAt(1), '0x4cf110af0614b7abfdf5bfd60516d2af6541bc1d8bea938b4179b8d8c495c501');
  assert.equal(keySlotAt(2), '0x4cf110af0614b7abfdf5bfd60516d2af6541bc1d8bea938b4179b8d8c495c502');
  assert.equal(DEFAULT_ACCOUNT, '0x0000000000000000000000000000000000008141');
  assert.equal(ECDSA_DISABLED_DELEGATION_MARKER, '0xef0101');
  assert.equal(DEFAULT_ACCOUNT_DELEGATION, '0xef0101000000000000000000000000000000000000008141');
  assert.equal(isDefaultKeyedAccountCode(DEFAULT_ACCOUNT_DELEGATION), true);
  assert.equal(isDefaultKeyedAccountCode('0xef0100000000000000000000000000000000000000008141'), false);
});

test('Hegota devnet-1 default-code selectors 0x00 / 0x01 / 0x02 encode exact calldata', () => {
  assert.equal(SET_DELEGATE_SELECTOR, 0x00);
  assert.equal(SET_KEY_SELECTOR, 0x01);
  assert.equal(VOUCH_SELECTOR, 0x02);

  const target = '0x1111111111111111111111111111111111111111';
  const del = encodeSetDelegate(target);
  assert.equal((del.length - 2) / 2, SET_DELEGATE_DATA_LENGTH);
  assert.equal(del, '0x001111111111111111111111111111111111111111');
  assert.throws(() => encodeSetDelegate('0x0000000000000000000000000000000000000000'));
  assert.throws(() => encodeSetDelegate(DEFAULT_ACCOUNT));

  const pk40 = '0x' + 'ab'.repeat(40);
  const setKey = encodeSetKey(LEANSPHINCS_VERIFIER, pk40);
  assert.equal((setKey.length - 2) / 2, 1 + 20 + 40);
  assert.ok(setKey.startsWith('0x01' + LEANSPHINCS_VERIFIER.slice(2)));
  assert.throws(() => encodeSetKey(LEANSPHINCS_VERIFIER, '0x' + '00'.repeat(40)));
  assert.throws(() => encodeSetKey(LEANSPHINCS_VERIFIER, '0x' + 'ab'.repeat(31)));

  const vouchKey = '0x' + '11'.repeat(32);
  const vouchVal = '0x' + '22'.repeat(32);
  const vouch = encodeVouch(vouchKey, vouchVal);
  assert.equal((vouch.length - 2) / 2, VOUCH_DATA_LENGTH);
  assert.equal(vouch, '0x02' + '11'.repeat(32) + '22'.repeat(32));
});

test('packKeySlots / unpackKeySlots round-trip 32B secp256k1, 40B leanSPHINCS, and 64B keys', () => {
  const key32 = '0x' + '00'.repeat(12) + '33'.repeat(20);
  const slots32 = packKeySlots(SECP256K1_VERIFIER, key32);
  assert.equal(slots32.length, 2);
  assert.deepEqual(unpackKeySlots(slots32), { verifier: SECP256K1_VERIFIER, key: key32 });

  const pk40 = '0x' + 'cd'.repeat(40);
  const slots40 = packKeySlots(LEANSPHINCS_VERIFIER, pk40);
  assert.equal(slots40.length, 2);
  assert.equal(slots40[0].slice(42, 44), '28'); // k = 40 = 0x28
  assert.deepEqual(unpackKeySlots(slots40), { verifier: LEANSPHINCS_VERIFIER, key: pk40 });

  const key64 = '0x' + 'ef'.repeat(64);
  const slots64 = packKeySlots(LEANSPHINCS_VERIFIER, key64);
  assert.equal(slots64.length, 3);
  assert.deepEqual(unpackKeySlots(slots64), { verifier: LEANSPHINCS_VERIFIER, key: key64 });
});
