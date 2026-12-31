// Writes the deterministic C-219 lifecycle artifacts. Offline. Usage: node scripts/lifecycle-e2e.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { E2E_PATH, STATE_DIFF_PATH, runLifecycle } from '../src/lifecycle-e2e.ts';

const { result, stateDiff } = runLifecycle();
mkdirSync(E2E_PATH.split('/').slice(0, -1).join('/'), { recursive: true });
writeFileSync(E2E_PATH, JSON.stringify(result, null, 2) + '\n');
writeFileSync(STATE_DIFF_PATH, JSON.stringify(stateDiff, null, 2) + '\n');
console.log('wrote ' + E2E_PATH + ' and ' + STATE_DIFF_PATH);
