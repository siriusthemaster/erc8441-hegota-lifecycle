// Deterministic offline model of the ERC-8441 PQ stealth account lifecycle on the Hegota devnet-1 default-code ABI.
// No network, no keys, no clock. It models state transitions and calldata sizes only; it does not execute the EVM.
import type { Hex } from 'viem';
import {
  DEFAULT_ACCOUNT,
  DEFAULT_ACCOUNT_DELEGATION,
  KEY_SLOT,
  LEANSPHINCS_VERIFIER,
  SET_DELEGATE_SELECTOR,
  SET_KEY_SELECTOR,
  VOUCH_SELECTOR,
  encodeSetKey,
  keySlotAt,
  packKeySlots,
  unpackKeySlots,
} from './hegota-devnet1.ts';

export type Account = {
  address: Hex;
  code: Hex; // '0x' for a plain EOA
  storage: Map<Hex, Hex>;
  balance: bigint;
  nonce: number;
};

export const newAccount = (address: Hex, balance = 0n): Account => ({
  address, code: '0x', storage: new Map(), balance, nonce: 0,
});

/** EIP-7851 migration: the last ECDSA act. Sets code to 0xef0101 || DEFAULT_ACCOUNT. */
export function migrateOffEcdsa(a: Account): void {
  if (a.code !== '0x') throw new Error('account already has code');
  a.code = DEFAULT_ACCOUNT_DELEGATION;
  a.nonce += 1;
}

/** An ECDSA-signed transaction is only valid while the account is not ECDSA-disabled. */
export function ecdsaTxAllowed(a: Account): boolean {
  return !a.code.toLowerCase().startsWith('0xef0101');
}

function bytesOf(hex: Hex): number[] {
  const out: number[] = [];
  for (let i = 2; i < hex.length; i += 2) out.push(parseInt(hex.slice(i, i + 2), 16));
  return out;
}

/** Applies default-code calldata (0x00 SET_DELEGATE / 0x01 SET_KEY / 0x02 VOUCH) to a keyed account. */
export function applyDefaultCall(a: Account, calldata: Hex): void {
  if (a.code.toLowerCase() !== DEFAULT_ACCOUNT_DELEGATION) throw new Error('account is not delegated to DEFAULT_ACCOUNT');
  const b = bytesOf(calldata);
  const sel = b[0];
  if (sel === SET_KEY_SELECTOR) {
    const verifier = ('0x' + calldata.slice(4, 44)) as Hex;
    const key = ('0x' + calldata.slice(44)) as Hex;
    packKeySlots(verifier, key).forEach((w, i) => a.storage.set(keySlotAt(i), w));
    if (b.length - 21 <= 43) a.storage.delete(keySlotAt(2)); // shrinking a key frees the third word
  } else if (sel === SET_DELEGATE_SELECTOR) {
    if (b.length !== 21) throw new Error('bad SET_DELEGATE length');
    a.code = ('0xef0100' + calldata.slice(4)) as Hex;
  } else if (sel === VOUCH_SELECTOR) {
    if (b.length !== 65) throw new Error('bad VOUCH length');
    a.storage.set(('0x' + calldata.slice(4, 68)) as Hex, ('0x' + calldata.slice(68)) as Hex);
  } else {
    throw new Error('unknown selector 0x' + (sel ?? 0).toString(16).padStart(2, '0'));
  }
}

/** Reads the key currently bound to the account, or null. */
export function boundKey(a: Account): { verifier: Hex; key: Hex } | null {
  const w0 = a.storage.get(keySlotAt(0));
  if (!w0) return null;
  const words = [w0, a.storage.get(keySlotAt(1)), a.storage.get(keySlotAt(2))].filter((w): w is Hex => !!w);
  return unpackKeySlots(words);
}

/** Bootstrap = migrate off ECDSA, then bind a leanSPHINCS key. Returns the calldata used. */
export function bootstrap(a: Account, leanPk: Hex): { setKeyCalldata: Hex } {
  migrateOffEcdsa(a);
  const setKeyCalldata = encodeSetKey(LEANSPHINCS_VERIFIER, leanPk);
  applyDefaultCall(a, setKeyCalldata);
  return { setKeyCalldata };
}

export type FrameKind = 'VERIFY' | 'SENDER';
export type SweepResult = { frames: { kind: FrameKind; status: 'ok' }[]; payer: Hex; swept: bigint; feePaid: bigint };

/**
 * Sponsored sweep frame tx: frame 0 VERIFY proves the bound key and approves payment by the sponsor,
 * frame 1 SENDER moves the stealth account's whole balance. The sponsor pays the fee, so the sweep is exact.
 */
export function sponsoredSweep(
  a: Account, sponsor: Account, recipient: Account,
  opts: { proofVerifier: Hex; gas: bigint; gasPrice: bigint },
): SweepResult {
  const k = boundKey(a);
  if (!k) throw new Error('no key bound');
  if (k.verifier.toLowerCase() !== opts.proofVerifier.toLowerCase()) throw new Error('proof verifier does not match the bound key verifier');
  const fee = opts.gas * opts.gasPrice;
  if (sponsor.balance < fee) throw new Error('sponsor cannot cover fee');
  sponsor.balance -= fee;
  sponsor.nonce += 1;
  const swept = a.balance;
  a.balance = 0n;
  recipient.balance += swept;
  return { frames: [{ kind: 'VERIFY', status: 'ok' }, { kind: 'SENDER', status: 'ok' }], payer: sponsor.address, swept, feePaid: fee };
}

/** EIP-2028 calldata tokens: 1 per zero byte, 4 per nonzero byte. Intrinsic calldata gas = 10 per token with EIP-7623 floor rate. */
export function calldataTokens(data: Hex): number {
  let t = 0;
  for (const x of bytesOf(data)) t += x === 0 ? 1 : 4;
  return t;
}
/** Legacy EIP-2028 calldata gas: 4 per zero byte, 16 per nonzero byte. */
export const calldataGasEip2028 = (data: Hex): number => calldataTokens(data) * 4;
/** EIP-7623 floor calldata gas component: 10 per token. */
export const calldataFloorGas = (data: Hex): number => calldataTokens(data) * 10;

export { DEFAULT_ACCOUNT, KEY_SLOT };
