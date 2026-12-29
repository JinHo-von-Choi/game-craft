#!/usr/bin/env node
/**
 * Statically audits game UI source files (web markup/CSS and Godot .tscn scenes) for HUD
 * and menu anti-patterns: off-screen-unsafe absolute coordinates, sub-minimum font sizes,
 * missing reduced-motion and safe-area handling, missing focus styles, HUD viewport budget
 * overruns, persistent center overlays, low text contrast, undersized touch targets,
 * ungated pointer lock, polling-driven HUD updates, HTML controls with no verifiable
 * action, and images with no display-size constraint. Zero external dependencies.
 * Author: Choi Jinho
 * Created: 2026-09-11
 */

import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { readFile, readdir, realpath, stat } from 'node:fs/promises';
import { dirname, extname, isAbsolute, join, relative, resolve } from 'node:path';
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

const USAGE = `Usage: node scripts/ui-audit.mjs <file-or-dir ...> [--json] [--budget <percent, default 25>] [--min-font <px, default 12>]

Static audit of game UI files for HUD/menu anti-patterns.

Scans files with extensions: .html .htm .css .uss .uxml .tscn .jsx .tsx .vue .svelte
(node_modules and .git directories are skipped).

Options:
  --json              Print a single JSON object instead of a plain-text report.
  --budget <percent>  Persistent HUD viewport coverage budget (default 25).
  --min-font <px>     Minimum acceptable font size in pixels (default 12).
  --help              Show this help text and exit.

Notes on heuristics:
  HUD_POLLING approximates a function body by scanning backward from each
  requestAnimationFrame call to the nearest preceding "function" or "=>" token,
  then forward to the matching closing brace; this is a textual approximation,
  not a real JavaScript parser.
  UNVERIFIED_CONTROL and IMG_UNCONSTRAINED run on .html/.htm only. They read the
  page's inline scripts and styles plus files it links with relative paths
  (<script src>, <link rel="stylesheet">, and relative imports up to 3 levels).
  When a linked file is remote, root-relative, or missing, the check that needs it
  is skipped for that page instead of guessing.
`;

