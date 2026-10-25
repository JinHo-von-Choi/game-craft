/**
 * Tests for design-card.mjs: heading coverage per size and language, spec.json
 * ingestion, conditional live ops section, and required-argument validation.
 * Author: Choi Jinho
 * Created: 2026-09-11
 */

import { test }                              from 'node:test';
import assert                                 from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir }                             from 'node:os';
import { join }                               from 'node:path';
import { buildDocument, parseArgs, UsageError } from '../design-card.mjs';

test('card size includes all required headings in English', () => {
  const { spec, options } = parseArgs(['--title', 'Test Game', '--size', 'card', '--lang', 'en']);
  const doc = buildDocument(spec, options);
  const required = [
    'Title', 'Player outcome', 'Current state and evidence', 'Proposed change',
    'Interactions with existing systems', 'Tuning ranges', 'Failure and recovery',
    'Feedback', 'Accessibility considerations', 'Non-goals', 'Smallest experiment',
    'Acceptance evidence',
  ];
  for (const heading of required) {
    assert.ok(doc.includes(`## ${heading}`), `missing heading: ${heading}`);
  }
});

test('card size includes all required headings in Korean', () => {
  const { spec, options } = parseArgs(['--title', 'Test Game', '--size', 'card', '--lang', 'ko']);
  const doc = buildDocument(spec, options);
  const required = [
    '제목', '플레이어 결과', '현재 상태와 근거', '제안하는 변경',
    '기존 시스템과의 상호작용', '튜닝 범위', '실패와 회복', '피드백',
    '접근성 고려사항', '비목표', '최소 실험', '수용 근거',
  ];
  for (const heading of required) {
    assert.ok(doc.includes(`## ${heading}`), `missing heading: ${heading}`);
  }
  assert.ok(!/[A-Za-z]{4,}/.test(doc.split('\n').find((l) => l.startsWith('## ')) || ''));
});

test('onepage size adds pillar and loop headings, with genre hints for a known genre and none for an unknown genre', () => {
  const known = parseArgs(['--title', 'Test Game', '--size', 'onepage', '--lang', 'en', '--genre', 'roguelike']);
  const knownDoc = buildDocument(known.spec, known.options);
  for (const heading of ['Pillars', 'Player fantasy', 'Player verbs', 'Core loop', 'Meta loop', 'Macro loop', 'MDA', 'Scope', 'Open questions']) {
    assert.ok(knownDoc.includes(`## ${heading}`), `missing heading: ${heading}`);
  }
  assert.ok(knownDoc.includes('Genre-specific questions:'));

  const unknown = parseArgs(['--title', 'Test Game', '--size', 'onepage', '--lang', 'en', '--genre', 'made-up-genre']);
  const unknownDoc = buildDocument(unknown.spec, unknown.options);
  assert.ok(!unknownDoc.includes('Genre-specific questions:'));
});

test('full size includes live ops for mobile platform and excludes it for pc', () => {
  const mobile = parseArgs(['--title', 'Test Game', '--size', 'full', '--platform', 'mobile']);
  const mobileDoc = buildDocument(mobile.spec, mobile.options);
  assert.ok(mobileDoc.includes('## Live ops'));

  const pc = parseArgs(['--title', 'Test Game', '--size', 'full', '--platform', 'pc']);
  const pcDoc = buildDocument(pc.spec, pc.options);
  assert.ok(!pcDoc.includes('## Live ops'));
});

test('spec.json values are inserted verbatim via --from', () => {
  const dir = mkdtempSync(join(tmpdir(), 'design-card-test-'));
  const specPath = join(dir, 'spec.json');
  writeFileSync(specPath, JSON.stringify({
    title: 'Orbital Drift',
    genre: 'roguelike',
    fantasy: 'A lone pilot outrunning a collapsing star',
    pillars: ['momentum', 'risk', 'readability'],
  }), 'utf8');

  try {
    const { spec, options } = parseArgs(['--from', specPath, '--size', 'onepage']);
    const doc = buildDocument(spec, options);
    assert.ok(doc.includes('Orbital Drift'));
    assert.ok(doc.includes('A lone pilot outrunning a collapsing star'));
    assert.ok(doc.includes('momentum'));
    assert.ok(doc.includes('readability'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('missing --title without --from throws UsageError', () => {
  assert.throws(() => parseArgs(['--size', 'card']), UsageError);
});

test('onepage adds a system integrity section, and extraction and social-coop have genre questions', () => {
  for (const genre of ['extraction', 'social-coop', 'social coop']) {
    const parsed = parseArgs(['--title', 'Test Game', '--size', 'onepage', '--lang', 'en', '--genre', genre]);
    const doc = buildDocument(parsed.spec, parsed.options);
    assert.ok(doc.includes('## System integrity'));
    assert.ok(doc.includes('Genre-specific questions:'), genre);
  }
  const ko = parseArgs(['--title', '테스트', '--size', 'onepage', '--lang', 'ko']);
  assert.ok(buildDocument(ko.spec, ko.options).includes('## 시스템 무결성'));
  const card = parseArgs(['--title', 'Test Game', '--size', 'card', '--lang', 'en']);
  assert.ok(!buildDocument(card.spec, card.options).includes('## System integrity'));
});
