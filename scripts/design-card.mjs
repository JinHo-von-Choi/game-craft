/**
 * Generates a game design document scaffold at one of three sizes: a design card
 * for a small, evidence-driven change, a one-page design doc in the Stone Librande
 * style, or a full GDD outline. Values come from CLI flags or a --from spec.json
 * file; anything not supplied renders as an angle-bracket fill-in prompt so the
 * output is always a complete, valid markdown document.
 * Author: Choi Jinho
 * Created: 2026-09-11
 */

import fs from 'node:fs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname }                                from 'node:path';
import { fileURLToPath }                          from 'node:url';

/**
 * Typed error for invalid CLI usage: missing required arguments, unknown flags,
 * or malformed values. Callers exit with status 2 and print the message to stderr.
 */
export class UsageError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UsageError';
  }
}

const VALID_SIZES = ['card', 'onepage', 'full'];
const VALID_LANGS = ['ko', 'en'];

const GENRE_HINTS = {
  roguelike: {
    en: [
      'What is the target run length, and how many runs until a player sees most content?',
      "What percentage of a run's power comes from meta-progression versus in-run choices?",
      'Is the run seed deterministic and shareable for community runs or challenges?',
    ],
    ko: [
      '목표 런 길이는 얼마이며, 콘텐츠 대부분을 보려면 몇 번의 런이 필요한가?',
      '런의 파워 중 메타 진행과 런 내 선택의 비율은 어느 정도인가?',
      '런 시드는 결정적이고 공유 가능한가, 커뮤니티 챌린지에 쓸 수 있는가?',
    ],
  },
  rpg: {
    en: [
      'How is character build variety measured (viable builds, respec cost)?',
      'What is the pacing of stat and gear power growth relative to content difficulty?',
      'How are side content and main story paced against each other?',
    ],
    ko: [
      '캐릭터 빌드 다양성을 어떻게 측정하는가(유효 빌드 수, 리스펙 비용)?',
      '스탯과 장비 파워 성장 속도가 콘텐츠 난이도와 어떻게 맞물리는가?',
      '사이드 콘텐츠와 메인 스토리의 페이싱은 어떻게 배분되는가?',
    ],
  },
  platformer: {
    en: [
      'What is the input buffer and coyote time window, in frames?',
      'How is level difficulty communicated before a player attempts a section?',
      'What is the death to retry loop time in seconds?',
    ],
    ko: [
      '입력 버퍼와 코요테 타임 윈도우는 몇 프레임인가?',
      '플레이어가 구간을 시도하기 전에 난이도를 어떻게 전달하는가?',
      '사망에서 재시도까지 루프 시간은 몇 초인가?',
    ],
  },
  puzzle: {
    en: [
      'What is the hint or undo policy, and does it affect solve satisfaction?',
      'How many distinct mechanics are introduced, and what is the teaching cadence?',
      'What signals tell a player they are close to a solution versus stuck?',
    ],
    ko: [
      '힌트 또는 되돌리기 정책은 무엇이며, 풀이 만족감에 어떤 영향을 주는가?',
      '몇 개의 고유 메카닉이 도입되며, 학습 속도는 어떠한가?',
      '플레이어가 정답에 가까운지 막혔는지 알려주는 신호는 무엇인가?',
    ],
  },
  fps: {
    en: [
      'What is the time to kill, and does it favor accuracy or positioning?',
      'How is recoil or spread communicated to the player?',
      'What is the respawn to engagement loop time?',
    ],
    ko: [
      '킬 타임(TTK)은 얼마이며 정확도와 포지셔닝 중 무엇을 우대하는가?',
      '반동이나 탄퍼짐을 플레이어에게 어떻게 전달하는가?',
      '리스폰에서 교전까지 루프 시간은 어느 정도인가?',
    ],
  },
  card: {
    en: [
      'What is the deck size and card pool at launch, and how does it affect variance?',
      'How is the mana or resource curve balanced across the average game length?',
      'What is the mulligan or opening hand policy?',
    ],
    ko: [
      '출시 시점 덱 크기와 카드 풀은 얼마이며 변동성에 어떤 영향을 주는가?',
      '마나 또는 자원 커브가 평균 게임 길이에 맞춰 어떻게 균형을 이루는가?',
      '멀리건 또는 시작 패 정책은 무엇인가?',
    ],
  },
  'tower-defense': {
    en: [
      'What is the wave pacing curve, and where do difficulty spikes occur?',
      'How many viable tower or unit combinations exist at each stage?',
      'What is the economy balance between income and unit cost over time?',
    ],
    ko: [
      '웨이브 페이싱 커브는 어떠하며 난이도 스파이크는 어디서 발생하는가?',
      '각 단계에서 유효한 타워/유닛 조합은 몇 가지인가?',
      '시간에 따른 수입과 유닛 비용 사이 경제 균형은 어떠한가?',
    ],
  },
  survival: {
    en: [
      'What are the core survival stats, and how fast do they decay relative to session length?',
      'What is the risk versus reward curve for venturing further from a safe base?',
      'How does the game communicate imminent threats before they become lethal?',
    ],
    ko: [
      '핵심 생존 스탯은 무엇이며 플레이 세션 길이 대비 얼마나 빨리 감소하는가?',
      '안전 기지에서 멀어질수록 위험과 보상 곡선은 어떻게 변하는가?',
      '치명적인 위협이 되기 전에 게임이 위험을 어떻게 미리 알리는가?',
    ],
  },
  'visual-novel': {
    en: [
      'How many branching choice points exist, and how do they converge back into the main path?',
      'What is the pacing of text density per scene relative to reading speed?',
      'How are character relationship values tracked and surfaced to the player?',
    ],
    ko: [
      '분기 선택 지점은 몇 개이며 어떻게 다시 본 줄기로 수렴하는가?',
      '장면당 텍스트 밀도는 평균 독해 속도 대비 어떠한 페이싱인가?',
      '캐릭터 호감도 수치는 어떻게 추적되고 플레이어에게 노출되는가?',
    ],
  },
  idle: {
    en: [
      'What is the offline progress formula, and how does it compare to active play efficiency?',
      'How many prestige or reset layers exist, and what is the payoff curve for each?',
      'What is the minimum session length that feels rewarding?',
    ],
    ko: [
      '오프라인 진행 공식은 무엇이며 액티브 플레이 효율과 어떻게 비교되는가?',
      '환생 또는 리셋 레이어는 몇 단계이며 각 단계의 보상 곡선은 어떠한가?',
      '보람을 느끼는 최소 세션 길이는 얼마인가?',
    ],
  },
  strategy: {
    en: [
      'What is the decision density per minute at early, mid, and late game?',
      'How is information asymmetry (fog of war, scouting) balanced against pacing?',
      'What counters exist for each dominant strategy, and how are they telegraphed?',
    ],
    ko: [
      '초반, 중반, 후반의 분당 의사결정 밀도는 어떠한가?',
      '정보 비대칭(전장의 안개, 정찰)이 페이싱과 어떻게 균형을 이루는가?',
      '각 지배적 전략에 대한 카운터는 무엇이며 어떻게 예고되는가?',
    ],
  },
  moba: {
    en: [
      'What is the laning phase length, and how does it transition into teamfights?',
      'How is comeback potential balanced against snowballing?',
      'What is the role diversity across the roster, and are all roles equally impactful?',
    ],
    ko: [
      '라인전 단계 길이는 얼마이며 팀파이트로 어떻게 전환되는가?',
      '역전 가능성과 스노우볼링 사이 균형은 어떠한가?',
      '로스터 전반의 역할 다양성은 어떠하며 모든 역할이 동등하게 영향력 있는가?',
    ],
  },
  'battle-royale': {
    en: [
      'What is the zone shrink pacing, and how many engagements does it force per match?',
      'What is the average match length, and how does it vary by placement?',
      'How does loot distribution balance early game power spikes?',
    ],
    ko: [
      '자기장 축소 페이싱은 어떠하며 매치당 몇 번의 교전을 강제하는가?',
      '평균 매치 길이는 얼마이며 순위에 따라 어떻게 달라지는가?',
      '루트 분배가 초반 파워 스파이크를 어떻게 조절하는가?',
    ],
  },
  rhythm: {
    en: [
      'What is the input latency tolerance, and how is it calibrated per device?',
      'How does difficulty scale across charts for the same song?',
      'What feedback (visual, audio) confirms a hit versus a miss?',
    ],
    ko: [
      '입력 지연 허용 범위는 얼마이며 기기별로 어떻게 보정하는가?',
      '같은 곡 내에서 난이도별 채보는 어떻게 스케일하는가?',
      '히트와 미스를 구분하는 피드백(시각, 청각)은 무엇인가?',
    ],
  },
  metroidvania: {
    en: [
      'What is the ability gating structure, and how much backtracking does each new ability unlock?',
      'How is the map communicated to avoid disorientation without removing exploration tension?',
      'What is the density of secrets versus critical path content?',
    ],
    ko: [
      '능력 게이팅 구조는 어떠하며 새 능력마다 얼마나 많은 백트래킹을 여는가?',
      '탐험의 긴장감을 유지하면서 방향 감각을 잃지 않도록 맵을 어떻게 전달하는가?',
      '비밀 요소와 필수 경로 콘텐츠의 밀도는 어떠한가?',
    ],
  },
  'souls-like': {
    en: [
      'What is the death penalty, and how does it affect risk-taking behavior?',
      'How is boss telegraphing paced to keep difficulty fair but demanding?',
      'What is the checkpoint density relative to enemy density between checkpoints?',
    ],
    ko: [
      '사망 페널티는 무엇이며 위험 감수 행동에 어떤 영향을 주는가?',
      '보스 패턴 예고는 난이도를 공정하면서도 도전적으로 유지하기 위해 어떻게 페이싱되는가?',
      '체크포인트 사이 적 밀도 대비 체크포인트 밀도는 어떠한가?',
    ],
  },
  gacha: {
    en: [
      'What is the pull rate and pity system design, and how does it compare to industry norms?',
      'How is power creep managed across successive character or item releases?',
      'What is the free to play versus paying player power gap at key milestones?',
    ],
    ko: [
      '뽑기 확률과 천장(피티) 설계는 어떠하며 업계 기준과 비교해 어떠한가?',
      '연속되는 캐릭터/아이템 출시에 따른 파워 크립을 어떻게 관리하는가?',
      '주요 마일스톤에서 무과금과 과금 플레이어의 전력 격차는 어느 정도인가?',
    ],
  },
  extraction: {
    en: [
      'What does a player lose on death, and what is the expected value of a raid for a new versus a geared player?',
      'Can loot be credited twice when a player disconnects, crashes, or extracts at the same moment the raid ends?',
      'How does a new player learn the map and extraction rules without losing everything in the first raids?',
    ],
    ko: [
      '사망 시 무엇을 잃는가? 신규 플레이어와 장비를 갖춘 플레이어의 레이드 기대 가치는 각각 얼마인가?',
      '접속 끊김, 크래시, 레이드 종료와 동시에 탈출할 때 전리품이 두 번 지급될 수 있는가?',
      '신규 플레이어가 첫 레이드들에서 모든 것을 잃지 않고 지도와 탈출 규칙을 익히는 경로는 무엇인가?',
    ],
  },
  'social-coop': {
    en: [
      'Which tasks require two or more players at once, and can a group without voice chat still coordinate them?',
      'What happens to progress, items, and the session when a player leaves mid-run or the host disconnects?',
      'How long from launch until a group of friends is playing together, including invites and lobby setup?',
    ],
    ko: [
      '동시에 두 명 이상이 필요한 과제는 무엇이며, 음성 채팅이 없는 그룹도 협력할 수 있는가?',
      '플레이 도중 한 명이 나가거나 호스트 연결이 끊기면 진행, 아이템, 세션은 어떻게 되는가?',
      '실행부터 친구들이 함께 플레이를 시작하기까지 초대와 로비 구성을 포함해 얼마나 걸리는가?',
    ],
  },
};