const SCAN_EXTENSIONS = new Set(['.html', '.htm', '.css', '.uss', '.uxml', '.tscn', '.jsx', '.tsx', '.vue', '.svelte']);
const SKIP_DIRS = new Set(['node_modules', '.git']);
const EXCLUDE_SELECTOR_TERMS_6 = ['modal', 'dialog', 'pause', 'overlay-hidden', '[hidden]'];
const EXCLUDE_SELECTOR_TERMS_7 = ['modal', 'dialog', 'toast', 'prompt', 'pause', 'hint'];
const HTML_EXTENSIONS = new Set(['.html', '.htm']);
const ACTIVATION_ATTRS = new Set(['onclick', 'onpointerdown', 'onpointerup', 'onmousedown', 'onmouseup', 'ontouchstart', 'ontouchend', 'onkeydown', 'onkeyup', 'onkeypress', 'popovertarget', 'commandfor', 'formaction']);
const FRAMEWORK_ACTION_ATTR_RE = /^(@|v-on:|x-on:|on:|ng-click$|\(click\)$|hx-(get|post|put|patch|delete)$)/;
const SIZE_PROPS = new Set(['width', 'height', 'max-width', 'max-height', 'inline-size', 'max-inline-size', 'block-size', 'max-block-size']);
const NON_CONSTRAINING_VALUES = new Set(['auto', 'none', 'initial', 'unset', 'inherit', 'revert']);
const SIZE_UTILITY_CLASS_RE = /^(w|h|max-w|max-h|size)-(?!auto$|none$)/;
const RELATIVE_IMPORT_RE = /(?:\bimport\s*(?:[\w*{}\s,$]+\s*from\s*)?|\bexport\s*[\w*{}\s,$]+\s*from\s*|\bimport\s*\(\s*)['"](\.{1,2}\/[^'"]+)['"]/g;
const SELECTOR_CALL_RE = /\b(?:querySelectorAll|querySelector|closest|matches|getElementsByTagName)\s*\(\s*(['"`])([^'"`\n]*)\1/g;
const MAX_IMPORT_DEPTH = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

/**
 * Converts a character offset within a text string into a 1-indexed line number.
 */
function offsetToLine(text, offset) {
  let line = 1;
  for (let i = 0; i < offset && i < text.length; i += 1) {
    if (text[i] === '\n') line += 1;
  }
  return line;
}

/**
 * Removes CSS block comments while preserving newlines so line numbers stay accurate.
 */
function stripCssComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
}

/**
 * A tiny recursive-descent CSS rule splitter: walks braces to separate selectors from
 * declaration blocks, recurses into @media blocks (carrying their condition text down to
 * nested rules), and skips the bodies of other at-rules such as @keyframes and @font-face.
 * Returns a flat array of { selector, declText, declStart, mediaConditions, line }.
 */
function splitCssRules(text) {
  const clean = stripCssComments(text);
  const rules = [];
  const len = clean.length;
  let i = 0;

  function skipBlock() {
    let depth = 1;
    while (i < len && depth > 0) {
      if (clean[i] === '{') depth += 1;
      else if (clean[i] === '}') depth -= 1;
      i += 1;
    }
  }

  function parseBlock(mediaConditions) {
    while (i < len) {
      const selectorStart = i;
      while (i < len && clean[i] !== '{' && clean[i] !== '}') i += 1;
      if (i >= len) return;
      if (clean[i] === '}') {
        i += 1;
        return;
      }
      const selectorText = clean.slice(selectorStart, i).trim();
      i += 1;
      if (selectorText.startsWith('@media')) {
        parseBlock([...mediaConditions, selectorText]);
        continue;
      }
      if (selectorText.startsWith('@')) {
        skipBlock();
        continue;
      }
      const declStart = i;
      let depth = 1;
      while (i < len && depth > 0) {
        if (clean[i] === '{') depth += 1;
        else if (clean[i] === '}') {
          depth -= 1;
          if (depth === 0) break;
        }
        i += 1;
      }
      const declText = clean.slice(declStart, i);
      i += 1;
      if (selectorText) {
        rules.push({
          selector: selectorText,
          declText,
          declStart,
          mediaConditions,
          line: offsetToLine(clean, selectorStart),
        });
      }
    }
  }

  parseBlock([]);
  return rules;
}

/**
 * Splits a declaration block's raw text into { prop, value } pairs, lower-casing property
 * names and trimming values.
 */
function parseDeclarations(declText) {
  const decls = [];
  for (const part of declText.split(';')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;
    const prop = trimmed.slice(0, colonIdx).trim().toLowerCase();
    const value = trimmed.slice(colonIdx + 1).trim();
    if (prop) decls.push({ prop, value });
  }
  return decls;
}

/**
 * Parses a chunk of CSS text (a whole stylesheet or a <style> block) into rule objects
 * with a resolved absolute file line, given the line the chunk starts on.
 */
function parseCssChunk(text, chunkStartLine) {
  return splitCssRules(text).map((rule) => ({
    selector: rule.selector,
    declarations: parseDeclarations(rule.declText),
    mediaConditions: rule.mediaConditions,
    line: chunkStartLine + rule.line - 1,
    kind: 'block',
  }));
}

/**
 * Extracts every <style>...</style> block from HTML-like markup as CSS chunks (for pure
 * .css/.uss files the entire file is treated as a single chunk).
 */
function extractCssChunks(fileText, ext) {
  if (ext === '.css' || ext === '.uss') {
    return [{ text: fileText, startLine: 1 }];
  }
  const chunks = [];
  const styleRe = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let match;
  while ((match = styleRe.exec(fileText))) {
    const innerStart = match.index + match[0].indexOf('>') + 1;
    chunks.push({ text: match[1], startLine: offsetToLine(fileText, innerStart) });
  }
  return chunks;
}

/**
 * Extracts inline style="..." attribute values from markup, each treated as a single
 * declaration-only rule with no selector.
 */
function extractInlineStyleRules(fileText) {
  const rules = [];
  const re = /style\s*=\s*"([^"]*)"|style\s*=\s*'([^']*)'/g;
  let match;
  while ((match = re.exec(fileText))) {
    const value = match[1] !== undefined ? match[1] : match[2];
    rules.push({
      selector: '[inline style]',
      declarations: parseDeclarations(value),
      mediaConditions: [],
      line: offsetToLine(fileText, match.index),
      kind: 'inline',
    });
  }
  return rules;
}

/**
 * Collects all CSS rules (stylesheet, <style> blocks, and inline style attributes) found
 * anywhere in a file's text.
 */
function collectCssRules(fileText, ext) {
  const rules = [];
  for (const chunk of extractCssChunks(fileText, ext)) {
    rules.push(...parseCssChunk(chunk.text, chunk.startLine));
  }
  rules.push(...extractInlineStyleRules(fileText));
  return rules;
}

/**
 * Looks up a declaration's raw value within a rule by property name, case-insensitive.
 */
function getDecl(rule, prop) {
  const found = rule.declarations.find((d) => d.prop === prop);
  return found ? found.value : undefined;
}

/**
 * Returns true when a rule's position declaration is absolute or fixed.
 */
function isPositioned(rule) {
  const position = getDecl(rule, 'position');
  return position === 'absolute' || position === 'fixed';
}

/**
 * Parses a CSS length value into { number, unit }, or null when it cannot be parsed.
 */
function parseLength(value) {
  const match = String(value).trim().match(/^(-?[\d.]+)(px|rem|em|pt|vw|vh|%)?$/);
  if (!match) return null;
  return { number: parseFloat(match[1]), unit: match[2] || 'px' };
}

/**
 * Converts a font-size CSS value to pixels using a 16px root and a 1.333 pt-to-px factor;
 * returns null when the unit is not one of px/rem/em/pt.
 */
function fontSizeToPx(value) {
  const parsed = parseLength(value);
  if (!parsed) return null;
  switch (parsed.unit) {
    case 'px':
      return parsed.number;
    case 'rem':
    case 'em':
      return parsed.number * 16;
    case 'pt':
      return parsed.number * 1.333;
    default:
      return null;
  }
}

/**
 * Parses a hex, rgb(), or rgba() color string into { r, g, b, a }; returns null for
 * anything else (named colors, gradients, currentColor, and so on).
 */
function parseColor(value) {
  const v = String(value).trim().toLowerCase();
  let m = v.match(/^#([0-9a-f]{3})$/);
  if (m) {
    const [r, g, b] = m[1].split('').map((c) => parseInt(c + c, 16));
    return { r, g, b, a: 1 };
  }
  m = v.match(/^#([0-9a-f]{6})$/);
  if (m) {
    const hex = m[1];
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
      a: 1,
    };
  }
  m = v.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/);
  if (m) {
    const a = m[4] === undefined ? 1 : parseFloat(m[4]);
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a };
  }
  return null;
}

/**
 * Computes WCAG 2.x relative luminance for an sRGB color after linearizing each channel.
 */
