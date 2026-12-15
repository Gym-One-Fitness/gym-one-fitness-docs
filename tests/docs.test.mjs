import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';

const files = new Set(execFileSync('git', [
  'ls-files', '--cached', '--others', '--exclude-standard', '-z'
], { encoding: 'utf8' }).split('\0').filter(Boolean));
const pages = new Map();
for (const file of files) {
  if (file.endsWith('.md')) pages.set(file, readFileSync(file, 'utf8'));
}

function headingIds(markdown) {
  const headings = markdown.matchAll(/^#{1,6} +(.+)$/gm);
  return new Set(Array.from(headings, ([, text]) =>
    text.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replaceAll(' ', '-')
  ));
}

test('local Markdown links and heading anchors resolve', () => {
  const failures = [];
  for (const [file, text] of pages) {
    for (const [, link] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^[a-z]+:/i.test(link)) continue;
      const [path, anchor] = decodeURIComponent(link).split('#');
      const target = path ? join(dirname(file), path) : file;
      if (!files.has(target) || (anchor && !headingIds(pages.get(target) ?? '').has(anchor))) {
        failures.push(`${file} → ${link}`);
      }
    }
  }
  assert.deepEqual(failures, []);
});

const product = Array.from(pages.get('requirements.md').matchAll(/^\| ([A-Z]+-\d{3}) \|/gm), m => m[1]);
const security = Array.from(pages.get('authentication-and-security.md')
  .matchAll(/^(?:\| |(?:- )?\*\*)((?:AUTH|SEC)-\d{3})\b/gm), m => m[1]);

test('requirement IDs are unique and references resolve', () => {
  const known = new Set([...product, ...security]);
  assert.equal(known.size, product.length + security.length);
  for (const [file, text] of pages) {
    for (const [id] of text.matchAll(/\b(?!ADR-|AI-\d{4}-\d{4}\b)[A-Z]{2,}-\d{3,}\b/g)) {
      assert.ok(known.has(id), `${file} references unknown requirement ${id}`);
    }
  }
});

test('roadmap covers each product requirement exactly once', () => {
  const coverage = pages.get('docs/roadmap.md').split('## Requirement coverage')[1];
  const mapped = [];
  for (const [, prefix, start, end] of coverage.matchAll(/([A-Z]+)-(\d{3})(?:–\1-(\d{3}))?/g)) {
    for (let n = Number(start); n <= Number(end ?? start); n++) {
      mapped.push(`${prefix}-${String(n).padStart(3, '0')}`);
    }
  }
  assert.deepEqual(mapped.sort(), [...product].sort());
});