const HELP_TEXT = `Usage: node design-card.mjs --title <title> [options]

Generates a design document scaffold (design card, one-page doc, or full GDD).

Options:
  --title <t>          Document title (required unless --from supplies one)
  --genre <g>           Genre; matching a known genre adds checklist questions
  --platform <p>        Target platform (mobile and online add live ops in full size)
  --engine <e>           Engine name
  --audience <a>         Target audience description
  --session <minutes>    Target play session length in minutes
  --size <s>             card, onepage, or full (default: card)
  --lang <l>              ko or en (default: en)
  --from <spec.json>      JSON file with keys: title, genre, platform, engine,
                          audience, sessionMinutes, pillars, fantasy, verbs,
                          coreLoop, metaLoop, hypothesis, metric, threshold,
                          nonGoals, risks. CLI flags override matching keys.
  --out <file.md>         Write the document to a file and print its path
  --json                  Print { meta, sections } as a single JSON object
  --help, -h              Show this help and exit

Sizes:
  card     Title, player outcome, evidence, proposed change, interactions,
           tuning ranges, failure and recovery, feedback, accessibility,
           non-goals, smallest experiment, acceptance evidence.
  onepage  card sections plus pillars, fantasy, verbs, core/meta/macro loop,
           MDA, difficulty and pacing, scope, system integrity, open questions.
  full     onepage sections plus vision, audience and platform, competitive
           references, systems index, progression and economy, content plan,
           UI/UX, audio direction, technical constraints, production,
           playtest plan, live ops (mobile or online platforms only), glossary.
`;

