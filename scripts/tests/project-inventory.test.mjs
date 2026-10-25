/**
 * Tests for project-inventory.mjs: engine detection across Godot, Unity, Phaser, and
 * Unreal fixture directories built in a temp folder, an empty-directory baseline, and a
 * JSON-output smoke test via the CLI entry point.
 * Author: Choi Jinho
 * Created: 2026-09-11
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { buildInventory } from '../project-inventory.mjs';

const here       = dirname(fileURLToPath(import.meta.url));
const scriptPath = join(here, '..', 'project-inventory.mjs');

/**
 * Creates a fresh temp directory for one test and returns its path.
 */
async function makeTempDir(prefix) {
  return mkdtemp(join(tmpdir(), `${prefix}-`));
}

test('detects a Godot project with version and lens', async () => {
  const dir = await makeTempDir('inv-godot');
  try {
    await writeFile(join(dir, 'project.godot'), [
      '[application]',
      '',
      'config/name="MyGodotGame"',
      'config/features=PackedStringArray("4.3", "Forward Plus")',
    ].join('\n'));

    const result = buildInventory(dir, 20000);
    const inventory = await result;
    const godot = inventory.engines.find((e) => e.name === 'Godot');
    assert.ok(godot, 'expected Godot to be detected');
    assert.equal(godot.version, '4.3');
    assert.ok(inventory.lenses.includes('godot-ui'));
    assert.ok(inventory.lenses.includes('accessibility'));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('detects a Unity project with editor version and lens', async () => {
  const dir = await makeTempDir('inv-unity');
  try {
    await mkdir(join(dir, 'ProjectSettings'), { recursive: true });
    await writeFile(
      join(dir, 'ProjectSettings', 'ProjectVersion.txt'),
      'm_EditorVersion: 2022.3.10f1\nm_EditorVersionWithRevision: 2022.3.10f1 (abc123)\n',
    );
    await mkdir(join(dir, 'Assets'), { recursive: true });

    const inventory = await buildInventory(dir, 20000);
    const unity = inventory.engines.find((e) => e.name === 'Unity');
    assert.ok(unity, 'expected Unity to be detected');
    assert.equal(unity.version, '2022.3.10f1');
    assert.ok(inventory.lenses.includes('unity-ui'));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('detects a Phaser project via package.json dependencies and web-ui lens', async () => {
  const dir = await makeTempDir('inv-phaser');
  try {
    await writeFile(join(dir, 'package.json'), JSON.stringify({
      name: 'my-phaser-game',
      dependencies: { phaser: '^3.70.0' },
    }));

    const inventory = await buildInventory(dir, 20000);
    const phaser = inventory.engines.find((e) => e.name === 'Phaser');
    assert.ok(phaser, 'expected Phaser to be detected');
    assert.equal(phaser.version, '^3.70.0');
    assert.ok(inventory.lenses.includes('web-ui'));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('detects an Unreal project via .uproject EngineAssociation and unreal-ui lens', async () => {
  const dir = await makeTempDir('inv-unreal');
  try {
    await writeFile(join(dir, 'MyGame.uproject'), JSON.stringify({
      FileVersion: 3,
      EngineAssociation: '5.4',
      Modules: [],
    }));

    const inventory = await buildInventory(dir, 20000);
    const unreal = inventory.engines.find((e) => e.name === 'Unreal');
    assert.ok(unreal, 'expected Unreal to be detected');
    assert.equal(unreal.version, '5.4');
    assert.ok(inventory.lenses.includes('unreal-ui'));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('an empty directory yields no engines and only the accessibility lens', async () => {
  const dir = await makeTempDir('inv-empty');
  try {
    const inventory = await buildInventory(dir, 20000);
    assert.equal(inventory.engines.length, 0);
    assert.equal(inventory.files, 0);
    assert.deepEqual(inventory.lenses, ['accessibility']);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('--json output from the CLI parses as valid JSON', async () => {
  const dir = await makeTempDir('inv-json');
  try {
    await writeFile(join(dir, 'project.godot'), 'config/name="JsonCheck"\n');
    const stdout = execFileSync('node', [scriptPath, dir, '--json'], { encoding: 'utf8' });
    const parsed = JSON.parse(stdout);
    assert.equal(parsed.root, dir);
    assert.ok(Array.isArray(parsed.engines));
    assert.ok(Array.isArray(parsed.lenses));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('guesses extraction and social coop from compound terms but not from a bare "extraction" or "raid"', async () => {
  const dir = await makeTempDir('inv-genre');
  try {
    await writeFile(join(dir, 'README.md'), 'An extraction shooter with proximity chat. Reach the extraction point before the raid timer ends.\n');
    const inventory = await buildInventory(dir, 20000);
    const genres = inventory.genreGuess.map((g) => g.genre);
    assert.ok(genres.includes('extraction'));
    assert.ok(genres.includes('social coop'));

    await writeFile(join(dir, 'README.md'), 'Data extraction pipeline for raid boss logs.\n');
    const plain = await buildInventory(dir, 20000);
    assert.ok(!plain.genreGuess.some((g) => g.genre === 'extraction'));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
