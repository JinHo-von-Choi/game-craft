#!/usr/bin/env node
/**
 * Profiles a game project directory to detect engine(s), platform targets, UI surface
 * files, documentation, localization, save systems, tests, CI, accessibility and analytics
 * hints, asset counts, and a genre guess, then suggests a list of reference lenses the
 * game-craft skill should load for the project. Zero external dependencies.
 * Author: Choi Jinho
 * Created: 2026-09-11
 */

import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, extname, basename, relative } from 'node:path';
import process from 'node:process';

/**
 * Raised when the CLI is invoked with an unsupported flag or malformed arguments.
 */
class UsageError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UsageError';
  }
}

const USAGE = `Usage: node scripts/project-inventory.mjs [dir=.] [--json] [--max-files 20000]

Profiles a game project directory so the skill can route to engine and genre lenses.

Options:
  --json           Print a single JSON object instead of a plain-text report.
  --max-files N     Stop scanning after N files are visited (default 20000).
  --help            Show this help text and exit.
`;

const SKIP_DIRS = new Set(['node_modules', '.git']);

const ENGINE_PACKAGE_DEPS = [
  { name: 'Phaser', dep: 'phaser' },
  { name: 'PixiJS', dep: 'pixi.js' },
  { name: 'three.js', dep: 'three' },
  { name: 'react-three-fiber', dep: '@react-three/fiber' },
  { name: 'BabylonJS', dep: '@babylonjs/core' },
  { name: 'PlayCanvas', dep: 'playcanvas' },
  { name: 'Excalibur', dep: 'excalibur' },
  { name: 'Kaplay', dep: 'kaplay' },
];

const GENRE_KEYWORDS = [
  { genre: 'roguelike', terms: ['roguelike', 'rogue-like', 'permadeath', 'procedural dungeon'] },
  { genre: 'rpg', terms: ['rpg', 'role-playing', 'role playing', 'party member', 'quest log'] },
  { genre: 'platformer', terms: ['platformer', 'platforming', 'double jump', 'wall jump'] },
  { genre: 'puzzle', terms: ['puzzle', 'match-3', 'match three', 'tile matching'] },
  { genre: 'fps', terms: ['fps', 'first-person shooter', 'first person shooter', 'hitscan'] },
  { genre: 'card', terms: ['card game', 'deckbuilder', 'deck builder', 'ccg', 'tcg'] },
  { genre: 'tower defense', terms: ['tower defense', 'tower-defense', 'td wave'] },
  { genre: 'survival', terms: ['survival', 'crafting', 'hunger meter', 'base building'] },
  { genre: 'visual novel', terms: ['visual novel', 'visual-novel', 'dialogue tree', 'branching story'] },
  { genre: 'idle', terms: ['idle game', 'incremental game', 'clicker'] },
  { genre: 'strategy', terms: ['strategy game', '4x', 'turn-based strategy', 'rts'] },
  { genre: 'racing', terms: ['racing game', 'lap time', 'kart racer'] },
  { genre: 'rhythm', terms: ['rhythm game', 'beatmap', 'note chart'] },
  { genre: 'extraction', terms: ['extraction shooter', 'extraction point', 'extract point', 'exfil point'] },
  { genre: 'social coop', terms: ['proximity chat', 'proximity voice', 'online co-op', 'co-op party'] },
];

/**
 * Mutable counters and evidence accumulators built up while walking the project tree.
 */
function createInventoryState(root) {
  return {
    root,
    files: 0,
    engines: [],
    platforms: new Set(),
    ui: {
      tscnControl: 0,
      uxml: 0,
      uss: 0,
      unrealWidgets: 0,
      htmlCanvas: 0,
      hudMenuNamed: 0,
    },
    docs: [],
    localization: { i18nFiles: 0, poFiles: 0, csvStrings: 0 },
    save: false,
    tests: false,
    ci: false,
    accessibility: false,
    analytics: new Set(),
    assets: { audio: 0, art: 0 },
    genreEvidence: new Map(),
    packageJsonDeps: new Set(),
    hasGodotProject: false,
    hasUnityProjectVersion: false,
    hasUprojectFile: false,
    hasBevyCargo: false,
    hasLoveMain: false,
    hasRobloxProject: false,
    hasDefoldProject: false,
    hasYypFile: false,
    hasC3pFile: false,
    hasPygame: false,
    hasRenpyScript: false,
    hasRpgMaker: false,
  };
}

