# 도구 사용법

언제 읽는가: 이 스킬에 딸린 스크립트 4종의 옵션, 출력 형식, 판정 규칙, 한계를 확인할 때. 모든 스크립트는 Node.js 18 이상, 외부 의존성 없음, ESM(.mjs)이다. 스킬 루트에서 실행하며 `--help` 로 사용법을, `--json` 으로 기계 판독 출력을 얻는다. 테스트는 `node --test scripts/tests/*.test.mjs` 로 돈다.

| 스크립트 | 역할 | 종료 코드 |
|-|-|-|
| scripts/project-inventory.mjs | 프로젝트 프로필(엔진, 플랫폼, UI 표면, 문서, 현지화, 세이브, 테스트, CI, 접근성, 애널리틱스, 에셋 수, 장르 추정, 렌즈 제안) | 0 정상, 2 사용법 오류 |
| scripts/ui-audit.mjs | UI 파일 정적 감사(11개 코드) | 0 발견 없음, 1 발견 있음 또는 경로 오류(처리되지 않은 예외), 2 사용법 오류 |
| scripts/curve-sim.mjs | 경험치·레벨·경제 곡선 시뮬레이션 | 0 정상, 2 사용법 오류 |
| scripts/design-card.mjs | 디자인 카드, 원페이지, 전체 GDD 뼈대 생성 | 0 정상, 2 사용법 오류 |

## 1. project-inventory.mjs

```
node scripts/project-inventory.mjs [dir=.] [--json] [--max-files 20000]
```

탐지 근거와 출력 필드:

| 필드 | 근거 |
|-|-|
| engines[].name, version, evidence | project.godot(config/features 에서 버전), ProjectSettings/ProjectVersion.txt 의 m_EditorVersion, *.uproject 의 EngineAssociation, package.json 의존성(phaser, pixi.js, three, @react-three/fiber, @babylonjs/core, playcanvas, excalibur, kaplay), Cargo.toml 의 bevy, main.lua 와 conf.lua, default.project.json 또는 *.rbxl, game.project, *.yyp, *.c3p, pygame 의존성, game/script.rpy, js/rpg_core.js 또는 data/System.json |
| platforms | android, ios 디렉터리, capacitor, cordova, electron, tauri, steam_appid.txt, Steamworks SDK, manifest.json 의 display fullscreen |
| ui | Control 노드를 가진 .tscn 수, .uxml/.uss 수, UI 또는 Widgets 아래 .umap/.uasset 수, canvas 를 가진 .html 수, 파일명에 hud 또는 menu 가 든 파일 수 |
| docs | docs/ 또는 루트의 gdd, design, pillars, vision 이 든 .md |
| localization | i18n, locales 아래 json, .po, strings 가 든 csv |
| save, tests, ci, accessibility, analytics | 파일명과 심볼 키워드(save, serialize, persist / test 디렉터리, GUT, Unity Tests, jest, vitest / .github/workflows, .gitlab-ci.yml / colorblind, subtitle, remap, accessib / gameanalytics, unity analytics, playfab, firebase, amplitude) |
| assets.audio, assets.art | .wav .ogg .mp3 / .png .jpg .svg .psd .aseprite .blend .fbx .gltf .glb |
| genreGuess[] | 문서와 패키지명에서 roguelike, rpg, platformer, puzzle, fps, card, tower defense, survival, visual novel, idle, strategy, racing, rhythm 키워드 점수와 근거 단어 |
| lenses[] | web-ui(웹 엔진), godot-ui, unity-ui, unreal-ui, mobile(android, ios, capacitor), console(steam_appid.txt 또는 파일명에 steamworks), localization(문자열 파일 존재), accessibility(항상) |

렌즈 이름과 참조 문서의 대응은 references/platform-lenses.md 끝의 판별 표에 있다. 도구는 파일명과 의존성 기반 추정이므로 장르와 대상 플랫폼은 사용자 발화나 문서로 확인한 뒤 확정한다. 폴더 이름만으로 장르를 단정하지 않는다.

