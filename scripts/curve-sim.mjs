/**
 * Simulates a progression and economy curve across levels: xp required per
 * level, time to reach each level given an income rate, and optional economy
 * modeling (sink cost versus earned resource) with wall, flat, inflation, and
 * starvation flags plus a front-loaded/even/back-loaded shape rating, and an optional
 * prestige mode that replays timed runs with a reset multiplier.
 * Author: Choi Jinho
 * Created: 2026-09-11
 */

import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Typed error for invalid CLI usage: missing required arguments, unknown
 * flags, or malformed values. Callers exit with status 2 and print to stderr.
 */
export class UsageError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UsageError';
  }
}

const VALID_MODELS = ['linear', 'poly', 'exp', 'log', 'table'];
const VALID_PRESTIGE_BASES = ['lifetime', 'max', 'run'];
const PRESTIGE_FLAGS = ['--run-hours', '--prestige-bonus', '--prestige-exponent', '--prestige-basis', '--recovery-ratio'];

const HELP_TEXT = `Usage: node curve-sim.mjs --model <linear|poly|exp|log|table> [options]

Progression and economy curve simulator.

Formulas (xp required to go from level L to L+1):
  linear: xp(L) = base * L
  poly:   xp(L) = base * L^exponent
  exp:    xp(L) = base * growth^(L-1)
  log:    xp(L) = base * ln(L+1) * growth
  table:  xp(L) = table[L-1] (explicit per-level values from --table)

Options:
  --model <m>              linear, poly, exp, log, or table (required)
  --levels <n>              number of levels to simulate (default: 50, or the
                            table length when --model table and unset)
  --base <n>                base xp value (default: 100)
  --growth <n>              growth multiplier for exp and log (default: 1.15)
  --exponent <n>            exponent for poly (default: 2)
  --table <csv>              comma-separated per-level xp values for table model
  --income <n>               xp earned per minute (default: 1)
  --income-growth <n>        income multiplier per level (default: 1.0)
  --currency-income <n>      currency earned per minute (default: same as --income)
  --currency-growth <n>      currency income multiplier per level (default: same as --income-growth)
  --sink-base <n>            currency cost at level 1 (enables economy modeling)
  --sink-growth <n>          sink cost multiplier per level (default: 1.0)
  --wall-ratio <n>            minutesToNext ratio that triggers a WALL flag (default: 1.8)
  --json                     print { model, params, rows, summary } as JSON
  --csv                       print rows as CSV instead of a markdown table
  --help, -h                 show this help and exit

Prestige (reset) mode, enabled by --prestige-runs:
  --prestige-runs <n>        number of runs to simulate, integer 1..200
  --run-hours <h>            play time per run before resetting (default: 2)
  --prestige-bonus <b>       xp income multiplier added per prestige point (default: 0.02)
  --prestige-exponent <a>    points = floor((X / xp(1))^a), 0 < a <= 1 (default: 0.5);
                             doubling the points awarded needs 2^(1/a) times X
  --prestige-basis <basis>   X is lifetime xp (lifetime), the best single-run xp (max),
                             or each run's xp with points summed per run (run) (default: lifetime)
  --recovery-ratio <r>       FAST_RECOVERY threshold as a share of the run, 0 < r < 1 (default: 0.1)
  The multiplier applies to xp income only, so prestige mode cannot be combined with
  --sink-base. Each run starts at level 1; reaching level L means completing L-1 rows.
  Markdown and JSON add the run table; --csv prints the run table only.

Flags per level:
  WALL        minutesToNext / previous minutesToNext >= wall-ratio
  FLAT        after level 5, minutesToNext < 50 percent of the previous level's time
  INFLATION   surplus ratio (earned / sink cost) > 2.0 for 5 consecutive levels,
              where earned = currency income per minute at that level * minutesToNext
  STARVATION  surplus ratio < 0.8 for 5 consecutive levels

Flags per prestige run:
  DEPTH_STALL     the run fails to pass the previous best level for 2 runs in a row
                  (below the level cap)
  FAST_RECOVERY   the previous best level is regained within recovery-ratio of the run
  RESET_LOSES     over a one-run horizon, resetting reached a lower level than continuing
                  the previous run for one more run length would have
Summary: NO_FIRST_REWARD when the first reset grants zero points.
`;

