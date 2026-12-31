// Deterministic gas profile for the C-209 lifecycle. Calldata figures are computed (not measured);
// frame and tx gas figures are read from the recorded hegota-devnet-0 run in runs/<id>/report.json.
import { readFileSync } from 'node:fs';
import type { Hex } from 'viem';
import { LEANSPHINCS_VERIFIER, encodeSetKey, encodeSetDelegate, encodeVouch } from './hegota-devnet1.ts';
import { calldataFloorGas, calldataGasEip2028, calldataTokens } from './lifecycle-model.ts';

export const RECORDED_RUN = 'runs/20261214T190033Z/report.json';
export const PROFILE_PATH = 'reports/c209/gas-profile.json';
// Fixed placeholder inputs so the profile is byte-for-byte reproducible. Not real keys.
const FIXED_PK: Hex = ('0x' + Array.from({ length: 40 }, (_, i) => ((i * 7 + 3) & 0xff).toString(16).padStart(2, '0')).join('')) as Hex;
const FIXED_RECIPIENT: Hex = '0x1111111111111111111111111111111111111111';
const FIXED_VOUCH_KEY: Hex = ('0x' + '11'.repeat(32)) as Hex;
const FIXED_VOUCH_VAL: Hex = ('0x' + '22'.repeat(32)) as Hex;

const row = (name: string, data: Hex) => ({
  name,
  bytes: (data.length - 2) / 2,
  tokens: calldataTokens(data),
  calldataGasEip2028: calldataGasEip2028(data),
  calldataFloorGasEip7623: calldataFloorGas(data),
  label: 'COMPUTED from calldata, not an execution measurement',
});

export function buildProfile(root = '.') {
  const rec = JSON.parse(readFileSync(root + '/' + RECORDED_RUN, 'utf8'));
  const steps: { id: string; type: string; gasUsed: number }[] = rec.steps.map((s: any) => ({ id: s.id, type: s.type, gasUsed: s.gasUsed }));
  const pq = steps.filter((s) => /^(migrate|frame|sweep)-/.test(s.id));
  const byKind = (re: RegExp) => pq.filter((s) => re.test(s.id)).map((s) => s.gasUsed);
  const frames = rec.results[0].frameReceipts.map((f: any) => ({ tx: f.tx, frameGas: f.frames.map((x: any) => x.gasUsed), payer: f.payer }));
  return {
    task: 'C-209',
    chainId: rec.chainId,
    computed: [
      row('SET_KEY leanSPHINCS 40B', encodeSetKey(LEANSPHINCS_VERIFIER, FIXED_PK)),
      row('SET_DELEGATE', encodeSetDelegate(FIXED_RECIPIENT)),
      row('VOUCH', encodeVouch(FIXED_VOUCH_KEY, FIXED_VOUCH_VAL)),
    ],
    recordedDevnet0: {
      label: 'devnet (hegota-devnet-0), read from ' + RECORDED_RUN + '; self-paid frame txs, no sponsor was used on chain',
      runId: rec.runId,
      migrationGas: byKind(/^migrate-/),
      frameTransferGas: byKind(/^frame-/),
      sweepGas: byKind(/^sweep-/),
      frameGasPerTx: frames,
    },
    sponsoredSweep: {
      label: 'NEOVERENÉ: sponsored sweep was not run on chain; only the offline accounting model is tested',
    },
  };
}