/**
 * Returns text in Korean or English depending on lang.
 */
function L(lang, en, ko) {
  return lang === 'ko' ? ko : en;
}

/**
 * Returns the value as a string if present and non-empty, otherwise an
 * angle-bracket fill-in prompt in the requested language.
 */
function fill(value, promptEn, promptKo, lang) {
  if (value !== undefined && value !== null && String(value).trim() !== '') {
    return String(value);
  }
  return `<${L(lang, promptEn, promptKo)}>`;
}

/**
 * Renders a list as a markdown bullet list, or a single fill-in prompt bullet
 * when the list is empty or missing.
 */
function fillBulletList(list, promptEn, promptKo, lang) {
  if (Array.isArray(list) && list.length > 0) {
    return list.map((item) => `- ${item}`).join('\n');
  }
  return `- <${L(lang, promptEn, promptKo)}>`;
}

/**
 * Renders a markdown table with a minimal separator row (no hyphen padding).
 */
function mdTable(headers, rows) {
  const headerLine = `| ${headers.join(' | ')} |`;
  const sepLine     = `|${headers.map(() => '-').join('|')}|`;
  const rowLines    = rows.map((row) => `| ${row.join(' | ')} |`);
  return [headerLine, sepLine, ...rowLines].join('\n');
}

/**
 * Normalizes a genre string into the lookup key used by GENRE_HINTS.
 */
function genreKey(genre) {
  return String(genre || '').toLowerCase().trim().replace(/\s+/g, '-');
}

/**
 * Parses CLI arguments into { help: true } or { spec, options }. Throws
 * UsageError for unknown flags, missing values, or invalid enum values.
 */