/**
 * Rounds a number to 2 decimal places.
 */
function round2(value) {
  return Math.round(value * 100) / 100;
}

/**
 * Returns the median of a numeric array.
 */
function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }
  return sorted[mid];
}

/**
 * Parses CLI arguments into { help: true } or a validated params object.
 * Throws UsageError for unknown flags, missing values, or invalid numbers.
 */
export function parseArgs(argv) {
  const args = argv.slice();
  if (args.includes('--help') || args.includes('-h')) {
    return { help: true };
  }

  const flagsWithValue = new Set([
    '--model', '--levels', '--base', '--growth', '--exponent', '--table',
    '--income', '--income-growth', '--currency-income', '--currency-growth',
    '--sink-base', '--sink-growth', '--wall-ratio',
    '--prestige-runs', ...PRESTIGE_FLAGS,
  ]);
  const booleanFlags = new Set(['--json', '--csv']);

  const raw = {};
  let i = 0;
  while (i < args.length) {
    const token = args[i];
    if (!token.startsWith('--')) {
      throw new UsageError(`unexpected argument: ${token}`);
    }
    if (booleanFlags.has(token)) {
      raw[token] = true;
      i += 1;
      continue;
    }
    if (flagsWithValue.has(token)) {
      const value = args[i + 1];
      if (value === undefined) {
        throw new UsageError(`missing value for ${token}`);
      }
      raw[token] = value;
      i += 2;
      continue;
    }
    throw new UsageError(`unknown flag: ${token}`);
  }

  const model = raw['--model'];
  if (!model || !VALID_MODELS.includes(model)) {
    throw new UsageError(`invalid --model: ${model ?? '(missing)'}`);
  }

  /**
   * Parses a required-format numeric flag, returning fallback when absent.
   */
  function numFlag(name, fallback) {
    if (raw[name] === undefined) {
      return fallback;
    }
    const parsed = Number(raw[name]);
    if (Number.isNaN(parsed)) {
      throw new UsageError(`invalid ${name}: ${raw[name]}`);
    }
    return parsed;
  }

  const base         = numFlag('--base', 100);
  const growth       = numFlag('--growth', 1.15);
  const exponent     = numFlag('--exponent', 2);
  const income       = numFlag('--income', 1);
  const incomeGrowth = numFlag('--income-growth', 1.0);
  const currencyIncome = numFlag('--currency-income', income);
  const currencyGrowth = numFlag('--currency-growth', incomeGrowth);
  const sinkGrowth   = numFlag('--sink-growth', 1.0);
  const wallRatio    = numFlag('--wall-ratio', 1.8);
  const sinkBase     = raw['--sink-base'] === undefined ? undefined : numFlag('--sink-base', undefined);

  let table;
  if (raw['--table'] !== undefined) {
    table = raw['--table'].split(',').map((s) => Number(s.trim()));
    if (table.some((v) => Number.isNaN(v))) {
      throw new UsageError(`invalid --table: ${raw['--table']}`);
    }
  }

  if (model === 'table' && !table) {
    throw new UsageError('--table is required for model table');
  }

  let levels = numFlag('--levels', model === 'table' ? table.length : 50);
  if (!Number.isInteger(levels) || levels < 1) {
    throw new UsageError(`invalid --levels: ${levels}`);
  }
  if (model === 'table' && levels > table.length) {
    throw new UsageError(`--table has fewer entries (${table.length}) than --levels (${levels})`);
  }

  const result = {
    model, levels, base, growth, exponent, table,
    income, incomeGrowth, currencyIncome, currencyGrowth, sinkBase, sinkGrowth, wallRatio,
    json: raw['--json'] === true,
    csv:  raw['--csv'] === true,
  };

  const prestige = parsePrestige(raw, numFlag);
  if (prestige) {
    if (sinkBase !== undefined) {
      throw new UsageError('prestige mode cannot be combined with --sink-base');
    }
    result.prestige = prestige;
  }
  return result;
}

