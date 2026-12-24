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
  assert.match(publication, /API, mobile and web `dev`/);
  assert.match(publication, /web `dev`[\s\S]*?99bf9ed/);
  assert.match(publication, /organisation profile `main`[\s\S]*?d442c12/);
  assert.doesNotMatch(publication, /remain open drafts/);
});

test('publication trail records the profile commit and integrated revisions', () => {
  const delivery = read('ai/audit/2026/12/AI-2026-0038.md')
    .split('\n## Delivery\n')[1].split('\n## Verification\n')[0];
  for (const url of [
    'https://github.com/Gym-One-Fitness/.github/commit/0faa7b930393a58bbb0d04409d43c7867eb4c171',
    'https://github.com/Gym-One-Fitness/.github/commit/d442c12b332b0e20413937b73f3b7117552d5543',
    'https://github.com/Gym-One-Fitness/gym-one-fitness-docs/commit/1754763de47a6eea6e12e71aca12150c5e5fe83f',
    'https://github.com/Gym-One-Fitness/gym-one-fitness-api/commit/f72b22a97deb1e6588fd9e25092fb36b5d2b8962',
    'https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/commit/5e3c1a6bf8a7078d1e31e47b0220e7ea55673b5d',
    'https://github.com/Gym-One-Fitness/gym-one-fitness-web/commit/99bf9ed52632aea9e6234e8558dcb43c74533c74',
  ]) {
    assert.ok(delivery.includes(url), url);
  }
  assert.doesNotMatch(delivery, /linked from the rollout issue/i);
  const record = read('ai/audit/2026/12/AI-2026-0038.md');
  assert.match(record, /Publication trail and current-state verification[\s\S]*?The reviewed public PR #2 head `0faa7b9` is preserved[\s\S]*?engineering-evidence workflow exists on API, mobile and web `dev`[\s\S]*?Licence notices are merged on docs `main`, API `dev`, mobile `dev`, web `dev` \(`99bf9ed`\) and organisation profile `main` \(`d442c12`\)[\s\S]*?no production release or promotion was approved/);
  assert.match(record, /Web rights PR #59[\s\S]*?490885f7ae672058e211cbce31fb0600366d79c1[\s\S]*?Independent OpenAI[\s\S]*?Ready[\s\S]*?pull\/59#issuecomment-7739969869/);
  assert.match(record, /Organisation profile rights PR #2[\s\S]*?0faa7b930393a58bbb0d04409d43c7867eb4c171[\s\S]*?Independent OpenCode[\s\S]*?Ready[\s\S]*?\.github\/pull\/2#issuecomment-8034761290/);
  assert.match(record, /Legal wording and rights-holder confirmation remain open review questions/);
  assert.match(record, /no production release or promotion is approved/i);
});

test('web workflow verification records review, checks and limits', () => {
  const record = read('ai/audit/2026/12/AI-2026-0037.md');
  assert.match(record, /Web update verification · 24 December 2026/);
  assert.match(record, /e6b7dfbc2f5352f1e657b37679585a670c1428b5/);
  assert.match(record, /24 of 24 tests/);
  assert.match(record, /51595908922[\s\S]*?51595906386/);
  assert.match(record, /pull\/57#issuecomment-8034579399/);
  assert.match(record, /366d5f553363e4e2c034264114cfedfc1d3dfc79/);
  assert.match(record, /production manifest gate[\s\S]*?unexercised live[\s\S]*?release-manifests/i);
  assert.match(record, /No production release or promotion was approved/i);
});

test('delivery notes distinguish issue numbers from pull request numbers', () => {
  const readDelivery = path => read(path)
    .split('\n## Delivery\n')[1].split('\n## Verification\n')[0];
  const docs37 = readDelivery('ai/audit/2026/12/AI-2026-0037.md');
  assert.ok(docs37.includes('[PR #56](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/pull/56) (issue [#52](https://github.com/Gym-One-Fitness/gym-one-fitness-docs/issues/52))'));
  assert.ok(docs37.includes('[PR #93](https://github.com/Gym-One-Fitness/gym-one-fitness-api/pull/93)'));
  assert.ok(docs37.includes('[PR #88](https://github.com/Gym-One-Fitness/gym-one-fitness-api/pull/88) (issue [#87](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/87))'));
  assert.ok(docs37.includes('[PR #57](https://github.com/Gym-One-Fitness/gym-one-fitness-web/pull/57) (issue [#56](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/56))'));
  assert.ok(docs37.includes('366d5f553363e4e2c034264114cfedfc1d3dfc79'));
  const docs38 = readDelivery('ai/audit/2026/12/AI-2026-0038.md');
  assert.ok(docs38.includes('API rights [PR #90](https://github.com/Gym-One-Fitness/gym-one-fitness-api/pull/90) (issue [#89](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/89))'));
  assert.ok(docs38.includes('mobile rights [PR #57](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/pull/57) (issue [#56](https://github.com/Gym-One-Fitness/gym-one-fitness-mobile/issues/56))'));
  assert.ok(docs38.includes('web rights [PR #59](https://github.com/Gym-One-Fitness/gym-one-fitness-web/pull/59) (issue [#58](https://github.com/Gym-One-Fitness/gym-one-fitness-web/issues/58))'));
  assert.ok(docs38.includes('profile [PR #2](https://github.com/Gym-One-Fitness/.github/pull/2) (issue [#1](https://github.com/Gym-One-Fitness/.github/issues/1))'));
  assert.doesNotMatch(docs38, /rights PR #89|rights PR #56/);
  const docs40 = read('ai/audit/2026/12/AI-2026-0040.md');
  assert.ok(docs40.includes('[PR #92](https://github.com/Gym-One-Fitness/gym-one-fitness-api/pull/92) (issue [#91](https://github.com/Gym-One-Fitness/gym-one-fitness-api/issues/91))'));
  assert.doesNotMatch(docs40, /API PR #91|before PR #91/);
});
