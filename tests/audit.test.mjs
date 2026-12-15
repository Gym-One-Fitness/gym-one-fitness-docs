import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(path, 'utf8');
const register = read('ai/README.md');
const records = [...register.matchAll(/^\| \[(AI-(\d{4})-\d{4})\]\((audit\/[^)]+)\) \| ([\d-]+) \| ([^|]+) \| ([^|]+) \| (\d+|By trailer) \|$/gm)];

test('audit register has one entry per record with matching ID, month and title', () => {
  const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', 'ai/audit'], {encoding:'utf8'}).trim().split('\n');
  assert.deepEqual(records.map(r => 'ai/' + r[3]).sort(), files.sort());
  assert.equal(new Set(records.map(r => r[1])).size, records.length);
  for (const [, id, year, path, date, title, evidence] of records) {
    assert.equal(path, 'audit/' + year + '/' + date.slice(5, 7) + '/' + id + '.md');
    assert.equal(year, date.slice(0, 4));
    const body = read('ai/' + path);
    assert.equal(body.split('\n')[0], '# ' + id + ' — ' + title);
    for (const heading of ['Prompt evidence', 'Delivery', 'Verification']) {
      assert.ok(body.includes('\n## ' + heading + '\n'), id + ' missing ' + heading);
    }
    const prompt = body.split('\n## Prompt evidence\n')[1].split('\n## Delivery\n')[0];
    if (evidence === 'Original') assert.match(prompt, /```text\n\S/);
    if (evidence === 'Unresolved') assert.doesNotMatch(prompt, /```text/);
  }
});

test('each original commit has one complete delivery reference', () => {
  const seen = new Set();
  for (const [, id, , path, , , , count] of records) {
    const delivery = read('ai/' + path).split('\n## Delivery\n')[1].split('\n## Verification\n')[0];
    const hashes = [...delivery.matchAll(/github\.com\/Gym-One-Fitness\/(\.github|gym-one-fitness-(?:api|docs|web|mobile))\/commit\/([a-f0-9]{40})\)/g)];
    if (count === 'By trailer') assert.ok(delivery.includes('AI-Audit: ' + id));
    else assert.equal(hashes.length, Number(count), id);
    for (const [, repo, sha] of hashes) {
      const key = repo + '/' + sha;
      assert.ok(!seen.has(key), key);
      seen.add(key);
    }
  }
  assert.ok(seen.size >= 49);
});