/**
 * Builds the prestige config from raw flags, or returns undefined when --prestige-runs is
 * absent. Prestige-only flags without --prestige-runs are a usage error.
 */
function parsePrestige(raw, numFlag) {
  if (raw['--prestige-runs'] === undefined) {
    const stray = PRESTIGE_FLAGS.find((flag) => raw[flag] !== undefined);
    if (stray) {
      throw new UsageError(`${stray} requires --prestige-runs`);
    }
    return undefined;
  }

  const runs = numFlag('--prestige-runs');
  if (!Number.isInteger(runs) || runs < 1 || runs > 200) {
    throw new UsageError(`invalid --prestige-runs: ${raw['--prestige-runs']} (integer 1..200)`);
  }
  const runHours = numFlag('--run-hours', 2);
  if (!Number.isFinite(runHours) || runHours <= 0) {
    throw new UsageError(`invalid --run-hours: ${runHours} (finite, > 0)`);
  }
  const bonus = numFlag('--prestige-bonus', 0.02);
  if (!Number.isFinite(bonus) || bonus < 0) {
    throw new UsageError(`invalid --prestige-bonus: ${bonus} (finite, >= 0)`);
  }
  const exponent = numFlag('--prestige-exponent', 0.5);
  if (!Number.isFinite(exponent) || exponent <= 0 || exponent > 1) {
    throw new UsageError(`invalid --prestige-exponent: ${exponent} (0 < a <= 1)`);
  }
  const basis = raw['--prestige-basis'] ?? 'lifetime';
  if (!VALID_PRESTIGE_BASES.includes(basis)) {
    throw new UsageError(`invalid --prestige-basis: ${basis}`);
  }
  const recoveryRatio = numFlag('--recovery-ratio', 0.1);
  if (!Number.isFinite(recoveryRatio) || recoveryRatio <= 0 || recoveryRatio >= 1) {
    throw new UsageError(`invalid --recovery-ratio: ${recoveryRatio} (0 < r < 1)`);
  }
  return { runs, runHours, bonus, exponent, basis, recoveryRatio };
}

/**
 * Computes the xp required to advance from level L to L+1 under the model.
 */
function xpToNextAt(model, level, params) {
  switch (model) {
    case 'linear': return params.base * level;
    case 'poly':   return params.base * Math.pow(level, params.exponent);
    case 'exp':    return params.base * Math.pow(params.growth, level - 1);
    case 'log':    return params.base * Math.log(level + 1) * params.growth;
    case 'table':  return params.table[level - 1];
    default:       throw new UsageError(`invalid model: ${model}`);
  }
}

/**
 * Runs the level-by-level simulation and returns { model, params, rows, summary }.
 */