function relativeLuminance({ r, g, b }) {
  const linearize = (channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

/**
 * Computes the WCAG contrast ratio between two colors, always dividing the lighter
 * luminance by the darker one so the result is >= 1.
 */
function contrastRatio(colorA, colorB) {
  const lumA = relativeLuminance(colorA);
  const lumB = relativeLuminance(colorB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Builds one finding object in the shape shared by every rule implementation.
 */
function makeFinding(code, severity, file, line, message, evidence) {
  return { code, severity, file, line, message, evidence };
}

/**
 * Rule ABS_DESIGN_PX for CSS/markup: flags left/top/right/bottom/margin-left/margin-top
 * declared in px >= 200 inside a rule that is also positioned absolute or fixed.
 */
function checkAbsDesignPx(rules, file) {
  const findings = [];
  const props = ['left', 'top', 'right', 'bottom', 'margin-left', 'margin-top'];
  for (const rule of rules) {
    if (!isPositioned(rule)) continue;
    for (const prop of props) {
      const value = getDecl(rule, prop);
      if (value === undefined) continue;
      const parsed = parseLength(value);
      if (parsed && parsed.unit === 'px' && parsed.number >= 200) {
        findings.push(makeFinding(
          'ABS_DESIGN_PX', 'error', file, rule.line,
          `Design-resolution coordinate "${prop}: ${value}" on a positioned element (${rule.selector})`,
          `${rule.selector} { position: absolute/fixed; ${prop}: ${value}; }`,
        ));
      }
    }
  }
  return findings;
}

/**
 * Rule FONT_TOO_SMALL for CSS/markup: flags font-size below the minimum after unit
 * conversion.
 */
function checkFontTooSmall(rules, file, minFont) {
  const findings = [];
  for (const rule of rules) {
    const value = getDecl(rule, 'font-size');
    if (value === undefined) continue;
    const px = fontSizeToPx(value);
    if (px !== null && px < minFont) {
      findings.push(makeFinding(
        'FONT_TOO_SMALL', 'warn', file, rule.line,
        `font-size ${value} (${px.toFixed(1)}px) is below the ${minFont}px minimum (${rule.selector})`,
        `${rule.selector} { font-size: ${value}; }`,
      ));
    }
  }
  return findings;
}

/**
 * Rule NO_REDUCED_MOTION: a file that declares animation or transition but never
 * references prefers-reduced-motion anywhere in its text.
 */
function checkNoReducedMotion(rules, fileText, file) {
  if (/prefers-reduced-motion/i.test(fileText)) return [];
  const offender = rules.find((rule) => rule.declarations.some((d) => d.prop === 'animation' || d.prop.startsWith('animation-') || d.prop === 'transition' || d.prop.startsWith('transition-')));
  if (!offender) return [];
  return [makeFinding(
    'NO_REDUCED_MOTION', 'warn', file, offender.line,
    'animation/transition declared without a prefers-reduced-motion media query anywhere in the file',
    `${offender.selector} declares animation/transition`,
  )];
}

/**
 * Rule NO_SAFE_AREA: a fixed/absolute element pinned to an edge (top/bottom/left/right: 0)
 * in a file that never references env(safe-area-inset...).
 */
function checkNoSafeArea(rules, fileText, file) {
  if (/env\(safe-area-inset/i.test(fileText)) return [];
  const findings = [];
  const edgeProps = ['top', 'bottom', 'left', 'right'];
  for (const rule of rules) {
    if (!isPositioned(rule)) continue;
    for (const prop of edgeProps) {
      const value = getDecl(rule, prop);
      if (value === '0' || value === '0px') {
        findings.push(makeFinding(
          'NO_SAFE_AREA', 'warn', file, rule.line,
          `Edge-pinned element (${prop}: ${value}) with no env(safe-area-inset-*) handling in the file (${rule.selector})`,
          `${rule.selector} { position: absolute/fixed; ${prop}: ${value}; }`,
        ));
        break;
      }
    }
  }
  return findings;
}

/**
 * Rule NO_FOCUS_STYLE for CSS/markup: interactive markup exists but no :focus or
 * :focus-visible selector appears anywhere in the file's CSS.
 */
function checkNoFocusStyle(rules, fileText, file) {
  const hasInteractive = /<button|role\s*=\s*["']button["']|<a\s+[^>]*href|tabindex/i.test(fileText);
  if (!hasInteractive) return [];
  const hasFocusSelector = rules.some((rule) => /:focus-visible|:focus\b/.test(rule.selector));
  if (hasFocusSelector) return [];
  return [makeFinding(
    'NO_FOCUS_STYLE', 'warn', file, 1,
    'Interactive elements (button/role=button/anchor href/tabindex) found with no :focus or :focus-visible style in the file',
    'no :focus or :focus-visible selector present',
  )];
}

/**
 * Rule HUD_COVERAGE_OVER_BUDGET: sums estimated viewport coverage (width% * height% / 100)
 * across persistent (non-modal-like) fixed/absolute rules that declare both a width and a
 * height in vw/vh/% units, and flags the total when it exceeds the budget.
 */
function checkHudCoverageBudget(rules, file, budgetPercent) {
  let total = 0;
  const contributors = [];
  let lastLine = null;
  for (const rule of rules) {
    if (!isPositioned(rule)) continue;
    const selectorLower = rule.selector.toLowerCase();
    if (EXCLUDE_SELECTOR_TERMS_6.some((term) => selectorLower.includes(term))) continue;
    const widthValue = getDecl(rule, 'width');
    const heightValue = getDecl(rule, 'height');
    if (widthValue === undefined || heightValue === undefined) continue;
    const widthParsed = parseLength(widthValue);
    const heightParsed = parseLength(heightValue);
    if (!widthParsed || !heightParsed) continue;
    if (!['vw', 'vh', '%'].includes(widthParsed.unit) || !['vw', 'vh', '%'].includes(heightParsed.unit)) continue;
    total += (widthParsed.number * heightParsed.number) / 100;
    contributors.push(`${rule.selector} (${widthValue} x ${heightValue})`);
    lastLine = rule.line;
  }
  if (total > budgetPercent) {
    return [makeFinding(
      'HUD_COVERAGE_OVER_BUDGET', 'error', file, lastLine || 1,
      `Estimated persistent HUD viewport coverage is ${total.toFixed(1)}%, over the ${budgetPercent}% budget`,
      contributors.join('; '),
    )];
  }
  return [];
}

/**
 * Rule CENTER_OVERLAY_PERSISTENT: a persistent (non-modal-like), always-visible fixed or
 * absolute rule centered via left/top 50% (or inset 50%) with a -50% translate transform.
 */
function checkCenterOverlayPersistent(rules, file) {
  const findings = [];
  for (const rule of rules) {
    if (!isPositioned(rule)) continue;
    const selectorLower = rule.selector.toLowerCase();
    if (EXCLUDE_SELECTOR_TERMS_7.some((term) => selectorLower.includes(term))) continue;
    const left = getDecl(rule, 'left');
    const top = getDecl(rule, 'top');
    const inset = getDecl(rule, 'inset');
    const centered = (left === '50%' && top === '50%') || inset === '50%';
    if (!centered) continue;
    const transform = getDecl(rule, 'transform');
    if (!transform || !transform.includes('translate(-50%')) continue;
    const display = getDecl(rule, 'display');
    const opacity = getDecl(rule, 'opacity');
    const visibility = getDecl(rule, 'visibility');
    if (display === 'none' || opacity === '0' || visibility === 'hidden') continue;
    findings.push(makeFinding(
      'CENTER_OVERLAY_PERSISTENT', 'warn', file, rule.line,
      `Persistent centered overlay with no hidden-by-default state (${rule.selector})`,
      `${rule.selector} { left: 50%; top: 50%; transform: ${transform}; }`,
    ));
  }
  return findings;
}

/**
 * Rule LOW_CONTRAST: a rule declaring both a text color and a background color where the
 * computed WCAG contrast ratio falls below 4.5 (or 3.0 for large/bold text).
 */
function checkLowContrast(rules, file) {
  const findings = [];
  for (const rule of rules) {
    const colorValue = getDecl(rule, 'color');
    const backgroundValue = getDecl(rule, 'background-color') || getDecl(rule, 'background');
    if (colorValue === undefined || backgroundValue === undefined) continue;
    const color = parseColor(colorValue);
    const background = parseColor(backgroundValue);
    if (!color || !background) continue;
    if (color.a !== 1 || background.a !== 1) continue;
    const ratio = contrastRatio(color, background);
    const fontSizeValue = getDecl(rule, 'font-size');
    const fontSizePx = fontSizeValue !== undefined ? fontSizeToPx(fontSizeValue) : null;
    const fontWeightValue = getDecl(rule, 'font-weight');
    const fontWeight = fontWeightValue === 'bold' ? 700 : parseInt(fontWeightValue, 10) || 0;
    const isLarge = (fontSizePx !== null && fontSizePx >= 24) || (fontWeight >= 700 && fontSizePx !== null && fontSizePx >= 18.66);
    const threshold = isLarge ? 3.0 : 4.5;
    if (ratio < threshold) {
      findings.push(makeFinding(
        'LOW_CONTRAST', 'warn', file, rule.line,
        `Contrast ratio ${ratio.toFixed(2)}:1 is below the ${threshold}:1 threshold (${rule.selector})`,
        `${rule.selector} { color: ${colorValue}; background: ${backgroundValue}; }`,
      ));
    }
  }
  return findings;
}

/**
 * Rule TOUCH_TARGET_SMALL: a button-like rule declaring a width/height (or min-width/
 * min-height) under 44px, only evaluated when the file signals a touch context via a
 * device-width viewport meta tag or a pointer: coarse media query.
 */
function checkTouchTargetSmall(rules, fileText, file) {
  const hasViewportMeta = /<meta[^>]*name\s*=\s*["']viewport["'][^>]*content\s*=\s*["'][^"']*width=device-width/i.test(fileText);
  const hasCoarsePointer = /@media[^{]*pointer\s*:\s*coarse/i.test(fileText);
  if (!hasViewportMeta && !hasCoarsePointer) return [];
  const findings = [];
  const props = ['width', 'height', 'min-width', 'min-height'];
  for (const rule of rules) {
    const selectorLower = rule.selector.toLowerCase();
    const isButtonLike = selectorLower.includes('button') || selectorLower.includes('.btn') || selectorLower.includes('[role=button]');
    if (!isButtonLike) continue;
    for (const prop of props) {
      const value = getDecl(rule, prop);
      if (value === undefined) continue;
      const parsed = parseLength(value);
      if (parsed && parsed.unit === 'px' && parsed.number < 44) {
        findings.push(makeFinding(
          'TOUCH_TARGET_SMALL', 'warn', file, rule.line,
          `Touch target ${prop}: ${value} is below the 44px minimum (${rule.selector})`,
          `${rule.selector} { ${prop}: ${value}; }`,
        ));
        break;
      }
    }
  }
  return findings;
}

/**
 * Rule POINTER_LOCK_UNGATED: requestPointerLock is called somewhere in the file but
 * exitPointerLock never is.
 */
function checkPointerLockUngated(fileText, file) {
  const lockIdx = fileText.indexOf('requestPointerLock');
  if (lockIdx === -1) return [];
  if (fileText.includes('exitPointerLock')) return [];
  return [makeFinding(
    'POINTER_LOCK_UNGATED', 'warn', file, offsetToLine(fileText, lockIdx),
    'requestPointerLock is called with no matching exitPointerLock anywhere in the file',
    'requestPointerLock(...) without exitPointerLock(...)',
  )];
}

/**
 * Finds the textual span of the function enclosing a given index by scanning backward for
 * the nearest preceding "function" keyword or "=>" arrow, then forward to the matching
 * closing brace. This is a heuristic textual approximation, not a real parser.
 */
function findEnclosingFunctionSpan(text, atIndex) {
  const tokenRe = /function\b|=>/g;
  let lastIndex = -1;
  let match;
  while ((match = tokenRe.exec(text))) {
    if (match.index >= atIndex) break;
    lastIndex = match.index;
  }
  if (lastIndex === -1) return null;
  const braceStart = text.indexOf('{', lastIndex);
  if (braceStart === -1 || braceStart > atIndex + 5000) return null;
  let depth = 0;
  let i = braceStart;
  for (; i < text.length; i += 1) {
    if (text[i] === '{') depth += 1;
    else if (text[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        i += 1;
        break;
      }
    }
  }
  return { start: braceStart, end: i };
}

/**
 * Rule HUD_POLLING: a requestAnimationFrame loop whose enclosing function body assigns to
 * .textContent or .innerHTML at least 3 times, suggesting DOM writes on every frame instead
 * of on state-change events.
 */
function checkHudPolling(fileText, file) {
  const findings = [];
  const seenSpans = new Set();
  const rafRe = /requestAnimationFrame/g;
  let match;
  while ((match = rafRe.exec(fileText))) {
    const span = findEnclosingFunctionSpan(fileText, match.index);
    if (!span) continue;
    const key = `${span.start}-${span.end}`;
    if (seenSpans.has(key)) continue;
    seenSpans.add(key);
    const body = fileText.slice(span.start, span.end);
    const writeMatches = body.match(/\.(textContent|innerHTML)\s*=(?!=)/g) || [];
    if (writeMatches.length >= 3) {
      findings.push(makeFinding(
        'HUD_POLLING', 'warn', file, offsetToLine(fileText, span.start),
        `requestAnimationFrame loop writes .textContent/.innerHTML ${writeMatches.length} times per frame instead of on state-change events`,
        `${writeMatches.length} DOM text writes inside the rAF-enclosing function`,
      ));
    }
  }
  return findings;
}

/**
 * Replaces every regex match with spaces, keeping newlines so offsets and lines stay valid.
 */
function blankMatches(text, re) {
  return text.replace(re, (m) => m.replace(/[^\n]/g, ' '));
}

/**
 * Blanks HTML comments and the bodies of <script> and <style> elements so a tag scan only
 * sees markup.
 */
function markupOnly(fileText) {
  let text = blankMatches(fileText, /<!--[\s\S]*?-->/g);
  text = text.replace(/(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2>)/gi, (m, open, tag, body, close) => open + body.replace(/[^\n]/g, ' ') + close);
  return text;
}

/**
 * Parses a tag's attribute text into a Map of lower-cased name to unquoted value ('' for
 * bare attributes).
 */
function parseAttributes(attrText) {
  const attrs = new Map();
  const re = /([^\s=/>"']+)(?:\s*=\s*("([^"]*)"|'([^']*)'|[^\s>]+))?/g;
  let match;
  while ((match = re.exec(attrText))) {
    const value = match[3] ?? match[4] ?? match[2] ?? '';
    attrs.set(match[1].toLowerCase(), value);
  }
  return attrs;
}

/**
 * Removes JavaScript block and line comments (a textual approximation that leaves "//"
 * inside URLs such as "https://" untouched).
 */
function stripJsComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1');
}

/**
 * Escapes a string for literal use inside a RegExp.
 */
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Returns true when script text names an id or class: either as an exact quoted string
 * ('close') or inside a quoted selector string ('.panel .close', "#jump").
 */
function scriptReferencesName(scriptText, name, sigil) {
  const n = escapeRegExp(name);
  const exact = new RegExp(`(['"\`])${n}\\1`);
  const selector = new RegExp(`['"\`][^'"\`\\n]*${escapeRegExp(sigil)}${n}(?![\\w-])[^'"\`\\n]*['"\`]`);
  return exact.test(scriptText) || selector.test(scriptText);
}

/**
 * Returns true when script text names a data-* attribute through a selector, a quoted
 * attribute name, or the camel-cased dataset property.
 */
function scriptReferencesDataAttr(scriptText, attrName) {
  const camel = attrName.slice(5).replace(/-([a-z])/g, (m, c) => c.toUpperCase());
  return scriptText.includes(attrName) || new RegExp(`dataset\\.${escapeRegExp(camel)}(?![\\w$])`).test(scriptText);
}

/**
 * Collects the inline <script> bodies (those without src) of a page, ignoring scripts
 * inside HTML comments.
 */
function inlineScripts(fileText) {
  const scripts = [];
  const markup = blankMatches(fileText, /<!--[\s\S]*?-->/g);
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(markup))) {
    if (!parseAttributes(match[1]).has('src')) scripts.push(match[2]);
  }
  return scripts;
}

/**
 * Lists the script src and stylesheet href values a page references.
 */
function externalRefs(fileText) {
  const markup = blankMatches(fileText, /<!--[\s\S]*?-->/g);
  const scripts = [];
  const styles = [];
  const re = /<(script|link)\b([^>]*)>/gi;
  let match;
  while ((match = re.exec(markup))) {
    const attrs = parseAttributes(match[2]);
    if (match[1].toLowerCase() === 'script' && attrs.has('src')) {
      scripts.push(attrs.get('src'));
    } else if (match[1].toLowerCase() === 'link' && /\bstylesheet\b/i.test(attrs.get('rel') || '') && attrs.has('href')) {
      styles.push(attrs.get('href'));
    }
  }
  return { scripts, styles };
}

/**
 * Builds the linked context for a page from its own text only: inline scripts, no linked
 * stylesheets, and completeness flags that are false whenever the page references
 * external files. Used when no resolved context is supplied.
 */
function localLinkedContext(fileText) {
  const refs = externalRefs(fileText);
  return {
    scripts: inlineScripts(fileText),
    styles: [],
    scriptsComplete: refs.scripts.length === 0,
    stylesComplete: refs.styles.length === 0,
  };
}

/**
 * Resolves a reference relative to a base file, returning null for remote, protocol-relative,
 * data:, or root-relative references whose target cannot be located from the file system.
 */
function resolveRelativeRef(ref, baseFile) {
  if (/^([a-z][a-z0-9+.-]*:|\/)/i.test(ref)) return null;
  const clean = ref.split(/[?#]/)[0];
  if (!clean) return null;
  return resolve(dirname(baseFile), clean);
}

/**
 * Reads a UTF-8 file only when its resolved real path stays inside rootRealPath (when provided)
 * and its size does not exceed MAX_FILE_BYTES. Returns null on escape, oversize, or I/O error.
 */
async function readBoundedFile(filePath, rootRealPath) {
  try {
    const targetReal = await realpath(filePath);
    if (rootRealPath) {
      const rel = relative(rootRealPath, targetReal);
      if (rel.startsWith('..') || isAbsolute(rel)) return null;
    }
    const st = await stat(targetReal);
    if (!st.isFile() || st.size > MAX_FILE_BYTES) return null;
    return await readFile(targetReal, 'utf8');
  } catch {
    return null;
  }
}

/**
 * Reads a script and, recursively up to MAX_IMPORT_DEPTH, the relative modules it imports.
 * Returns false when any relative target is missing or outside rootRealPath; bare package
 * imports are ignored.
 */
async function readScriptTree(path, depth, seen, texts, rootRealPath) {
  if (seen.has(path)) return true;
  seen.add(path);
  const text = await readBoundedFile(path, rootRealPath);
  if (text === null) return false;
  texts.push(text);
  if (depth >= MAX_IMPORT_DEPTH) return true;
  let complete = true;
  for (const match of text.matchAll(RELATIVE_IMPORT_RE)) {
    const target = resolve(dirname(path), match[1]);
    if (!(await readScriptTree(target, depth + 1, seen, texts, rootRealPath))) complete = false;
  }
  return complete;
}

/**
 * Resolves the scripts and stylesheets a page links with relative paths into a context
 * { scripts, styles, scriptsComplete, stylesComplete }. Inline scripts are included; a
 * reference that cannot be read or escapes auditRoot marks the matching side incomplete.
 */
async function resolveLinkedContext(fileText, file, auditRoot) {
  const rootCandidate = auditRoot ? resolve(auditRoot) : dirname(resolve(file));
  const rootRealPath = await realpath(rootCandidate).catch(() => rootCandidate);
  const refs = externalRefs(fileText);
  const scripts = inlineScripts(fileText);
  for (const body of scripts.slice()) {
    for (const match of body.matchAll(RELATIVE_IMPORT_RE)) refs.scripts.push(match[1]);
  }
  let scriptsComplete = true;
  const seen = new Set();
  for (const ref of refs.scripts) {
    const path = resolveRelativeRef(ref, file);
    if (!path || !(await readScriptTree(path, 1, seen, scripts, rootRealPath))) scriptsComplete = false;
  }
  const styles = [];
  let stylesComplete = true;
  for (const ref of refs.styles) {
    const path = resolveRelativeRef(ref, file);
    if (!path) {
      stylesComplete = false;
      continue;
    }
    const text = await readBoundedFile(path, rootRealPath);
    if (text === null) {
      stylesComplete = false;
    } else {
      styles.push(text);
    }
  }
  return { scripts, styles, scriptsComplete, stylesComplete };
}

/**
 * Returns true when script text targets every button on the page: a selector call
 * (querySelector, querySelectorAll, closest, matches, getElementsByTagName) whose selector
 * list has an unqualified last compound "button" or "[role=button]", or a tagName/nodeName
 * comparison with "BUTTON". Qualified selectors such as "button.resume" do not count.
 */
function scriptDelegatesAllButtons(scriptText) {
  if (/\.(tagName|nodeName)\s*===?\s*['"`]button['"`]/i.test(scriptText)) return true;
  for (const match of scriptText.matchAll(SELECTOR_CALL_RE)) {
    for (const part of match[2].split(',')) {
      const compounds = part.trim().split(/\s*[>+~]\s*|\s+/).filter(Boolean);
      const last = (compounds[compounds.length - 1] || '').replace(/:[\w-]+(\([^)]*\))?/g, '').toLowerCase();
      if (last === 'button' || /^\[role=["']?button["']?\]$/.test(last)) return true;
    }
  }
  return false;
}

/**
 * Returns [start, end) offset ranges of <form> elements in markup.
 */
function formRanges(markup) {
  const ranges = [];
  const re = /<form\b[^>]*>([\s\S]*?)<\/form>/gi;
  let match;
  while ((match = re.exec(markup))) ranges.push([match.index, match.index + match[0].length]);
  return ranges;
}

/**
 * Rule UNVERIFIED_CONTROL (.html/.htm): a <button>, an <a> without href, or a role="button"
 * element with no action the audit can verify. A control counts as wired when it has a
 * native action (href, a submit/reset/default-type button inside a form or with a form attribute, popovertarget,
 * commandfor, formaction), an activation handler or framework binding attribute, a
 * selector call in the page's scripts that targets every button, or when its id, a class, or a data-*
 * attribute is named in those scripts. CSS is not evidence of behavior. Disabled controls
 * are skipped, and the rule is skipped when the page links a script it cannot read.
 */
function checkUnverifiedControl(fileText, file, linked) {
  if (!linked.scriptsComplete) return [];
  const scriptText = stripJsComments(linked.scripts.join('\n'));
  const buttonDelegation = scriptDelegatesAllButtons(scriptText);
  const markup = markupOnly(fileText);
  const forms = formRanges(markup);
  const findings = [];
  const tagRe = /<([a-z][\w-]*)\b([^<>]*)>/gi;
  let match;
  while ((match = tagRe.exec(markup))) {
    const tag = match[1].toLowerCase();
    const attrs = parseAttributes(match[2]);
    const isRoleButton = (attrs.get('role') || '').toLowerCase() === 'button';
    if (tag !== 'button' && tag !== 'a' && !isRoleButton) continue;
    if (tag === 'a' && attrs.has('href')) continue;
    if (attrs.has('disabled')) continue;
    if (tag === 'button') {
      const type = (attrs.get('type') || '').toLowerCase();
      const inForm = forms.some(([start, end]) => match.index > start && match.index < end);
      const hasForm = inForm || attrs.has('form');
      if (hasForm && (type === 'submit' || type === 'reset' || type === '')) continue;
    }
    const names = [...attrs.keys()];
    if (names.some((name) => ACTIVATION_ATTRS.has(name) || FRAMEWORK_ACTION_ATTR_RE.test(name))) continue;
    if ((tag === 'button' || isRoleButton) && buttonDelegation) continue;
    const id = attrs.get('id');
    if (id && scriptReferencesName(scriptText, id, '#')) continue;
    const classes = (attrs.get('class') || '').split(/\s+/).filter(Boolean);
    if (classes.some((cls) => scriptReferencesName(scriptText, cls, '.'))) continue;
    if (names.some((name) => name.startsWith('data-') && scriptReferencesDataAttr(scriptText, name))) continue;
    const label = `<${tag}${id ? ` id="${id}"` : ''}${classes.length ? ` class="${classes.join(' ')}"` : ''}>`;
    findings.push(makeFinding(
      'UNVERIFIED_CONTROL', 'warn', file, offsetToLine(fileText, match.index),
      `${label} has no action the audit can verify: no href or submit role, no activation handler attribute, and its id, classes, and data attributes are not named in the page's scripts`,
      match[0].trim(),
    ));
  }
  return findings;
}

/**
 * Returns true when the last compound of a selector can match an <img> with the given id
 * and classes: its type is img or * (or absent), and every .class and #id it requires is
 * present. Pseudo-classes and attribute selectors are ignored.
 */
function compoundMatchesImg(selector, id, classes) {
  const parts = selector.trim().split(/\s*[>+~]\s*|\s+/).filter(Boolean);
  if (parts.length === 0) return false;
  const compound = parts[parts.length - 1].replace(/::?[\w-]+(\([^)]*\))?/g, '').replace(/\[[^\]]*\]/g, '');
  const typeMatch = compound.match(/^([a-z][\w-]*|\*)/i);
  if (typeMatch && !['img', '*'].includes(typeMatch[1].toLowerCase())) return false;
  const requiredClasses = [...compound.matchAll(/\.([\w-]+)/g)].map((m) => m[1]);
  const requiredIds = [...compound.matchAll(/#([\w-]+)/g)].map((m) => m[1]);
  if (!typeMatch && requiredClasses.length === 0 && requiredIds.length === 0) return false;
  return requiredClasses.every((cls) => classes.includes(cls)) && requiredIds.every((rid) => rid === id);
}

/**
 * Returns true when a declaration list sets a display-size property to a constraining value.
 */
function hasSizeConstraint(declarations) {
  return declarations.some((d) => SIZE_PROPS.has(d.prop) && !NON_CONSTRAINING_VALUES.has(d.value.toLowerCase()));
}

/**
 * Rule IMG_UNCONSTRAINED (.html/.htm): an <img> with no display-size constraint the audit
 * can find: no width/height attribute, no size property in its inline style, no size
 * utility class (other than -auto and -none), and no rule in the page's styles or linked stylesheets whose selector can
 * match it (img, *, its classes, or its id as the last compound) and sets a size property.
 * Media conditions are not evaluated. Skipped when the page links a stylesheet it cannot
 * read.
 */
function checkImgUnconstrained(fileText, file, rules, linked) {
  if (!linked.stylesComplete) return [];
  const allRules = [
    ...rules.filter((rule) => rule.kind === 'block'),
    ...linked.styles.flatMap((text) => parseCssChunk(text, 1)),
  ];
  const markup = markupOnly(fileText);
  const findings = [];
  const re = /<img\b([^<>]*)>/gi;
  let match;
  while ((match = re.exec(markup))) {
    const attrs = parseAttributes(match[1]);
    if (attrs.has('width') || attrs.has('height')) continue;
    if (attrs.has('style') && hasSizeConstraint(parseDeclarations(attrs.get('style')))) continue;
    const id = attrs.get('id') || '';
    const classes = (attrs.get('class') || '').split(/\s+/).filter(Boolean);
    if (classes.some((cls) => SIZE_UTILITY_CLASS_RE.test(cls))) continue;
    const constrained = allRules.some((rule) => hasSizeConstraint(rule.declarations)
      && rule.selector.split(',').some((sel) => compoundMatchesImg(sel, id, classes)));
    if (constrained) continue;
    findings.push(makeFinding(
      'IMG_UNCONSTRAINED', 'warn', file, offsetToLine(fileText, match.index),
      `<img${attrs.has('src') ? ` src="${attrs.get('src')}"` : ''}> has no display-size constraint the audit can find (width/height attribute, inline size, or a matching CSS size rule), so it renders at its intrinsic size`,
      match[0].trim(),
    ));
  }
  return findings;
}

/**
 * Parses a Godot .tscn text file into an array of node objects: { type, name, line,
 * props: { key: { value, line } } }.
 */
function parseTscnNodes(text) {
  const lines = text.split('\n');
  const nodes = [];
  let current = null;
  for (let idx = 0; idx < lines.length; idx += 1) {
    const line = lines[idx];
    const headerMatch = line.match(/^\[node\s+(.*)\]\s*$/);
    if (headerMatch) {
      if (current) nodes.push(current);
      const attrs = {};
      const attrRe = /(\w+)="([^"]*)"/g;
      let attrMatch;
      while ((attrMatch = attrRe.exec(headerMatch[1]))) attrs[attrMatch[1]] = attrMatch[2];
      current = { type: attrs.type || '', name: attrs.name || '', line: idx + 1, props: {} };
      continue;
    }
    if (/^\[/.test(line)) {
      if (current) nodes.push(current);
      current = null;
      continue;
    }
    if (current) {
      const propMatch = line.match(/^([\w/]+)\s*=\s*(.+)$/);
      if (propMatch) {
        current.props[propMatch[1]] = { value: propMatch[2].trim(), line: idx + 1 };
      }
    }
  }
  if (current) nodes.push(current);
  return nodes;
}

const CONTROL_TYPE_RE = /^(Control|.*Container|.*Label|.*Button|.*Panel|TextureRect|ProgressBar)$/;

/**
 * Runs the Godot-specific checks (ABS_DESIGN_PX, FONT_TOO_SMALL, NO_FOCUS_STYLE) against a
 * parsed .tscn scene's nodes.
 */
function auditTscn(fileText, file, minFont) {
  const nodes = parseTscnNodes(fileText);
  const findings = [];

  for (const node of nodes) {
    if (!CONTROL_TYPE_RE.test(node.type)) continue;
    const anchorsPreset = node.props.anchors_preset;
    const anchorKeys = ['anchor_left', 'anchor_top', 'anchor_right', 'anchor_bottom'];
    const allAnchorsZero = anchorKeys.every((key) => !node.props[key] || parseFloat(node.props[key].value) === 0);
    const isDefaultAnchored = (anchorsPreset && anchorsPreset.value === '0') || allAnchorsZero;
    if (!isDefaultAnchored) continue;
    for (const offsetKey of ['offset_left', 'offset_top']) {
      const offsetProp = node.props[offsetKey];
      if (offsetProp && parseFloat(offsetProp.value) >= 200) {
        findings.push(makeFinding(
          'ABS_DESIGN_PX', 'error', file, offsetProp.line,
          `Design-resolution coordinate "${offsetKey} = ${offsetProp.value}" on default-anchored Control node "${node.name}"`,
          `[node name="${node.name}" type="${node.type}"] ${offsetKey} = ${offsetProp.value}`,
        ));
      }
    }
  }

  for (const node of nodes) {
    for (const [key, prop] of Object.entries(node.props)) {
      if (key.endsWith('font_size')) {
        const size = parseFloat(prop.value);
        if (!Number.isNaN(size) && size < minFont) {
          findings.push(makeFinding(
            'FONT_TOO_SMALL', 'warn', file, prop.line,
            `${key} = ${prop.value} is below the ${minFont}px minimum on node "${node.name}"`,
            `[node name="${node.name}" type="${node.type}"] ${key} = ${prop.value}`,
          ));
        }
      }
    }
  }

  for (const node of nodes) {
    if (node.type === 'Button' && node.props.focus_mode && node.props.focus_mode.value === '0') {
      findings.push(makeFinding(
        'NO_FOCUS_STYLE', 'warn', file, node.props.focus_mode.line,
        `Button node "${node.name}" has focus_mode = 0 (no keyboard/gamepad focus)`,
        `[node name="${node.name}" type="Button"] focus_mode = 0`,
      ));
    }
  }

  return findings;
}

/**
 * Runs every applicable rule against one file's text and returns its findings. linked is
 * the page's resolved script and stylesheet context (see resolveLinkedContext); when it is
 * omitted only the file's own text is used.
 */
function auditFile(fileText, file, ext, budgetPercent, minFont, linked) {
  if (ext === '.tscn') {
    return auditTscn(fileText, file, minFont);
  }

  const rules = collectCssRules(fileText, ext);
  const findings = [];
  findings.push(...checkAbsDesignPx(rules, file));
  findings.push(...checkFontTooSmall(rules, file, minFont));
  findings.push(...checkNoReducedMotion(rules, fileText, file));
  findings.push(...checkNoSafeArea(rules, fileText, file));
  findings.push(...checkNoFocusStyle(rules, fileText, file));
  findings.push(...checkHudCoverageBudget(rules, file, budgetPercent));
  findings.push(...checkCenterOverlayPersistent(rules, file));
  findings.push(...checkLowContrast(rules, file));
  findings.push(...checkTouchTargetSmall(rules, fileText, file));
  findings.push(...checkPointerLockUngated(fileText, file));
  findings.push(...checkHudPolling(fileText, file));
  if (HTML_EXTENSIONS.has(ext)) {
    const context = linked || localLinkedContext(fileText);
    findings.push(...checkUnverifiedControl(fileText, file, context));
    findings.push(...checkImgUnconstrained(fileText, file, rules, context));
  }
  return findings;
}

/**
 * Recursively collects every scannable file path (matching SCAN_EXTENSIONS, skipping
 * node_modules and .git) under a file or directory input path.
 */
async function collectFiles(inputPath) {
  const stats = await stat(inputPath);
  if (stats.isFile()) {
    return SCAN_EXTENSIONS.has(extname(inputPath).toLowerCase()) ? [inputPath] : [];
  }
  const results = [];
  async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(entry.name)) continue;
        await walk(full);
      } else if (entry.isFile() && SCAN_EXTENSIONS.has(extname(entry.name).toLowerCase())) {
        results.push(full);
      }
    }
  }
  await walk(inputPath);
  return results;
}

/**
 * Parses argv into scan targets, output mode, budget, and minimum font size, throwing
 * UsageError on unknown flags or missing option values.
 */
function parseArgs(argv) {
  const targets = [];
  let json      = false;
  let budget    = 25;
  let minFont   = 12;
  let showHelp  = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      showHelp = true;
    } else if (arg === '--json') {
      json = true;
    } else if (arg === '--budget') {
      const value = argv[i + 1];
      if (value === undefined || Number.isNaN(Number(value))) {
        throw new UsageError('--budget requires a numeric value');
      }
      budget = Number(value);
      i += 1;
    } else if (arg === '--min-font') {
      const value = argv[i + 1];
      if (value === undefined || Number.isNaN(Number(value))) {
        throw new UsageError('--min-font requires a numeric value');
      }
      minFont = Number(value);
      i += 1;
    } else if (arg.startsWith('--')) {
      throw new UsageError(`Unknown flag: ${arg}`);
    } else {
      targets.push(arg);
    }
  }

  return { targets, json, budget, minFont, showHelp };
}

/**
 * Renders the audit result as a plain-text report with minimal-separator markdown tables.
 */
function formatText(result) {
  const lines = [];
  lines.push(`UI audit: ${result.scanned} file(s) scanned, HUD budget ${result.budgetPercent}%`);
  lines.push('');
  if (result.findings.length === 0) {
    lines.push('No findings.');
    return lines.join('\n');
  }
  lines.push('severity|code|file|line|message');
  lines.push('-|-|-|-|-');
  for (const finding of result.findings) {
    lines.push(`${finding.severity}|${finding.code}|${finding.file}|${finding.line}|${finding.message}`);
  }
  lines.push('');
  lines.push('Summary');
  lines.push('code|count');
  lines.push('-|-');
  for (const [code, count] of Object.entries(result.summary)) {
    lines.push(`${code}|${count}`);
  }
  return lines.join('\n');
}

/**
 * Entry point: parses argv, scans every target, prints the report, and returns the exit
 * code (0 = no findings, 1 = findings present, 2 = usage error).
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

  if (parsed.showHelp || parsed.targets.length === 0) {
    process.stdout.write(USAGE);
    return parsed.showHelp || parsed.targets.length === 0 ? 0 : 2;
  }

  const fileRoots = new Map();
  for (const target of parsed.targets) {
    const targetStat = await stat(target);
    const auditRoot = targetStat.isDirectory() ? resolve(target) : dirname(resolve(target));
    for (const file of await collectFiles(target)) {
      if (!fileRoots.has(file)) fileRoots.set(file, auditRoot);
    }
  }

  const uniqueFiles = [...fileRoots.keys()];
  const findings = [];
  for (const file of uniqueFiles) {
    const fileText = await readBoundedFile(file, fileRoots.get(file));
    if (fileText === null) continue;
    const ext = extname(file).toLowerCase();
    const linked = HTML_EXTENSIONS.has(ext) ? await resolveLinkedContext(fileText, file, fileRoots.get(file)) : undefined;
    findings.push(...auditFile(fileText, file, ext, parsed.budget, parsed.minFont, linked));
  }

  const summary = {};
  for (const finding of findings) {
    summary[finding.code] = (summary[finding.code] || 0) + 1;
  }

  const result = {
    scanned: uniqueFiles.length,
    budgetPercent: parsed.budget,
    findings,
    summary,
  };

  if (parsed.json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  } else {
    process.stdout.write(`${formatText(result)}\n`);
  }

  return findings.length > 0 ? 1 : 0;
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

export {
  main,
  parseArgs,
  auditFile,
  resolveLinkedContext,
  collectFiles,
  contrastRatio,
  parseColor,
  fontSizeToPx,
  parseLength,
  parseTscnNodes,
  UsageError,
};