const AUDIO_EXT = new Set(['.wav', '.ogg', '.mp3']);
const ART_EXT   = new Set(['.png', '.jpg', '.jpeg', '.svg', '.psd', '.aseprite', '.blend', '.fbx', '.gltf', '.glb']);

const ACCESSIBILITY_RE = /colorblind|subtitle|remap|accessib/i;
const SAVE_RE          = /\bsave\b|serialize|persist/i;
const ANALYTICS_MAP    = [
  { name: 'GameAnalytics', re: /gameanalytics/i },
  { name: 'Unity Analytics', re: /unity\s*analytics/i },
  { name: 'PlayFab', re: /playfab/i },
  { name: 'Firebase', re: /firebase/i },
  { name: 'Amplitude', re: /amplitude/i },
];

/**
 * Recursively walks a directory, invoking the visitor for each regular file, skipping
 * node_modules and .git, and stopping once maxFiles files have been visited.
 */
async function walk(dir, state, maxFiles, visitor) {
  if (state.files >= maxFiles) return;
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (state.files >= maxFiles) return;
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      await walk(join(dir, entry.name), state, maxFiles, visitor);
    } else if (entry.isFile()) {
      state.files += 1;
      await visitor(join(dir, entry.name), entry.name);
    }
  }
}

const MAX_TEXT_BYTES = 2 * 1024 * 1024;

/**
 * Reads a file as UTF-8 text, returning an empty string if it exceeds MAX_TEXT_BYTES or
 * cannot be read (binary, permission error, or race with deletion during the walk).
 */
async function safeReadText(filePath) {
  try {
    const st = await stat(filePath);
    if (!st.isFile() || st.size > MAX_TEXT_BYTES) return '';
    return await readFile(filePath, 'utf8');
  } catch {
    return '';
  }
}

/**
 * Parses a Godot project.godot INI-like file for the project name and enabled feature
 * tags, returning them as evidence for the Godot engine detection.
 */
function parseGodotProject(text) {
  const nameMatch     = text.match(/^\s*config\/name\s*=\s*"([^"]*)"/m);
  const featuresMatch = text.match(/^\s*config\/features\s*=\s*PackedStringArray\(([^)]*)\)/m);
  const evidence = ['project.godot'];
  if (nameMatch) evidence.push(`name=${nameMatch[1]}`);
  let version = 'unknown';
  if (featuresMatch) {
    const features = featuresMatch[1].split(',').map((s) => s.trim().replace(/^"|"$/g, ''));
    const versionTag = features.find((f) => /^\d/.test(f));
    if (versionTag) {
      version = versionTag;
      evidence.push(`features=${featuresMatch[1]}`);
    }
  }
  return { version, evidence };
}

/**
 * Applies keyword-based genre detection to a chunk of text, accumulating matched
 * evidence terms per genre into the shared genreEvidence map on the state object.
 */
function scanGenreKeywords(state, text, sourceLabel) {
  const lower = text.toLowerCase();
  for (const { genre, terms } of GENRE_KEYWORDS) {
    for (const term of terms) {
      if (lower.includes(term)) {
        if (!state.genreEvidence.has(genre)) state.genreEvidence.set(genre, new Set());
        state.genreEvidence.get(genre).add(`${term} (${sourceLabel})`);
      }
    }
  }
}

/**
 * Inspects a single file's name, extension, and (when relevant) contents to update every
 * detection bucket on the shared inventory state.
 */
