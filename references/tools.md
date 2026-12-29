# 도구 사용법

언제 읽는가: 이 스킬에 딸린 스크립트 4종의 옵션, 출력 형식, 판정 규칙, 한계를 확인할 때. 모든 스크립트는 Node.js 18 이상, 외부 의존성 없음, ESM(.mjs)이다. 스킬 루트에서 실행하며 `--help` 로 사용법을, `--json` 으로 기계 판독 출력을 얻는다. 테스트는 `node --test scripts/tests/*.test.mjs` 로 돈다.

| 스크립트 | 역할 | 종료 코드 |
|-|-|-|
| scripts/project-inventory.mjs | 프로젝트 프로필(엔진, 플랫폼, UI 표면, 문서, 현지화, 세이브, 테스트, CI, 접근성, 애널리틱스, 에셋 수, 장르 추정, 렌즈 제안) | 0 정상, 2 사용법 오류 |
| scripts/ui-audit.mjs | UI 파일 정적 감사(13개 코드) | 0 발견 없음, 1 발견 있음 또는 경로 오류(처리되지 않은 예외), 2 사용법 오류 |
| scripts/curve-sim.mjs | 경험치·레벨·경제 곡선 시뮬레이션, 환생 회차 시뮬레이션 | 0 정상, 2 사용법 오류 |
| scripts/design-card.mjs | 디자인 카드, 원페이지, 전체 GDD 뼈대 생성 | 0 정상, 2 사용법 오류 |

## 목차

