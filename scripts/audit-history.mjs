// Read-only check for a full workspace. Never print commit bodies or prompts.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const index = readFileSync(resolve(root, 'ai/README.md'), 'utf8');
const ids = new Set();
const links = new Map();
const repos = ['gym-one-fitness-docs', 'gym-one-fitness-api', 'gym-one-fitness-mobile', 'gym-one-fitness-web', '.github'];
for (const [, id, path] of index.matchAll(/\[(AI-\d{4}-\d{4})\]\((audit\/\d{4}\/\d\d\/AI-\d{4}-\d{4}\.md)\)/g)) {
  ids.add(id);
  const record = readFileSync(resolve(root, 'ai', path), 'utf8');
  const delivery = record.split('\n## Delivery\n')[1]?.split('\n## Verification\n')[0] ?? '';
  for (const [, repo, sha] of delivery.matchAll(/github\.com\/Gym-One-Fitness\/([^/\s]+)\/commit\/([a-f0-9]{40})\b/g)) {
    const key = repo + '/' + sha;
    if (links.has(key)) throw Error('Duplicate delivery link ' + key);
    links.set(key, id);
  }
}
let errors = 0;
for (const repo of repos) {
  const git = (...args) => execFileSync('git', ['-C', resolve(root, '..', repo), ...args], { encoding: 'utf8' }).trim();
  if (git('rev-parse', '--is-shallow-repository') === 'true') throw Error('Full history needed for ' + repo);
  const commits = git('log', '--all', '--format=%H|%(trailers:key=AI-Audit,valueonly,separator=%x2C)').split('\n');
  let covered = 0;
  for (const row of commits) {
    const [sha, trailer] = row.split('|');
    const key = repo + '/' + sha;
    const linked = links.get(key);
    links.delete(key);
    if ((linked && !trailer) || (ids.has(trailer) && (!linked || linked === trailer))) {
      covered++;
    } else {
      console.error(repo, sha, 'Missing, unknown or inconsistent audit reference');
      errors++;
    }
  }
  console.log(repo, covered + '/' + commits.length);
}
for (const key of links.keys()) {
  console.error('Linked revision absent from local refs', key);
  errors++;
}
if (errors) process.exitCode = 1;