async function inspectFile(filePath, fileName, state, root) {
  const ext       = extname(fileName).toLowerCase();
  const lowerName = fileName.toLowerCase();
  const relPath   = relative(root, filePath);

  if (fileName === 'project.godot') {
    state.hasGodotProject = true;
    const text = await safeReadText(filePath);
    const { version, evidence } = parseGodotProject(text);
    state.engines.push({ name: 'Godot', version, evidence });
  }

  if (relPath.replace(/\\/g, '/') === 'ProjectSettings/ProjectVersion.txt') {
    state.hasUnityProjectVersion = true;
    const text  = await safeReadText(filePath);
    const match = text.match(/m_EditorVersion:\s*(\S+)/);
    state.engines.push({
      name: 'Unity',
      version: match ? match[1] : 'unknown',
      evidence: ['ProjectSettings/ProjectVersion.txt', ...(match ? [match[0]] : [])],
    });
  }

  if (ext === '.uproject') {
    state.hasUprojectFile = true;
    const text  = await safeReadText(filePath);
    const match = text.match(/"EngineAssociation"\s*:\s*"([^"]*)"/);
    state.engines.push({
      name: 'Unreal',
      version: match ? match[1] : 'unknown',
      evidence: [relPath, ...(match ? [`EngineAssociation=${match[1]}`] : [])],
    });
  }

  if (fileName === 'package.json') {
    const text = await safeReadText(filePath);
    try {
      const pkg  = JSON.parse(text);
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      for (const depName of Object.keys(deps)) state.packageJsonDeps.add(depName);
      for (const { name, dep } of ENGINE_PACKAGE_DEPS) {
        if (deps[dep]) {
          state.engines.push({ name, version: deps[dep], evidence: [`package.json:${dep}@${deps[dep]}`] });
        }
      }
      if (deps.capacitor || deps['@capacitor/core']) state.platforms.add('capacitor');
      if (deps.cordova || deps['cordova-lib']) state.platforms.add('cordova');
      if (deps.electron) state.platforms.add('electron');
      if (deps['@tauri-apps/api']) state.platforms.add('tauri');
    } catch {
      /* malformed package.json: skip dependency detection for this file */
    }
  }

  if (fileName === 'Cargo.toml') {
    const text = await safeReadText(filePath);
    if (/\bbevy\b/.test(text)) {
      state.hasBevyCargo = true;
      const match = text.match(/bevy\s*=\s*"([^"]*)"/);
      state.engines.push({ name: 'Bevy', version: match ? match[1] : 'unknown', evidence: [relPath] });
    }
  }

  if (fileName === 'conf.lua') {
    state.hasLoveMain = true;
  }
  if (fileName === 'main.lua' && state.hasLoveMain) {
    state.engines.push({ name: 'LOVE', version: 'unknown', evidence: ['main.lua', 'conf.lua'] });
  }

  if (fileName === 'default.project.json' || ext === '.rbxl' || ext === '.rbxlx') {
    if (!state.hasRobloxProject) {
      state.hasRobloxProject = true;
      state.engines.push({ name: 'Roblox', version: 'unknown', evidence: [relPath] });
    }
  }

  if (fileName === 'game.project') {
    state.hasDefoldProject = true;
    state.engines.push({ name: 'Defold', version: 'unknown', evidence: [relPath] });
  }

  if (ext === '.yyp') {
    state.hasYypFile = true;
    state.engines.push({ name: 'GameMaker', version: 'unknown', evidence: [relPath] });
  }

  if (ext === '.c3p') {
    state.hasC3pFile = true;
    state.engines.push({ name: 'Construct', version: 'unknown', evidence: [relPath] });
  }

  if ((fileName === 'requirements.txt' || fileName === 'pyproject.toml') && !state.hasPygame) {
    const text = await safeReadText(filePath);
    if (/pygame/i.test(text)) {
      state.hasPygame = true;
      state.engines.push({ name: 'pygame', version: 'unknown', evidence: [relPath] });
    }
  }

  if (relPath.replace(/\\/g, '/') === 'game/script.rpy') {
    state.hasRenpyScript = true;
    state.engines.push({ name: "Ren'Py", version: 'unknown', evidence: [relPath] });
  }

  if (relPath.replace(/\\/g, '/') === 'js/rpg_core.js' || relPath.replace(/\\/g, '/') === 'data/System.json') {
    if (!state.hasRpgMaker) {
      state.hasRpgMaker = true;
      state.engines.push({ name: 'RPG Maker', version: 'unknown', evidence: [relPath] });
    }
  }

  if (lowerName === 'android' || relPath.toLowerCase().includes('android/')) state.platforms.add('android');
  if (lowerName === 'ios' || relPath.toLowerCase().includes('ios/')) state.platforms.add('ios');
  if (fileName === 'steam_appid.txt') state.platforms.add('steam');
  if (lowerName.includes('steamworks')) state.platforms.add('steamworks');

  if (fileName === 'manifest.json') {
    const text = await safeReadText(filePath);
    if (/"display"\s*:\s*"fullscreen"/.test(text)) state.platforms.add('pwa');
  }

  if (ext === '.tscn') {
    const text = await safeReadText(filePath);
    if (/type="[^"]*(Control|Container|Label|Button|Panel|TextureRect|ProgressBar)"/.test(text)) {
      state.ui.tscnControl += 1;
    }
  }
  if (ext === '.uxml') state.ui.uxml += 1;
  if (ext === '.uss') state.ui.uss += 1;
  if ((ext === '.umap' || ext === '.uasset') && /UI|Widgets/i.test(relPath)) state.ui.unrealWidgets += 1;
  if ((ext === '.html' || ext === '.htm')) {
    const text = await safeReadText(filePath);
    if (/<canvas/i.test(text)) state.ui.htmlCanvas += 1;
  }
  if (/hud|menu/i.test(fileName)) state.ui.hudMenuNamed += 1;

  if (ext === '.md' && (/gdd|design|pillars|vision/i.test(fileName) || relPath.toLowerCase().startsWith('docs/'))) {
    state.docs.push(relPath);
  }

  if (relPath.toLowerCase().includes('i18n/') || relPath.toLowerCase().includes('locales/')) {
    if (ext === '.json') state.localization.i18nFiles += 1;
  }
  if (ext === '.po') state.localization.poFiles += 1;
  if (ext === '.csv') {
    const text = await safeReadText(filePath);
    if (/strings/i.test(text.slice(0, 500)) || /strings/i.test(fileName)) state.localization.csvStrings += 1;
  }

  if (SAVE_RE.test(fileName)) state.save = true;

  if (relPath.toLowerCase().includes('test')) state.tests = true;
  if (fileName.toLowerCase().includes('gut')) state.tests = true;

  if (relPath.replace(/\\/g, '/').startsWith('.github/workflows/')) state.ci = true;
  if (fileName === '.gitlab-ci.yml') state.ci = true;

  if (ACCESSIBILITY_RE.test(fileName)) state.accessibility = true;

  if (AUDIO_EXT.has(ext)) state.assets.audio += 1;
  if (ART_EXT.has(ext)) state.assets.art += 1;

  if (ext === '.md' || ext === '.json' || ext === '.txt') {
    const text = await safeReadText(filePath);
    scanGenreKeywords(state, text, relPath);
    for (const { name, re } of ANALYTICS_MAP) {
      if (re.test(text)) state.analytics.add(name);
    }
    if (SAVE_RE.test(text) && /class|function|def /.test(text) === false) {
      /* plain text mention alone is weak evidence; file name match already covers save detection */
    }
    if (ACCESSIBILITY_RE.test(text)) state.accessibility = true;
  }
}