- [1. project-inventory.mjs](#1-project-inventorymjs)
- [2. ui-audit.mjs](#2-ui-auditmjs)
- [3. curve-sim.mjs](#3-curve-simmjs)
- [4. design-card.mjs](#4-design-cardmjs)
- [체크리스트](#체크리스트)
- [출처](#출처)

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
| genreGuess[] | .md, .json, .txt 본문에서 roguelike, rpg, platformer, puzzle, fps, card, tower defense, survival, visual novel, idle, strategy, racing, rhythm, extraction, social coop 키워드 점수와 근거 단어. extraction 과 social coop 은 오탐을 줄이려고 복합어(extraction shooter, extraction point, extract point, exfil point / proximity chat, proximity voice, online co-op, co-op party)만 센다 |
| lenses[] | web-ui(웹 엔진), godot-ui, unity-ui, unreal-ui, mobile(android, ios, capacitor), console(steam_appid.txt 또는 파일명에 steamworks), localization(문자열 파일 존재), accessibility(항상) |

렌즈 이름과 참조 문서의 대응은 references/platform-lenses.md 끝의 판별 표에 있다. 도구는 파일명과 의존성 기반 추정이므로 장르와 대상 플랫폼은 사용자 발화나 문서로 확인한 뒤 확정한다. 폴더 이름만으로 장르를 단정하지 않는다.

## 2. ui-audit.mjs

```
node scripts/ui-audit.mjs <file-or-dir ...> [--json] [--budget <percent, default 25>] [--min-font <px, default 12>]
```

대상 확장자: .html .htm .css .uss .uxml .tscn .jsx .tsx .vue .svelte. node_modules 와 .git 은 건너뛴다. CSS 는 .css/.uss 파일, `<style>` 블록, `style=""` 속성에서 읽고, @media 블록은 재귀로 들어간다. .tscn 은 Godot 4 장면 텍스트를 직접 해석한다.

UNVERIFIED_CONTROL 과 IMG_UNCONSTRAINED 는 .html/.htm 에만 돈다. 페이지의 인라인 `<script>`, `<style>` 과 함께 페이지가 상대 경로로 연결한 파일(`<script src>`, `<link rel="stylesheet">`, 그 스크립트의 상대 import 3단계까지)을 페이지 기준으로 읽는다. 같은 실행의 다른 파일은 근거로 쓰지 않으므로 파일 하나를 감사하든 디렉터리를 감사하든 결과가 같다. 원격, 루트 기준(`/`로 시작), 없는 파일을 연결한 페이지는 그 검사를 건너뛴다. 내보낸 `auditFile()` 을 직접 부를 때 여섯째 인자 linked 를 주지 않으면 페이지 자체 텍스트만 보므로, 외부 스크립트나 스타일시트를 연결한 페이지는 두 검사를 건너뛴다. CLI 와 같은 판정이 필요하면 `resolveLinkedContext(fileText, file)` 결과를 넘긴다. 연결 관계를 모르는 채로 판정하지 않기 위해서다. 연결된 .js 파일은 참조로만 읽고 감사 대상 수(scanned)에 넣지 않는다.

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
| UNVERIFIED_CONTROL | warn | `<button>`, href 없는 `<a>`, role="button" 요소에 확인 가능한 동작이 없음. 동작으로 인정하는 것: href, form 안에 있거나 form 속성이 있는 submit·reset·type 없는 button, popovertarget, commandfor, formaction, 활성화 이벤트 속성(onclick, onpointerdown 등), 프레임워크 바인딩(@click, v-on:, x-on:, on:, ng-click, (click), hx-get 등), 페이지의 모든 단추를 고르는 선택자 호출(querySelector, querySelectorAll, closest, matches, getElementsByTagName 의 선택자 목록에서 마지막 복합 선택자가 수식 없는 button 또는 [role=button]. 'button.resume' 처럼 수식이 붙으면 아님)이나 tagName === 'BUTTON' 비교, 스크립트에 따옴표로 나오는 그 요소의 id, class, data-* 이름(정확한 문자열 'close' 또는 선택자 문자열 '.panel .close'). CSS 규칙과 HTML 주석 안의 스크립트는 동작 근거가 아니다. disabled 요소는 건너뛴다 | references/ui-layout-and-screens.md, references/process-and-docs.md 5절 |
| IMG_UNCONSTRAINED | warn | `<img>`에 width·height 속성, 인라인 크기 속성, 크기 유틸리티 클래스(w-, h-, max-w-, max-h-, size-. -auto, -none 은 제외)가 없고, 페이지 스타일과 연결 스타일시트에 그 이미지를 고를 수 있는 선택자(마지막 복합 선택자가 img, *, 그 class, 그 id)로 width, height, max-width, max-height, inline-size, block-size 를 주는 규칙이 없음. aspect-ratio 만으로는 표시 크기가 정해지지 않으므로 제약으로 치지 않는다. auto, none 값은 제약으로 치지 않는다. 미디어 조건은 평가하지 않는다 | references/ui-hud-principles.md, references/web-game-ui.md |

JSON 출력: `{ scanned, budgetPercent, findings: [{ code, severity, file, line, message, evidence }], summary: { <code>: count } }`.

한계: 정적 분석이므로 런타임에 계산되는 크기, JavaScript 로 주입되는 스타일(CSS-in-JS 포함), Unity 의 PanelSettings 스케일 모드, Unreal UMG 바이너리 에셋은 보지 못한다. UNVERIFIED_CONTROL 은 문자열 대조라서 동적으로 조립한 선택자나 번들러가 묶은 스크립트의 핸들러를 놓쳐 경고할 수 있고, 반대로 이름이 스크립트에 나오기만 하면 실제로 클릭을 처리하지 않아도 통과한다. 경고를 지우기 전에 실제로 눌러 확인한다. IMG_UNCONSTRAINED 는 크기 제약의 존재만 보며 레이아웃 이동(CLS)이나 실제 렌더 크기를 보장하지 않는다. Godot TextureRect 의 크기 정책은 이 검사 범위 밖이다. 정보 위계, 첫 화면 가독성, 장르 관습, 실제 세이프 에어리어 침범 여부는 사람이 해상도별로 관찰해 보고한다. 도구가 깨끗해도 HUD 가 좋다는 증명이 아니라, 알려진 실수 13가지가 없다는 증거일 뿐이다.

양성 대조군: scripts/fixtures/hud-bad.html 은 13개 코드를 모두 내고 종료 코드 1, scripts/fixtures/hud-good.html 은 발견 0 에 종료 코드 0 이다. scripts/fixtures/linked/menu.html 은 연결 스크립트와 import 로 묶인 단추는 통과시키고 핸들러가 없는 `.close` 단추 하나만 UNVERIFIED_CONTROL 로 내며, linked/remote.html 은 원격 링크 때문에 두 검사를 건너뛴다. scripts/fixtures/hud-bad.tscn 은 ABS_DESIGN_PX, FONT_TOO_SMALL, NO_FOCUS_STYLE 3개와 종료 코드 1, scripts/fixtures/hud-good.tscn 은 발견 0 에 종료 코드 0 이다. 감사 도구를 고친 뒤에는 반드시 두 대조군을 다시 돌린다.

## 3. curve-sim.mjs

```
node scripts/curve-sim.mjs --model <linear|poly|exp|log|table> [--levels 50] [--base 100] [--growth 1.15] [--exponent 2] [--table "100,150,225"] [--income <xp/min>] [--income-growth 1.0] [--currency-income <currency/min>] [--currency-growth <기본: --income-growth 값>] [--sink-base <cost at L1>] [--sink-growth 1.0] [--wall-ratio 1.8] [--json] [--csv]
node scripts/curve-sim.mjs --model ... --prestige-runs <1..200> [--run-hours 2] [--prestige-bonus 0.02] [--prestige-exponent 0.5] [--prestige-basis lifetime|max|run] [--recovery-ratio 0.1] [--json] [--csv]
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

환생 모드(--prestige-runs 를 주면 켜짐): 플레이어는 회차마다 --run-hours 동안 레벨 1부터 플레이하고 리셋한다. 레벨 L 에 도달했다는 것은 L-1 개 행을 끝냈다는 뜻이고 상한 레벨은 --levels + 1 이다. 판정은 반올림 전 값으로 한다. 회차 획득 경험치는 끝낸 레벨의 요구량에 다음 레벨로의 부분 진행을 더한 값이다. 포인트 = floor((X / xp(1))^a) 이며 X 는 basis 가 lifetime 이면 생애 누적, max 면 회차 최대, run 이면 회차마다 따로 계산해 합산한다. 다음 회차 배율 = 1 + bonus x 포인트이고 경험치 수입에만 곱하므로 --sink-base 와 함께 쓸 수 없다. 환생 플래그를 --prestige-runs 없이 주면 사용법 오류다. --prestige-runs 가 없으면 시뮬레이션 출력(Markdown, JSON, CSV)은 1.0.0 과 바이트 단위로 같다. --help 텍스트는 환생 절이 더해져 다르다.

| 회차 열 | 뜻 |
|-|-|
| multiplier | 그 회차의 경험치 수입 배율 |
| reachedLevel, gain | 회차 끝 레벨, 직전 회차 대비 증감(1회차는 -) |
| minToPrevBest | 이전 최고 레벨을 되찾은 시각(분), 못 되찾으면 - |
| continueLevel | 리셋하지 않고 같은 배율로 한 회차 더 했을 때의 레벨 |
| xpEarned, lifetimeXp, points | 회차 획득, 생애 누적, 리셋 후 보유 포인트 |

| 플래그 | 조건 | 해석 |
|-|-|-|
| DEPTH_STALL | 상한 미만에서 이전 최고 레벨을 넘지 못한 회차가 2회 연속 | 보너스 성장이 곡선 벽을 못 넘는다. 이후 회차에서 돌파할 수 있으므로 배율 추이와 함께 본다 |
| FAST_RECOVERY | 이전 최고 레벨을 회차 시간의 --recovery-ratio 안에 되찾음 | 초반 콘텐츠가 사실상 사라진다. 의도한 가속인지 판정 |
| RESET_LOSES | 리셋 후 회차의 레벨이 직전 회차의 continueLevel 보다 낮음 | 한 회차 시야에서는 계속 진행이 낫다. 초반 회차에는 흔하고, 배율이 오르는데도 모든 회차에서 이어지면 리셋 보상이 약하다 |
| NO_FIRST_REWARD (요약) | 1회차 리셋 포인트가 0 | 첫 리셋이 아무것도 주지 않는다 |

요약에는 상한 도달 회차(runsToMax)와 그때까지의 누적 플레이 시간, 지급 포인트를 두 배로 하는 데 필요한 X 의 배수 2^(1/a)(lifetime·max 는 총 포인트, run 은 회차 지급량 기준)가 있다. 경험치나 수입이 유한하지 않게 커지면 그 회차에서 멈추고 overflow 를 표시하며, CSV 끝에는 `# stopped early` 줄이 붙는다. 시간 비교는 상대 오차 1e-9 를 허용해 회차 끝에 정확히 끝난 레벨도 센다. Markdown 과 JSON 은 레벨 표 뒤에 회차 표를 붙이고, --csv 는 회차 표만 낸다.

해석 규칙은 references/loops-progression-economy.md 에 있다(환생은 3.4). 시뮬레이션은 평균 플레이어 가정이므로 텔레메트리(references/playtesting-and-telemetry.md)로 실제 분포를 확인한 뒤 튜닝 범위를 좁힌다.

## 4. design-card.mjs

```
node scripts/design-card.mjs --title <t> [--genre <g>] [--platform <p>] [--engine <e>] [--audience <a>] [--session <minutes>] [--size card|onepage|full, 기본 card] [--lang ko|en, 기본 en] [--from spec.json] [--out file.md] [--json]
```

크기별 구성:

| 크기 | 용도 | 절 |
|-|-|-|
| card | 규칙 하나, 수치 하나, 화면 하나 수준의 작은 변경 | 제목, 플레이어 결과, 현재 상태와 근거, 제안하는 변경, 기존 시스템과의 상호작용, 튜닝 범위 표, 실패와 회복, 피드백(시각, 오디오, 햅틱, UI), 접근성 고려사항, 비목표, 최소 실험 표(관찰 항목, 임계값, 충족 시 결정, 미충족 시 결정, 시간 상자), 수용 근거 |
| onepage | 새 시스템 또는 새 게임의 방향 잡기 | card 절 + 필러(3개에서 5개), 플레이어 판타지, 플레이어 동사, 코어 루프, 메타 루프, 매크로 루프, MDA 분석 표, 난이도와 페이싱, 범위(MoSCoW 표), 시스템 무결성(상한과 하한, 막다른 길, 악용 경로, 런타임 제약, 기존 시스템 충돌), 미해결 질문 |
| full | 팀 공유용 전체 GDD | onepage 절 + 비전 선언, 타겟 오디언스와 플랫폼, 경쟁작 레퍼런스 표, 시스템 목록, 진행과 경제, 콘텐츠 계획, UI와 UX(HUD 예산, 화면 흐름, 입력 장치, 접근성 등급), 오디오 방향, 기술적 제약, 프로덕션(마일스톤, 리스크 표), 플레이테스트 계획, 라이브 서비스(플랫폼이 mobile 또는 online 일 때만), 용어집 |

--genre 가 roguelike, rpg, platformer, puzzle, fps, card, tower-defense, survival, visual-novel, idle, strategy, moba, battle-royale, rhythm, metroidvania, souls-like, gacha, extraction, social-coop 중 하나면(공백은 하이픈으로 바뀌므로 project-inventory 의 'social coop' 도 그대로 쓸 수 있다) 코어 루프 절에 장르별 점검 질문이 붙는다. --from spec.json 의 키는 title, genre, platform, engine, audience, sessionMinutes, pillars, fantasy, verbs, coreLoop, metaLoop, hypothesis, metric, threshold, nonGoals, risks 이며 CLI 플래그가 우선한다. 값이 없는 항목은 꺾쇠 프롬프트(`<...>`)로 남는다.

생성물은 뼈대다. 꺾쇠 프롬프트가 하나라도 남아 있는 문서는 사용자에게 완성본으로 주지 않는다. 문서 형식의 근거와 작성 요령은 references/process-and-docs.md.

## 체크리스트

- 프로젝트 디렉터리가 있으면 project-inventory 를 먼저 돌려 엔진과 렌즈를 근거와 함께 적었는가.
- UI 파일을 만들거나 고친 뒤 ui-audit 를 돌리고 error 등급을 0 으로 만들었는가. 남긴 warn 마다 사유를 적었는가.
- 수치 곡선을 제안할 때 curve-sim 결과(플래그, 곡선 형태)를 근거로 튜닝 범위를 제시했는가. 환생이 있으면 환생 모드 결과도 붙였는가.
- UNVERIFIED_CONTROL 경고를 지우거나 남기기 전에 해당 단추를 실제로 눌러 동작을 확인했는가.
- design-card 생성물의 꺾쇠 프롬프트를 모두 실제 내용으로 채웠는가.
- 도구 코드를 바꾼 뒤 `node --test scripts/tests/*.test.mjs` 와 양성·음성 대조군을 다시 돌렸는가.

## 출처

- WCAG 2.2 대비 기준(LOW_CONTRAST 계산식): https://www.w3.org/TR/WCAG22/
- Apple Human Interface Guidelines, 터치 타깃 44pt: https://developer.apple.com/design/human-interface-guidelines/accessibility
- Android 디스플레이 컷아웃(세이프 에어리어): https://developer.android.com/develop/ui/views/layout/display-cutout
- Pointer Lock API: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API
- CSS env() 와 safe-area-inset: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env
- Godot 4 다중 해상도와 stretch 모드: https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html
- Math of Idle Games Part III(프레스티지 통화 공식): https://www.gamedeveloper.com/design/the-math-of-idle-games-part-iii
