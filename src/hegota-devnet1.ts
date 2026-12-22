// Hegota devnet-1 (tests-hegota-devnet@v1.0.0, commit 370d8cba) default keyed account constants & helpers.
import type { Hex } from 'viem';

/** First storage slot of a keyed account's key: verifier (20B) || k (1B) || key (kB), right-padded to 32B words. */
export const KEY_SLOT: Hex = '0x4cf110af0614b7abfdf5bfd60516d2af6541bc1d8bea938b4179b8d8c495c500';
/** Reserved address standing for the EIP-8141 protocol default code. */
export const DEFAULT_ACCOUNT: Hex = '0x0000000000000000000000000000000000008141';
/** EIP-7851 ECDSA-disabled delegation marker. */
export const ECDSA_DISABLED_DELEGATION_MARKER: Hex = '0xef0101';
/** Expected code of a keyed account delegated to DEFAULT_ACCOUNT: 0xef0101 || DEFAULT_ACCOUNT (23 bytes). */
export const DEFAULT_ACCOUNT_DELEGATION: Hex = '0xef0101000000000000000000000000000000000000008141';

/** Hegota devnet-1 protocol verifiers (0x81a2 P256 removed in devnet-1). */
export const SECP256K1_VERIFIER: Hex = '0x00000000000000000000000000000000000081a1';
export const LEANSPHINCS_VERIFIER: Hex = '0x00000000000000000000000000000000000081a3';

/** 1-byte default-code selectors (Hegota devnet-1 / EIP-8141). */
export const SET_DELEGATE_SELECTOR = 0x00;
export const SET_KEY_SELECTOR = 0x01;
export const VOUCH_SELECTOR = 0x02;

export const SET_DELEGATE_DATA_LENGTH = 21;
export const VOUCH_DATA_LENGTH = 65;

const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

function hexToRawBytes(hex: string, label: string): Uint8Array {
  if (typeof hex !== 'string' || !/^0x[0-9a-fA-F]*$/.test(hex) || hex.length % 2 !== 0) {
    throw new Error(`${label}: invalid hex`);
  }
  const out = new Uint8Array((hex.length - 2) / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(2 + i * 2, 4 + i * 2), 16);
  }
  return out;
}

function rawBytesToHex(bytes: Uint8Array): Hex {
  let s = '0x';
  for (let i = 0; i < bytes.length; i++) s += bytes[i]!.toString(16).padStart(2, '0');
  return s as Hex;
}

/** Returns KEY_SLOT + index as a 32-byte 0x-prefixed hex storage slot key. */
export function keySlotAt(index: number): Hex {
  if (!Number.isInteger(index) || index < 0 || index > 2) {
    throw new Error(`key slot index must be 0, 1, or 2, got ${index}`);
  }
  return ('0x' + (BigInt(KEY_SLOT) + BigInt(index)).toString(16).padStart(64, '0')) as Hex;
}

/** Returns true iff code equals 0xef0101 || DEFAULT_ACCOUNT (0x...8141). */
export function isDefaultKeyedAccountCode(code: string): boolean {
  return code.toLowerCase() === DEFAULT_ACCOUNT_DELEGATION;
}

/** Encodes default-code SET_DELEGATE calldata: 0x00 || delegate (21 bytes). */
export function encodeSetDelegate(delegate: Hex): Hex {
  const bytes = hexToRawBytes(delegate, 'delegate');
  if (bytes.length !== 20) throw new Error(`delegate must be 20 bytes, got ${bytes.length}`);
  const lower = delegate.toLowerCase();
  if (lower === ZERO_ADDRESS) throw new Error('delegate cannot be zero address');
  if (lower === DEFAULT_ACCOUNT) throw new Error('delegate cannot be DEFAULT_ACCOUNT (0x8141)');
  const out = new Uint8Array(SET_DELEGATE_DATA_LENGTH);
  out[0] = SET_DELEGATE_SELECTOR;
  out.set(bytes, 1);
  return rawBytesToHex(out);
}

