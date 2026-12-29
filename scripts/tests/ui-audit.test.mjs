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
import { main, auditFile, resolveLinkedContext, contrastRatio, parseArgs, UsageError } from '../ui-audit.mjs';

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

/**
 * Runs auditFile on inline HTML with only the page's own scripts and styles, returning the
 * finding codes.
 */
function auditHtml(html) {
  return auditFile(html, 'inline.html', '.html', 25, 12).map((f) => f.code);
}

test('hud-bad.html reports UNVERIFIED_CONTROL and IMG_UNCONSTRAINED; hud-good.html wires its button and sizes its image', async () => {
  const bad = new Set((await auditFixture('hud-bad.html')).map((f) => f.code));
  assert.ok(bad.has('UNVERIFIED_CONTROL'));
  assert.ok(bad.has('IMG_UNCONSTRAINED'));
  const good = new Set((await auditFixture('hud-good.html')).map((f) => f.code));
  assert.ok(!good.has('UNVERIFIED_CONTROL'));
  assert.ok(!good.has('IMG_UNCONSTRAINED'));
});

test('UNVERIFIED_CONTROL ignores CSS as evidence and accepts native actions, handlers, and script references', () => {
  const styledOnly = '<style>.close{float:right}</style><button class="close">x</button>';
  assert.ok(auditHtml(styledOnly).includes('UNVERIFIED_CONTROL'));
  const propertyOnly = '<button class="close">x</button><script>window.close();</script>';
  assert.ok(auditHtml(propertyOnly).includes('UNVERIFIED_CONTROL'));

  const wired = [
    '<form><button>Save</button></form>',
    '<a href="/menu">Menu</a>',
    '<button onclick="go()">Go</button>',
    '<button @click="go">Go</button>',
    '<button popovertarget="inv">Bag</button>',
    '<button disabled>Locked</button>',
    '<button class="act">Go</button><script>document.body.addEventListener("click", (e) => e.target.closest(".act"));</script>',
    '<button id="jump">Go</button><script>document.getElementById("jump").onclick = go;</script>',
    '<button data-action="buy">Buy</button><script>el.dataset.action;</script>',
    '<button>Go</button><script>document.querySelectorAll("button").forEach(bind);</script>',
  ];
  for (const html of wired) {
    assert.ok(!auditHtml(html).includes('UNVERIFIED_CONTROL'), html);
  }
  assert.ok(auditHtml('<form><button type="button">Go</button></form>').includes('UNVERIFIED_CONTROL'));
});

test('IMG_UNCONSTRAINED accepts attributes, inline size, utility classes, and matching tag, class, or descendant rules', () => {
  assert.ok(auditHtml('<img src="a.png">').includes('IMG_UNCONSTRAINED'));
  assert.ok(auditHtml('<style>.slot img{max-width:none}</style><div class="slot"><img src="a.png"></div>').includes('IMG_UNCONSTRAINED'));
  assert.ok(auditHtml('<style>div.icon{width:44px}</style><img class="icon" src="a.png">').includes('IMG_UNCONSTRAINED'));
  const constrained = [
    '<img src="a.png" width="44" height="44">',
    '<img src="a.png" style="max-width: 44px">',
    '<img class="w-11" src="a.png">',
    '<style>img{max-width:100%}</style><img src="a.png">',
    '<style>.slot img{width:44px}</style><div class="slot"><img src="a.png"></div>',
    '<style>.icon{inline-size:44px}</style><img class="icon" src="a.png">',
  ];
  for (const html of constrained) {
    assert.ok(!auditHtml(html).includes('IMG_UNCONSTRAINED'), html);
  }
});

test('linked scripts and stylesheets are resolved relative to the page, and unreadable links skip the check', async () => {
  const menuPath = join(fixtures, 'linked', 'menu.html');
  const menuText = await readFile(menuPath, 'utf8');
  const menuFindings = auditFile(menuText, menuPath, '.html', 25, 12, await resolveLinkedContext(menuText, menuPath));
  const unverified = menuFindings.filter((f) => f.code === 'UNVERIFIED_CONTROL');
  assert.equal(unverified.length, 1);
  assert.match(unverified[0].message, /class="close"/);
  assert.ok(!menuFindings.some((f) => f.code === 'IMG_UNCONSTRAINED'));

  const remotePath = join(fixtures, 'linked', 'remote.html');
  const remoteText = await readFile(remotePath, 'utf8');
  const remoteCodes = auditFile(remoteText, remotePath, '.html', 25, 12, await resolveLinkedContext(remoteText, remotePath)).map((f) => f.code);
  assert.ok(!remoteCodes.includes('UNVERIFIED_CONTROL'));
  assert.ok(!remoteCodes.includes('IMG_UNCONSTRAINED'));

  const sameAsSingleFile = await main([menuPath, '--json']);
  assert.equal(sameAsSingleFile, 1);
});

test('review regressions: qualified selectors, commented scripts, non-constraining utilities, aspect-ratio, form-less submit, inline dynamic import', async () => {
  assert.equal(auditHtml('<button class="resume">R</button><button class="close">C</button><script>document.querySelector("button.resume").onclick = go;</script>').filter((c) => c === 'UNVERIFIED_CONTROL').length, 1);
  assert.ok(auditHtml('<button class="resume">R</button><!--<script>document.querySelector(".resume").onclick = go;</script>-->').includes('UNVERIFIED_CONTROL'));
  assert.ok(auditHtml('<button class="x">Go</button><script>const t = "button";</script>').includes('UNVERIFIED_CONTROL'));
  assert.ok(!auditHtml('<button>Go</button><script>document.body.addEventListener("click", (e) => e.target.closest("#menu button"));</script>').includes('UNVERIFIED_CONTROL'));
  assert.ok(auditHtml('<button type="submit">Save</button>').includes('UNVERIFIED_CONTROL'));
  assert.ok(!auditHtml('<button type="submit" form="f1">Save</button>').includes('UNVERIFIED_CONTROL'));
  assert.equal(auditHtml('<img class="w-auto" src="a.png"><img class="max-w-none" src="b.png">').filter((c) => c === 'IMG_UNCONSTRAINED').length, 2);
  assert.ok(auditHtml('<img src="a.png" style="aspect-ratio:16/9">').includes('IMG_UNCONSTRAINED'));

  const menuPath = join(fixtures, 'linked', 'menu.html');
  const html = '<button class="resume">Resume</button><script type="module">import("./resume.js").then((m) => m.bindResume());</script>';
  const codes = auditFile(html, menuPath, '.html', 25, 12, await resolveLinkedContext(html, menuPath)).map((f) => f.code);
  assert.ok(!codes.includes('UNVERIFIED_CONTROL'));
});

test('resolveLinkedContext blocks parent directory traversal outside the audit root', async () => {
  const menuPath = join(fixtures, 'linked', 'menu.html');
  const traversalHtml = '<link rel="stylesheet" href="../../panel-bad.uss"><script src="../../ui-audit.mjs"></script><button class="x">Go</button>';
  const ctx = await resolveLinkedContext(traversalHtml, menuPath, join(fixtures, 'linked'));
  assert.equal(ctx.scriptsComplete, false);
  assert.equal(ctx.stylesComplete, false);
  assert.equal(ctx.scripts.length, 0);
  assert.equal(ctx.styles.length, 0);
});