export function parseArgs(argv) {
  const args = argv.slice();
  if (args.includes('--help') || args.includes('-h')) {
    return { help: true };
  }

  const flagsWithValue = new Set([
    '--title', '--genre', '--platform', '--engine', '--audience',
    '--session', '--size', '--lang', '--from', '--out',
  ]);
  const booleanFlags = new Set(['--json']);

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

  let fromSpec = {};
  if (raw['--from']) {
    const fromPath = raw['--from'];
    let contents;
    try {
      contents = readFileSync(fromPath, 'utf8');
    } catch {
      throw new UsageError(`cannot read spec file: ${fromPath}`);
    }
    try {
      fromSpec = JSON.parse(contents);
    } catch {
      throw new UsageError(`invalid JSON in spec file: ${fromPath}`);
    }
  }

  const title = raw['--title'] ?? fromSpec.title;
  if (!title) {
    throw new UsageError('--title is required unless provided via --from spec.json');
  }

  const size = raw['--size'] ?? 'card';
  if (!VALID_SIZES.includes(size)) {
    throw new UsageError(`invalid --size: ${size}`);
  }

  const lang = raw['--lang'] ?? 'en';
  if (!VALID_LANGS.includes(lang)) {
    throw new UsageError(`invalid --lang: ${lang}`);
  }

  let sessionMinutes = fromSpec.sessionMinutes;
  if (raw['--session'] !== undefined) {
    const parsed = Number(raw['--session']);
    if (Number.isNaN(parsed)) {
      throw new UsageError(`invalid --session: ${raw['--session']}`);
    }
    sessionMinutes = parsed;
  }

  const spec = {
    title,
    genre          : raw['--genre'] ?? fromSpec.genre,
    platform       : raw['--platform'] ?? fromSpec.platform,
    engine         : raw['--engine'] ?? fromSpec.engine,
    audience       : raw['--audience'] ?? fromSpec.audience,
    sessionMinutes,
    pillars        : Array.isArray(fromSpec.pillars) ? fromSpec.pillars : [],
    fantasy        : fromSpec.fantasy,
    verbs          : Array.isArray(fromSpec.verbs) ? fromSpec.verbs : [],
    coreLoop       : fromSpec.coreLoop,
    metaLoop       : fromSpec.metaLoop,
    hypothesis     : fromSpec.hypothesis,
    metric         : fromSpec.metric,
    threshold      : fromSpec.threshold,
    nonGoals       : Array.isArray(fromSpec.nonGoals) ? fromSpec.nonGoals : [],
    risks          : Array.isArray(fromSpec.risks) ? fromSpec.risks : [],
  };

  const options = {
    size,
    lang,
    json : Boolean(raw['--json']),
    out  : raw['--out'],
  };

  return { spec, options };
}

/**
 * Normalizes one risk entry (string or object) into a 4-column table row.
 */
function riskRow(risk, lang) {
  if (typeof risk === 'string') {
    return [risk, fill(undefined, 'probability', '확률', lang), fill(undefined, 'impact', '영향', lang), fill(undefined, 'mitigation', '완화 방안', lang)];
  }
  const r = risk || {};
  return [
    fill(r.name ?? r.risk, 'risk', '리스크', lang),
    fill(r.probability, 'probability', '확률', lang),
    fill(r.impact, 'impact', '영향', lang),
    fill(r.mitigation, 'mitigation', '완화 방안', lang),
  ];
}

/**
 * Builds the ordered list of { heading, body } sections for the requested
 * spec, size, and language.
 */