/** Encodes default-code SET_KEY calldata: 0x01 || verifier (20B) || key (32..64B). */
export function encodeSetKey(verifier: Hex, key: Hex): Hex {
  const vBytes = hexToRawBytes(verifier, 'verifier');
  if (vBytes.length !== 20) throw new Error(`verifier must be 20 bytes, got ${vBytes.length}`);
  const kBytes = hexToRawBytes(key, 'key');
  if (kBytes.length < 32 || kBytes.length > 64) {
    throw new Error(`key must be 32 to 64 bytes, got ${kBytes.length}`);
  }
  if (kBytes.every((b) => b === 0)) throw new Error('key cannot be all zero bytes');
  const out = new Uint8Array(1 + 20 + kBytes.length);
  out[0] = SET_KEY_SELECTOR;
  out.set(vBytes, 1);
  out.set(kBytes, 21);
  return rawBytesToHex(out);
}

/** Encodes default-code VOUCH calldata: 0x02 || vouchKey (32B) || value (32B) (65 bytes). */
export function encodeVouch(vouchKey: Hex, value: Hex): Hex {
  const vkBytes = hexToRawBytes(vouchKey, 'vouchKey');
  const valBytes = hexToRawBytes(value, 'value');
  if (vkBytes.length !== 32) throw new Error(`vouchKey must be 32 bytes, got ${vkBytes.length}`);
  if (valBytes.length !== 32) throw new Error(`value must be 32 bytes, got ${valBytes.length}`);
  const out = new Uint8Array(VOUCH_DATA_LENGTH);
  out[0] = VOUCH_SELECTOR;
  out.set(vkBytes, 1);
  out.set(valBytes, 33);
  return rawBytesToHex(out);
}

/** Packs verifier (20B) || k (1B) || key (kB) into 2 or 3 consecutive 32-byte words starting at KEY_SLOT. */
export function packKeySlots(verifier: Hex, key: Hex): Hex[] {
  const vBytes = hexToRawBytes(verifier, 'verifier');
  if (vBytes.length !== 20) throw new Error(`verifier must be 20 bytes, got ${vBytes.length}`);
  const kBytes = hexToRawBytes(key, 'key');
  if (kBytes.length < 32 || kBytes.length > 64) {
    throw new Error(`key must be 32 to 64 bytes, got ${kBytes.length}`);
  }
  const slotCount = kBytes.length <= 43 ? 2 : 3;
  const buf = new Uint8Array(slotCount * 32);
  buf.set(vBytes, 0);
  buf[20] = kBytes.length;
  buf.set(kBytes, 21);
  const words: Hex[] = [];
  for (let i = 0; i < slotCount; i++) {
    words.push(rawBytesToHex(buf.subarray(i * 32, (i + 1) * 32)));
  }
  return words;
}

/** Unpacks 2 or 3 consecutive 32-byte storage words starting at KEY_SLOT into { verifier, key }. */
export function unpackKeySlots(slots: readonly Hex[]): { verifier: Hex; key: Hex } {
  if (slots.length < 2 || slots.length > 3) {
    throw new Error(`expected 2 or 3 key slots, got ${slots.length}`);
  }
  const words = slots.map((s, i) => {
    const b = hexToRawBytes(s, `KEY_SLOT+${i}`);
    if (b.length !== 32) throw new Error(`KEY_SLOT+${i} must be 32 bytes, got ${b.length}`);
    return b;
  });
  const total = new Uint8Array(words.length * 32);
  words.forEach((w, i) => total.set(w, i * 32));
  const verifier = rawBytesToHex(total.subarray(0, 20));
  const k = total[20]!;
  if (k < 32 || k > 64) throw new Error(`stored key length must be 32..64, got ${k}`);
  if (k > 43 && words.length < 3) throw new Error(`key length ${k} > 43 requires 3 slots`);
  return { verifier, key: rawBytesToHex(total.subarray(21, 21 + k)) };
}
