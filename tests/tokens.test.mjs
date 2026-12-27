import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import tokens from '../design/tokens.json' with { type: 'json' };

const script = 'scripts/check-token-snapshots.mjs';

test('shared token document keeps its explicit Foundation contract', () => {
  assert.deepEqual(tokens.type, {
    heading: { size: 28, lineHeight: 36, weight: 700 },
    body: { size: 16, lineHeight: 24, weight: 400 },
    label: { size: 16, lineHeight: 24, weight: 600 },
    hint: { size: 14, lineHeight: 20, weight: 400 },
  });
  assert.deepEqual(tokens.space, { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 });
  assert.equal(tokens.targetMin, 48);
  assert.deepEqual(tokens.focus, { width: 3, offset: 3 });
  assert.deepEqual(Object.keys(tokens).sort(), ['focus', 'space', 'targetMin', 'themes', 'type']);
  assert.deepEqual(Object.keys(tokens.themes), ['light', 'dark']);
  const roles = [
    'canvas', 'surface', 'text', 'muted', 'border', 'action',
    'pressed', 'onAction', 'error', 'focus',
  ];
  for (const theme of Object.values(tokens.themes)) {
    assert.deepEqual(Object.keys(theme).sort(), [...roles].sort());
    for (const colour of Object.values(theme)) {
      assert.match(colour, /^#[0-9a-f]{6}$/i);
    }
  }
});

test('snapshot checker requires exact client copies and reports drift and absence', () => {
  const workspace = mkdtempSync(join(tmpdir(), 'gym-token-snapshots-'));
  const source = readFileSync('design/tokens.json');
  const install = (name, contents) => {
    const root = join(workspace, name);
    mkdirSync(join(root, 'src/ui'), { recursive: true });
    if (contents !== undefined) writeFileSync(join(root, 'src/ui/tokens.json'), contents);
    return root;
  };
  try {
    const matching = install('matching', source);
    const changed = install('changed', Buffer.concat([source, Buffer.from('\n')]));
    const absent = install('absent');
    const ok = spawnSync(process.execPath, [script, matching], { encoding: 'utf8' });
    assert.equal(ok.status, 0, ok.stderr);
    assert.match(ok.stdout, /token snapshot matches design\/tokens\.json/);
    assert.match(ok.stdout, /sha256 483c4b305e9c4caf6c63eeba714a10f53817ce0e06b6cec25b6e74c52ad332ed/);
    const both = spawnSync(process.execPath, [script, matching, matching], { encoding: 'utf8' });
    assert.equal(both.status, 0, both.stderr);
    assert.equal(both.stdout.match(/token snapshot matches/g)?.length, 2);
    const help = spawnSync(process.execPath, [script, '--help'], { encoding: 'utf8' });
    assert.equal(help.status, 0);
    assert.match(help.stderr, /Usage: node scripts\/check-token-snapshots\.mjs/);
    const failed = spawnSync(process.execPath, [script, matching, changed, absent], { encoding: 'utf8' });
    assert.equal(failed.status, 1);
    assert.match(failed.stderr, /changed: token snapshot differs/);
    assert.match(failed.stderr, /absent: cannot read token snapshot/);
    const usage = spawnSync(process.execPath, [script], { encoding: 'utf8' });
    assert.equal(usage.status, 2);
    assert.match(usage.stderr, /Usage: node scripts\/check-token-snapshots\.mjs/);
  } finally {
    rmSync(workspace, { recursive: true, force: true });
  }
});
