# HUD 원칙: 분류, 위계, 플레이필드 보호, safe area

언제 읽는가: HUD를 새로 배치하거나, 기존 HUD가 화면을 가린다는 지적을 받았거나, HUD 요소(체력, 탄약, 미니맵, 조준선, 피격 방향, 라디얼 메뉴, QTE)의 표현 방식을 고를 때.
레이아웃 구현과 화면 흐름은 references/ui-layout-and-screens.md, 글꼴과 테마와 모션은 references/ui-typography-and-theme.md 참조.

## 목차

- [1. UI 분류 체계: diegetic, non-diegetic, spatial, meta](#1-ui-분류-체계-diegetic-non-diegetic-spatial-meta)
- [2. 정보 위계](#2-정보-위계)
- [3. 플레이필드 보호 규칙](#3-플레이필드-보호-규칙)
- [4. safe area](#4-safe-area)
- [5. 한눈 읽기: 중심시와 주변시](#5-한눈-읽기-중심시와-주변시)
- [6. HUD 요소별 규칙](#6-hud-요소별-규칙)
- [7. 움직임 위의 가독성](#7-움직임-위의-가독성)
- [8. 안티패턴 통합 목록](#8-안티패턴-통합-목록)
- [9. 유명 UI 분석 사례](#9-유명-ui-분석-사례)
- [10. 레퍼런스 컬렉션](#10-레퍼런스-컬렉션)
- [11. ui-audit 대응표](#11-ui-audit-대응표)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. UI 분류 체계: diegetic, non-diegetic, spatial, meta

분류의 기원은 Erik Fagerholt와 Magnus Lorentzon의 2009년 Chalmers 석사 논문 "Beyond the HUD"다. EA DICE와 함께 작성했고, 두 축으로 UI를 나눈다. Fiction 축은 요소가 서사 세계의 일부인지(아바타가 그 존재를 아는지), Geometry 축은 3D 공간에 그려지는지 2D 오버레이인지를 묻는다 (출처: Fagerholt and Lorentzon 2009, https://www.semanticscholar.org/paper/Beyond-the-HUD-User-Interfaces-for-Increased-Player-Fagerholt-Lorentzon/16ee02a8839923752c6bc93f294bec67d73a586e). 논문의 네 번째 사분면 이름 "HUD"는 Stonehouse 2014 이후 "non-diegetic"으로 굳었다.

Anthony Stonehouse의 정의와 예시 (출처: Stonehouse, Game Developer 2014, https://www.gamedeveloper.com/design/user-interface-design-in-video-games):

- Diegetic(서사 내재형): 게임 세계 안에 fiction과 geometry 모두로 존재한다. 예시는 Metro 2033, Syndicate, Assassin's Creed.
- Meta: 서사는 유지하되 2D 평면에 놓인다. 예시는 Call of Duty: Modern Warfare 2, GTA 4, Need for Speed: Hot Pursuit. 체력을 뜻하는 화면의 피 튀김, 서사 속 휴대전화 오버레이가 전형이다.
- Spatial(공간형): 캐릭터가 모르는 정보를 주려고 서사를 깨되 세계 기하 안에 그린다. 예시는 Splinter Cell Conviction, Forza 4.
- Non-diegetic(비서사형): 서사와 기하 모두에서 분리되어 자체 시각 처리를 쓴다. 예시는 World of Warcraft, Mass Effect 3. 다른 세 형식이 일관성이나 가독성을 깨뜨릴 때 쓴다.

| 분류 | 서사 안 | 기하 안 | 적합한 경우 | 주 비용 |
|-|-|-|-|-|
| Diegetic | 예 | 예 | 호러, 이머시브 심, 서바이벌, 서사형 FPS | 읽기가 가장 느리고 시야를 가리며, 무기와 상태마다 제작비가 들고 현지화가 지오메트리에 박힌다 |
| Spatial | 아니오 | 예 | 적 윤곽선, 월드 웨이포인트, 레이싱 라인, 엄폐 표식 | 서사가 깨지고 가림과 깊이 정렬, 거리 스케일과 페이드 규칙이 필요하다 |
| Meta | 예 | 아니오 | 피격 비네트, 피 튀김, 렌즈 빗방울 | 스트레스 상황에서 놓치기 쉽고 렌더링 결함처럼 보일 수 있다 |
| Non-diegetic | 아니오 | 아니오 | 체력, 탄약, 미니맵, 메뉴, 점수판 | 몰입 기여가 없고 화면 면적을 쓰며 스타일을 의도적으로 지켜야 한다 |

적용 규칙: 정보가 시간에 민감할수록 non-diegetic 쪽으로 옮긴다. 교전 중 탄약은 출시된 슈터 대부분에서 non-diegetic이고, 시간 압박이 없는 인벤토리가 diegetic 해법이 성공하는 자리다. Spatial 요소(떠 있는 체력바, 피해 숫자)는 월드 위치에 고정하고 화면 밖이면 가장자리에 붙이며 3D에서는 거리에 따라 크기를 줄인다. Diegetic은 핵심 요소에만 쓰고 non-diegetic 대체 표시를 남긴다 (출처: agas game-ui-ux layout-and-flow, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

실증 주의: "diegetic UI가 몰입을 높인다"를 확정 사실로 쓰지 않는다. 문헌 결과는 엇갈리고 숙련도가 효과를 조절한다 (출처: CHI PLAY 2015 Removing the HUD, https://dl.acm.org/doi/10.1145/2793107.2793120; FPS 정보 표시 비교, https://www.sciencedirect.com/science/article/abs/pii/S1875952117300435).

## 2. 정보 위계

openai game-studio의 game-ui-frontend가 정한 순서를 따른다: 전투나 생존에 치명적인 정보가 첫째, 보조 도구가 둘째, 드물게 쓰는 설정은 메뉴나 서랍(drawer) 뒤로 보낸다 (출처: openai game-studio game-ui-frontend, https://github.com/openai/plugins).

모든 HUD 요소에 표시 정책 하나를 명시한다: 항상 표시, 상황 표시(값이 바뀌면 나타나고 N초 뒤 사라짐), 선택 표시. "최소 HUD"라는 주장이 실제로 성립하는 것은 상황 표시 덕분이다. 네 모서리 배치(체력 좌하단, 탄약 우하단, 미니맵 상단 모서리, 목표 상단 중앙 또는 우상단)는 장르 관례로 굳어 근육 기억이 되므로, 클러스터는 모서리와 가장자리에 고정하고 중앙에는 두지 않는다.

## 3. 플레이필드 보호 규칙

아래 규칙은 openai game-ui-frontend의 원문을 옮긴 것이다 (출처: openai game-studio game-ui-frontend, https://github.com/openai/plugins).

1. 첫 화면은 몇 초 안에 플레이 가능하다고 느껴져야 한다. 저크롬(low-chrome) 3D 스타터 프롬프트는 이를 "the first screen should feel playable in under 3 seconds, not like a dashboard"로 수치화한다.
2. 기본은 주 상시 HUD 클러스터 하나와, 있어도 작은 보조 클러스터 하나다.
3. 일반 플레이 중 플레이필드 중앙을 비운다.
4. 일반 플레이 중 플레이필드 하단 중앙을 대부분 비운다.
5. 설정 이야기(lore), 필드 노트, 퀘스트 상세, 긴 조작 목록은 서랍, 토글, 일시정지 화면 뒤에 둔다.
6. 상시 박스 패널보다 상황 프롬프트와 일시적 힌트를 우선한다.
7. 데스크톱에서 상시 HUD 면적은 원문 그대로 "no more than roughly 20-25% of the viewport covered by persistent HUD on desktop unless the user explicitly requests a denser layout"이다.
8. 모바일에서는 큰 패널로 플레이필드를 덮기 전에 좁은 스택이나 상황 칩(chip)으로 접는다.
9. 3D 스타터 예산: 가장자리의 작은 목표 칩 또는 상태 스트립 하나, 일시적 조작 힌트 또는 상호작용 프롬프트 하나, 접을 수 있는 보조 화면(저널, 지도, 퀘스트 로그) 하나.
10. 상시 전폭 헤더 + 여러 카드 본문 + 전폭 푸터 구성 금지. 일반 이동 중 큰 중앙 또는 하단 중앙 오버레이 금지.
11. 메뉴, 대화상자, 포인터 기반 UI가 활성일 때 카메라 조작 입력을 멈추거나 차단하고, pointer-lock과 drag-to-look과 메뉴 상호작용 상태를 명시적으로 둔다.

좋은 결과의 기준도 원문에 있다: 상시 정보 밀도가 충분히 낮아서 스크린숏이 UI 시안이 아니라 게임 장면으로 읽혀야 한다.

### three-hud-layout-patterns의 기본 패턴

같은 저장소의 three-hud-layout-patterns 레퍼런스가 배치를 구체화한다 (출처: openai game-studio three-hud-layout-patterns, https://github.com/openai/plugins).

| 패턴 | 배치 | 규칙 |
|-|-|-|
| 목표 칩 | 상단 모서리의 작은 칩 | 짧은 목표 하나, 위치나 모드용 보조 라벨 하나. 라이브 장면 위 거대 배너 금지 |
| 상황 상호작용 프롬프트 | 하단 중앙 또는 하단 모서리의 알약형 | 상호작용 대상 근처나 온보딩 중에만 표시. 첫 사용 뒤 닫히거나 플레이어가 능숙해지면 사라짐 |
| 작은 상태 스트립 | 가장자리에 붙은 좁은 띠 | 체력, 에너지, 파티 수, 진행도를 아이콘과 짧은 라벨과 작은 게이지로. 카드 쌓기 금지 |
| 접는 저널 또는 퀘스트 로그 | 기본 닫힘 | 단축키, 버튼, 일시정지로 연다. 긴 글, 설정, 지도 메모, 다단계 목표 상세를 담는다 |
| 일시정지와 설정 모달 | 명시적 모달 상태 | 활성 중 pointer-lock, drag-look, 카메라 입력을 중단한다 |

예시 예산 지도: 좌상단 목표 칩, 우상단 작은 상태 스트립, 하단 중앙 일시적 상호작용 또는 조작 힌트, 지도와 노트와 인벤토리와 설정은 일시정지 메뉴나 서랍. 데스크톱은 주 클러스터 하나와 작은 보조 하나, 모바일은 작은 상시 클러스터 하나와 일시적 프롬프트를 권장한다.

HUD 설계를 모델에 요청할 때 덧붙이는 원문 문구:

```text
Default to a low-chrome playable HUD. Keep the central playfield clear. Use one compact objective chip, one small status surface, and transient prompts. Put lore, field notes, full controls, and long checklists behind a drawer or pause menu. Avoid equal-weight boxed panels in every corner.
```

### HUD 예산에 대한 출처 간 차이

HUD 화면 점유율에 대한 공개 표준은 없다. 인용되는 퍼센트는 모두 스튜디오 관례다. 방어 가능한 관행은 조준선이나 아바타 주변에 늘 읽을 수 있어야 하는 플레이필드 사각형을 먼저 정의하고 그 바깥만 HUD 후보로 보는 것이다. 이 스킬은 openai의 20~25 퍼센트를 데스크톱 기본 예산으로 채택하고 상한 25 퍼센트를 ui-audit의 기본값으로 쓴다. 한국 모바일 MMORPG처럼 밀도가 관례인 장르는 사용자가 명시적으로 요청한 조밀 레이아웃으로 취급하고 `--budget` 값을 올려 감사한다. 장르별 밀도 판단은 references/genre-lenses.md 참조.

## 4. safe area

방송 기원: EBU R95는 action safe를 가장자리당 3.5 퍼센트, graphics safe를 가장자리당 5 퍼센트 들여 쓴다. 전체 폭과 높이로는 7 퍼센트와 10 퍼센트이고, 1920x1080에서 가로 기준 가장자리당 약 67 px와 96 px다 (출처: EBU R95, https://tech.ebu.ch/publications/r095; 수치는 2차 재현본, https://www.scribd.com/document/73777630/r095). NTSC와 PAL 아날로그 규격에는 공식 오버스캔 양이 없다 (출처: Wikipedia Safe area, https://en.wikipedia.org/wiki/Safe_area_(television)).

콘솔 작업 규칙: 모든 요소를 화면의 90 퍼센트 안(가장자리당 5 퍼센트)에 두는 것을 필수, 80 퍼센트 안(가장자리당 10 퍼센트)을 강한 권장으로 삼는다. 이는 실무 합의이며 공개 인증 요건이 아니다 (출처: Ryan Markel title safe, https://ryanmarkel.com/7884/title-safe/; Michael Noland safe zones, https://michaelnoland.com/safe-zones/; Figma 콘솔 safe area 템플릿, https://www.figma.com/community/file/1483066516184214691/safe-area-playstation-xbox).

- Xbox: 2026년 7월 1일자 공개 Xbox Requirements 16.3판에는 번호가 붙은 safe area 요건이 없다. UI 인접 요건은 XR-003(막다른 메뉴나 접근 불가 메뉴 금지), XR-130(게임패드 내비게이션 지원), XR-046(최신 gamertag 전체(# 접미사 포함 최대 16자) 또는 구형 15자 전체 표시), XR-047(표시 이름이 나열되는 곳에서 gamercard 접근), XR-022(공식 용어 목록의 용어만 사용)다 (출처: Xbox certification requirements, https://learn.microsoft.com/en-us/gaming/gdk/docs/store/policies/console/certification-requirements?view=gdk-2510).
- PlayStation: TRC의 safe area 수치는 NDA 대상이다. 공개적으로 유통되는 수치는 90 퍼센트다 (출처: iXie console compliance, https://www.ixiegaming.com/blog/console-compliance-testing/).
- Android: display cutout은 Android 9(API 28)부터 존재한다. `WindowInsetsCompat.getDisplayCutout()`으로 `DisplayCutout`의 safe inset과 bounding box를 읽거나 `WindowInsetsCompat.Type.displayCutout()`을 쓴다 (출처: Android display cutout, https://developer.android.com/develop/ui/views/layout/display-cutout). targetSdk 35(Android 15) 이상 앱은 edge-to-edge가 강제되므로 inset 처리가 의무다 (출처: Android edge-to-edge, https://developer.android.com/develop/ui/views/layout/edge-to-edge). 플랫폼 경고: 컷아웃 영역은 터치 감도가 낮을 수 있으므로 정밀 터치가 필요한 상호작용 요소를 두지 않는다.
- iOS: `safeAreaLayoutGuide` 또는 SwiftUI의 자동 처리를 쓰고, 상태 표시줄, Dynamic Island, 홈 인디케이터 아래에 상호작용 요소나 필수 정보를 두지 않는다 (출처: iOS accessibility 정리, https://medium.com/@david-auerbach/ios-accessibility-guidelines-best-practices-for-2025-6ed0d256200e).
- 출시 표준 패턴: 3D 카메라는 컷아웃까지 꽉 채워 렌더링하고 HUD 레이어만 inset한다. 웹 구현(`env(safe-area-inset-*)`와 `viewport-fit=cover`)은 references/ui-layout-and-screens.md와 references/web-game-ui.md 참조.

ui-audit 대응: top, right, bottom, left 중 하나가 0 또는 0px인(inset 단축 속성 제외) fixed 또는 absolute 요소가 있는데 파일 어디에도 `env(safe-area-inset`가 없으면 NO_SAFE_AREA.

## 5. 한눈 읽기: 중심시와 주변시

생리 기반: 중심와(fovea)는 해상력이 가장 높지만 시야각이 약 2도이고, 부중심와가 약 2~10도를 덮으며, 중심에서 약 20도를 넘으면 해상력이 거의 한 자릿수 떨어진다. 디스플레이 문헌은 약 30도의 기호 인식 영역, 60도의 주의 영역, 약 135도의 양안 시야로 나눈다 (출처: EQUIS Lab Peripheral Vision in Games, http://dundee.cs.queensu.ca/wiki/index.php/Peripheral_Vision_in_Games.html). 주변시가 숫자 정보를 읽는 것은 각 크기와 편심도에 달린 조건부 능력이다 (출처: IASDR 주변시 연구, https://dl.designresearchsociety.org/cgi/viewcontent.cgi?article=1030&context=iasdr).

결과 규칙:
- 텍스트는 중앙 가까이 두거나 편심도를 보상할 만큼 크게 한다. 모서리 숫자를 읽는 데는 플레이필드에서 벗어나는 약 200~300 ms의 도약 안구 운동(saccade)이 든다 (출처: EQUIS Lab, http://dundee.cs.queensu.ca/wiki/index.php/Peripheral_Vision_in_Games.html).
- 주변 채널은 글자가 아니라 형태, 색, 움직임을 싣는다. 붉게 맥동하는 비네트는 주변시로 읽히지만 "23 HP"는 읽히지 않는다.
- 1초 이내 반응이 필요한 정보는 색, 형태, 움직임, 소리로 중복 부호화한다.

## 6. HUD 요소별 규칙

### 피격 방향 표시

사용 중인 형식: 전체 화면 색 번쩍임(DOOM 기원), 화면 가장자리 쐐기, 조준선 둘레 원호, 월드 공간 3D 화살표. GDC 2016 Destiny 인터페이스 강연에서 테스터의 약 절반이 중앙 피격 UI를 알아차리지 못했다는 보고가 있다. 2차 인용이므로 단정하지 않되 결론은 유지된다: 중앙 표시 하나로는 부족하고 중복 부호화가 필수다 (출처: FPS 피격 표시 UX 분석, https://medium.com/@jasper.stephenson/a-ux-analysis-of-first-person-shooter-damage-indicators-59ac9d41caf8). 해석이 필요한 모호한 방향 신호는 숙련자에게 숙달감을 주고 신규 플레이어에게는 방향 상실과 불공정감을 준다. 어느 집단에 맞출지 정하거나 설정으로 노출한다. 밀도 높은 슈터 HUD 사례로 Warframe을 본다 (출처: Warframe HUD wiki, https://wiki.warframe.com/w/Heads-Up_Display).

### 미니맵

| 방식 | 동작 | 적합 | 비용 |
|-|-|-|-|
| North-up | 지도 고정, 플레이어 아이콘 회전 | 플레이어가 외우는 지리(MMO, 오픈월드) | 이동 중 머릿속 회전 |
| 회전(heading-up) | 진행 방향으로 지도 회전 | 빠른 이동, 운전, 슈터 | 공간 기억이 무너지고 랜드마크가 매번 달라 보임 |
| 토글 | 플레이어 선택 | 넓은 사용자층 | 레이아웃 두 벌의 제작과 테스트 |

보조 규칙: 미니맵은 graphics safe 안에 두고, 먼 표식은 묶어서 아이콘 수를 제한하며, heading-up에서도 고정된 방위 기준을 남기고, 진영을 색만으로 구분하지 않는다 (출처: rgblind 색각 게이밍 가이드, https://rgblind.com/blog/color-blind-gaming-guide).

### 조준선(reticle)

각각 별도 결정인 변수: 형태(점, 십자, 원, 셰브런, 괄호), 정확도에 연동한 동적 확산, 명중 확인(색, 틱 마크, 소리), 임의 배경 위 대비를 위한 외곽선이나 그림자, 색 사용자화. 마지막 둘은 접근성 요건이다. 흰 조준선은 눈 위에서 보이지 않는다. Xbox의 텍스트 외곽선 지침이 그대로 적용된다(Immortals Fenyx Rising은 흰 글자를 검게 외곽선 처리한다) (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101). 색각 대응은 화면 전체 필터 하나보다 조준선, 적 강조, 미니맵 표식을 따로 재색칠하게 하는 편이 낫다 (출처: rgblind, https://rgblind.com/blog/color-blind-gaming-guide).

### 체력, 탄약, 자원 표현

| 표현 | 읽는 시각 | 정밀도 | 적합 |
|-|-|-|-|
| 연속 바 | 주변시, 전주의적 | 비율만 | 정확한 값이 전술을 바꾸지 않는 체력 |
| 분할 칸(pip) | 주변시로 개수 파악 | 적은 개수는 셀 수 있음 | 한 번의 피격이 중요한 체력(하트)과 적은 수의 소모품(에스투스 병) |
| 숫자 | 중심시만 | 정확 | 탄약, 재화, 쿨다운, 플레이어가 계산하는 모든 값 |
| 숫자 + 바 | 둘 다 | 정확하면서 한눈에 | MMO와 RPG의 기본 자원 바 |
| diegetic 또는 meta만 | 주변시, 모호 | 없음 | 불확실성이 핵심인 호러, 이머시브 심 |

규칙: 수량이 본래 이산적이면 분할형을 쓴다. 읽지 않고 세는 것이 가장 싼 인지 연산이다. 플레이어가 임계값과 비교하는 값에는 숫자를 쓴다. 한국 모바일 MMORPG가 HP, 피해량, 강화 확률을 모두 정확한 숫자로 보이는 것도 같은 원리이며 (출처: Lineage M 리뷰, https://mmohuts.com/review/lineage-m), 밀도 관례는 references/platform-lenses.md 참조.

### 라디얼 메뉴

라디얼 선택은 방향으로 고르므로 부채꼴이 너무 좁아지기 전까지 선택 시간이 항목 수와 무관하게 거의 일정하다. 썸스틱 기준 실용 상한은 8개, 편안한 수는 6개이고 그 이상은 중첩 링이나 그리드로 간다. 가리킨 부채꼴 이름을 중앙에 표시하고, 떼면 선택과 눌러 선택을 모두 지원하며, 콘솔에서는 열려 있는 동안 시간을 늦추거나 멈춘다. 참고 사례는 Destiny 2다 (출처: Game UI Database Destiny 2, https://www.gameuidatabase.com/gameData.php?id=175).

### QTE 프롬프트

현재 활성 입력 장치의 글리프를 보여 준다(글리프 전환은 references/ui-layout-and-screens.md 참조). 프롬프트는 모서리가 아니라 시선이 머무는 지점 가까이 두고, 남은 시간은 숫자가 아니라 줄어드는 링으로 표현하며, 연타 대신 누르고 있기와 넓은 입력 창을 제공한다. Game Accessibility Guidelines Basic 등급에 "Include an option to adjust the game speed"와 "Allow controls to be remapped / reconfigured"가 있다 (출처: Game Accessibility Guidelines, https://gameaccessibilityguidelines.com/full-list/).

## 7. 움직임 위의 가독성

openai 기준은 오버레이를 움직이는 장면 위에서 읽히게 유지하라고 한다: 배경 판(backing panel), 가장자리 처리, 대비, 필요한 곳에만 절제된 blur (출처: openai game-studio game-ui-frontend, https://github.com/openai/plugins). 게임 배경은 매 프레임 바뀌므로 정적 대비 계산이 그대로 적용되지 않는다. 견고한 순서는 불투명 또는 반투명 판, 굵은 글자 외곽선, 그림자, 가장자리 스크림 그라디언트다 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101). 웹의 `backdrop-filter: blur()`는 가장 비싼 HUD 효과이므로 blur 면적을 작게, 반경을 고정으로 둔다 (출처: MDN backdrop-filter, https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter). 대비 수치와 blur 비용 상세는 references/ui-typography-and-theme.md 참조.

ui-audit 대응: 글자색과 배경색이 함께 선언된 규칙의 WCAG 대비가 4.5:1(큰 글자는 3:1) 미만이면 LOW_CONTRAST.

## 8. 안티패턴 통합 목록

출처 표기: [O] openai game-ui-frontend, [L] openai three-hud-layout-patterns와 프롬프트, [A] agas game-ui-ux pitfalls (출처: openai game-studio, https://github.com/openai/plugins; agas, https://github.com/gamedev-skills/awesome-gamedev-agent-skills). 중복 항목은 하나로 합쳤다.

| 번호 | 안티패턴 | 출처 | ui-audit 코드 |
|-|-|-|-|
| 1 | 일반 앱 대시보드 레이아웃, SaaS 관리 화면 같은 메뉴, 장면과 경쟁하는 대칭 대시보드 구도 | O, L | 없음(시각 검토) |
| 2 | 테마 없는 평면 스타일, 의도 없는 기본 글꼴 스택 | O | 없음 |
| 3 | 플레이필드를 가리는 조밀한 오버레이, 세계를 덮는 넓은 상시 패널 | O, L | HUD_COVERAGE_OVER_BUDGET |
| 4 | 라이브 장면 위의 큰 타이틀 카드나 여러 문단 노트, 첫 1초 뒤에도 남는 거대 타이틀 패널 | O, L | CENTER_OVERLAY_PERSISTENT |
| 5 | 뷰포트 모든 가장자리에 같은 무게로 배치한 박스 패널, 뷰포트를 상시 둘러싼 유리 카드 4~6장 | O, L | HUD_COVERAGE_OVER_BUDGET |
| 6 | 첫 로드에 조작, 목표, 노트, 설정 이야기가 모두 펼쳐진 상태, 상시 고정된 조작 목록, 이동 중 열린 큰 노트 패널 | O, L | 없음 |
| 7 | 3D 플레이에서 전폭 상하단 크롬과 큰 상시 중앙 또는 본문 패널 | O, L | HUD_COVERAGE_OVER_BUDGET, CENTER_OVERLAY_PERSISTENT |
| 8 | 모든 요소에 과한 모션, 끊임없는 마이크로 애니메이션 | O, L | NO_REDUCED_MOTION(감소 모션 미지원만 검출) |
| 9 | DOM이 더 명확하고 싼데 canvas로만 그린 UI, 표준 DOM이 더 명확한데 HUD를 3D 장면에 억지로 넣기 | O | 없음 |
| 10 | 모달이나 인벤토리 아래에서 카메라 입력이 계속 살아 있음 | O, L | POINTER_LOCK_UNGATED |
| 11 | 절대 픽셀 좌표나 단일 설계 해상도 | A | ABS_DESIGN_PX |
| 12 | 종횡비 정책 없음(16:9 전용 레이아웃이 울트라와이드와 폰에서 잘리거나 레터박스됨) | A | 없음(해상도 검증) |
| 13 | safe area 무시 | A | NO_SAFE_AREA |
| 14 | 초기 포커스나 포커스 이웃 없음 | A | NO_FOCUS_STYLE(포커스 스타일 부재와 Godot `focus_mode = 0`만 검출) |
| 15 | `_process`나 `Update`에서 게임 상태를 폴링하는 HUD | A | HUD_POLLING(웹 rAF 루프만 검출) |
| 16 | 작게 고정된 글꼴 크기 | A | FONT_TOO_SMALL |
| 17 | 메뉴 흐름을 화면 스택 대신 `isPaused`, `inSettings` 같은 불리언 플래그로 관리 | A | 없음 |
| 18 | 레이아웃에 박힌 하드코딩 영어 문자열(번역이 버튼을 넘침) | A | 없음 |
| 19 | 마우스 전용 또는 포커스 전용 지원 | A | NO_FOCUS_STYLE(부분) |
| 20 | 터치 환경의 작은 버튼 | A(9 mm 권장) | TOUCH_TARGET_SMALL |

## 9. 유명 UI 분석 사례

| 게임 | 교훈 | 참고 |
|-|-|-|
| Persona 5 | 극대화된 스타일도 위계가 엄격하면 읽힌다. 보조색을 제한하고(HP와 MP만 빨강에서 벗어남), 수렴선으로 시선을 끌고, 관련 정보는 항상 흰 쪽에 둔다 | (출처: Siliconera, https://www.siliconera.com/atlus-reveals-design-secrets-behind-persona-5s-distinctive-ui/) |
| Dead Space | diegetic은 시각 스타일이 아니라 구현 규율이다. 모든 요소가 위협 속 실제 카메라에서 읽혀야 한다. RIG 척추의 체력, 홀로그램 인벤토리, 바닥에 그리는 경로 표시 | (출처: Dino Ignacio GDC 2013, https://gdcvault.com/play/1017723/Crafting-Destruction-The-Evolution-of) |
| Hades | 조밀한 로그라이크 경제도 은총 아이콘, 희귀도 색, 신 정체성이 HUD, 보상, 메뉴에 재사용되는 하나의 언어가 되면 읽힌다 | (출처: Interface In Game Hades, https://interfaceingame.com/games/hades/) |
| Destiny 2 | 큰 아이템 집합에는 라디얼과 계층 내비게이션 | (출처: Game UI Database, https://www.gameuidatabase.com/gameData.php?id=175) |
| Celeste | 보조 옵션을 낙인 없이 게임 고유의 목소리로 제시한다. 설정 문제이자 UI 카피 문제다 | (출처: Game Accessibility Guidelines, https://gameaccessibilityguidelines.com/full-list/) |
| Balatro | 즉시 툴팁과 모드 전환을 알리는 동적 배경이 튜토리얼을 대신해 거대한 규칙 표면을 최소 크롬으로 전달한다 | (출처: Balatro 디자인 분석, https://medium.com/@yyh19971004/balatro-design-analysis-visual-packaging-and-interactive-feedback-cc6fa6a65370) |
| Hollow Knight | 상시 HUD는 가면, 소울, 지오로 최소화하고 나머지는 플레이어가 사서 채우는 diegetic 지도로 옮긴다 | (출처: Interface In Game, https://interfaceingame.com/) |
| Into the Breach | 완전 정보는 UI 문제다. 모든 적이 정확한 공격을 예고하므로 다음 턴 상태가 모호함 없이 그려져야 한다 | (출처: Interface In Game Into the Breach, https://interfaceingame.com/games/into-the-breach/) |
| Slay the Spire | 카드 게임에서는 모든 요소가 툴팁 대상이다. 빠짐없고 즉각적이며 모달이 아닌 호버 정보 | (출처: Game UI Database, https://www.gameuidatabase.com/) |
| NieR: Automata | HUD가 플레이어가 소비하는 자원이 된다. HUD 요소가 장착하는 Chip이라 HUD를 빼면 용량이 남고, 메뉴를 안드로이드의 OS로 연출해 UI 스타일이 서사가 된다 | (출처: NieR Automata UI breakdown, https://medium.com/the-space-ape-games-experience/ui-breakdown-nier-automata-73f337fa94ae) |

보충: Far Cry 2는 손에 든 지도를 볼 때 세계가 멈추지 않게 해서 diegetic 지도에 시간과 안전이라는 비용을 붙였다 (출처: Benoit Perreault Far Cry 2, https://www.benoitperreault.com/farcry2).

## 10. 레퍼런스 컬렉션

- Game UI Database: Edd Coates가 만들었다. 2.0 재출범 기준 1,300개 이상 게임, 55,000장 이상 UI 스크린숏, 1,341개 타이틀에 걸친 1,700개 이상 영상 (출처: Game Developer, https://www.gamedeveloper.com/design/game-ui-database-relaunches-with-new-features-video-support-and-over-55-000-screenshots). 화면 유형, HUD 요소, 애니메이션, 색, 재질, 레이아웃, 장르 등으로 거르고, 화면 유형 색인은 딥링크가 된다: 설정 https://www.gameuidatabase.com/index.php?scrn=21, 모달과 팝업 https://www.gameuidatabase.com/index.php?scrn=902, 구매 확인 https://www.gameuidatabase.com/index.php?scrn=80. 한 화면 유형의 배치 변형을 수십 개 비교할 때 쓴다.
- Interface In Game: 자원봉사로 운영하는 스크린숏과 영상 모음이며 장르, 테마, 플랫폼, 화면(인벤토리, 로비, 크레딧, 점수판, 설정)으로 정렬한다. 2020년 글 기준 200개 이상 게임이고 현재 수는 공개되지 않았다 (출처: Super Jump, https://medium.com/super-jump/a-great-resource-for-game-ui-design-2aebb1f36da3). 타이틀 수는 적지만 영상과 함께 깊게 다루므로 Game UI Database를 보완한다 (출처: Interface In Game, https://interfaceingame.com/games/).

## 11. ui-audit 대응표

실행: `node scripts/ui-audit.mjs <파일 또는 디렉터리> [--json] [--budget 25] [--min-font 12]`. 검사 대상 확장자는 .html .htm .css .uss .uxml .tscn .jsx .tsx .vue .svelte다. 도구 사용법 전체는 references/tools.md 참조.

| 원칙 | 코드 | 검출 방식 |
|-|-|-|
| 앵커와 컨테이너, 절대 좌표 금지 | ABS_DESIGN_PX | absolute 또는 fixed 규칙의 left, top, right, bottom, margin-left, margin-top이 200px 이상. Godot .tscn은 기본 앵커 Control의 offset_left, offset_top이 200 이상 |
| 최소 글꼴 크기 | FONT_TOO_SMALL | px, rem, em, pt 환산 값이 `--min-font` 미만. .tscn의 `*font_size` 속성 포함 |
| 감소 모션 존중 | NO_REDUCED_MOTION | animation 또는 transition 선언이 있는데 파일에 `prefers-reduced-motion`이 없음 |
| safe area | NO_SAFE_AREA | top, right, bottom, left 중 하나가 0 또는 0px인(inset 단축 속성 제외) fixed 또는 absolute 요소가 있고 `env(safe-area-inset` 참조가 없음 |
| 보이는 포커스 | NO_FOCUS_STYLE | 버튼, role=button, href 앵커, tabindex가 있는데 `:focus`나 `:focus-visible` 선택자가 없음. .tscn은 `focus_mode = 0`인 Button |
| HUD 예산 20~25 퍼센트 | HUD_COVERAGE_OVER_BUDGET | modal, dialog, pause 등을 뺀 fixed 또는 absolute 규칙의 vw, vh, % 폭 x 높이 합이 `--budget` 초과 |
| 중앙 비우기 | CENTER_OVERLAY_PERSISTENT | left 50%, top 50%와 translate(-50%) 중앙 정렬, 숨김 상태 없음. modal, dialog, toast, prompt, pause, hint 선택자는 제외 |
| 움직임 위 가독성 | LOW_CONTRAST | 불투명 글자색과 배경색의 대비가 4.5:1 미만, 24px 이상 또는 굵은 18.66px 이상이면 3:1 미만 |
| 터치 대상 | TOUCH_TARGET_SMALL | device-width viewport 또는 `pointer: coarse`가 있는 파일에서 버튼류 크기가 44px 미만 |
| 모달 아래 카메라 입력 차단 | POINTER_LOCK_UNGATED | `requestPointerLock`은 있는데 `exitPointerLock`이 없음 |
| 이벤트 기반 HUD | HUD_POLLING | requestAnimationFrame 루프 함수가 `.textContent`나 `.innerHTML`에 3회 이상 대입 |

분류, 위계, 대시보드 인상, 첫 화면 3초 기준, 종횡비 정책, 초기 포커스 동작은 정적 감사로 잡히지 않으므로 스크린숏과 실제 조작으로 확인한다 (references/ui-layout-and-screens.md, references/playtesting-and-telemetry.md 참조).

## 체크리스트

- [ ] 모든 HUD 요소가 diegetic, spatial, meta, non-diegetic 중 하나로 분류되어 있고, 시간에 민감한 정보가 non-diegetic 또는 대체 표시를 가진다.
- [ ] 모든 HUD 요소에 항상, 상황, 선택 중 하나의 표시 정책이 적혀 있다.
- [ ] 첫 플레이 화면이 3초 안에 플레이 가능하게 읽히고, 스크린숏이 UI 시안이 아니라 게임 장면으로 보인다.
- [ ] 상시 HUD 클러스터가 주 하나와 작은 보조 하나 이하다.
- [ ] 일반 플레이 중 중앙과 하단 중앙에 상시 오버레이가 없다 (CENTER_OVERLAY_PERSISTENT 0건).
- [ ] 데스크톱 상시 HUD 면적이 25 퍼센트 이하다 (`--budget 25`로 HUD_COVERAGE_OVER_BUDGET 0건).
- [ ] 설정 이야기, 노트, 퀘스트 상세, 전체 조작 목록이 기본 닫힘 상태의 서랍이나 일시정지 화면에 있다.
- [ ] 모바일 레이아웃이 큰 패널 대신 좁은 스택이나 상황 칩으로 접힌다.
- [ ] 모든 필수 HUD가 가장자리당 5 퍼센트 안쪽에 있고, 모바일은 OS safe inset을 적용한다 (NO_SAFE_AREA 0건).
- [ ] 1초 이내 반응이 필요한 신호가 색, 형태, 움직임, 소리 중 둘 이상으로 부호화된다.
- [ ] 피격 방향 표시가 중앙 하나에만 의존하지 않는다.
- [ ] 조준선에 외곽선 또는 그림자가 있고 색을 바꿀 수 있다.
- [ ] 라디얼 메뉴 항목이 링당 8개 이하다.
- [ ] 메뉴, 모달, 인벤토리가 열리면 카메라 입력과 pointer-lock이 해제된다 (POINTER_LOCK_UNGATED 0건).
- [ ] 겹치는 텍스트에 배경 판 또는 외곽선이 있다 (LOW_CONTRAST 0건).
- [ ] 8절 안티패턴 20개 중 해당하는 항목이 없다.

## 출처

- https://www.semanticscholar.org/paper/Beyond-the-HUD-User-Interfaces-for-Increased-Player-Fagerholt-Lorentzon/16ee02a8839923752c6bc93f294bec67d73a586e
- https://www.gamedeveloper.com/design/user-interface-design-in-video-games
- https://dl.acm.org/doi/10.1145/2793107.2793120
- https://www.sciencedirect.com/science/article/abs/pii/S1875952117300435
- https://github.com/openai/plugins
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://michaelnoland.com/safe-zones/
- https://ryanmarkel.com/7884/title-safe/
- https://www.figma.com/community/file/1483066516184214691/safe-area-playstation-xbox
- https://tech.ebu.ch/publications/r095
- https://www.scribd.com/document/73777630/r095
- https://en.wikipedia.org/wiki/Safe_area_(television)
- https://learn.microsoft.com/en-us/gaming/gdk/docs/store/policies/console/certification-requirements?view=gdk-2510
- https://www.ixiegaming.com/blog/console-compliance-testing/
- https://developer.android.com/develop/ui/views/layout/display-cutout
- https://developer.android.com/develop/ui/views/layout/edge-to-edge
- https://medium.com/@david-auerbach/ios-accessibility-guidelines-best-practices-for-2025-6ed0d256200e
- http://dundee.cs.queensu.ca/wiki/index.php/Peripheral_Vision_in_Games.html
- https://dl.designresearchsociety.org/cgi/viewcontent.cgi?article=1030&context=iasdr
- https://mmohuts.com/review/lineage-m
- https://medium.com/@jasper.stephenson/a-ux-analysis-of-first-person-shooter-damage-indicators-59ac9d41caf8
- https://wiki.warframe.com/w/Heads-Up_Display
- https://rgblind.com/blog/color-blind-gaming-guide
- https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101
- https://gameaccessibilityguidelines.com/full-list/
- https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter
- https://www.siliconera.com/atlus-reveals-design-secrets-behind-persona-5s-distinctive-ui/
- https://gdcvault.com/play/1017723/Crafting-Destruction-The-Evolution-of
- https://interfaceingame.com/games/hades/
- https://www.gameuidatabase.com/gameData.php?id=175
- https://medium.com/@yyh19971004/balatro-design-analysis-visual-packaging-and-interactive-feedback-cc6fa6a65370
- https://interfaceingame.com/
- https://interfaceingame.com/games/into-the-breach/
- https://www.gameuidatabase.com/
- https://medium.com/the-space-ape-games-experience/ui-breakdown-nier-automata-73f337fa94ae
- https://www.benoitperreault.com/farcry2
- https://www.gamedeveloper.com/design/game-ui-database-relaunches-with-new-features-video-support-and-over-55-000-screenshots
- https://www.gameuidatabase.com/index.php?scrn=21
- https://www.gameuidatabase.com/index.php?scrn=902
- https://www.gameuidatabase.com/index.php?scrn=80
- https://medium.com/super-jump/a-great-resource-for-game-ui-design-2aebb1f36da3
- https://interfaceingame.com/games/