function buildSections(spec, options) {
  const { lang, size } = options;
  const sections = [];

  sections.push({
    heading : L(lang, 'Title', '제목'),
    body    : L(
      lang,
      `Title: ${spec.title}. Genre: ${fill(spec.genre, 'genre', '장르', lang)}. Platform: ${fill(spec.platform, 'platform', '플랫폼', lang)}. Engine: ${fill(spec.engine, 'engine', '엔진', lang)}.`,
      `제목: ${spec.title}. 장르: ${fill(spec.genre, 'genre', '장르', lang)}. 플랫폼: ${fill(spec.platform, 'platform', '플랫폼', lang)}. 엔진: ${fill(spec.engine, 'engine', '엔진', lang)}.`,
    ),
  });

  sections.push({
    heading : L(lang, 'Player outcome', '플레이어 결과'),
    body    : L(
      lang,
      `State in one sentence what the player will be able to do or feel differently after this change ships.\n\n${fill(undefined, 'one sentence: what will the player be able to do or feel differently after this ships', '', lang)}`,
      `이 변경이 출시된 후 플레이어가 무엇을 할 수 있거나 어떻게 다르게 느끼게 되는지 한 문장으로 서술한다.\n\n${fill(undefined, '', '한 문장: 출시 후 플레이어가 무엇을 할 수 있거나 어떻게 다르게 느끼는가', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Current state and evidence', '현재 상태와 근거'),
    body    : L(
      lang,
      `Describe what currently happens and cite the evidence (metrics, playtest notes, support tickets) that motivates this change.\n\n${fill(undefined, 'evidence: metric name, current value, source', '', lang)}`,
      `현재 어떤 일이 일어나는지 서술하고, 이 변경의 동기가 된 근거(지표, 플레이테스트 기록, 문의 티켓)를 제시한다.\n\n${fill(undefined, '', '근거: 지표명, 현재 값, 출처', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Proposed change', '제안하는 변경'),
    body    : L(
      lang,
      `Describe the specific change precisely enough that another designer could implement it without guessing.\n\n${fill(undefined, 'one paragraph: the exact change', '', lang)}`,
      `다른 디자이너가 추측 없이 구현할 수 있을 정도로 변경 내용을 구체적으로 서술한다.\n\n${fill(undefined, '', '한 문단: 정확한 변경 내용', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Interactions with existing systems', '기존 시스템과의 상호작용'),
    body    : L(
      lang,
      `List every existing system this change reads from or writes to, and flag any that need coordinated changes.\n\n${fillBulletList([], 'system name: effect', '', lang)}`,
      `이 변경이 읽거나 쓰는 모든 기존 시스템을 나열하고, 함께 변경이 필요한 시스템을 표시한다.\n\n${fillBulletList([], '', '시스템명: 영향', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Tuning ranges', '튜닝 범위'),
    body    : L(
      lang,
      'List every exposed parameter with a default and a safe min/max range, and explain why that range is safe.',
      '노출된 모든 파라미터를 기본값과 안전한 최소/최대 범위와 함께 나열하고, 그 범위가 안전한 이유를 설명한다.',
    ) + '\n\n' + mdTable(
      L(lang, ['parameter', 'default', 'min', 'max', 'why'], ['파라미터', '기본값', '최소', '최대', '이유']),
      [[
        `<${L(lang, 'parameter', '파라미터')}>`,
        `<${L(lang, 'default', '기본값')}>`,
        `<${L(lang, 'min', '최소')}>`,
        `<${L(lang, 'max', '최대')}>`,
        `<${L(lang, 'why this range', '이 범위인 이유')}>`,
      ]],
    ),
  });

  sections.push({
    heading : L(lang, 'Failure and recovery', '실패와 회복'),
    body    : L(
      lang,
      `Describe what happens when the change fails to produce the intended outcome, and how the game recovers or reverts.\n\n${fill(undefined, 'one paragraph: failure mode and recovery path', '', lang)}`,
      `변경이 의도한 결과를 내지 못했을 때 어떤 일이 일어나며, 게임이 어떻게 회복하거나 되돌리는지 서술한다.\n\n${fill(undefined, '', '한 문단: 실패 양상과 회복 경로', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Feedback', '피드백'),
    body    : L(
      lang,
      'Specify what the player sees, hears, feels, and reads at the moment this change triggers.',
      '이 변경이 발동되는 순간 플레이어가 무엇을 보고, 듣고, 느끼고, 읽는지 명시한다.',
    ) + '\n\n' + [
      `${L(lang, 'Visual', '시각')}: ${fill(undefined, 'visual feedback', '시각 피드백', lang)}`,
      `${L(lang, 'Audio', '오디오')}: ${fill(undefined, 'audio feedback', '오디오 피드백', lang)}`,
      `${L(lang, 'Haptic', '햅틱')}: ${fill(undefined, 'haptic feedback', '햅틱 피드백', lang)}`,
      `${L(lang, 'UI', 'UI')}: ${fill(undefined, 'UI feedback', 'UI 피드백', lang)}`,
    ].map((line) => `- ${line}`).join('\n'),
  });

  sections.push({
    heading : L(lang, 'Accessibility considerations', '접근성 고려사항'),
    body    : L(
      lang,
      `Note any accessibility impact (colorblind safety, motion sensitivity, input alternatives, reading level) and mitigation.\n\n${fill(undefined, 'accessibility impact and mitigation', '', lang)}`,
      `접근성 영향(색맹 안전성, 모션 민감도, 입력 대체 수단, 독해 수준)과 완화 방안을 기록한다.\n\n${fill(undefined, '', '접근성 영향과 완화 방안', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Non-goals', '비목표'),
    body    : L(
      lang,
      'List what this change explicitly does not attempt to solve, to prevent scope creep.',
      '범위가 불어나는 것을 막기 위해 이 변경이 명시적으로 해결하려 하지 않는 것을 나열한다.',
    ) + '\n\n' + fillBulletList(spec.nonGoals, 'non-goal', '비목표', lang),
  });

  sections.push({
    heading : L(lang, 'Smallest experiment', '최소 실험'),
    body    : L(
      lang,
      'Define the smallest experiment that would confirm or reject the hypothesis, and the decision it drives either way.',
      '가설을 검증하거나 기각할 수 있는 가장 작은 실험과, 그 결과에 따른 결정을 정의한다.',
    ) + '\n\n' + mdTable(
      L(lang, ['observation', 'threshold', 'decision if met', 'decision if not met', 'time box'], ['관찰 항목', '임계값', '충족 시 결정', '미충족 시 결정', '시간 상자']),
      [[
        fill(spec.metric, 'observation', '관찰 항목', lang),
        fill(spec.threshold, 'threshold', '임계값', lang),
        `<${L(lang, 'decision if met', '충족 시 결정')}>`,
        `<${L(lang, 'decision if not met', '미충족 시 결정')}>`,
        `<${L(lang, 'time box', '시간 상자')}>`,
      ]],
    ),
  });

  sections.push({
    heading : L(lang, 'Acceptance evidence', '수용 근거'),
    body    : L(
      lang,
      `State what evidence will be collected after shipping to confirm the hypothesis was correct.\n\nHypothesis: ${fill(spec.hypothesis, 'hypothesis', '', lang)}\n\n${fill(undefined, 'evidence to collect after shipping', '', lang)}`,
      `가설이 옳았는지 확인하기 위해 출시 후 수집할 근거를 서술한다.\n\n가설: ${fill(spec.hypothesis, '', '가설', lang)}\n\n${fill(undefined, '', '출시 후 수집할 근거', lang)}`,
    ),
  });

  if (size === 'card') {
    return sections;
  }

  sections.push({
    heading : L(lang, 'Pillars', '필러'),
    body    : L(
      lang,
      'List three to five design pillars that every feature decision should be checked against.',
      '모든 기능 결정을 검증할 기준이 되는 디자인 필러를 3개에서 5개 나열한다.',
    ) + '\n\n' + fillBulletList((spec.pillars || []).slice(0, 5), 'pillar', '필러', lang),
  });

  sections.push({
    heading : L(lang, 'Player fantasy', '플레이어 판타지'),
    body    : L(
      lang,
      `Describe in one sentence the fantasy the player embodies.\n\n${fill(spec.fantasy, 'one sentence: the player fantasy', '', lang)}`,
      `플레이어가 구현하는 판타지를 한 문장으로 서술한다.\n\n${fill(spec.fantasy, '', '한 문장: 플레이어 판타지', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Player verbs', '플레이어 동사'),
    body    : L(
      lang,
      'List the primary verbs (actions) available to the player at any time.',
      '플레이어가 언제든 사용할 수 있는 주요 동사(행동)를 나열한다.',
    ) + '\n\n' + fillBulletList(spec.verbs, 'verb', '동사', lang),
  });

  const genreQuestions = GENRE_HINTS[genreKey(spec.genre)];
  let coreLoopBody = L(
    lang,
    `Describe the loop a player repeats every 30 seconds to 2 minutes.\n\n${fill(spec.coreLoop, 'the 30 second to 2 minute loop', '', lang)}`,
    `플레이어가 30초에서 2분마다 반복하는 루프를 서술한다.\n\n${fill(spec.coreLoop, '', '30초에서 2분 사이의 루프', lang)}`,
  );
  if (genreQuestions) {
    const questions = genreQuestions[lang] || genreQuestions.en;
    coreLoopBody += `\n\n${L(lang, 'Genre-specific questions:', '장르별 점검 질문:')}\n${questions.map((q) => `- ${q}`).join('\n')}`;
  }
  sections.push({ heading: L(lang, 'Core loop', '코어 루프'), body: coreLoopBody });

  sections.push({
    heading : L(lang, 'Meta loop', '메타 루프'),
    body    : L(
      lang,
      `Describe the loop a player repeats across a single session.\n\n${fill(spec.metaLoop, 'the single-session loop', '', lang)}`,
      `플레이어가 한 세션 동안 반복하는 루프를 서술한다.\n\n${fill(spec.metaLoop, '', '한 세션 동안의 루프', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Macro loop', '매크로 루프'),
    body    : L(
      lang,
      `Describe the loop a player repeats across weeks (progression, content cadence, retention hooks).\n\n${fill(undefined, 'the weeks-long loop', '', lang)}`,
      `플레이어가 몇 주에 걸쳐 반복하는 루프(진행, 콘텐츠 주기, 리텐션 요소)를 서술한다.\n\n${fill(undefined, '', '몇 주에 걸친 루프', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'MDA', 'MDA 분석'),
    body    : L(
      lang,
      'Map how the mechanics you are building produce dynamics that create the intended aesthetic experience.',
      '만들고 있는 메카닉이 어떤 다이내믹스를 만들고, 그것이 어떤 미학적 경험으로 이어지는지 매핑한다.',
    ) + '\n\n' + mdTable(
      L(lang, ['mechanics', 'dynamics', 'aesthetics'], ['메카닉', '다이내믹스', '미학']),
      [[`<${L(lang, 'mechanics', '메카닉')}>`, `<${L(lang, 'dynamics', '다이내믹스')}>`, `<${L(lang, 'aesthetics', '미학')}>`]],
    ),
  });

  sections.push({
    heading : L(lang, 'Difficulty and pacing note', '난이도와 페이싱'),
    body    : L(
      lang,
      `Note how difficulty and pacing evolve across a session and across the game's length.\n\n${fill(undefined, 'difficulty and pacing curve', '', lang)}`,
      `한 세션과 게임 전체 길이에 걸쳐 난이도와 페이싱이 어떻게 변화하는지 기록한다.\n\n${fill(undefined, '', '난이도와 페이싱 곡선', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Scope', '범위'),
    body    : L(
      lang,
      'Classify features by MoSCoW priority to make scope negotiable before production starts.',
      '프로덕션 시작 전 범위를 조정할 수 있도록 기능을 MoSCoW 우선순위로 분류한다.',
    ) + '\n\n' + mdTable(
      L(lang, ['priority', 'items'], ['우선순위', '항목']),
      [
        [L(lang, 'Must have', '반드시 있어야 함'), fill(undefined, 'must-have items', '필수 항목', lang)],
        [L(lang, 'Should have', '있어야 함'), fill(undefined, 'should-have items', '준필수 항목', lang)],
        [L(lang, 'Could have', '있으면 좋음'), fill(undefined, 'could-have items', '있으면 좋은 항목', lang)],
        [L(lang, "Won't have", '하지 않음'), spec.nonGoals && spec.nonGoals.length ? spec.nonGoals.join(', ') : `<${L(lang, "won't-have items", '하지 않을 항목')}>`],
      ],
    ),
  });

  sections.push({
    heading : L(lang, 'System integrity', '시스템 무결성'),
    body    : L(
      lang,
      'Answer each question before sign-off; an unanswered one is an open question.',
      '승인 전에 각 질문에 답한다. 답하지 못한 질문은 미해결 질문으로 옮긴다.',
    ) + '\n\n' + L(
      lang,
      [
        '- Caps and floors: which currencies, stats, rewards, and timers have an upper or lower bound, and where is each enforced?',
        '- Dead ends: can a player enter a state with no exit, no reward, or no way to recover resources spent?',
        '- Abuse paths: what do repeated actions, multiple accounts, clock changes, or disconnect and reload duplicate or skip?',
        '- Runtime constraints: what can the running game not do (join mid-combat, act while offline, roll back a purchase)?',
        '- Conflicts: which existing systems grant the same thing or contradict this rule?',
      ].join('\n'),
      [
        '- 상한과 하한: 어떤 통화, 능력치, 보상, 타이머에 상한이나 하한이 있고 각각 어디서 강제하는가?',
        '- 막다른 길: 출구, 보상, 소모 자원 회수 수단이 없는 상태에 들어갈 수 있는가?',
        '- 악용 경로: 반복 행동, 다중 계정, 시계 변경, 접속 끊김과 재접속으로 무엇이 복제되거나 생략되는가?',
        '- 런타임 제약: 실행 중인 게임이 할 수 없는 일(전투 중 합류, 오프라인 중 행동, 구매 롤백)은 무엇인가?',
        '- 충돌: 같은 것을 주거나 이 규칙과 모순되는 기존 시스템은 무엇인가?',
      ].join('\n'),
    ),
  });

  sections.push({
    heading : L(lang, 'Open questions', '미해결 질문'),
    body    : L(
      lang,
      'List unresolved design questions that block sign-off.',
      '승인을 가로막는 미해결 디자인 질문을 나열한다.',
    ) + '\n\n' + fillBulletList([], 'open question', '미해결 질문', lang),
  });

  if (size === 'onepage') {
    return sections;
  }

  sections.push({
    heading : L(lang, 'Vision statement', '비전 선언'),
    body    : fill(undefined, 'one paragraph: why this game should exist and for whom', '한 문단: 이 게임이 왜, 누구를 위해 존재해야 하는가', lang),
  });

  sections.push({
    heading : L(lang, 'Target audience and platform', '타겟 오디언스와 플랫폼'),
    body    : L(
      lang,
      `Audience: ${fill(spec.audience, 'target audience', '', lang)}\n\nPlatform: ${fill(spec.platform, 'platform', '', lang)}\n\nEngine: ${fill(spec.engine, 'engine', '', lang)}\n\nTarget session length: ${fill(spec.sessionMinutes, 'minutes', '', lang)}`,
      `오디언스: ${fill(spec.audience, '', '타겟 오디언스', lang)}\n\n플랫폼: ${fill(spec.platform, '', '플랫폼', lang)}\n\n엔진: ${fill(spec.engine, '', '엔진', lang)}\n\n목표 세션 길이: ${fill(spec.sessionMinutes, '', '분', lang)}`,
    ),
  });

  sections.push({
    heading : L(lang, 'Competitive references', '경쟁작 레퍼런스'),
    body    : L(
      lang,
      'List reference games and what to borrow or deliberately avoid from each.',
      '레퍼런스 게임과 각각에서 차용할 점, 의도적으로 피할 점을 나열한다.',
    ) + '\n\n' + mdTable(
      L(lang, ['game', 'what we borrow', 'what we avoid'], ['게임', '차용할 점', '피할 점']),
      [[`<${L(lang, 'game', '게임')}>`, `<${L(lang, 'what we borrow', '차용할 점')}>`, `<${L(lang, 'what we avoid', '피할 점')}>`]],
    ),
  });

  sections.push({
    heading : L(lang, 'Systems index', '시스템 목록'),
    body    : L(
      lang,
      'List every major system and one sentence on its purpose.',
      '모든 주요 시스템과 그 목적을 한 문장으로 나열한다.',
    ) + '\n\n' + fillBulletList([], 'system name: purpose', '시스템명: 목적', lang),
  });

  sections.push({
    heading : L(lang, 'Progression and economy', '진행과 경제'),
    body    : L(
      lang,
      'Define sources, sinks, and the curve model that governs progression.',
      '진행을 지배하는 소스, 싱크, 커브 모델을 정의한다.',
    ) + '\n\n' + [
      `${L(lang, 'Sources', '소스')}: ${fill(undefined, 'currency and XP sources', '재화와 경험치 소스', lang)}`,
      `${L(lang, 'Sinks', '싱크')}: ${fill(undefined, 'currency sinks', '재화 싱크', lang)}`,
      `${L(lang, 'Curve model', '커브 모델')}: ${fill(undefined, 'linear, poly, exp, log, or table', '선형, 다항, 지수, 로그, 또는 테이블', lang)}`,
    ].map((line) => `- ${line}`).join('\n'),
  });

  sections.push({
    heading : L(lang, 'Content plan', '콘텐츠 계획'),
    body    : fill(undefined, 'content volume, cadence, and repeatability plan', '콘텐츠 물량, 주기, 반복 가능성 계획', lang),
  });

  sections.push({
    heading : L(lang, 'UI and UX', 'UI와 UX'),
    body    : [
      `${L(lang, 'HUD budget', 'HUD 예산')}: ${fill(undefined, 'HUD element budget', 'HUD 요소 예산', lang)}`,
      `${L(lang, 'Screen flow', '화면 흐름')}: ${fill(undefined, 'screen flow', '화면 흐름', lang)}`,
      `${L(lang, 'Input devices', '입력 장치')}: ${fill(undefined, 'supported input devices', '지원 입력 장치', lang)}`,
      `${L(lang, 'Accessibility tier', '접근성 등급')}: ${fill(undefined, 'accessibility tier', '접근성 등급', lang)}`,
    ].map((line) => `- ${line}`).join('\n'),
  });

  sections.push({
    heading : L(lang, 'Audio direction', '오디오 방향'),
    body    : fill(undefined, 'music, SFX, and mix direction', '음악, 효과음, 믹스 방향', lang),
  });

  sections.push({
    heading : L(lang, 'Technical constraints', '기술적 제약'),
    body    : fill(undefined, 'target frame rate, memory budget, platform limits', '목표 프레임레이트, 메모리 예산, 플랫폼 제약', lang),
  });

  sections.push({
    heading : L(lang, 'Production', '프로덕션'),
    body    : L(
      lang,
      'Milestones:',
      '마일스톤:',
    ) + '\n\n' + mdTable(
      L(lang, ['milestone', 'target date', 'exit criteria'], ['마일스톤', '목표 일자', '종료 기준']),
      [[`<${L(lang, 'milestone', '마일스톤')}>`, `<${L(lang, 'target date', '목표 일자')}>`, `<${L(lang, 'exit criteria', '종료 기준')}>`]],
    ) + '\n\n' + L(lang, 'Risks:', '리스크:') + '\n\n' + mdTable(
      L(lang, ['risk', 'probability', 'impact', 'mitigation'], ['리스크', '확률', '영향', '완화 방안']),
      spec.risks && spec.risks.length ? spec.risks.map((r) => riskRow(r, lang)) : [riskRow(undefined, lang)],
    ),
  });

  sections.push({
    heading : L(lang, 'Playtest plan', '플레이테스트 계획'),
    body    : [
      `${L(lang, 'Method', '방법')}: ${fill(undefined, 'moderated, unmoderated, or telemetry', '진행자 동반, 비동반, 텔레메트리', lang)}`,
      `${L(lang, 'Participants', '참여자')}: ${fill(undefined, 'target participant profile and count', '대상 참여자 프로필과 인원', lang)}`,
      `${L(lang, 'Questions', '질문')}: ${fill(undefined, 'key questions to answer', '핵심 질문', lang)}`,
      `${L(lang, 'Metrics', '지표')}: ${fill(undefined, 'metrics to collect', '수집할 지표', lang)}`,
    ].map((line) => `- ${line}`).join('\n'),
  });

  const platform = String(spec.platform || '').toLowerCase();
  if (platform.includes('mobile') || platform.includes('online')) {
    sections.push({
      heading : L(lang, 'Live ops', '라이브 서비스'),
      body    : fill(undefined, 'live event cadence, monetization, and post-launch content plan', '라이브 이벤트 주기, 수익화, 출시 후 콘텐츠 계획', lang),
    });
  }

  sections.push({
    heading : L(lang, 'Glossary', '용어집'),
    body    : L(
      lang,
      'Define project-specific terms used elsewhere in this document.',
      '이 문서에서 사용하는 프로젝트 고유 용어를 정의한다.',
    ) + '\n\n' + fillBulletList([], 'term: definition', '용어: 정의', lang),
  });

  return sections;
}

/**
 * Builds the full markdown document for the given spec and options.
 */
export function buildDocument(spec, options) {
  const sections = buildSections(spec, options);
  const body = sections.map((s) => `## ${s.heading}\n\n${s.body}`).join('\n\n');
  return `# ${spec.title}\n\n${body}\n`;
}

/**
 * CLI entry point: parses argv, resolves output mode, and writes the result.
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

  const { spec, options } = parsed;

  if (options.json) {
    const sections = buildSections(spec, options);
    const meta = {
      title          : spec.title,
      genre          : spec.genre ?? null,
      platform       : spec.platform ?? null,
      engine         : spec.engine ?? null,
      audience       : spec.audience ?? null,
      sessionMinutes : spec.sessionMinutes ?? null,
      size           : options.size,
      lang           : options.lang,
    };
    process.stdout.write(`${JSON.stringify({ meta, sections }, null, 2)}\n`);
    return;
  }

  const markdown = buildDocument(spec, options);

  if (options.out) {
    mkdirSync(dirname(options.out), { recursive: true });
    writeFileSync(options.out, markdown, 'utf8');
    process.stdout.write(`${options.out}\n`);
    return;
  }

  process.stdout.write(markdown);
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
