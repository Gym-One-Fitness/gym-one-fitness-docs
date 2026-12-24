import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(path, 'utf8');

test('active audit instructions and templates require public sanitised records', () => {
  const active = [
    'ai/governance.md',
    'docs/engineering-quality.md',
    'docs/templates/engineering-ticket.md',
    'docs/templates/independent-review.md',
    '.github/ISSUE_TEMPLATE/engineering.md',
    'ai/prompts/README.md',
  ];
  const stale = [
    /private AI audit/i,
    /in the private docs repository/i,
    /in the private repositories/i,
    /private docs only/i,
    /from private issues/i,
    /private audit entry/i,
    /private ticket/i,
    /Keep prompt text in private docs/i,
  ];
  for (const file of active) {
    const text = read(file);
    for (const pattern of stale) assert.doesNotMatch(text, pattern, `${file} matches ${pattern}`);
  }
  assert.match(read('ai/governance.md'), /public docs repository/i);
  assert.match(read('ai/governance.md'), /sanitis/i);
  assert.match(read('ai/governance.md'), /Earlier private-only storage instructions are superseded/);
  assert.match(read('docs/engineering-quality.md'), /public audit register/i);
  for (const file of [
    'docs/templates/engineering-ticket.md',
    '.github/ISSUE_TEMPLATE/engineering.md',
    'docs/templates/independent-review.md',
  ]) {
    assert.match(read(file), /sanitis/i, file);
  }
});

test('register preserves the pending workflow and publication rows', () => {
  const register = read('ai/README.md');
  for (const id of ['AI-2026-0037', 'AI-2026-0038']) {
    assert.ok(register.includes(`| [${id}](audit/2026/12/${id}.md) |`), id);
  }
  assert.match(register, /\| \[AI-2026-0037\][^\n]*\| Original \| By trailer \|/);
  assert.match(register, /\| \[AI-2026-0038\][^\n]*\| Current \| By trailer \|/);
  assert.match(register, /\| \[AI-2026-0040\][^\n]*\| Summary \| By trailer \|/);
});

test('active policy preserves public traceability and publication rules', () => {
  const governance = read('ai/governance.md');
  assert.match(governance, /Treat new records and references as public\./);
  assert.match(governance, /Add trailers to each AI-assisted implementation and documentation commit in the public repositories\./);
  assert.match(governance, /Record only sanitised summaries of sensitive requests/);
  const publication = read('docs/repository-publication.md');
  assert.match(publication, /owner explicitly authorised public visibility/i);
  assert.match(publication, /supersedes earlier instructions describing the docs register as private/i);
  assert.match(publication, /No release or production promotion is authorised/i);
});

test('publication record separates the optional evidence job from required checks', () => {
  const publication = read('docs/repository-publication.md');
  assert.match(publication, /engineering-evidence workflow[\s\S]*?optional metadata and review-reference job/i);
  assert.match(publication, /not a required status check/i);
  assert.match(publication, /`verify`/);
  assert.match(publication, /`compose`/);
  assert.match(publication, /API and mobile `dev`/);
});

test('publication trail records the profile commit and integrated revisions', () => {
  const delivery = read('ai/audit/2026/12/AI-2026-0038.md')
    .split('\n## Delivery\n')[1].split('\n## Verification\n')[0];
  for (const url of [
    'https://github.com/Gym-One-Fitness/.github/commit/0faa7b930393a58bbb0d04409d43c7867eb4c171',
    'https://github.com/Gym-One-Fitness/gym-one-fitness-docs/commit/1754763de47a6eea6e12e71aca12150c5e5fe83f',
    'https://github.com/Gym-One-Fitness/gym-one-fitness-api/commit/f72b22a97deb1e6588fd9e25092fb36b5d2b8962',
  ]) {
    assert.ok(delivery.includes(url), url);
  }
  assert.doesNotMatch(delivery, /linked from the rollout issue/i);
});

test('delivery notes distinguish issue numbers from pull request numbers', () => {
  const readDelivery = path => read(path)
    .split('\n## Delivery\n')[1].split('\n## Verification\n')[0];
  const docs37 = readDelivery('ai/audit/2026/12/AI-2026-0037.md');
  assert.ok(docs37.includes('[PR #56](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/pull/56) (issue [#52](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/52))'));
  assert.ok(docs37.includes('[PR #93](https://github.com/Gym-One-Fitness/gym-one-fitness-api/pull/93)'));
  assert.ok(docs37.includes('[PR #88](https://github.com/Gym-One-Fitness/gym-one-fitness-api/pull/88) (issue [#87](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/87))'));
  const docs38 = readDelivery('ai/audit/2026/12/AI-2026-0038.md');
  assert.ok(docs38.includes('API rights [PR #90](https://github.com/Gym-One-Fitness/gym-one-fitness-api/pull/90) (issue [#89](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/89))'));
  assert.ok(docs38.includes('mobile rights [PR #57](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/pull/57) (issue [#56](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/56))'));
  assert.doesNotMatch(docs38, /rights PR #89|rights PR #56/);
  const docs40 = read('ai/audit/2026/12/AI-2026-0040.md');
  assert.ok(docs40.includes('[PR #92](https://github.com/Gym-One-Fitness/gym-one-fitness-api/pull/92) (issue [#91](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/91))'));
  assert.doesNotMatch(docs40, /API PR #91|before PR #91/);
});
