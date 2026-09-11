/**
 * Tests for curve-sim.mjs: model formulas, wall detection, economy inflation
 * flagging, curve shape rating, and invalid-model validation.
 * Author: Choi Jinho
 * Created: 2026-09-11
 */

import { test }                        from 'node:test';
import assert                           from 'node:assert/strict';
import { simulate, parseArgs, UsageError } from '../curve-sim.mjs';

test('exp model with base 100 growth 1.15 levels 10 has row 10 xpToNext close to 351.79', () => {
  const params = parseArgs(['--model', 'exp', '--base', '100', '--growth', '1.15', '--levels', '10']);
  const result = simulate(params);
  const row10 = result.rows[9];
  assert.equal(row10.level, 10);
  assert.ok(Math.abs(row10.xpToNext - 351.79) < 0.01, `expected close to 351.79, got ${row10.xpToNext}`);
});

test('linear cumulative equals base * L*(L+1)/2', () => {
  const params = parseArgs(['--model', 'linear', '--base', '100', '--levels', '5']);
  const result = simulate(params);
  const row5 = result.rows[4];
  assert.equal(row5.cumulativeXp, 100 * 5 * 6 / 2);
});

test('wall detection triggers with a table "10,10,10,100"', () => {
  const params = parseArgs(['--model', 'table', '--table', '10,10,10,100']);
  const result = simulate(params);
  assert.ok(result.rows[3].flags.includes('WALL'));
});

test('inflation flag triggers when sinkBase is tiny relative to income', () => {
  const params = parseArgs(['--model', 'linear', '--base', '100', '--levels', '10', '--sink-base', '0.01']);
  const result = simulate(params);
  assert.ok(result.summary.inflationBands.length > 0);
  assert.ok(result.rows.some((r) => r.flags.includes('INFLATION')));
});

test('back-loaded rating for exp growth 1.5 over 30 levels', () => {
  const params = parseArgs(['--model', 'exp', '--growth', '1.5', '--base', '100', '--levels', '30']);
  const result = simulate(params);
  assert.equal(result.summary.curveShape, 'back-loaded');
});

test('invalid model exits with UsageError', () => {
  assert.throws(() => parseArgs(['--model', 'bogus']), UsageError);
});

test('currency income separate from xp income changes the surplus ratio', () => {
  const low  = simulate(parseArgs(['--model', 'linear', '--base', '100', '--levels', '6', '--income', '10', '--currency-income', '1', '--sink-base', '50']));
  const high = simulate(parseArgs(['--model', 'linear', '--base', '100', '--levels', '6', '--income', '10', '--currency-income', '100', '--sink-base', '50']));
  assert.ok(low.rows[0].surplusRatio < high.rows[0].surplusRatio);
  assert.equal(high.rows[0].earned, 100 * (100 / 10));
});

test('--json and --csv flags are carried through parseArgs', () => {
  assert.equal(parseArgs(['--model', 'linear', '--json']).json, true);
  assert.equal(parseArgs(['--model', 'linear', '--csv']).csv, true);
  assert.equal(parseArgs(['--model', 'linear']).json, false);
});