export function simulate(params) {
  const hasEconomy = params.sinkBase !== undefined;
  const rawRows = [];

  let cumulativeXp      = 0;
  let cumulativeMinutes = 0;
  let prevMinutes       = null;

  for (let level = 1; level <= params.levels; level += 1) {
    const xpToNext      = xpToNextAt(params.model, level, params);
    cumulativeXp       += xpToNext;
    const incomeAtLevel = params.income * Math.pow(params.incomeGrowth, level - 1);
    const minutesToNext = xpToNext / incomeAtLevel;
    cumulativeMinutes  += minutesToNext;

    const flags = [];
    if (prevMinutes !== null && prevMinutes > 0 && minutesToNext / prevMinutes >= params.wallRatio) {
      flags.push('WALL');
    }
    if (level > 5 && prevMinutes !== null && prevMinutes > 0 && minutesToNext < 0.5 * prevMinutes) {
      flags.push('FLAT');
    }

    const row = {
      level, xpToNext, cumulativeXp, minutesToNext,
      cumHours: cumulativeMinutes / 60,
      flags,
    };

    if (hasEconomy) {
      const sinkCost           = params.sinkBase * Math.pow(params.sinkGrowth, level - 1);
      const currencyIncome     = params.currencyIncome ?? params.income;
      const currencyGrowth     = params.currencyGrowth ?? params.incomeGrowth;
      const currencyAtLevel    = currencyIncome * Math.pow(currencyGrowth, level - 1);
      const earned             = currencyAtLevel * minutesToNext;
      row.sinkCost             = sinkCost;
      row.earned               = earned;
      row.surplusRatio         = sinkCost > 0 ? earned / sinkCost : Infinity;
    }

    rawRows.push(row);
    prevMinutes = minutesToNext;
  }

  const inflationBands = [];
  const starvationBands = [];
  if (hasEconomy) {
    markBands(rawRows, (r) => r.surplusRatio > 2.0, 'INFLATION', inflationBands);
    markBands(rawRows, (r) => r.surplusRatio < 0.8, 'STARVATION', starvationBands);
  }

  const rows = rawRows.map((r) => {
    const rounded = {
      level         : r.level,
      xpToNext      : round2(r.xpToNext),
      cumulativeXp  : round2(r.cumulativeXp),
      minutesToNext : round2(r.minutesToNext),
      cumHours      : round2(r.cumHours),
      flags         : [...r.flags],
    };
    if (hasEconomy) {
      rounded.sinkCost     = round2(r.sinkCost);
      rounded.earned       = round2(r.earned);
      rounded.surplusRatio = Number.isFinite(r.surplusRatio) ? round2(r.surplusRatio) : r.surplusRatio;
    }
    return rounded;
  });

  const totalMinutes           = cumulativeMinutes;
  const lastSegmentLevelCount  = Math.max(1, Math.ceil(params.levels * 0.2));
  const lastSegmentMinutes     = rawRows.slice(-lastSegmentLevelCount).reduce((sum, r) => sum + r.minutesToNext, 0);
  const lastSegmentShare       = totalMinutes > 0 ? lastSegmentMinutes / totalMinutes : 0;

  let curveShape = 'even';
  if (lastSegmentShare > 0.5) {
    curveShape = 'back-loaded';
  } else if (lastSegmentShare < 0.25) {
    curveShape = 'front-loaded';
  }

  const summary = {
    totalHours            : round2(totalMinutes / 60),
    medianMinutesPerLevel  : round2(median(rawRows.map((r) => r.minutesToNext))),
    wallLevels             : rawRows.filter((r) => r.flags.includes('WALL')).map((r) => r.level),
    inflationBands,
    starvationBands,
    curveShape,
  };

  const result = { model: params.model, params, rows, summary };
  if (params.prestige) {
    result.prestige = simulatePrestige(params);
  }
  return result;
}

/**
 * Plays one run from level 1 with xp income scaled by multiplier for at most budgetMinutes,
 * using unrounded values. Returns completed rows, xp earned (including partial progress into
 * the next level), minutes played (less than the budget only when the cap is reached), and
 * reachedAt[k] = minutes at which level 1 + k was reached. Time comparisons allow a relative
 * tolerance of 1e-9 so a level finished exactly at the budget counts. overflow is true when
 * xp, income, or step time stops being finite; the run stops at the last finite level.
 */
