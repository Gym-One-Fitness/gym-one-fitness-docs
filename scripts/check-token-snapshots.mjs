#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourcePath = fileURLToPath(new URL('../design/tokens.json', import.meta.url));
const source = readFileSync(sourcePath);
const sourceHash = createHash('sha256').update(source).digest('hex');
const roots = process.argv.slice(2);

if (roots.length === 0 || roots.includes('--help') || roots.includes('-h')) {
  console.error('Usage: node scripts/check-token-snapshots.mjs <client-root> [...]');
  console.error('Compares <client-root>/src/ui/tokens.json with design/tokens.json.');
  process.exit(roots.length === 0 ? 2 : 0);
}

let failed = false;
for (const root of roots) {
  const snapshot = resolve(root, 'src/ui/tokens.json');
  try {
    const candidate = readFileSync(snapshot);
    if (!candidate.equals(source)) {
      console.error(`${root}: token snapshot differs: ${snapshot}`);
      failed = true;
    } else {
      console.log(`${root}: token snapshot matches design/tokens.json (sha256 ${sourceHash})`);
    }
  } catch (error) {
    console.error(`${root}: cannot read token snapshot ${snapshot}: ${error.code ?? error.message}`);
    failed = true;
  }
}

if (failed) process.exitCode = 1;