/**
 * Runs a full directory walk over the project root and returns the populated inventory
 * state, including genre scoring and lens suggestions derived from all detections.
 */
async function buildInventory(root, maxFiles) {
  const state = createInventoryState(root);
  await walk(root, state, maxFiles, (filePath, fileName) => inspectFile(filePath, fileName, state, root));

  const genreGuess = [...state.genreEvidence.entries()]
    .map(([genre, evidenceSet]) => ({ genre, score: evidenceSet.size, evidence: [...evidenceSet] }))
    .sort((a, b) => b.score - a.score);

  const lenses = new Set();
  const engineNames = new Set(state.engines.map((e) => e.name));
  const webEngines = ['Phaser', 'PixiJS', 'three.js', 'react-three-fiber', 'BabylonJS', 'PlayCanvas', 'Excalibur', 'Kaplay'];
  if (webEngines.some((n) => engineNames.has(n))) lenses.add('web-ui');
  if (engineNames.has('Godot')) lenses.add('godot-ui');
  if (engineNames.has('Unity')) lenses.add('unity-ui');
  if (engineNames.has('Unreal')) lenses.add('unreal-ui');
  if (state.platforms.has('android') || state.platforms.has('ios') || state.platforms.has('capacitor')) lenses.add('mobile');
  if (state.platforms.has('steam') || state.platforms.has('steamworks')) lenses.add('console');
  const localizationFound = state.localization.i18nFiles > 0 || state.localization.poFiles > 0 || state.localization.csvStrings > 0;
  if (localizationFound) lenses.add('localization');
  lenses.add('accessibility');

  return {
    root,
    engines: state.engines,
    platforms: [...state.platforms].sort(),
    ui: state.ui,
    docs: state.docs,
    localization: {
      i18nFiles: state.localization.i18nFiles,
      poFiles: state.localization.poFiles,
      csvStrings: state.localization.csvStrings,
    },
    save: state.save,
    tests: state.tests,
    ci: state.ci,
    accessibility: state.accessibility,
    analytics: [...state.analytics].sort(),
    assets: state.assets,
    files: state.files,
    genreGuess,
    lenses: [...lenses],
  };
}