function playRun(params, multiplier, budgetMinutes) {
  let minutes   = 0;
  let xpEarned  = 0;
  let completed = 0;
  let overflow  = false;
  const reachedAt = [0];
  const tolerance = 1e-9 * Math.max(1, budgetMinutes);

  for (let level = 1; level <= params.levels; level += 1) {
    const need       = xpToNextAt(params.model, level, params);
    const xpPerMin   = params.income * Math.pow(params.incomeGrowth, level - 1) * multiplier;
    const stepMinutes = need / xpPerMin;
    if (!Number.isFinite(need) || !Number.isFinite(xpPerMin) || !Number.isFinite(stepMinutes)) {
      overflow = true;
      break;
    }
    if (minutes + stepMinutes > budgetMinutes + tolerance) {
      xpEarned += (budgetMinutes - minutes) * xpPerMin;
      minutes   = budgetMinutes;
      break;
    }
    minutes  += stepMinutes;
    xpEarned += need;
    completed += 1;
    reachedAt.push(minutes);
  }

  return { completed, reachedLevel: completed + 1, xpEarned, minutes, reachedAt, overflow };
}

/**
 * Converts an xp quantity into prestige points: floor((xp / xp(1))^exponent).
 */
function prestigePoints(xp, scale, exponent) {
  return Math.floor(Math.pow(xp / scale, exponent));
}

/**
 * Simulates repeated runs with resets. Points come from lifetime xp, the best single-run
 * xp, or the per-run sum, and the next run's xp income multiplier is 1 + bonus * points.
 * Returns { runs, summary } with per-run flags DEPTH_STALL, FAST_RECOVERY, RESET_LOSES.
 */
function simulatePrestige(params) {
  const cfg           = params.prestige;
  const budget        = cfg.runHours * 60;
  const scale         = xpToNextAt(params.model, 1, params);
  const maxLevel      = params.levels + 1;
  const runs          = [];

  let multiplier      = 1;
  let lifetimeXp      = 0;
  let bestRunXp       = 0;
  let summedPoints    = 0;
  let bestLevel       = 1;
  let prevReached     = null;
  let prevContinue    = null;
  let stallStreak     = 0;
  let playedMinutes   = 0;
  let runsToMax       = null;
  let hoursToMax      = null;
  let firstRunPoints  = null;
  let overflow        = false;

  for (let run = 1; run <= cfg.runs; run += 1) {
    const played     = playRun(params, multiplier, budget);
    const continued  = playRun(params, multiplier, budget * 2);
    if (played.overflow || continued.overflow) {
      overflow = true;
      break;
    }
    const reached    = played.reachedLevel;
    lifetimeXp      += played.xpEarned;
    bestRunXp        = Math.max(bestRunXp, played.xpEarned);
    playedMinutes   += played.minutes;

    let points;
    if (cfg.basis === 'lifetime') {
      points = prestigePoints(lifetimeXp, scale, cfg.exponent);
    } else if (cfg.basis === 'max') {
      points = prestigePoints(bestRunXp, scale, cfg.exponent);
    } else {
      summedPoints += prestigePoints(played.xpEarned, scale, cfg.exponent);
      points = summedPoints;
    }
    if (run === 1) firstRunPoints = points;

    const flags = [];
    let minutesToPrevBest = null;
    if (run > 1) {
      if (reached >= bestLevel) minutesToPrevBest = played.reachedAt[bestLevel - 1];
      if (bestLevel > 1 && minutesToPrevBest !== null && minutesToPrevBest < cfg.recoveryRatio * budget) {
        flags.push('FAST_RECOVERY');
      }
      stallStreak = reached <= bestLevel && reached < maxLevel ? stallStreak + 1 : 0;
      if (stallStreak >= 2) flags.push('DEPTH_STALL');
      if (reached < prevContinue) flags.push('RESET_LOSES');
    }

    runs.push({
      run,
      multiplier       : round2(multiplier),
      reachedLevel     : reached,
      gain             : prevReached === null ? null : reached - prevReached,
      minutesPlayed    : round2(played.minutes),
      minutesToPrevBest: minutesToPrevBest === null ? null : round2(minutesToPrevBest),
      continueLevel    : continued.reachedLevel,
      xpEarned         : round2(played.xpEarned),
      lifetimeXp       : round2(lifetimeXp),
      points,
      flags,
    });

    if (reached === maxLevel && runsToMax === null) {
      runsToMax  = run;
      hoursToMax = round2(playedMinutes / 60);
    }
    bestLevel    = Math.max(bestLevel, reached);
    prevReached  = reached;
    prevContinue = continued.reachedLevel;
    multiplier   = 1 + cfg.bonus * points;
    if (!Number.isFinite(multiplier) || !Number.isFinite(lifetimeXp)) {
      overflow = true;
      break;
    }
  }

  const runsWith = (flag) => runs.filter((r) => r.flags.includes(flag)).map((r) => r.run);
  return {
    runs,
    summary: {
      maxLevel,
      runsToMax,
      hoursToMax,
      noFirstReward          : firstRunPoints === 0,
      currencyDoublingFactor : round2(Math.pow(2, 1 / cfg.exponent)),
      depthStallRuns         : runsWith('DEPTH_STALL'),
      fastRecoveryRuns       : runsWith('FAST_RECOVERY'),
      resetLosesRuns         : runsWith('RESET_LOSES'),
      overflow,
    },
  };
}