## 2. ui-audit.mjs

```
node scripts/ui-audit.mjs <file-or-dir ...> [--json] [--budget <percent, default 25>] [--min-font <px, default 12>]
```

대상 확장자: .html .htm .css .uss .uxml .tscn .jsx .tsx .vue .svelte. node_modules 와 .git 은 건너뛴다. CSS 는 .css/.uss 파일, `<style>` 블록, `style=""` 속성에서 읽고, @media 블록은 재귀로 들어간다. .tscn 은 Godot 4 장면 텍스트를 직접 해석한다.

판정 규칙:

| 코드 | 등급 | 판정 | 근거 문서 |
|-|-|-|-|
| ABS_DESIGN_PX | error | position absolute 또는 fixed 규칙에서 left, top, right, bottom, margin-left, margin-top 가 200px 이상. .tscn 은 anchors_preset = 0 또는 anchor_* 전부 0 이면서 offset_left 또는 offset_top 이 200 이상인 Control 계열 노드 | references/ui-layout-and-screens.md, Godot 다중 해상도(.tscn) |
| FONT_TOO_SMALL | warn | font-size 가 --min-font 미만(rem, em 은 16px 기준, pt 는 1.333 배). .tscn 은 theme_override_font_sizes/font_size | references/ui-typography-and-theme.md |
| NO_REDUCED_MOTION | warn | animation 또는 transition 이 있는데 같은 파일에 prefers-reduced-motion 미디어 쿼리가 없음 | references/ui-typography-and-theme.md, references/accessibility.md |
| NO_SAFE_AREA | warn | fixed 또는 absolute 요소가 top, bottom, left, right 0 으로 가장자리에 붙었는데 파일에 env(safe-area-inset 이 없음 | references/ui-hud-principles.md, CSS env(), Android 컷아웃 |
| NO_FOCUS_STYLE | warn | button, role="button", href 가 있는 a, tabindex 가 있는데 :focus 또는 :focus-visible 선택자가 없음. .tscn 은 focus_mode = 0 인 Button | references/ui-layout-and-screens.md |
| HUD_COVERAGE_OVER_BUDGET | error | fixed 또는 absolute 이며 width 와 height 를 모두 vw, vh, % 로 선언한 규칙의 면적 합(%는 width 를 vw, height 를 vh 로 간주)이 --budget 초과. 선택자에 modal, dialog, pause, overlay-hidden, [hidden] 이 들어가면 제외 | references/ui-hud-principles.md |
| CENTER_OVERLAY_PERSISTENT | warn | left 50% 와 top 50% (또는 inset 50%) 에 translate(-50%) 를 쓰는 규칙이 선택자에 modal, dialog, toast, prompt, pause, hint 가 없고 display none, opacity 0, visibility hidden 도 없음 | references/ui-hud-principles.md |
| LOW_CONTRAST | warn | 같은 규칙에 color 와 background(-color) 가 hex 또는 rgb/rgba(알파 1)로 있을 때 WCAG 상대 휘도로 대비를 계산해 4.5:1 미만. font-size 24px 이상 또는 700 이상 굵기에 18.66px 이상이면 3:1 기준 | references/accessibility.md, WCAG 2.2 |
| TOUCH_TARGET_SMALL | warn | 파일에 width=device-width 뷰포트 메타 또는 @media (pointer: coarse) 가 있을 때, button, .btn, [role=button] 규칙의 width, height, min-width, min-height 가 44px 미만 | references/web-game-ui.md, Apple HIG |
| POINTER_LOCK_UNGATED | warn | requestPointerLock 은 있는데 exitPointerLock 이 없음 | references/web-game-ui.md, Pointer Lock API |
| HUD_POLLING | warn | requestAnimationFrame 호출을 감싼 함수 본문 안에서 .textContent 또는 .innerHTML 대입이 3회 이상. 함수 경계는 앞의 function 또는 => 토큰과 짝 맞는 중괄호로 근사한다 | references/ui-layout-and-screens.md |

JSON 출력: `{ scanned, budgetPercent, findings: [{ code, severity, file, line, message, evidence }], summary: { <code>: count } }`.

한계: 정적 분석이므로 런타임에 계산되는 크기, JavaScript 로 주입되는 스타일, Unity 의 PanelSettings 스케일 모드, Unreal UMG 바이너리 에셋은 보지 못한다. 정보 위계, 첫 화면 가독성, 장르 관습, 실제 세이프 에어리어 침범 여부는 사람이 해상도별로 관찰해 보고한다. 도구가 깨끗해도 HUD 가 좋다는 증명이 아니라, 알려진 실수 11가지가 없다는 증거일 뿐이다.

양성 대조군: scripts/fixtures/hud-bad.html 은 11개 코드를 모두 내고 종료 코드 1, scripts/fixtures/hud-good.html 은 발견 0 에 종료 코드 0 이다. scripts/fixtures/hud-bad.tscn 은 ABS_DESIGN_PX, FONT_TOO_SMALL, NO_FOCUS_STYLE 3개와 종료 코드 1, scripts/fixtures/hud-good.tscn 은 발견 0 에 종료 코드 0 이다. 감사 도구를 고친 뒤에는 반드시 두 대조군을 다시 돌린다.

## 3. curve-sim.mjs

```
node scripts/curve-sim.mjs --model <linear|poly|exp|log|table> [--levels 50] [--base 100] [--growth 1.15] [--exponent 2] [--table "100,150,225"] [--income <xp/min>] [--income-growth 1.0] [--currency-income <currency/min>] [--currency-growth <기본: --income-growth 값>] [--sink-base <cost at L1>] [--sink-growth 1.0] [--wall-ratio 1.8] [--json] [--csv]
```

모델:

| 모델 | 다음 레벨까지 필요 경험치 xp(L) |
|-|-|
| linear | base * L |
| poly | base * L^exponent |
| exp | base * growth^(L-1) |
| log | base * ln(L+1) * growth |
| table | --table 의 L 번째 값 |

행 계산: minutesToNext = xp(L) / (income * incomeGrowth^(L-1)), cumHours 는 누적 분을 60 으로 나눈 값. 경제 모델은 --sink-base 를 주면 켜지며 sinkCost = sinkBase * sinkGrowth^(L-1), earned = (currencyIncome * currencyGrowth^(L-1)) * minutesToNext, surplusRatio = earned / sinkCost. --currency-income 을 생략하면 경험치 수입과 같은 값을 쓰므로, 경험치와 화폐가 다른 속도로 들어오는 게임은 반드시 따로 준다. --currency-growth 를 생략하면 --income-growth 를 쓴다.

플래그:

| 플래그 | 조건 | 해석 |
|-|-|-|
| WALL | minutesToNext / 직전 레벨 minutesToNext >= wall-ratio | 체감 정체 구간. 콘텐츠 보상이나 수입 증가 없이 두면 이탈점 |
| FLAT | 레벨 5 이후 minutesToNext 가 직전의 50% 미만 | 급격히 쉬워지는 구간. 의도한 카타르시스가 아니면 곡선 오류 |
| INFLATION | surplusRatio > 2.0 이 5레벨 연속 | 화폐가 남아돈다. 싱크 부족 |
| STARVATION | surplusRatio < 0.8 이 5레벨 연속 | 화폐가 모자란다. 강제 반복 노동 또는 과금 압박 구간 |

요약: 만렙까지 총 시간, 레벨당 중앙값 분, WALL 레벨 목록, INFLATION 과 STARVATION 밴드, 곡선 형태(마지막 20% 레벨에 든 시간 비중이 50% 초과면 back-loaded, 25% 미만이면 front-loaded, 그 사이면 even).

해석 규칙은 references/loops-progression-economy.md 에 있다. 시뮬레이션은 평균 플레이어 가정이므로 텔레메트리(references/playtesting-and-telemetry.md)로 실제 분포를 확인한 뒤 튜닝 범위를 좁힌다.

## 4. design-card.mjs

```
node scripts/design-card.mjs --title <t> [--genre <g>] [--platform <p>] [--engine <e>] [--audience <a>] [--session <minutes>] [--size card|onepage|full, 기본 card] [--lang ko|en, 기본 en] [--from spec.json] [--out file.md] [--json]
```

크기별 구성:

| 크기 | 용도 | 절 |
|-|-|-|
| card | 규칙 하나, 수치 하나, 화면 하나 수준의 작은 변경 | 제목, 플레이어 결과, 현재 상태와 근거, 제안하는 변경, 기존 시스템과의 상호작용, 튜닝 범위 표, 실패와 회복, 피드백(시각, 오디오, 햅틱, UI), 접근성 고려사항, 비목표, 최소 실험 표(관찰 항목, 임계값, 충족 시 결정, 미충족 시 결정, 시간 상자), 수용 근거 |
| onepage | 새 시스템 또는 새 게임의 방향 잡기 | card 절 + 필러(3개에서 5개), 플레이어 판타지, 플레이어 동사, 코어 루프, 메타 루프, 매크로 루프, MDA 분석 표, 난이도와 페이싱, 범위(MoSCoW 표), 미해결 질문 |
| full | 팀 공유용 전체 GDD | onepage 절 + 비전 선언, 타겟 오디언스와 플랫폼, 경쟁작 레퍼런스 표, 시스템 목록, 진행과 경제, 콘텐츠 계획, UI와 UX(HUD 예산, 화면 흐름, 입력 장치, 접근성 등급), 오디오 방향, 기술적 제약, 프로덕션(마일스톤, 리스크 표), 플레이테스트 계획, 라이브 서비스(플랫폼이 mobile 또는 online 일 때만), 용어집 |

--genre 가 roguelike, rpg, platformer, puzzle, fps, card, tower-defense, survival, visual-novel, idle, strategy, moba, battle-royale, rhythm, metroidvania, souls-like, gacha 중 하나면 코어 루프 절에 장르별 점검 질문이 붙는다. --from spec.json 의 키는 title, genre, platform, engine, audience, sessionMinutes, pillars, fantasy, verbs, coreLoop, metaLoop, hypothesis, metric, threshold, nonGoals, risks 이며 CLI 플래그가 우선한다. 값이 없는 항목은 꺾쇠 프롬프트(`<...>`)로 남는다.

생성물은 뼈대다. 꺾쇠 프롬프트가 하나라도 남아 있는 문서는 사용자에게 완성본으로 주지 않는다. 문서 형식의 근거와 작성 요령은 references/process-and-docs.md.

## 체크리스트

- 프로젝트 디렉터리가 있으면 project-inventory 를 먼저 돌려 엔진과 렌즈를 근거와 함께 적었는가.
- UI 파일을 만들거나 고친 뒤 ui-audit 를 돌리고 error 등급을 0 으로 만들었는가. 남긴 warn 마다 사유를 적었는가.
- 수치 곡선을 제안할 때 curve-sim 결과(플래그, 곡선 형태)를 근거로 튜닝 범위를 제시했는가.
- design-card 생성물의 꺾쇠 프롬프트를 모두 실제 내용으로 채웠는가.
- 도구 코드를 바꾼 뒤 `node --test scripts/tests/*.test.mjs` 와 양성·음성 대조군을 다시 돌렸는가.

## 출처

- WCAG 2.2 대비 기준(LOW_CONTRAST 계산식): https://www.w3.org/TR/WCAG22/
- Apple Human Interface Guidelines, 터치 타깃 44pt: https://developer.apple.com/design/human-interface-guidelines/accessibility
- Android 디스플레이 컷아웃(세이프 에어리어): https://developer.android.com/develop/ui/views/layout/display-cutout
- Pointer Lock API: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API
- CSS env() 와 safe-area-inset: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env
- Godot 4 다중 해상도와 stretch 모드: https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html
