// Run inside the workspace or a client repository. Only inspect the resolved
// policy. The resource strings below are test inputs and are never executed.
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const config = JSON.parse(readFileSync('opencode.jsonc', 'utf8'));
const agents = JSON.parse(execFileSync('opencode', ['debug', 'agents', '--standalone'],
  { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 }));
const effective = agents.find(agent => agent.id === 'build')?.permissions;
assert.ok(effective, 'OpenCode Build agent permissions unavailable');

function matches(pattern, value) {
  const re = Array.from(pattern, c => {
    if (c === '*') return '.*';
    if (c === '?') return '.';
    return /[a-zA-Z0-9 _/-]/.test(c) ? c : '\\' + c;
  }).join('');
  return new RegExp('^' + re + '$', 's').test(value);
}

const cases = [
  ['read', 'src/example.ts', 'allow'],
  ['edit', 'src/example.ts', 'allow'],
  ['edit', 'src/.env.local', 'deny'],
  ['read', '.env', 'deny'],
  ['read', 'private-exports/members.csv', 'deny'],
  ['read', '/dummy/.ssh/id_ed25519', 'deny'],
  ['shell', 'cat src/.env.local', 'deny'],
  ['shell', 'git reset --hard', 'deny'],
  ['shell', 'git push --force origin dev', 'deny'],
  ['shell', 'git push origin main', 'deny'],
  ['shell', 'git push origin HEAD:refs/heads/test', 'deny'],
  ['shell', 'git push origin HEAD:refs/heads/dev', 'deny'],
  ['shell', 'git push origin dev', 'deny'],
  ['shell', 'git push -u origin HEAD', 'ask'],
  ['shell', 'gh pr merge 7 --squash', 'deny'],
  ['edit', '.githooks/pre-push', 'deny'],
  ['shell', 'npm run check', 'allow'],
  ['shell', 'some-unrecognised-command', 'ask'],
  ['edit', 'opencode.jsonc', 'deny'],
  ['edit', '.github/workflows/quality.yml', 'deny'],
  ['edit', 'AGENTS.md', 'deny'],
  ['external_directory', '/dummy/*', 'ask'],
];
for (const [source, rules] of [['local', config.permissions], ['Build', effective]]) {
  for (const [action, resource, expected] of cases) {
    const rule = rules.findLast(r => matches(r.action, action) && matches(r.resource, resource));
    assert.equal(rule?.effect ?? 'ask', expected, source + ' ' + action + ' ' + resource);
  }
}
console.log(cases.length + ' examples passed for local and resolved Build rules');
