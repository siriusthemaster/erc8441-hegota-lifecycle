// Writes the deterministic C-209 gas profile JSON. Offline. Usage: node scripts/gas-profile.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { PROFILE_PATH, buildProfile } from '../src/gas-profile.ts';

mkdirSync(PROFILE_PATH.split('/').slice(0, -1).join('/'), { recursive: true });
writeFileSync(PROFILE_PATH, JSON.stringify(buildProfile(), null, 2) + '\n');
console.log('wrote ' + PROFILE_PATH);
