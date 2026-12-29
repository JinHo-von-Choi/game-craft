# 웹 게임 UI

언제 읽는가: 브라우저 게임(Phaser, PixiJS, three.js, R3F, 순수 canvas)의 HUD, 메뉴, 입력 게이팅, 모바일 웹 대응을 설계하거나 리뷰할 때.
엔진별 API는 references/ui-engine-cookbook.md, HUD 배치 원칙은 references/ui-hud-principles.md, 접근성 기준은 references/accessibility.md 참조.

## 목차

- [1. 기본 분할: 월드는 canvas, 글자는 DOM](#1-기본-분할-월드는-canvas-글자는-dom)
- [2. HUD 오버레이 구조와 예산](#2-hud-오버레이-구조와-예산)
- [3. 포인터, 터치, 모바일 조작](#3-포인터-터치-모바일-조작)
- [4. 포인터 락과 카메라 입력 게이팅](#4-포인터-락과-카메라-입력-게이팅)
- [5. 전체 화면, PWA, 방향](#5-전체-화면-pwa-방향)
- [6. CSS: 뷰포트 단위, safe area, 반응형 붕괴](#6-css-뷰포트-단위-safe-area-반응형-붕괴)
- [7. 모션, 블러, 갱신 성능](#7-모션-블러-갱신-성능)
- [8. 모델에게 게임 UI를 요청하는 프롬프트](#8-모델에게-게임-ui를-요청하는-프롬프트)
- [9. WebGPU 2026과 WebXR UI](#9-webgpu-2026과-webxr-ui)
- [10. 감사 통과 HUD 골격](#10-감사-통과-hud-골격)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 기본 분할: 월드는 canvas, 글자는 DOM

기본 가정은 "build the game world in canvas or WebGL, and build text-heavy UI in DOM." (출처: openai game-ui-frontend, https://github.com/openai/plugins/tree/main/plugins/game-studio). DOM은 텍스트 셰이핑, 폰트 대체, 접근성 트리, 포커스, IME, CSS 레이아웃을 그대로 준다. 대가는 합성 레이어 하나와 포인터 이벤트 라우팅이다.

| 방식 | 강점 | 약점 |
|-|-|-|
| canvas 위 DOM 오버레이 | 텍스트 레이아웃, 현지화와 RTL, 접근성 트리, 포커스와 IME, 컴포지터 CSS 애니메이션 | WebGL 장면 안에 못 그림, 프레임마다 쓰면 레이아웃 스래싱 |
| canvas 안 UI (@pixi/ui, rexUI) | 렌더러와 스타일 체계 하나, 전체 화면과 WebXR에서 동작 | 텍스트 레이아웃, 캐럿, IME, 스크린 리더, 포커스 링 재구현 |
| 혼합 | HUD 숫자는 canvas, 메뉴와 설정은 DOM | 두 체계의 시각 일관성 유지 |

출시된 브라우저 게임 대부분은 갱신 빈도로 나누는 혼합형이다. 프레임 단위 콘텐츠는 canvas, 읽고 조작하는 콘텐츠는 DOM.

DOM HUD 규칙:
- canvas 안이 아니라 형제 요소로 둔다. canvas와 오버레이는 stacking context와 크기 기준 하나를 공유한다.
- 오버레이 컨테이너는 `pointer-events: none`, 상호작용 자식만 `pointer-events: auto`. 빠뜨리면 canvas가 입력을 조용히 잃는다.
- `devicePixelRatio`는 canvas 백킹 스토어에만 적용한다.
- DOM 쓰기는 프레임당 한곳에 모으고 같은 패스에서 `offsetWidth`, `getBoundingClientRect`를 읽지 않는다. 애니메이션은 `transform`, `opacity`.

금지 (openai game-studio): DOM이 더 명확하고 싼데 canvas 전용 UI, 편하다는 이유로 HUD 텍스트를 게임 canvas에 렌더링, HUD나 인벤토리를 기본으로 3D 장면 안에 구축.

## 2. HUD 오버레이 구조와 예산

3D 스타터 UI 예산 (출처: openai game-ui-frontend, https://github.com/openai/plugins/tree/main/plugins/game-studio):
- 가장자리 목표 칩 또는 상태 스트립 하나, 일시적 조작 힌트 또는 상호작용 프롬프트 하나, 접을 수 있는 보조 표면(저널, 지도, 퀘스트 로그) 선택적 하나.
- "no more than roughly 20-25% of the viewport covered by persistent HUD on desktop unless the user explicitly requests a denser layout".
- 주 상시 클러스터 하나와 작은 보조 클러스터 최대 하나. 화면 중앙과 하단 중앙은 정상 플레이 중 비운다.
- 상시 전폭 헤더, 다중 카드 본문, 전폭 푸터 조합 금지. 첫 화면은 몇 초 안에 플레이 가능해 보여야 한다(저크롬 프롬프트는 3초 미만).
- 모바일은 큰 패널로 덮기 전에 좁은 스택이나 상황 칩으로 접는다.

규칙 채택: `scripts/ui-audit.mjs`의 HUD_COVERAGE_OVER_BUDGET 기본값 25%는 openai 범위의 상한이다. 설계 목표는 20%, 25% 초과는 사용자가 밀도 높은 레이아웃을 명시했을 때만 `--budget`으로 올린다. 한국 모바일 MMORPG의 고밀도 관례는 references/ui-hud-principles.md 참조.

저크롬 3D 패턴 (출처: openai three-hud-layout-patterns, 같은 저장소):

| 패턴 | 배치와 규칙 |
|-|-|
| 목표 칩 | 상단 모서리 소형 칩, 짧은 목표 하나, 위치나 모드 부제 선택, 대형 배너 금지 |
| 상황 상호작용 프롬프트 | 하단 중앙 또는 하단 모서리 알약형, 상호작용 대상 근처나 온보딩 중에만, 첫 사용 뒤 또는 이동이 익숙해지면 사라짐 |
| 소형 상태 스트립 | 체력, 에너지, 파티 수, 진행도를 가장자리 좁은 띠에 아이콘, 짧은 라벨, 소형 미터로 |
| 접이식 저널 | 기본 닫힘, 단축키, 버튼, 일시정지로 열림. 긴 글, 로어, 지도 메모, 다단계 목표 |
| 일시정지·설정 모달 | 명시 모달 상태, 활성 동안 pointer lock, drag-look, 카메라 입력 중지 |

예산 지도: 좌상단 목표 칩, 우상단 상태 스트립, 하단 일시 힌트, 나머지는 일시정지 메뉴나 서랍. 안티패턴: 뷰포트를 둘러싼 유리 카드 4~6장, 이동 중 열린 로어 패널, 상시 고정된 조작 목록, 장면과 경쟁하는 대칭 대시보드, 플레이 첫 1초 뒤에도 남은 대형 타이틀 패널. 판정 기준: "persistent information density is low enough that screenshots still read as game scenes, not UI comps."

## 3. 포인터, 터치, 모바일 조작

- 마우스와 터치 핸들러를 따로 두지 않고 Pointer Events 하나로 처리한다.
- 터치 타깃: Apple 44x44 pt, Material "should be at least 48dp by 48dp and must be at least 24dp by 24dp", WCAG 2.2 SC 2.5.8(AA)은 24x24 CSS px 또는 충분한 간격. Jetpack Compose는 보이는 요소가 작아도 터치 영역을 48x48 dp로 넓히므로 Android에서는 넓어진 영역끼리의 겹침이 실제 위험이다 (출처: Android 접근성, https://support.google.com/accessibility/android/answer/7101858?hl=en; WCAG 타깃, https://testparty.ai/blog/wcag-target-size-guide; Compose, https://github.com/cvs-health/android-compose-accessibility-techniques/blob/main/doc/interactions/MinimumTouchTargetSize.md; Apple 요약, https://medium.com/@david-auerbach/ios-accessibility-guidelines-best-practices-for-2025-6ed0d256200e).
- 기준 불일치와 채택: 주요 게임 버튼은 48 CSS px 이상, 감사 하한은 44 CSS px(TOUCH_TARGET_SMALL), 24 CSS px는 규정 최소일 뿐 게임 조작 목표가 아니다.
- 엄지 영역: Hoober의 스마트폰 1,333대 관찰에서 약 75%가 엄지를 쓰고 49%가 한 손 파지였다. 주요 동작은 하단 1/3, 자주 쓰는 컨트롤을 쥔 손 반대편 상단 모서리에 두지 않으며 좌우 반전을 옵션으로 둔다 (출처: A List Apart, https://alistapart.com/article/how-we-hold-our-gadgets/; Smashing, https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users/).
- 가상 조이스틱: 좌측 지정 영역 안의 첫 터치 지점에 스틱을 생성한다(고정 좌표 아님). 핵심 버튼은 엄지가 쓸고 지나가는 호 밖에 둔다. 데드존 반경 10~15%, 시각 반경 60~80 CSS px에 훨씬 큰 보이지 않는 포착 영역은 실무 관행값이며 1차 출처가 없다. Roblox 규칙(좌하단 썸스틱, 우하단 점프 영역에 UI 금지)이 일반화된다 (출처: kitsblox, https://kitsblox.com/blog/fix-roblox-ui-scaling-mobile). 플레이 표면에 `touch-action: none`(스크롤, 확대 제스처 차단), `user-select: none`(길게 눌러 선택 방지).
- 게임패드: 프레임 루프에서 `navigator.getGamepads()`로 폴링한다. 대부분 브라우저에서 버튼을 한 번 눌러야 나타나고(`gamepadconnected`), 버튼과 축 인덱스가 기기마다 달라 재매핑 화면이 필수다. 메뉴는 DOM 레이어를 포커스 가능하게 두고 방향키 내비게이션을 재구현하지 않는다. `:focus-visible`로 포커스를 보이고 `tabindex`는 최소한으로.

## 4. 포인터 락과 카메라 입력 게이팅

openai 규칙: "pause or gate camera-control input when menus, dialogs, or pointer-driven UI are active; keep pointer-lock, drag-to-look and menu interaction states explicit." 금지: 명시적 입력 경계 없이 카메라 조작 상태와 메뉴·모달 상태를 섞기, "letting camera input remain active under modals or inventory panels" (출처: openai web-game-foundations, game-ui-frontend, https://github.com/openai/plugins/tree/main/plugins/game-studio).

| 상태 | 진입 | 카메라 입력 | 커서 | 이탈 |
|-|-|-|-|-|
| 메뉴, 일시정지 | Escape, 일시정지 버튼, lock 해제 감지 | 차단 | 표시 | "계속" 클릭 |
| pointer-locked look | 사용자 클릭에서 `requestPointerLock` | `movementX/Y` | 숨김 | Escape(브라우저가 해제) 뒤 `pointerlockchange` |
| drag-to-look | canvas `pointerdown` | 드래그 중에만 | 표시 | `pointerup` |
| 모달(인벤토리, 대화) | 게임 이벤트 | 차단, `exitPointerLock()` | 표시 | 닫기 |

Pointer Lock 2.0은 W3C Working Draft이며 최신 초안은 2026-02-25 (출처: W3C, https://www.w3.org/TR/2026/WD-pointerlock-2-20260225/). 구현 함정 (출처: testmuai, https://www.testmuai.com/learning-hub/pointer-lock-api-browser-support/; MDN, https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API):
- `unadjustedMovement: true`는 OS 가속 없는 원시 델타를 요청한다. Chrome, Edge는 따르고 Firefox는 무시하며 Safari는 정의되지 않은 동작이다. 거부의 `NotSupportedError`를 잡아 옵션 없이 다시 요청한다.
- 최신 Chrome, Edge, Firefox는 Promise를 반환하고 구형 Chrome과 현재 Safari는 Promise 없이 `pointerlockchange`, `pointerlockerror`만 보낸다. 두 경로를 모두 감싼다.
- Escape 뒤의 다음 `requestPointerLock`은 새 사용자 클릭에서 나와야 한다. 타이머 재잠금은 모든 브라우저에서 실패하므로 조용히 재잠금하는 일시정지 메뉴는 확정 버그다. lock이 풀리면 "클릭하여 계속" 표시를 띄운다.
- 메뉴나 모달을 열 때 `exitPointerLock()`을 부르고 카메라 입력 플래그를 끈다. 감사 도구는 `exitPointerLock` 없는 `requestPointerLock`을 POINTER_LOCK_UNGATED로 보고한다.

## 5. 전체 화면, PWA, 방향

Fullscreen API는 사용자 제스처가 필요하고 iOS Safari는 임의 요소의 `requestFullscreen`을 여전히 제한한다. 전체 화면 여부와 무관하게 full-bleed 레이아웃이 성립해야 하며, 우회로는 PWA display 모드다. 웹 앱 매니페스트에 `display: "fullscreen"`(`standalone`, `minimal-ui` 순 폴백), `viewport-fit=cover`와 HUD 컨테이너의 `env(safe-area-inset-*)` 패딩을 함께 쓰고, 지원하는 곳에서는 Screen Orientation API로 방향을 고정한다. WebView 노치 처리에는 별도 함정이 있다 (출처: ruoyusun, https://ruoyusun.com/2020/10/21/webview-fullscreen-notch.html).

## 6. CSS: 뷰포트 단위, safe area, 반응형 붕괴

- 동적 뷰포트 단위: `svh`(브라우저 바 표시), `lvh`(숨김), `dvh`(실시간 추적). Chrome 108+, Safari 15.4+, Firefox 101+. `100vh`는 큰 뷰포트라 바가 보일 때 넘친다. `100vh` 선언 뒤 `100dvh`를 두어 폴백한다 (출처: sizzy, https://sizzy.co/blog/css-viewport-units/; openreplay, https://blog.openreplay.com/fix-100vh-mobile-viewport/).
- `env()`: `safe-area-inset-top/right/bottom/left`, `safe-area-max-inset-*`, 데스크톱 PWA의 `titlebar-area-*`, Virtual Keyboard API의 `keyboard-inset-*`, `preferred-text-scale`, 폴더블의 `viewport-segment-*`. 폴백 문법은 `env(safe-area-inset-right, 1em)`. viewport meta에 `viewport-fit=cover`가 없으면 인셋이 `0px`이다 (출처: MDN env(), https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env; safe area 해설, https://mohammadshehadeh.com/css/safe-area-insets).
- 출시 패턴: 3D 카메라와 canvas는 노치 영역까지 full-bleed로 그리고 HUD 층만 인셋한다.
- container query와 `cqw`, `cqh`, `cqi`, `cqb`는 Chrome 105+, Firefox 110+, Safari 16+로 Baseline widely available (출처: caniuse, https://caniuse.com/css-container-query-units; web.dev, https://web.dev/articles/baseline-in-action-container-queries). `:has()`, 중첩, `color-mix()`, `oklch()`도 2026년 Baseline이다 (출처: dev.to, https://dev.to/armorbreak/css-in-2026-modern-techniques-you-might-not-know-2026-1lf7).
- 반응형 HUD 붕괴는 두 단계로 설계한다. 넓은 화면: 주 클러스터와 보조 클러스터. 좁은 화면: 주 클러스터 하나와 일시 프롬프트, 라벨을 숨기고 아이콘과 숫자만, 보조 표면은 서랍으로. 표준 브레이크포인트 값은 없으므로 게임마다 정하되 패널 내부는 media query 대신 container query로 자기 폭에 반응하게 한다. 검증 뷰포트는 1280x720과 390x844 두 가지를 기본으로 한다.

## 7. 모션, 블러, 갱신 성능

- 모션 규칙 (출처: openai game-ui-frontend, https://github.com/openai/plugins/tree/main/plugins/game-studio): 상시 마이크로 애니메이션보다 의미 있는 전환 몇 개, 강한 모션은 상태 변화, 보상, 위험, 온보딩에만, 비필수 애니메이션은 reduced-motion 설정을 존중, 3D HUD 모션이 카메라 모션과 경쟁하지 않게 한다.
- `@media (prefers-reduced-motion: reduce)`의 대상은 화면 흔들림, 패럴랙스, 피격 플래시, 카메라 bob이다. 지속시간을 0으로 만들기보다 이동을 크로스페이드로 바꾼다. 모바일 배터리에도 이득이다.
- 시간 기준 (출처: Material 3 motion, https://m3.material.io/styles/motion/easing-and-duration/tokens-specs): 화면 전환 300~700 ms, 화면 내 컴포넌트 100~300 ms, 상태 레이어 50~150 ms. 일시정지 메뉴, 무기 휠처럼 플레이 임계 경로에 있는 전환은 150 ms 이하로 두고 입력을 애니메이션 완료에 묶지 않는다.
- `backdrop-filter: blur()`는 가장 비싼 흔한 HUD 효과다. 전체 뷰포트 유리 오버레이를 여러 겹 쌓으면 중급 Android에서 프레임이 떨어지고, 블러 반경을 애니메이션하면 매 프레임 GPU 합성이 다시 돈다. 블러 표면은 작게, 반경은 고정, 애니메이션은 `opacity`나 `transform`, `will-change`는 곧 움직일 요소에만 쓴다(승격 레이어마다 메모리 비용) (출처: empire-ui, https://empire-ui.com/blog/backdrop-filter-css; MDN backdrop-filter, https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter).
- 텍스트 노드는 값이 바뀔 때만 쓴다. 카운터 10개에 프레임마다 `textContent`를 쓰면 프레임당 레이아웃 무효화가 10번이다. 감사 도구의 HUD_POLLING은 `requestAnimationFrame`을 감싼 함수 안에서 `.textContent`/`.innerHTML` 대입이 3회 이상이면 보고한다. 테마 전환은 클래스 재작성 대신 CSS custom property로.

## 8. 모델에게 게임 UI를 요청하는 프롬프트

요청 재료 (출처: openai game-ui-frontend, frontend-prompts, https://github.com/openai/plugins/tree/main/plugins/game-studio): 게임 판타지, 카메라나 시점, 플레이어 동사, HUD 층, 3D면 카메라·조작 모드, 모션 톤, 데스크톱과 모바일 기대치, 플레이필드 보호와 점진적 노출 전략(progressive disclosure), 피할 안티패턴 목록. 아래 원문을 채워 쓴다.

HUD 구현 프롬프트:

```text
Design and implement the HUD for a browser game.

Game fantasy: <genre and world>
Viewpoint: <top-down, side-view, tactical grid, third-person, first-person>
Primary verbs: <attack, move, cast, build, dodge, inspect>
HUD zones: <top status, bottom command bar, side objectives, modal panels>
Tone: <ornate, rugged, clean sci-fi, painterly, arcade>
Motion: <restrained, snappy, dramatic only on important state changes>
Platforms: desktop and mobile
Constraints: readable over active gameplay, DOM-based overlays, CSS variables, no generic dashboard look
Playfield protection: keep the central play area clear during normal play, prefer one primary persistent HUD cluster, and move long-form notes or controls behind menus
Avoid: flat admin UI, default font stack, cluttered overlays, constant micro-animation, equal-weight cards around every edge, broad always-on panels that cover the world
```

저크롬 3D 스타터 프롬프트:

```text
Design the initial playable HUD for a browser 3D game.

Goal: the first screen should feel playable in under 3 seconds, not like a dashboard.
Camera mode: <third-person, first-person, orbit, rail>
Primary verbs: <move, inspect, interact, attack, build>
Persistent UI budget:
- one compact objective chip or status cluster
- one optional small secondary surface
- one transient controls or interaction hint

Interaction rules:
- keep the center of the playfield clear
- keep the lower-middle playfield mostly clear during normal play
- lore, notes, quest details, and long control lists live behind a drawer, pause menu, or toggle
- modal and pause states must gate camera input correctly

Avoid:
- giant title cards over live gameplay
- field notes, controls, and objectives all open at once
- equally weighted glass panels in every corner
- full-screen overlay chrome during normal movement
```

기존 프롬프트에 덧붙이는 한 줄:

```text
Default to a low-chrome playable HUD. Keep the central playfield clear. Use one compact objective chip, one small status surface, and transient prompts. Put lore, field notes, full controls, and long checklists behind a drawer or pause menu. Avoid equal-weight boxed panels in every corner.
```

메뉴 셸 요청에는 "Keep the menus visually tied to the game world, not to a SaaS app aesthetic."를, 3D 오버레이 요청에는 "keyboard and pointer states must be explicit"를 붙인다.

## 9. WebGPU 2026과 WebXR UI

WebGPU는 2026년 1월 Baseline에 도달했다. Chrome, Edge는 v113(2023-05, Linux는 2024 플래그 해제), Safari 26.0은 2025-09(macOS Tahoe 26, iOS 26, iPadOS 26, visionOS 26), Firefox는 Windows v141(2025-07)과 macOS Tahoe 26 ARM64 v145이며 Linux, Android, Intel Mac은 2026년 중 추적 중이다. 권장: WebGPU 1차 경로에 약 5~10% 꼬리(주로 구형 Safari와 Linux Firefox)용 WebGL2 폴백 (출처: gpuweb, https://github.com/gpuweb/gpuweb/wiki/Implementation-Status; utsubo, https://www.utsubo.com/blog/frontier-web-apis-2026-production-ready; webgpu.com, https://www.webgpu.com/news/webgpu-hits-critical-mass-all-major-browsers/). Phaser 4는 WebGL2이므로 WebGPU 1차 권고는 three.js, Babylon.js, PixiJS 경로에만 해당한다 (출처: Phaser 3 vs 4, https://phaser.io/news/2026/05/phaser-3-vs-phaser-4). three.js는 `renderer.setAnimationLoop`가 WebXR, WebGPU에 안전한 루프다. DOM HUD는 렌더러 백엔드와 독립이라 백엔드 전환의 영향을 받지 않는다.

WebXR DOM Overlays는 불안정 표시가 붙은 W3C Working Draft다. 몰입 세션 동안 DOM 요소 하나가 투명한 2D 사각형으로 렌더링되고, 컨트롤러 광선이 pointer와 click 이벤트를 보내며, `beforexrselect`로 특정 오버레이 영역의 XR 입력을 억제하고, `:xr-overlay` 가상 클래스로 몰입 중 스타일을 준다. Fullscreen API와 통합된다 (출처: W3C, https://www.w3.org/TR/webxr-dom-overlays-1/; immersive-web, https://immersive-web.github.io/dom-overlays/). VR 텍스트 거리와 타깃 크기는 references/platform-lenses.md 참조.

## 10. 감사 통과 HUD 골격

아래 117줄 골격은 구조상 `scripts/ui-audit.mjs`의 발견이 0건이다. 대응 관계: 위치는 `inset`에 `vw`/`vh`와 `env(safe-area-inset-*)`의 `calc()`(ABS_DESIGN_PX, NO_SAFE_AREA), 폰트는 `clamp(1rem, ...)`와 `1rem`(기본 `--min-font` 12 통과, PC 기준 18에서는 FONT_TOO_SMALL), 상시 HUD 규칙에 폭과 높이를 뷰포트 단위로 고정하지 않음(HUD_COVERAGE_OVER_BUDGET), 중앙 요소는 `hidden` 속성의 `.modal`뿐(CENTER_OVERLAY_PERSISTENT), 버튼 `min-width`/`min-height` 48px(TOUCH_TARGET_SMALL), `button:focus-visible`(NO_FOCUS_STYLE), `prefers-reduced-motion` 블록(NO_REDUCED_MOTION), 일시정지 시 `exitPointerLock()`(POINTER_LOCK_UNGATED), `hud:health` CustomEvent 구독과 rAF 루프 없는 갱신(HUD_POLLING). 입력 게이팅은 4절 상태 표를 따른다: 카메라 입력은 lock 상태에서만, lock이 풀리면 일시정지를 열고, 재잠금은 "계속" 클릭에서만.

HTML, CSS, JavaScript (2026 Baseline 브라우저, ES module):

```html
<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>HUD skeleton</title>
<style>
:root {
  --ink: #f4f1e8; --plate: #10141a; --accent: #3dd9b8; --focus: #ffd166;
  --font: "Pretendard", "Noto Sans KR", system-ui, sans-serif;
}
html, body { margin: 0; height: 100%; background: #0b0e12; overflow: hidden; user-select: none; }
#game { display: block; width: 100vw; height: 100vh; height: 100dvh; touch-action: none; }
.hud-chip, .hud-status, .hud-hint {
  position: fixed;
  z-index: 10;
  pointer-events: none;
  font-family: var(--font);
  font-size: clamp(1rem, 0.9rem + 0.4vw, 1.25rem);
  color: var(--ink);
  background: var(--plate);
  border-radius: 0.5rem;
  padding: 0.4em 0.8em;
}
.hud-chip   { inset: calc(2vh + env(safe-area-inset-top)) auto auto calc(2vw + env(safe-area-inset-left)); max-width: 34vw; }
.hud-status { inset: calc(2vh + env(safe-area-inset-top)) calc(2vw + env(safe-area-inset-right)) auto auto; display: flex; gap: 0.5em; align-items: center; }
.hud-hint   { inset: auto auto calc(3vh + env(safe-area-inset-bottom)) calc(2vw + env(safe-area-inset-left)); transition: opacity 200ms ease-out; }
.hud-hint[hidden] { display: block; opacity: 0; }
.meter { display: inline-block; width: 6rem; height: 0.5rem; background: #2a313b; border-radius: 0.25rem; overflow: hidden; }
.meter > i { display: block; height: 100%; width: 100%; background: var(--accent); transform-origin: left; transition: transform 150ms ease-out; }
.hud-status button, .modal button {
  pointer-events: auto; min-width: 48px; min-height: 48px; font-size: 1rem;
  color: #10141a; background: #3dd9b8; border: 0; border-radius: 0.5rem;
}
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
.modal { position: fixed; inset: 0; display: grid; place-items: center; background: rgb(8 10 14 / 0.72); z-index: 20; }
.modal[hidden] { display: none; }
.modal-panel { color: var(--ink); background: var(--plate); font-family: var(--font); padding: 1.5rem; border-radius: 0.75rem; }
@media (max-width: 600px) {
  .hud-chip { max-width: 56vw; }
  .hud-status .label { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .meter > i { transition: none; }
  .hud-hint { transition: opacity 1ms; }
}
</style>
</head>
<body>
<canvas id="game" aria-label="게임 화면"></canvas>
<div class="hud-chip" id="objective">등불 다리에 도달하라</div>
<div class="hud-status">
  <span class="label">HP</span> <span id="hp">100</span> <span class="meter"><i></i></span>
  <button type="button" id="pause-btn" aria-label="일시정지">II</button>
</div>
<div class="hud-hint" id="hint">클릭하면 시점 고정, WASD 이동, Esc 일시정지</div>
<div class="modal" id="pause" role="dialog" aria-modal="true" aria-labelledby="pause-title" hidden>
  <div class="modal-panel">
    <h2 id="pause-title">일시정지</h2>
    <button type="button" id="resume">계속</button>
  </div>
</div>
<script type="module">
const canvas  = document.getElementById('game');
const modal   = document.getElementById('pause');
const hint    = document.getElementById('hint');
const hpText  = document.getElementById('hp');
const hpFill  = document.querySelector('.meter > i');
const input   = { cameraEnabled: false, yaw: 0, pitch: 0 };

function lockPointer() {
  const result = canvas.requestPointerLock({ unadjustedMovement: true });
  if (result && typeof result.catch === 'function') {
    result.catch((err) => { if (err.name === 'NotSupportedError') canvas.requestPointerLock(); });
  }
}
function openPause() {
  modal.hidden = false;
  document.querySelector('.hud-status').inert = true;
  input.cameraEnabled = false;
  if (document.pointerLockElement) document.exitPointerLock();
  document.getElementById('resume').focus();
}
function closePause() {
  modal.hidden = true;
  document.querySelector('.hud-status').inert = false;
  lockPointer();
}

canvas.addEventListener('click', () => { if (modal.hidden) lockPointer(); });
document.getElementById('resume').addEventListener('click', closePause);
document.getElementById('pause-btn').addEventListener('click', openPause);
document.addEventListener('pointerlockchange', () => {
  input.cameraEnabled = document.pointerLockElement === canvas;
  if (input.cameraEnabled) hint.hidden = true;
  else if (modal.hidden) openPause();
});
document.addEventListener('pointerlockerror', () => { input.cameraEnabled = false; if (modal.hidden) openPause(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.hidden) openPause(); });
canvas.addEventListener('pointermove', (e) => {
  if (!input.cameraEnabled) return;
  input.yaw   -= e.movementX * 0.002;
  input.pitch -= e.movementY * 0.002;
});

document.addEventListener('hud:health', (e) => {
  const { current, max } = e.detail;
  hpText.textContent = String(current);
  hpFill.style.transform = `scaleX(${current / max})`;
});
document.addEventListener('hud:objective', (e) => {
  document.getElementById('objective').textContent = e.detail.text;
});
document.dispatchEvent(new CustomEvent('hud:health', { detail: { current: 72, max: 100 } }));
</script>
</body>
</html>
```

실행:

```bash
node scripts/ui-audit.mjs path/to/hud.html
node scripts/ui-audit.mjs path/to/hud.html --json --budget 20
```

발견이 없으면 "No findings."와 종료 코드 0, 발견이 있으면 코드별 표와 0이 아닌 종료 코드를 낸다. 한계: 정적 검사는 판정이 아니라 스크린샷에서 볼 곳을 고르는 선별이다. LOW_CONTRAST는 같은 규칙 안의 불투명 리터럴 색 쌍만 계산하므로 `var()` 테마는 평가되지 않는다. 이 골격의 팔레트는 본문 #f4f1e8 대 #10141a가 16.35:1, 버튼 #10141a 대 #3dd9b8이 10.39:1로 WCAG 4.5:1을 넘는다. DOM 오버레이는 런타임에 axe-core로 추가 검사하고, axe가 볼 수 없는 canvas 내용은 픽셀 지표로 확인한다 (출처: axe-core, https://github.com/dequelabs/axe-core).

## 체크리스트
- [ ] 텍스트 중심 UI(메뉴, 설정, 저널)가 canvas가 아니라 형제 DOM 레이어에 있는가
- [ ] 오버레이 컨테이너가 `pointer-events: none`이고 상호작용 요소만 `auto`인가
- [ ] 상시 HUD가 뷰포트의 25% 이하(목표 20%)이고 중앙, 하단 중앙이 비었으며 저널과 로어가 기본 닫힘인가
- [ ] 주요 터치 버튼이 48 CSS px 이상이고 플레이 표면에 `touch-action: none`이 있는가
- [ ] 메뉴와 모달이 열리면 카메라 입력이 차단되고 `exitPointerLock()`이 호출되는가
- [ ] pointer lock 재요청이 새 사용자 클릭에서만 일어나고 Promise와 이벤트 경로를 모두 처리하는가
- [ ] viewport meta에 `viewport-fit=cover`가 있고 HUD가 `env(safe-area-inset-*)`로 인셋되는가
- [ ] `prefers-reduced-motion`에서 흔들림, 패럴랙스, 플래시가 줄거나 크로스페이드로 바뀌는가
- [ ] `backdrop-filter`가 전체 뷰포트 요소에 없고 블러 반경을 애니메이션하지 않는가
- [ ] HUD 텍스트가 상태 변경 이벤트에서만 갱신되는가
- [ ] 게임패드 폴링이 프레임 루프에 있고 재매핑 화면이 있는가
- [ ] `node scripts/ui-audit.mjs <HUD 경로>`가 발견 0건인가

## 출처
- https://github.com/openai/plugins/tree/main/plugins/game-studio
- https://support.google.com/accessibility/android/answer/7101858?hl=en
- https://testparty.ai/blog/wcag-target-size-guide
- https://github.com/cvs-health/android-compose-accessibility-techniques/blob/main/doc/interactions/MinimumTouchTargetSize.md
- https://medium.com/@david-auerbach/ios-accessibility-guidelines-best-practices-for-2025-6ed0d256200e
- https://alistapart.com/article/how-we-hold-our-gadgets/
- https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users/
- https://kitsblox.com/blog/fix-roblox-ui-scaling-mobile
- https://www.w3.org/TR/2026/WD-pointerlock-2-20260225/
- https://www.testmuai.com/learning-hub/pointer-lock-api-browser-support/
- https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API
- https://ruoyusun.com/2020/10/21/webview-fullscreen-notch.html
- https://sizzy.co/blog/css-viewport-units/
- https://blog.openreplay.com/fix-100vh-mobile-viewport/
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env
- https://mohammadshehadeh.com/css/safe-area-insets
- https://caniuse.com/css-container-query-units
- https://web.dev/articles/baseline-in-action-container-queries
- https://dev.to/armorbreak/css-in-2026-modern-techniques-you-might-not-know-2026-1lf7
- https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- https://empire-ui.com/blog/backdrop-filter-css
- https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter
- https://github.com/gpuweb/gpuweb/wiki/Implementation-Status
- https://www.utsubo.com/blog/frontier-web-apis-2026-production-ready
- https://www.webgpu.com/news/webgpu-hits-critical-mass-all-major-browsers/
- https://phaser.io/news/2026/05/phaser-3-vs-phaser-4
- https://www.w3.org/TR/webxr-dom-overlays-1/
- https://immersive-web.github.io/dom-overlays/
- https://github.com/dequelabs/axe-core