/**
 * Finds runs of at least 5 consecutive rows matching predicate and appends
 * { start, end } bands to output, also tagging each matching row with flag.
 */
function markBands(rows, predicate, flag, output) {
  let runStart = null;
  for (let i = 0; i < rows.length; i += 1) {
    if (predicate(rows[i])) {
      if (runStart === null) {
        runStart = i;
      }
    } else {
      closeRun(rows, runStart, i - 1, flag, output);
      runStart = null;
    }
  }
  closeRun(rows, runStart, rows.length - 1, flag, output);
}

/**
 * Closes a candidate run: if it spans 5 or more rows, tags each row's flags
 * with `flag` and records a { start, end } band using 1-based level numbers.
 */
function closeRun(rows, runStart, runEnd, flag, output) {
  if (runStart === null || runEnd - runStart + 1 < 5) {
    return;
  }
  for (let i = runStart; i <= runEnd; i += 1) {
    rows[i].flags.push(flag);
  }
  output.push({ start: rows[runStart].level, end: rows[runEnd].level });
}

/**
 * Renders a markdown table with a minimal separator row (no hyphen padding).
 */
function mdTable(headers, dataRows) {
  const headerLine = `| ${headers.join(' | ')} |`;
  const sepLine     = `|${headers.map(() => '-').join('|')}|`;
  const rowLines    = dataRows.map((row) => `| ${row.join(' | ')} |`);
  return [headerLine, sepLine, ...rowLines].join('\n');
}

/**
 * Renders the simulation result as a markdown table plus summary text.
 */
function renderMarkdown(result) {
  const hasEconomy = result.params.sinkBase !== undefined;
  const headers = hasEconomy
    ? ['level', 'xpToNext', 'cumulative', 'minToNext', 'cumHours', 'sinkCost', 'earned', 'surplusRatio', 'flags']
    : ['level', 'xpToNext', 'cumulative', 'minToNext', 'cumHours', 'flags'];

  const dataRows = result.rows.map((r) => {
    const base = [r.level, r.xpToNext, r.cumulativeXp, r.minutesToNext, r.cumHours];
    if (hasEconomy) {
      base.push(r.sinkCost, r.earned, r.surplusRatio);
    }
    base.push(r.flags.join(' ') || '');
    return base;
  });

  const table = mdTable(headers, dataRows);
  const s = result.summary;
  const lines = [
    table,
    '',
    `Total hours to max: ${s.totalHours}`,
    `Median minutes per level: ${s.medianMinutesPerLevel}`,
    `Wall levels: ${s.wallLevels.join(', ') || 'none'}`,
    `Inflation bands: ${s.inflationBands.map((b) => `${b.start}-${b.end}`).join(', ') || 'none'}`,
    `Starvation bands: ${s.starvationBands.map((b) => `${b.start}-${b.end}`).join(', ') || 'none'}`,
    `Curve shape: ${s.curveShape}`,
  ];
  if (result.prestige) {
    lines.push('', renderPrestigeMarkdown(result.prestige));
  }
  return lines.join('\n');
}

