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

test('prestige mode is absent from params and output unless --prestige-runs is given', () => {
  const plain = simulate(parseArgs(['--model', 'exp', '--levels', '10', '--income', '30']));
  assert.equal(plain.params.prestige, undefined);
  assert.equal(plain.prestige, undefined);
  assert.ok(!JSON.stringify(plain).includes('prestige'));
});

test('prestige flags are validated and need --prestige-runs', () => {
  assert.throws(() => parseArgs(['--model', 'exp', '--run-hours', '1']), UsageError);
  assert.throws(() => parseArgs(['--model', 'exp', '--prestige-runs', '0']), UsageError);
  assert.throws(() => parseArgs(['--model', 'exp', '--prestige-runs', '2', '--run-hours', 'Infinity']), UsageError);
  assert.throws(() => parseArgs(['--model', 'exp', '--prestige-runs', '2', '--prestige-exponent', '1.5']), UsageError);
  assert.throws(() => parseArgs(['--model', 'exp', '--prestige-runs', '2', '--prestige-basis', 'peak']), UsageError);
  assert.throws(() => parseArgs(['--model', 'exp', '--prestige-runs', '2', '--sink-base', '10']), UsageError);
});

test('a run reaches level 1 + completed rows within the run budget, using unrounded time', () => {
  const result = simulate(parseArgs(['--model', 'table', '--table', '60,60,60', '--income', '1', '--prestige-runs', '1', '--run-hours', '2']));
  const run = result.prestige.runs[0];
  assert.equal(run.reachedLevel, 3);
  assert.equal(run.gain, null);
  assert.equal(run.minutesToPrevBest, null);
  assert.equal(run.xpEarned, 120);
});

test('a strong per-run bonus reaches the cap, then regains the previous best quickly (FAST_RECOVERY)', () => {
  const result = simulate(parseArgs(['--model', 'exp', '--base', '100', '--growth', '1.15', '--levels', '40', '--income', '30', '--income-growth', '1.1',
    '--prestige-runs', '10', '--run-hours', '1', '--prestige-bonus', '0.5', '--prestige-basis', 'run']));
  const s = result.prestige.summary;
  assert.equal(s.maxLevel, 41);
  assert.ok(s.runsToMax !== null && s.runsToMax <= 4);
  assert.ok(s.fastRecoveryRuns.length > 0);
  assert.equal(s.currencyDoublingFactor, 4);
});

test('a weak bonus on a steep curve stalls (DEPTH_STALL) and resetting loses to continuing (RESET_LOSES)', () => {
  const result = simulate(parseArgs(['--model', 'exp', '--levels', '50', '--prestige-runs', '5']));
  const s = result.prestige.summary;
  assert.ok(s.depthStallRuns.length > 0);
  assert.ok(s.resetLosesRuns.includes(2));
  assert.equal(s.runsToMax, null);
});

test('NO_FIRST_REWARD is reported when the first run earns less xp than level 1 costs', () => {
  const result = simulate(parseArgs(['--model', 'linear', '--base', '1000', '--levels', '10', '--income', '1', '--prestige-runs', '2', '--run-hours', '0.1']));
  assert.equal(result.prestige.summary.noFirstReward, true);
  assert.equal(result.prestige.runs[1].multiplier, 1);
});

test('a level finished exactly at the run budget counts despite float error, and non-finite growth stops the simulation', () => {
  const exact = simulate(parseArgs(['--model', 'exp', '--growth', '1', '--base', '1', '--income', '10', '--levels', '30', '--run-hours', '0.05', '--prestige-runs', '1']));
  assert.equal(exact.prestige.runs[0].reachedLevel, 31);
  assert.equal(exact.prestige.summary.runsToMax, 1);

  const huge = simulate(parseArgs(['--model', 'exp', '--base', '1', '--growth', '10', '--income', '1', '--income-growth', '10', '--levels', '320', '--run-hours', '5.2', '--prestige-runs', '1']));
  assert.equal(huge.prestige.summary.overflow, true);
  assert.equal(huge.prestige.summary.runsToMax, null);
  assert.equal(huge.prestige.runs.length, 0);
});
