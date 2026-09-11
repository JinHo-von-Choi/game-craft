/**
 * Simulates a progression and economy curve across levels: xp required per
 * level, time to reach each level given an income rate, and optional economy
 * modeling (sink cost versus earned resource) with wall, flat, inflation, and
 * starvation flags plus a front-loaded/even/back-loaded shape rating.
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

Flags per level:
  WALL        minutesToNext / previous minutesToNext >= wall-ratio
  FLAT        after level 5, minutesToNext < 50 percent of the previous level's time
  INFLATION   surplus ratio (earned / sink cost) > 2.0 for 5 consecutive levels,
              where earned = currency income per minute at that level * minutesToNext
  STARVATION  surplus ratio < 0.8 for 5 consecutive levels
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

  return {
    model, levels, base, growth, exponent, table,
    income, incomeGrowth, currencyIncome, currencyGrowth, sinkBase, sinkGrowth, wallRatio,
    json: raw['--json'] === true,
    csv:  raw['--csv'] === true,
  };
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

  return { model: params.model, params, rows, summary };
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
  return lines.join('\n');
}

/**
 * Renders the simulation result as CSV text.
 */
function renderCsv(result) {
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