const PRESTIGE_HEADERS = ['run', 'multiplier', 'reachedLevel', 'gain', 'minPlayed', 'minToPrevBest', 'continueLevel', 'xpEarned', 'lifetimeXp', 'points', 'flags'];

/**
 * Lays out one prestige run as cells in PRESTIGE_HEADERS order, with "-" for empty values.
 */
function prestigeCells(r) {
  const dash = (v) => (v === null ? '-' : v);
  return [r.run, r.multiplier, r.reachedLevel, dash(r.gain), r.minutesPlayed, dash(r.minutesToPrevBest), r.continueLevel, r.xpEarned, r.lifetimeXp, r.points, r.flags.join(' ')];
}

/**
 * Renders the prestige run table and its summary lines as markdown.
 */
function renderPrestigeMarkdown(prestige) {
  const s = prestige.summary;
  const list = (runs) => runs.join(', ') || 'none';
  return [
    'Prestige runs',
    '',
    mdTable(PRESTIGE_HEADERS, prestige.runs.map(prestigeCells)),
    '',
    `Level cap: ${s.maxLevel}`,
    `Runs to cap: ${s.runsToMax ?? 'not reached'}${s.hoursToMax === null ? '' : ` (${s.hoursToMax} hours played)`}`,
    `First reset grants points: ${s.noFirstReward ? 'no (NO_FIRST_REWARD)' : 'yes'}`,
    `X multiple needed to double points awarded: x${s.currencyDoublingFactor}`,
    `DEPTH_STALL runs: ${list(s.depthStallRuns)}`,
    `FAST_RECOVERY runs: ${list(s.fastRecoveryRuns)}`,
    `RESET_LOSES runs: ${list(s.resetLosesRuns)}`,
    ...(s.overflow ? ['Stopped early: xp, income, or multiplier stopped being finite; later runs are not simulated'] : []),
  ].join('\n');
}

/**
 * Renders the simulation result as CSV text.
 */
function renderCsv(result) {
  if (result.prestige) {
    const lines = [PRESTIGE_HEADERS.join(','), ...result.prestige.runs.map((r) => prestigeCells(r).join(','))];
    if (result.prestige.summary.overflow) lines.push('# stopped early: xp, income, or multiplier stopped being finite');
    return lines.join('\n');
  }
  const hasEconomy = result.params.sinkBase !== undefined;
  const headers = hasEconomy
    ? ['level', 'xpToNext', 'cumulative', 'minToNext', 'cumHours', 'sinkCost', 'earned', 'surplusRatio', 'flags']
    : ['level', 'xpToNext', 'cumulative', 'minToNext', 'cumHours', 'flags'];

  const lines = [headers.join(',')];
  for (const r of result.rows) {
    const base = [r.level, r.xpToNext, r.cumulativeXp, r.minutesToNext, r.cumHours];
    if (hasEconomy) {
      base.push(r.sinkCost, r.earned, r.surplusRatio);
    }
    base.push(r.flags.join(' '));
    lines.push(base.join(','));
  }
  return lines.join('\n');
}

/**
 * CLI entry point: parses argv, runs the simulation, and prints the result.
 */
function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (err) {
    if (err instanceof UsageError) {
      process.stderr.write(`${err.message}\n`);
      process.exit(2);
    }
    throw err;
  }

  if (parsed.help) {
    process.stdout.write(HELP_TEXT);
    process.exit(0);
  }

  const result = simulate(parsed);

  if (parsed.json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    return;
  }

  if (parsed.csv) {
    process.stdout.write(`${renderCsv(result)}\n`);
    return;
  }

  process.stdout.write(`${renderMarkdown(result)}\n`);
}

const isMainModule = (() => {
  if (!process.argv[1]) return false;
  try {
    return fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url);
  } catch {
    return false;
  }
})();

if (isMainModule) {
  main();
}
