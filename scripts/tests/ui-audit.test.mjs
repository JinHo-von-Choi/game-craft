/**
 * Tests for ui-audit.mjs: fixture-driven checks for the bad/good HTML and Godot fixtures,
 * the WCAG contrast helper, and the HUD coverage budget flag.
 * Author: Choi Jinho
 * Created: 2026-09-11
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { main, auditFile, contrastRatio, parseArgs, UsageError } from '../ui-audit.mjs';

const here      = dirname(fileURLToPath(import.meta.url));
const fixtures  = join(here, '..', 'fixtures');

/**
 * Reads a fixture file and runs auditFile against it with default budget/min-font.
 */
async function auditFixture(name, budget = 25, minFont = 12) {
  const path = join(fixtures, name);
  const text = await readFile(path, 'utf8');
  const ext  = `.${name.split('.').pop()}`;
  return auditFile(text, path, ext, budget, minFont);
}

test('hud-bad.html triggers at least 7 distinct finding codes and exits 1', async () => {
  const findings = await auditFixture('hud-bad.html');
  const distinctCodes = new Set(findings.map((f) => f.code));
  assert.ok(distinctCodes.size >= 7, `expected >= 7 distinct codes, got ${distinctCodes.size}`);

  const exitCode = await main([join(fixtures, 'hud-bad.html')]);
  assert.equal(exitCode, 1);
});

test('hud-good.html triggers zero findings and exits 0', async () => {
  const findings = await auditFixture('hud-good.html');
  assert.equal(findings.length, 0);

  const exitCode = await main([join(fixtures, 'hud-good.html')]);
  assert.equal(exitCode, 0);
});

test('hud-bad.tscn triggers ABS_DESIGN_PX and FONT_TOO_SMALL', async () => {
  const findings = await auditFixture('hud-bad.tscn');
  const codes = new Set(findings.map((f) => f.code));
  assert.ok(codes.has('ABS_DESIGN_PX'));
  assert.ok(codes.has('FONT_TOO_SMALL'));
});

test('hud-good.tscn triggers zero findings', async () => {
  const findings = await auditFixture('hud-good.tscn');
  assert.equal(findings.length, 0);
});

test('contrastRatio returns 21 for black on white and about 1 for identical colors', () => {
  const black = { r: 0, g: 0, b: 0, a: 1 };
  const white = { r: 255, g: 255, b: 255, a: 1 };
  assert.ok(Math.abs(contrastRatio(black, white) - 21) < 0.01);
  assert.ok(Math.abs(contrastRatio(black, black) - 1) < 0.01);
});

test('--budget 5 makes hud-good.html exceed the HUD coverage budget', async () => {
  const findings = await auditFixture('hud-good.html', 5, 12);
  const codes = new Set(findings.map((f) => f.code));
  assert.ok(codes.has('HUD_COVERAGE_OVER_BUDGET'));

  const exitCode = await main([join(fixtures, 'hud-good.html'), '--budget', '5']);
  assert.equal(exitCode, 1);
});

test('an unknown flag raises UsageError and exits 2', async () => {
  assert.throws(() => parseArgs(['--nope']), UsageError);
  const exitCode = await main(['--nope']);
  assert.equal(exitCode, 2);
});