/**
 * Parses argv into the target directory, output mode, and max-files ceiling, throwing
 * UsageError on unknown flags or a missing value for --max-files.
 */
function parseArgs(argv) {
  let dir       = '.';
  let json      = false;
  let maxFiles  = 20000;
  let dirGiven  = false;
  let showHelp  = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      showHelp = true;
    } else if (arg === '--json') {
      json = true;
    } else if (arg === '--max-files') {
      const value = argv[i + 1];
      if (value === undefined || Number.isNaN(Number(value))) {
        throw new UsageError('--max-files requires a numeric value');
      }
      maxFiles = Number(value);
      i += 1;
    } else if (arg.startsWith('--')) {
      throw new UsageError(`Unknown flag: ${arg}`);
    } else if (!dirGiven) {
      dir      = arg;
      dirGiven = true;
    } else {
      throw new UsageError(`Unexpected argument: ${arg}`);
    }
  }

  return { dir, json, maxFiles, showHelp };
}

/**
 * Renders the inventory result as a plain-text markdown-table report using minimal
 * separator rows (no box-drawing characters).
 */
function formatText(result) {
  const lines = [];
  lines.push(`Project inventory: ${result.root}`);
  lines.push(`Files scanned: ${result.files}`);
  lines.push('');
  lines.push('Engines');
  lines.push('name|version|evidence');
  lines.push('-|-|-');
  if (result.engines.length === 0) {
    lines.push('Unknown|-|-');
  } else {
    for (const engine of result.engines) {
      lines.push(`${engine.name}|${engine.version}|${engine.evidence.join('; ')}`);
    }
  }
  lines.push('');
  lines.push(`Platforms: ${result.platforms.length ? result.platforms.join(', ') : 'none detected'}`);
  lines.push('');
  lines.push('UI surface');
  lines.push('metric|count');
  lines.push('-|-');
  for (const [key, value] of Object.entries(result.ui)) {
    lines.push(`${key}|${value}`);
  }
  lines.push('');
  lines.push(`Docs: ${result.docs.length ? result.docs.join(', ') : 'none'}`);
  lines.push(`Localization: i18n=${result.localization.i18nFiles}, po=${result.localization.poFiles}, csvStrings=${result.localization.csvStrings}`);
  lines.push(`Save system: ${result.save}`);
  lines.push(`Tests: ${result.tests}`);
  lines.push(`CI: ${result.ci}`);
  lines.push(`Accessibility hints: ${result.accessibility}`);
  lines.push(`Analytics: ${result.analytics.length ? result.analytics.join(', ') : 'none'}`);
  lines.push(`Assets: audio=${result.assets.audio}, art=${result.assets.art}`);
  lines.push('');
  lines.push('Genre guess');
  lines.push('genre|score|evidence');
  lines.push('-|-|-');
  if (result.genreGuess.length === 0) {
    lines.push('none|0|-');
  } else {
    for (const guess of result.genreGuess.slice(0, 5)) {
      lines.push(`${guess.genre}|${guess.score}|${guess.evidence.slice(0, 3).join('; ')}`);
    }
  }
  lines.push('');
  lines.push(`Suggested lenses: ${result.lenses.join(', ')}`);
  return lines.join('\n');
}

/**
 * Entry point: parses argv, walks the target directory, and prints either the JSON or
 * plain-text report. Returns the process exit code.
 */
async function main(argv) {
  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (err) {
    if (err instanceof UsageError) {
      process.stderr.write(`Error: ${err.message}\n`);
      return 2;
    }
    throw err;
  }

  if (parsed.showHelp) {
    process.stdout.write(USAGE);
    return 0;
  }

  let rootStat;
  try {
    rootStat = await stat(parsed.dir);
  } catch {
    process.stderr.write(`Error: cannot access directory: ${parsed.dir}\n`);
    return 2;
  }
  if (!rootStat.isDirectory()) {
    process.stderr.write(`Error: not a directory: ${parsed.dir}\n`);
    return 2;
  }

  const result = await buildInventory(parsed.dir, parsed.maxFiles);

  if (parsed.json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  } else {
    process.stdout.write(`${formatText(result)}\n`);
  }
  return 0;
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
  main(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}

export { main, parseArgs, buildInventory, formatText, UsageError, basename };
