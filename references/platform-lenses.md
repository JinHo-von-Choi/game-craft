# 플랫폼 렌즈

언제 읽는가: 대상 플랫폼이 정해졌거나 scripts/project-inventory.mjs가 렌즈를 제안했을 때, 그 플랫폼의 UX와 UI 제약을 설계와 검수에 반영할 때.
산출물: 플랫폼별 수치 제약, 검증해야 할 증거, 렌즈 이름과 절의 대응.

렌즈는 기능 의무가 아니라 작업을 바꿀 수 있는 질문이며 현행 플랫폼 문서를 대체하지 않는다 (출처: kalelooz/game-x, https://github.com/kalelooz/game-x). 인증 요건, 스토어 정책, 수수료처럼 시간에 민감한 항목은 제출 시점의 1차 문서로 다시 확인한다. HUD 예산은 references/ui-hud-principles.md, 엔진별 구현은 references/ui-engine-cookbook.md, 접근성 전체 목록은 references/accessibility.md 참조.

| 전달 대상 | 추가로 요구되는 증거 (game-x) |
|-|-|
| 데스크톱과 휴대형 | 의도한 하드웨어, 디스플레이 배율, 입력 전환, suspend/resume, 프레임 페이싱 |
| 모바일과 터치 | 손가락 가림, safe area, 중단, 발열 한계, 복원 동작 |
| 웹 | 포커스 이탈, 포인터와 오디오 권한, 로딩, 저장소 실패, 실제 지원 브라우저 |
| 콘솔과 컨트롤러 | 포커스 내비게이션, 기기 분실, 사용자 전환, safe area, 현행 플랫폼 요건 |
| VR과 공간 | 편안함, 기준 좌표계, 트래킹 상실, 상호작용 도달 거리, 대표 헤드셋 성능 |

장르별 렌즈 질문은 references/genre-lenses.md 참조.

## 목차

- [1. 모바일](#1-모바일)
- [2. 콘솔](#2-콘솔)
- [3. PC와 Steam Deck](#3-pc와-steam-deck)
- [4. VR](#4-vr)
- [5. 클라우드 게이밍](#5-클라우드-게이밍)
- [6. 웹 (요약)](#6-웹-요약)
- [7. 한국 시장](#7-한국-시장)
- [플랫폼 판별 표](#플랫폼-판별-표)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 모바일

### 손과 엄지

Steven Hoober가 사용 중인 스마트폰 1,333대를 관찰한 결과 약 75%가 엄지로 조작했고, 한 손 쥐기 49%, 받쳐 쥐기 36%, 두 손 15%였다. 한 손 쥐기의 도달 호는 쥐는 손 쪽 아래 모서리에서 퍼지며 반대편 위 모서리가 가장 닿기 어렵다 (출처: A List Apart, https://alistapart.com/article/how-we-hold-our-gadgets/ ; Smashing Magazine, https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users/).

배치 규칙:
- 주 행동은 아래쪽 1/3에 둔다.
- 파괴적 행동은 자연스러운 엄지 호 밖에 둔다.
- 자주 쓰는 컨트롤을 반대편 위 모서리에 두지 않는다.
- 왼손잡이를 위한 좌우 반전 옵션을 둔다.
- GAG 기본 등급은 상호작용 요소를 "크고 넉넉한 간격으로, 특히 작은 화면이나 터치 화면에서" 요구한다 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/).
- 가상 스틱은 고정 좌표가 아니라 왼쪽 영역 안의 첫 터치 지점에 생성하고, 스틱(좌하단)과 점프(우하단) 영역에는 다른 UI를 두지 않는다 (출처: KitsBlox, https://kitsblox.com/blog/fix-roblox-ui-scaling-mobile).

### 터치 타깃

| 기준 | 최소값 |
|-|-|
| Apple | 44x44 pt |
| Material | 48x48 dp 권장, 24x24 dp 필수 |
| WCAG 2.2 SC 2.5.8 (AA) | 24x24 CSS px 또는 인접 타깃과 충분한 간격 |

(출처: Google Accessibility, https://support.google.com/accessibility/android/answer/7101858?hl=en ; TestParty, https://testparty.ai/blog/wcag-target-size-guide)

Jetpack Compose는 보이는 요소가 작아도 보이지 않는 터치 영역을 48x48 dp로 넓히므로 안드로이드에서는 작은 타깃보다 넓어진 영역끼리의 겹침이 실제 위험이다 (출처: CVS Health, https://github.com/cvs-health/android-compose-accessibility-techniques/blob/main/doc/interactions/MinimumTouchTargetSize.md). 모바일 최소 글자 크기는 100 DPI에서 18 px, 200 DPI에서 36 px, 400 DPI에서 72 px로 DPI에 선형 비례한다 (출처: XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101). scripts/ui-audit.mjs의 TOUCH_TARGET_SMALL, FONT_TOO_SMALL이 정적 위반을 찾는다.

### 노치와 컷아웃

안드로이드는 Android 9(API 28)부터 디스플레이 컷아웃을 제공하며 `WindowInsetsCompat.getDisplayCutout()`으로 safe inset과 경계 상자를 얻는다. targetSdk 35(Android 15) 이상 앱은 edge-to-edge가 강제되므로 inset 처리가 필수다. 플랫폼 경고: 컷아웃 영역은 터치 감도가 낮을 수 있으므로 정밀 터치가 필요한 요소를 두지 않는다 (출처: Android Developers, https://developer.android.com/develop/ui/views/layout/display-cutout ; Android edge-to-edge, https://developer.android.com/develop/ui/views/layout/edge-to-edge). iOS는 `safeAreaLayoutGuide`를 쓰고 상태 표시줄, Dynamic Island, 홈 인디케이터 아래에 필수 콘텐츠를 두지 않는다. 표준 패턴은 3D 카메라는 컷아웃까지 꽉 채워 렌더하고 HUD 레이어만 inset하는 것이다. 웹은 `viewport-fit=cover`와 `env(safe-area-inset-*)` 패딩, 전체 화면 오버레이에는 `100dvh`를 쓴다 (출처: modern-css, https://modern-css.com/articles/modern-css-units-you-should-know/). ui-audit.mjs의 NO_SAFE_AREA 참조.

### 중단 처리와 세션 길이

전화, 알림, 잠금, 저메모리 종료를 언제든 견딘다. 백그라운드 진입 시 자동 일시정지하고, 종료가 아니라 백그라운드 진입 시점에 상태를 저장하며, 진행 중인 구매를 잃지 않고, OS 중단 때문에 시간제 이벤트에서 불이익을 주지 않으며, 메인 메뉴가 아니라 정확히 그 화면으로 복원한다.

모바일 세션 중앙값은 5~6분, 하루 약 4회다 (출처: GameAnalytics 2025, https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks). 핵심 루프는 3~7분 안에 만족스러운 멈춤 지점에 도달하게 만들고 저장과 보상을 루프 경계에 둔다. 측정과 기준치는 references/playtesting-and-telemetry.md 참조.

### 배터리와 발열

공개된 수치 기준은 없다. 대신 증거를 요구한다: 대표 기기에서 지속 세션을 돌려 프레임 페이싱이 발열로 떨어지는지 기록한다. 프레임 상한 옵션, 메뉴와 정지 화면의 렌더 빈도 저하, reduced-motion 존중은 배터리에도 이득이다. 모바일 사용성 휴리스틱(Korhonen, Koivisto)은 중단, 한 손 사용, 조명 변화, 배터리를 별도 모듈로 다룬다 (출처: MobileHCI 2006, https://dl.acm.org/doi/10.1145/1152215.1152218).

## 2. 콘솔

### 10-foot UI

10-foot UI는 약 3.0 m의 TV 시청 거리를 가정하며 정보 밀도는 데스크톱이 아니라 휴대폰 수준으로 둔다 (출처: Wikipedia, https://en.wikipedia.org/wiki/10-foot_user_interface ; Smashing Magazine, https://www.smashingmagazine.com/2025/09/designing-tv-principles-patterns-practical-guidance/).

| 기준 | 값 |
|-|-|
| XAG 101 콘솔 최소 기본 글자 | 1080p에서 26 px, 4K에서 52 px (본문 높이: 디센더, x-height, 어센더 합) |
| Amazon Fire TV (GAG 인용) | 10피트 거리 1080p에서 28 px |
| 글자 확대 | 최소 크기의 200%까지 내용 손실 없이 |

(출처: XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101 ; GAG, https://gameaccessibilityguidelines.com/use-an-easily-readable-default-font-size/)

채택 규칙: 1080p 콘솔 목표 28 px, 하한 26 px. Switch는 공개 타이포그래피 지침이 없고 Lotcheck가 NDA이므로 Nintendo 수치를 인용하지 않는다.

### Safe area

| 출처 | 값 |
|-|-|
| EBU R95 방송 기준 | action safe 가장자리당 3.5%, graphics safe 가장자리당 5% |
| 콘솔 실무 관례 | 90% 안쪽 필수(가장자리당 5%), 80% 안쪽 권장(가장자리당 10%) |
| Fire TV 설계 문서 | 제목과 주요 행동을 폭, 높이 약 95% 안에 |
| PlayStation TRC | NDA. 공개 유통 수치 90% |

(출처: EBU R95 재수록, https://www.scribd.com/document/73777630/r095 ; Ryan Markel, https://ryanmarkel.com/7884/title-safe/ ; Amazon Fire TV, https://developer.amazon.com/docs/fire-tv/design-and-user-experience-guidelines.html ; iXie, https://www.ixiegaming.com/blog/console-compliance-testing/)

자료가 95%, 90%, 80%로 갈린다. 현행 공개 Xbox Requirements 16.3판(2026-07-01)에는 번호가 붙은 safe area 요건이 없다 (출처: Microsoft GDK, https://learn.microsoft.com/en-us/gaming/gdk/docs/store/policies/console/certification-requirements?view=gdk-2510). 채택 규칙: 필수 HUD와 상호작용은 90% 안쪽, 텍스트와 수치는 가능하면 80% 안쪽. safe area 크기 조절 설정을 둔다.

### 인증 범주 (개요)

공개 Xbox 요건 중 UI에 걸리는 항목: XR-003 막다른 메뉴나 접근 불가 메뉴 없음, XR-130 게임패드 내비게이션 지원, XR-046 최신 gamertag 16자(# 접미사 포함) 또는 클래식 15자 전부 표시, XR-047 표시 이름이 나열되는 곳에서 gamercard 접근, XR-022 공식 Terminology List 용어만 사용 (출처: Microsoft GDK, https://learn.microsoft.com/en-us/gaming/gdk/docs/store/policies/console/certification-requirements?view=gdk-2510). 플랫폼 공통 점검 범주는 포커스 내비게이션, 컨트롤러 분실과 재연결, 사용자 전환, safe area, suspend/resume이다. 세부 수치와 절차는 NDA 문서에 있으므로 여기서 추정하지 않는다.

### 컨트롤러 전용 내비게이션

- 화면이 열리면 기본 포커스를 코드로 지정한다. Unity uGUI는 `EventSystem.current.SetSelectedGameObject(target)`, Godot 4는 `_ready()`에서 `$StartButton.grab_focus.call_deferred()`. 지정하지 않으면 포커스가 null이고 게임패드가 아무것도 하지 않는다 (출처: Godot docs, https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html ; Unity docs, https://docs.unity3d.com/Packages/com.unity.ugui@1.0/api/UnityEngine.EventSystems.EventSystem.html).
- 불규칙한 배치는 Automatic 대신 명시적 이웃을 지정한다(Unity Explicit, Godot `focus_neighbor_*`).
- 포커스는 항상 보이고, 이동은 결정적이며 되돌릴 수 있다(XAG 112, 113). 포인터가 필요한 곳이 없어야 한다 (출처: XAG, https://learn.microsoft.com/en-us/gaming/accessibility/guidelines).
- 뒤로 버튼은 항상 화면 스택을 하나 꺼낸다. 모달은 포커스를 가둔다. 구조는 references/ui-layout-and-screens.md 참조. ui-audit.mjs의 NO_FOCUS_STYLE이 포커스 스타일 누락을 찾는다.

### Suspend/resume과 기기 분실

resume 후 시뮬레이션은 일시정지 상태로 돌아오고 네트워크 세션을 재검증한다. 컨트롤러 연결이 끊기면 즉시 일시정지하고 재연결 안내를 띄운다. 사용자 전환 시 저장 데이터와 설정의 소유자가 바뀌는지 확인한다.

## 3. PC와 Steam Deck

PC와 VR의 XAG 최소 글자는 1080p에서 18 px, 4K에서 36 px다 (출처: XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101).

### Steam Deck Verified

네 범주 (출처: Steamworks, https://partner.steamgames.com/doc/steamhardware/compat ; Steam Deck, https://www.steamdeck.com/en/verified):
- Input: Deck의 물리 컨트롤로 완전한 컨트롤러 지원. 기본 컨트롤러 설정만으로 모든 콘텐츠 접근. 화면 글리프는 활성 입력 기기와 일치하고, 활성 입력이 아니면 마우스와 키보드 글리프를 표시하지 않는다. 텍스트 입력은 Steamworks 화상 키보드를 호출하거나 사용자 언어로 컨트롤러 입력을 제공한다.
- Display: 1280x800(선호) 또는 1280x720 지원. 30 cm 거리에서 읽혀야 하며 최소 글자 높이 9 px, 권장 12 px(1280x800 기준).
- Seamlessness: 미지원 경고 없음. 런처도 컨트롤러로 조작 가능해야 한다.
- System support: 기본 그래픽 설정으로 800p에서 30 fps. 비네이티브 타이틀은 Proton으로 실행된다.

흔한 탈락 원인은 키보드 우선 메뉴, 1280x800에서 읽히지 않는 UI, 데스크톱에서만 조작되는 서드파티 런처, 데스크톱 기준 기본 그래픽 설정이다 (출처: GamineAI, https://gamineai.com/blog/steam-deck-verified-review-2026-submission-fails-small-team-builds).

### 컨트롤러 글리프

패드를 vendor/product ID나 입력 API의 기기 유형으로 식별해 글리프 세트(Xbox, PlayStation, Switch, 범용)를 고른다. 마지막 사용 기기를 추적해 세션 중 전환(패드 간 전환 포함) 시 프롬프트를 다시 그린다. 식별되지 않은 컨트롤러에는 틀린 브랜드 글리프 대신 범용 글리프를 쓴다. 글리프를 물리 키가 아니라 액션에 묶어 리바인딩이 프롬프트에 자동 반영되게 한다. Valve는 Steam Input API를 권한다 (출처: Steamworks, https://partner.steamgames.com/doc/steamdeck/compat). 무료 글리프 자산: Xelu's Free Controller and Key Prompts, 500개 이상, CC0 (출처: Those Awesome Guys, https://thoseawesomeguys.com/prompts).

### 기본 설정과 화면비

기본값은 대상 하드웨어에서 바로 플레이 가능한 품질이어야 한다. 해상도와 표시 모드 변경에는 15초 무응답 시 되돌리는 확인을 두고, 모든 설정 화면에 기본값 복원을 둔다. 1인칭 FOV는 흔히 90~110도 범위다 (출처: Club386, https://www.club386.com/pc-game-graphics-settings-guide/). 울트라와이드에서 코너 앵커는 HUD를 주변 시야로 밀어낸다. 중심와 시야는 약 2도이고 중심에서 약 20도를 넘으면 시력이 한 자릿수 가까이 떨어지므로 (출처: EQUIS Lab, http://dundee.cs.queensu.ca/wiki/index.php/Peripheral_Vision_in_Games.html), 핵심 HUD를 중앙 16:9 영역 경계에 앵커하는 옵션을 둔다. Godot의 stretch aspect `expand`는 넓어진 영역을 드러내고 HUD 코너를 그 영역에 앵커한다 (출처: Godot docs, https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html).

## 4. VR

### 편안함과 이동

GAG 기본 등급은 VR 시뮬레이션 멀미 유발 요소를 피하라고 요구한다 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/). Meta 이동 지침: teleport와 snap turn을 기본값으로, smooth locomotion과 smooth turn은 선택으로 둔다. 재시작 없이 변경 가능하게 하고, 가속은 짧고 드물게, 이동 중 주변부를 어둡게 하는 vignette를 쓰고, judder를 막기 위해 일관된 프레임률을 유지한다 (출처: Meta, https://developers.meta.com/horizon/design/locomotion-best-practices/ ; Meta, https://developers.meta.com/horizon/design/locomotion-comfort-usability/). Meta 공개 문서는 snap turn 각도, 이동 속도, vignette 비율 수치를 발표하지 않았다. 30도나 45도 snap turn은 커뮤니티 관례로만 표기한다.

### UI 거리와 각크기

- 읽는 UI는 약 2~3 m에 두고, 약 1.2 m보다 가까우면 눈의 피로가 생기기 쉽다 (출처: Pintsized Robot Ninja, https://medium.com/pintsizedrobotninja/comfortable-viewing-distances-in-xr-834aaec10df9). 채택 범위: 1.2~3 m, 기본 2 m 전후.
- 크기는 픽셀이 아니라 각도로 정한다. DMM은 1 m 거리의 1 mm이며 DMM으로 지정한 요소는 거리와 무관하게 각크기를 유지한다 (출처: Ryan Hinojosa, https://www.ryanhinojosa.com/2018/01/08/device-independent/). 본문 텍스트는 약 24 DMM.
- 상호작용 타깃은 약 52x52 mm(1 m 기준, 시각 약 3도), 최소 약 35 mm(2도) (출처: Kinomoto, https://medium.com/kinomoto-mag/optimizing-ui-design-for-vr-tips-and-guidelines-1e4574efd566).
- "텍스트는 1도"라는 주장은 확인되지 않는다. 1도는 고대비 텍스트 가독성의 하한에 가까우므로 목표가 아니라 피해야 할 바닥으로 취급한다.
- XAG 101은 VR의 최소 글자를 PC와 같은 1080p 기준 18 px로 둔다 (출처: XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101).

### 프레임률

인용한 공개 편안함 문서는 수치 하한을 제시하지 않고 일관된 프레임률만 요구한다. 대상 헤드셋 스토어의 제출 요건에서 목표 주사율을 확인하고, 대표 헤드셋에서 트래킹 상실, 기준 좌표계 재설정, 상호작용 도달 거리를 함께 기록한다.

## 5. 클라우드 게이밍

| 지표 | 값 |
|-|-|
| 클라우드 왕복 지연, 수용 가능한 QoE 상한 | 약 80 ms (출처: TU Darmstadt, https://www.kom.tu-darmstadt.de/papers/LWD+14.pdf) |
| 사실상 인지 불가 | 20 ms 이하 (출처: Parks Associates, https://www.parksassociates.com/blogs/press-releases/the-truth-about-latency-in-cloud-gaming) |
| 60 fps 액션 게임 로컬 지연 바닥 | 입력과 시뮬레이션 1프레임, 렌더 1프레임, 표시 1프레임으로 약 50 ms |

게임 로직이 원격에서 돌기 때문에 지연 대응은 설계로 한다. 60~80 ms 왕복을 견디는 입력 체계를 고른다(프레임 단위 패링을 유일한 방어 수단으로 두지 않는다). 입력 버퍼와 coyote time 같은 관용 창을 넉넉히 둔다. 정밀한 마우스 조준에 기대는 UI를 피한다. 스트림이 압축되므로 글자는 콘솔급 크기로, 1픽셀 선과 저대비 그라디언트를 피하고, 광류가 클 때 매크로블록이 심해지므로 reduce motion 옵션을 둔다. XAG 101은 Xbox Game Streaming에 모바일과 같은 DPI 비례 최소 글자를 적용한다. 관용 창 수치는 references/ux-and-game-feel.md 참조.

## 6. 웹 (요약)

세부는 references/web-game-ui.md에 있다. 핵심만 적는다.
- 게임 세계는 canvas나 WebGL, 텍스트가 많은 UI는 DOM. 매 프레임 바뀌는 수치는 canvas, 읽고 조작하는 메뉴는 DOM으로 나누는 혼합형이 기본이다. DOM HUD 컨테이너는 `pointer-events: none`, 상호작용 자식만 다시 켠다 (출처: openai/plugins game-studio, https://github.com/openai/plugins).
- 데스크톱 지속 HUD는 뷰포트의 약 20~25% 이내, 주 클러스터 하나와 작은 보조 클러스터 하나, 중앙과 하단 중앙은 평상시 비워 두고, 첫 화면은 몇 초 안에 플레이 가능하게 느껴져야 한다 (출처: openai/plugins game-studio, https://github.com/openai/plugins).
- Pointer Events로 마우스와 터치를 통합한다. Pointer Lock과 fullscreen은 사용자 제스처에서 요청하고, `pointerlockchange`를 처리해 "클릭하여 재개" 안내를 띄운다. iOS Safari는 임의 요소의 `requestFullscreen`을 여전히 제한한다. 플레이 표면에는 `touch-action: none`.
- 전체 화면 크기의 `backdrop-filter`는 중급 안드로이드에서 프레임을 떨어뜨린다. ui-audit.mjs의 POINTER_LOCK_UNGATED, HUD_POLLING, HUD_COVERAGE_OVER_BUDGET가 웹 위반을 찾는다.

## 7. 한국 시장

### 시장 구조

한국콘텐츠진흥원 2024 게임이용자 실태조사: 게임 이용률 59.9%(2022년 74.4%에서 하락), 이용자 중 모바일 91.7%, PC 53.8%, 콘솔 26.7%, 최근 1년 PC방 이용 47.2%, 주 1회 이상 이용자의 월 방문 7.4회 (출처: KOCCA, https://www.kocca.kr/kocca/bbs/view/B0000147/2007554.do?menuNo=204153 ; 지디넷코리아, https://zdnet.co.kr/view/?no=20250102104131). 2024년 국내 게임 산업 매출은 23.85조 원, 플랫폼 비중은 모바일 59%, PC 25.2%, 콘솔 5%다 (출처: 82crafted, https://82crafted.com/tech/korean-pc-bang-explained).

### PC방 세션

2024년 10월 기준 PC방 약 7,280곳, 2024년 평균 시간당 요금 회원 1,246원, 비회원 1,459원 (출처: 82crafted, https://82crafted.com/tech/korean-pc-bang-explained). 시간제 과금, 공용 기기, 동행 플레이라는 조건이 UX를 정한다.
- 설정은 기기가 아니라 계정에 묶는다. 한 PC방에서 맞춘 조작 설정이 다음 기기에서도 나와야 한다.
- 로그인에서 플레이까지를 짧게. 요금 시계가 돌고 있다.
- 로컬 저장 파일에 의존하지 않는다.
- PC방 전용 혜택은 확립된 유입과 유지 수단이다.
- 세션은 모바일보다 길고 집단 단위이므로 옆자리 파티 구성, 음성, 관전이 혼자 하는 온보딩보다 중요하다. 매치 단위 세션 길이가 맞는다.

### 모바일 MMORPG의 자동 전투

한국 시장 연구에서 2014~2016년 다운로드 상위 5개 모바일 RPG의 80%가 전투 자동 진행을 전체 또는 부분 제공했다. 자동 진행은 이동과 스킬 타이밍 균형 부담을 줄이고 재미의 중심을 순간 조작에서 성장과 전략 결정으로 옮긴다 (출처: ResearchGate, https://www.researchgate.net/publication/344027662_Age_group_differences_on_perception_of_autoplay_in_mobile_game_playing_among_korean_gamers). 최근 작품은 클라이언트를 닫아도 사냥을 계속하는 예약형, 오프라인 자동화까지 넓혔다 (출처: BigGo, https://finance.biggo.com/news/3215c926-754e-455b-8771-caf5f85cb786).
- 자동 전투는 숨은 편의가 아니라 1급 모드다. 전용 UI, 타깃과 스킬 우선순위 설정, 자원 소비 규칙을 갖춘다.
- 수동 조작 층은 존재해야 하고 의미 있게 더 나아야 한다.
- 진행 속도는 자동 전투 처리량을 기준선으로 가정한다. 그렇지 않으면 경제가 부푼다(references/loops-progression-economy.md).
- 서구 이용자는 같은 기능을 "게임이 혼자 한다"로 읽으므로 글로벌 출시는 지역별 기본값이나 명확한 설명이 필요하다 (출처: Massively OP, https://massivelyop.com/2020/08/19/the-soapbox-stubborn-mmo-players-are-sleeping-on-autoplay-mechanics/).

### 고밀도 HUD 관례

Lineage M, Lineage2M 계열에서 관찰되는 관례이며 규칙이 아니다 (출처: MMOHuts, https://mmohuts.com/review/lineage-m ; Teqnoid, https://teqnoid.com/the-logic-behind-korean-ui-ux-design/):
- 스킬 묶음 옆의 큰 자동 전투 토글과 자동 물약 임계값, 자동 줍기 필터, 스킬 순환, 타깃 우선순위, 다음 사냥터 자동 이동 하위 설정.
- 오른쪽 스킬 링이나 격자와 쿨다운 스윕, 왼쪽 가상 스틱, 좌상단 초상화와 HP, MP, 버프 아이콘 줄.
- 가장자리를 따라 상점, 가챠 배너, 일일 임무, 배틀 패스, 출석, 이벤트, 길드, 우편 진입점이 상시 노출된다. 흔히 10~20개다.
- 빨간 점 알림 배지가 메뉴 트리 위로 전파되는 주 내비게이션 동인.
- 좌하단 채팅 패널(전체, 거래, 길드, 귓속말 탭), 희귀 드롭과 강화 성공 서버 전체 알림.
- 정확한 HP, 피해 수치, 강화 성공 확률 등 모든 것이 숫자다.

일부 동아시아 시장에서 높은 밀도는 유용성, 투명성, 가치의 신호로 읽히고 많은 서구 시장에서는 미니멀리즘이 신뢰와 고급감의 신호로 읽힌다 (출처: MY.GAMES, https://medium.com/my-games-company/asian-ui-design-what-sets-it-apart-from-western-designs-ab7225b05dd4). 채택 규칙: 한국 이용자용 HUD를 "정리"하지 않는다. 밀도를 명시적 위계가 있는 1급 레이아웃 모드로 만들고, 서구 이용자가 뺄 수 있게 HUD 요소 표시 패널을 둔다. 자동 전투 중에는 플레이어가 화면을 보지 않으므로 상태 변화는 사라지는 토스트가 아니라 오디오와 지속 배지로 알린다. HUD 예산(references/ui-hud-principles.md)은 한국 MMORPG 밀도 모드에서 명시적 예외로 기록한다.

### 가챠 배너 UI

구성: 대표 아트, 배너 종료 카운트다운, 1회와 10회 뽑기 버튼과 재화 비용, 보이는 천장 카운터, 확률 공개 패널, 뽑기 기록 (출처: GashaPoint, https://gashapoint.com/gacha-games/pity-systems-explained/). 검토 질문: 천장까지의 실제 금액이 뽑기 흐름 어딘가에 보이는가, 천장 카운터가 뽑기 버튼 위에 있는가, 확률이 구매 화면에 있는가. 천장은 배너 유형별이고 이월되지 않는다는 점을 오해 없게 보여준다. 한국은 확률 표시가 법적 의무다(references/ethics-monetization-and-regulation.md).

### 커뮤니티 피드백 채널

공개 피드백은 DC Inside 갤러리, 네이버 카페, 아카라이브 채널, 루리웹 게시판에서 모이고 집단 행동으로 빠르게 번진다. 대표 사례가 트럭 시위이며, 2021년 1월 넷마블 Fate/Grand Order 한국 서버 시위는 공개 사과와 운영 절차 변경으로 이어졌다 (출처: 아시아경제, https://www.asiae.co.kr/article/2021011310562395356). 한국게임이용자협회는 제재 기준에 대해 게임사에 공식 질의를 하는 조직적 중개자로 활동한다 (출처: 루리웹, https://bbs.ruliweb.com/news/board/320108/read/2293726).
- 공개 확률과 관측 확률의 차이는 데이터마이닝과 드롭 로그 집계로 며칠 안에 드러난다.
- 패치 노트는 상세하고, 수치가 있고, 당일 한국어로 낸다. 모호한 노트는 은폐로 읽힌다.
- 장애나 밸런스 오류 뒤 보상은 기대되는 관례이며 규모가 과거 사례와 공개 비교된다.
- 해당 게시판에 게임사 커뮤니티 매니저가 있어야 한다. 침묵은 확전으로 읽힌다.
- Steam 한국어 스토어 페이지, 한국어 UI, 한국어 리뷰 응답이 중요하다. 리뷰 점수가 스토어 라벨을 바꾼다(references/playtesting-and-telemetry.md).

### 한국어 텍스트

CJK 한 줄 최대 40자(라틴 80자) (출처: XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101). 한글은 같은 명목 크기에서 라틴보다 세로 공간이 더 필요하고, 한국어 줄 높이는 1.6 전후가 관례다. 폰트는 현대 한글 11,172자 전체를 포함해야 하며 KS X 1001의 2,350자로 줄이면 플레이어 이름과 신조어에서 깨진다 (출처: Noto Sans KR, https://fonts.google.com/noto/specimen/Noto+Sans+KR). 줄바꿈은 어절 단위, 수량은 만과 억 단위 묶음을 쓴다. 영어와 독일어 문자열이 한국어 기준 레이아웃에 들어가면 넘치므로 반대 방향 확장도 예산에 넣는다. 세부는 references/ui-typography-and-theme.md 참조.

## 플랫폼 판별 표

scripts/project-inventory.mjs가 제안하는 렌즈 이름과 이 문서의 절, 함께 읽을 문서의 대응이다. 탐지 조건은 스크립트 동작 그대로다.

| 렌즈 | 탐지 조건 | 읽을 절 | 함께 읽을 문서 |
|-|-|-|-|
| web-ui | Phaser, PixiJS, three.js, react-three-fiber, BabylonJS, PlayCanvas, Excalibur, Kaplay 중 하나 | 6 웹, 모바일 웹이면 1 모바일(터치, 노치) | references/web-game-ui.md |
| godot-ui | Godot 프로젝트 | 2 콘솔(컨트롤러 전용 내비게이션), 3 PC(화면비) | references/ui-engine-cookbook.md |
| unity-ui | Unity 프로젝트 | 2 콘솔(컨트롤러 전용 내비게이션), 3 PC | references/ui-engine-cookbook.md |
| unreal-ui | Unreal 프로젝트 | 2 콘솔, 3 PC | references/ui-engine-cookbook.md |
| mobile | android, ios 경로 또는 Capacitor 의존성 | 1 모바일, 한국 대상이면 7 한국 시장 | references/onboarding-and-ftue.md |
| console | steam_appid.txt 또는 steamworks 탐지 | 3 PC와 Steam Deck을 먼저, 이어서 2 콘솔 | references/accessibility.md |
| localization | i18n JSON, .po, 문자열 CSV | 7 한국 시장의 한국어 텍스트 | references/ui-typography-and-theme.md |
| accessibility | 항상 추가 | 각 절의 글자 크기, 타깃, 편안함 수치 | references/accessibility.md |

console 렌즈는 Steam 흔적으로 켜지므로 실제 콘솔 SDK 여부는 사용자에게 확인한다. 스크립트는 cordova, electron, tauri, pwa도 플랫폼으로 기록하지만 렌즈를 붙이지 않는다. cordova는 1 모바일, electron과 tauri는 3 PC, pwa는 6 웹으로 읽는다. VR과 클라우드 게이밍은 렌즈가 없으므로 사용자 진술로 판별해 4, 5절을 읽는다.

## 체크리스트

- 주 행동이 화면 아래 1/3에 있고 반대편 위 모서리에 자주 쓰는 컨트롤이 없는가.
- 터치 타깃이 44 pt 또는 48 dp 이상이고, 확장된 터치 영역끼리 겹치지 않는가.
- HUD 레이어가 노치, 컷아웃, 홈 인디케이터 inset을 반영하고 3D 카메라만 전면 렌더되는가.
- 백그라운드 진입 시 자동 일시정지와 상태 저장이 일어나고 같은 화면으로 복원되는가.
- 핵심 루프가 3~7분 안에 멈춤 지점에 도달하는가.
- 대표 모바일 기기의 지속 세션에서 프레임 페이싱 기록이 있는가.
- 콘솔 1080p 본문 글자가 26 px 이상(목표 28 px)이고 200%까지 확대되는가.
- 필수 HUD가 화면의 90% 안쪽에 있고 safe area 조절 설정이 있는가.
- 모든 화면이 열릴 때 기본 포커스가 지정되고 포커스가 항상 보이는가.
- 뒤로 버튼이 모든 화면에서 스택을 하나 꺼내고 막다른 메뉴가 없는가.
- 컨트롤러 분실 시 일시정지와 재연결 안내가 뜨는가.
- 1280x800에서 가장 작은 글자가 9 px 이상(권장 12 px)인가.
- 기본 컨트롤러 설정만으로 런처를 포함한 모든 콘텐츠에 접근 가능한가.
- 글리프가 활성 입력 기기를 따라 바뀌고 액션에 묶여 있는가.
- 기본 그래픽 설정으로 Steam Deck에서 800p 30 fps가 나오는가.
- 울트라와이드에서 핵심 HUD를 중앙 16:9 영역에 둘 수 있는가.
- VR 기본 이동이 teleport와 snap turn이고 재시작 없이 바꿀 수 있는가.
- VR 텍스트가 1.2~3 m 거리에 있고 상호작용 타깃이 2~3도 이상인가.
- 클라우드 대상이면 핵심 방어 수단이 80 ms 왕복 지연에서도 성립하는가.
- 한국 대상이면 설정이 계정에 동기화되고 자동 전투가 전용 UI와 설정을 갖추었는가.
- 한국 대상이면 한글 11,172자 전체가 폰트에 포함되고 CJK 줄 길이가 40자 이내인가.
- 가챠 배너의 천장 카운터와 확률이 구매 화면에서 보이는가.

## 출처

- https://github.com/kalelooz/game-x
- https://github.com/openai/plugins
- https://alistapart.com/article/how-we-hold-our-gadgets/
- https://www.smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users/
- https://gameaccessibilityguidelines.com/basic/
- https://gameaccessibilityguidelines.com/use-an-easily-readable-default-font-size/
- https://kitsblox.com/blog/fix-roblox-ui-scaling-mobile
- https://support.google.com/accessibility/android/answer/7101858?hl=en
- https://testparty.ai/blog/wcag-target-size-guide
- https://github.com/cvs-health/android-compose-accessibility-techniques/blob/main/doc/interactions/MinimumTouchTargetSize.md
- https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101
- https://learn.microsoft.com/en-us/gaming/accessibility/guidelines
- https://developer.android.com/develop/ui/views/layout/display-cutout
- https://developer.android.com/develop/ui/views/layout/edge-to-edge
- https://modern-css.com/articles/modern-css-units-you-should-know/
- https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks
- https://dl.acm.org/doi/10.1145/1152215.1152218
- https://en.wikipedia.org/wiki/10-foot_user_interface
- https://www.smashingmagazine.com/2025/09/designing-tv-principles-patterns-practical-guidance/
- https://www.scribd.com/document/73777630/r095
- https://ryanmarkel.com/7884/title-safe/
- https://developer.amazon.com/docs/fire-tv/design-and-user-experience-guidelines.html
- https://www.ixiegaming.com/blog/console-compliance-testing/
- https://learn.microsoft.com/en-us/gaming/gdk/docs/store/policies/console/certification-requirements?view=gdk-2510
- https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html
- https://docs.unity3d.com/Packages/com.unity.ugui@1.0/api/UnityEngine.EventSystems.EventSystem.html
- https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html
- https://partner.steamgames.com/doc/steamhardware/compat
- https://partner.steamgames.com/doc/steamdeck/compat
- https://www.steamdeck.com/en/verified
- https://gamineai.com/blog/steam-deck-verified-review-2026-submission-fails-small-team-builds
- https://thoseawesomeguys.com/prompts
- https://www.club386.com/pc-game-graphics-settings-guide/
- http://dundee.cs.queensu.ca/wiki/index.php/Peripheral_Vision_in_Games.html
- https://developers.meta.com/horizon/design/locomotion-best-practices/
- https://developers.meta.com/horizon/design/locomotion-comfort-usability/
- https://medium.com/pintsizedrobotninja/comfortable-viewing-distances-in-xr-834aaec10df9
- https://www.ryanhinojosa.com/2018/01/08/device-independent/
- https://medium.com/kinomoto-mag/optimizing-ui-design-for-vr-tips-and-guidelines-1e4574efd566
- https://www.kom.tu-darmstadt.de/papers/LWD+14.pdf
- https://www.parksassociates.com/blogs/press-releases/the-truth-about-latency-in-cloud-gaming
- https://www.kocca.kr/kocca/bbs/view/B0000147/2007554.do?menuNo=204153
- https://zdnet.co.kr/view/?no=20250102104131
- https://82crafted.com/tech/korean-pc-bang-explained
- https://www.researchgate.net/publication/344027662_Age_group_differences_on_perception_of_autoplay_in_mobile_game_playing_among_korean_gamers
- https://finance.biggo.com/news/3215c926-754e-455b-8771-caf5f85cb786
- https://massivelyop.com/2020/08/19/the-soapbox-stubborn-mmo-players-are-sleeping-on-autoplay-mechanics/
- https://mmohuts.com/review/lineage-m
- https://teqnoid.com/the-logic-behind-korean-ui-ux-design/
- https://medium.com/my-games-company/asian-ui-design-what-sets-it-apart-from-western-designs-ab7225b05dd4
- https://gashapoint.com/gacha-games/pity-systems-explained/
- https://www.asiae.co.kr/article/2021011310562395356
- https://bbs.ruliweb.com/news/board/320108/read/2293726
- https://fonts.google.com/noto/specimen/Noto+Sans+KR
