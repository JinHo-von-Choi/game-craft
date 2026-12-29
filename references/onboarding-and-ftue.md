# 온보딩과 FTUE

언제 읽는가: 튜토리얼, 첫 레벨, 첫 세션, 힌트 시스템, 복귀 플레이어 온보딩을 설계하거나 FTUE 퍼널 이탈을 진단할 때.
연관 문서: references/ux-and-game-feel.md, references/level-narrative-systems.md, references/playtesting-and-telemetry.md, references/accessibility.md.

## 목차

- [1. 해 보게 하며 가르친다](#1-해-보게-하며-가르친다)
- [2. 튜토리얼 설계 원칙](#2-튜토리얼-설계-원칙)
- [3. 첫 5분과 첫 세션 구조](#3-첫-5분과-첫-세션-구조)
- [4. 점진적 공개(progressive disclosure)](#4-점진적-공개progressive-disclosure)
- [5. 툴팁 대 튜토리얼, 맥락형 대 모달형](#5-툴팁-대-튜토리얼-맥락형-대-모달형)
- [6. 건너뛰기와 다시 보기](#6-건너뛰기와-다시-보기)
- [7. 복귀 플레이어 재온보딩](#7-복귀-플레이어-재온보딩)
- [8. 모바일 FTUE 퍼널 지표와 이탈 기준](#8-모바일-ftue-퍼널-지표와-이탈-기준)
- [9. 플레이테스트에서 이해도 측정](#9-플레이테스트에서-이해도-측정)
- [10. openai game-studio 플레이테스트 체크리스트 중 온보딩 항목](#10-openai-game-studio-플레이테스트-체크리스트-중-온보딩-항목)
- [11. FTUE 퍼널 이벤트 스키마](#11-ftue-퍼널-이벤트-스키마)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 해 보게 하며 가르친다

### 1.1 Nintendo 4단계 레벨 구조

Koichi Hayashida가 설명한 구조는 기승전결에 뿌리를 둔다 (출처: Game Developer, https://www.gamedeveloper.com/design/the-secret-to-i-mario-i-level-design).

1. 도입: 메커닉이 가장 안전하고 읽기 쉬운 형태로 등장한다.
2. 전개: 조금 더 어려운 상황이 메커닉을 의도적으로 쓰게 만든다.
3. 전환: 예상하지 못한 방식으로 메커닉의 맥락이 바뀐다.
4. 결말 또는 숙달: 플레이어가 메커닉을 장악했음을 증명하는 마지막 도전.

Mark Brown의 요약: 각 스테이지는 메커닉을 "가르치고, 발전시키고, 비틀고, 버리는 데 약 5분이면 되는" 자기완결 쇼케이스다 (출처: MCV/Develop, https://mcvuk.com/business-news/publishing/video-nintendos-level-design-secrets-in-four-steps/).

### 1.2 agas(awesome-gamedev-agent-skills) level-design 교수 루프

agas는 같은 구조를 네 단계로 명문화한다: 1. 실패해도 해가 없는 곳에서 메커닉을 단독으로 도입. 2. 이동이나 두 번째 요소와 결합해 발전. 3. 맥락을 바꿔 외운 동작이 아니라 원리를 적용하게 비틂. 4. 시간이나 체력 압박 아래 시험. "레벨이 곧 수업 계획이다. 새 메커닉은 치명적 시험 도중이 아니라 그 이전에 플레이어를 만난다" (출처: agas level-design, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

두 출처의 4단계 이름은 다르지만(결말/숙달 대 압박 시험) 기능은 같다. 이 스킬은 agas의 표현을 채택한다. 4단계에 시간이나 체력 압박이 명시되어 있어 검증 가능하기 때문이다. 레벨 비트 데이터에 `"type": "teach"` 방을 두고 강도 0.1로 시작하는 agas 페이싱 패턴은 references/level-narrative-systems.md 참조.

agas 가이드 기법 5가지(빛과 대비, 유도선, 멀리서 보이는 랜드마크, 상호작용과 출구를 표시하는 색과 재질의 일관성, 다음 목표가 내려가기 전 높은 곳에서 보이는 비스타)는 텍스트 없는 교수 수단이다. "플레이테스트에서 플레이어가 길을 잃으면 해법은 대개 벽이 아니라 시선이나 조명이다."

### 1.3 Mega Man X 인트로 스테이지

Egoraptor의 Sequelitis 분석에 따르면 인트로 스테이지는 프롬프트, 텍스트, 교수 오버레이 없이 벽 차기와 사격을 가르친다. 앞으로 나아갈 유일한 방법이 그 행동을 하는 것뿐인 상황을 구성한다. 커뮤니티가 정착시킨 용어는 conveyance(전달), 즉 텍스트가 아니라 레벨 지오메트리로 가르치기다 (출처: Sequelitis, https://www.youtube.com/watch?v=WGQlXcg8yC8; Nintendo Life, https://www.nintendolife.com/features/soapbox-mega-man-xs-tutorial-is-the-perfect-intro-to-capcoms-sublime-sub-series).

### 1.4 Portal 테스트 챔버

Valve는 각 문제를 "고립된 환경의 작은 게임렛"으로 다뤘다. Kim Swift의 규칙: "새 기술은 방해 요소를 최소화하고 단독으로 가르친다." 개발 약 1년 차에 테스터들이 "훌륭한 튜토리얼이었다, 본게임이 기대된다"고 말했는데 그것이 본게임이었다. Valve는 맥락과 동기를 주려고 GLaDOS를 추가했다 (출처: Game Developer Kim Swift, https://www.gamedeveloper.com/design/10-years-of-design-lessons-from-em-portal-em-s-kim-swift; GMTK, https://gmtk.substack.com/p/valves-secret-weapon).

교훈: 가르치는 구간도 동기 구조(목표, 캐릭터, 긴장)를 가져야 한다. 순수 교수 방의 연속은 튜토리얼로 읽힌다.

## 2. 튜토리얼 설계 원칙

- 교수 비트 하나에 새 개념 하나. 한 도전에 두 메커닉을 동시에 도입하지 않는다.
- 먼저 실패 비용이 없는 공간에서 가르친다. GAG는 "실패 결과가 없는 연습 모드"를 요구한다 (출처: GAG intermediate, https://gameaccessibilityguidelines.com/intermediate/).
- 모달 텍스트보다 성공이 강제되는 레벨 지오메트리를 쓴다. 텍스트는 방법이 아니라 대비책이다.
- 상호작용형 튜토리얼은 편의 기능이 아니라 GAG 기본 단계 인지 항목이다: "Include interactive tutorials" (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/).
- 텍스트 프롬프트는 플레이어 속도로 넘긴다(기본 단계). 자동 진행 대사는 접근성 실패다.
- 여러 단계 메뉴를 거치지 않고 게임을 시작할 수 있어야 한다(기본 단계).
- 모든 설정은 저장되고 기억되어야 한다(기본 단계). 튜토리얼 도중 바꾼 설정이 첫 실행 뒤 사라지면 안 된다.
- 교수 순서는 작업 기억 한도를 따른다. 약 4 청크를 넘겨 한 번에 제시하지 않는다 (출처: IxDF working memory, https://ixdf.org/literature/article/design-for-working-memory-players-will-remember-what-matters). 인지 부하 상세는 references/ux-and-game-feel.md 참조.
- 플레이어가 잘못 배웠다면 설계 책임이다. Kim Swift: "플레이어의 잘못이 아니라 당신의 잘못이다" (출처: Game Developer Kim Swift, https://www.gamedeveloper.com/design/10-years-of-design-lessons-from-em-portal-em-s-kim-swift).

고복잡도 게임의 사례로 Crusader Kings III는 UX 조사 결과를 바탕으로 튜토리얼을 재구축했다 (출처: Game Developer, https://www.gamedeveloper.com/design/deep-dive-refreshing-the-crusader-kings-iii-tutorial-mode-through-optimized-ux).

## 3. 첫 5분과 첫 세션 구조

근거가 되는 수치:

- 첫 화면은 몇 초 안에 플레이 가능하게 느껴져야 한다. 첫 로드에서 조작법, 목표, 노트, 로어를 모두 펼쳐 두는 것과 첫 1초 이후에도 거대한 타이틀 패널이 남아 있는 것은 안티패턴이다 (출처: openai game-studio, https://github.com/openai/plugins).
- 모바일 중앙 세션 길이는 5에서 6분, 하루 약 4세션, 미드코어 세션은 10에서 15분이다 (출처: GameDev Reports, https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks). 따라서 모바일 핵심 루프는 3에서 7분 안에 만족스러운 정지점에 도달해야 한다.
- Korhonen과 Koivisto의 모바일 휴리스틱은 Mobility 모듈에서 중단, 한 손 조작, 조명 변화, 배터리를 다룬다 (출처: ACM, https://dl.acm.org/doi/10.1145/1152215.1152218). 이 스킬의 실무 요구: FTUE 도중의 전화, 알림, 잠금, 저메모리 종료에서 백그라운드 전환 시 자동 일시정지, 종료가 아니라 백그라운드 시점에 상태 저장, 메인 메뉴가 아닌 정확한 튜토리얼 단계로 복귀.

이 스킬이 채택하는 첫 세션 구조 (위 수치에서 유도한 기본값이며 장르별로 조정한다):

| 구간 | 목표 | 판정 기준 |
|-|-|-|
| 부팅 후 첫 조작 가능 화면 | 메뉴 여러 단계 없이 플레이 입력이 가능한 화면 | 첫 화면에서 핵심 동사 하나를 입력할 수 있다 |
| 첫 1분 | 핵심 동사 1개를 수행하고 성공 피드백을 받음 | `first_core_action` 이벤트가 발생한다 |
| 첫 3에서 7분 | 핵심 루프 1회 완주(도전, 행동, 보상) | 첫 보상 획득과 자동 저장이 루프 경계에서 일어난다 |
| 첫 세션 종료 | 미완 목표 하나와 다음 세션 이유 제시 | 종료 시 다음 목표가 화면에 보인다 |

금지 사항: 첫 1분 안에 계정 생성, 상점, 가챠, 푸시 권한 요청을 강제하지 않는다. 수익화 노출 시점과 규제는 references/ethics-monetization-and-regulation.md 참조.

## 4. 점진적 공개(progressive disclosure)

지금 행동할 수 있는 인터페이스만 보이고 나머지는 시스템이 해금될 때 드러낸다 (출처: IxDF progressive disclosure, https://ixdf.org/literature/topics/progressive-disclosure).

구현 규칙:

- 해금되지 않은 메뉴 탭은 숨기거나 잠금 아이콘과 해금 조건을 함께 표시한다. 누를 수 있지만 빈 화면인 탭은 두지 않는다.
- 새로 열린 시스템에는 한 번의 짧은 교수 비트와 첫 사용 강조를 붙이고, 첫 사용 후 강조를 제거한다.
- 로어, 필드 노트, 퀘스트 상세, 긴 조작 목록은 서랍, 토글, 일시정지 화면 뒤로 둔다. 상시 박스 패널보다 맥락 프롬프트와 일시적 힌트를 선호한다 (출처: openai game-studio, https://github.com/openai/plugins).

## 5. 툴팁 대 튜토리얼, 맥락형 대 모달형

툴팁은 이미 배운 개념의 회상 지원이고 튜토리얼은 최초 습득이다. 툴팁으로 새 메커닉을 가르치면 가장 나쁜 순간에 작업 기억에 부하를 떠넘긴다 (출처: IxDF working memory, https://ixdf.org/literature/article/design-for-working-memory-players-will-remember-what-matters).

| 유형 | 용도 | 해제 규칙 |
|-|-|-|
| 맥락 상호작용 프롬프트 | 상호작용 대상 근처 또는 온보딩 중 입력 안내. 하단 중앙이나 하단 모서리 알약 모양 | 첫 사용 후 사라지거나, 플레이어가 자신 있게 움직이면 페이드 (출처: openai game-studio, https://github.com/openai/plugins) |
| 툴팁 | hover 또는 포커스 시 배운 개념의 수치와 설명 | 포커스 이탈 시 즉시 |
| 모달 튜토리얼 | 조작 불가 상태에서 반드시 알아야 할 개념 하나 | 플레이어 입력으로만 닫힘(자동 진행 금지), 다시 보기 가능 |
| 레벨 지오메트리 | 기본 교수 수단 | 해당 없음 |

모달은 입력과 카메라 조작을 막는 명시 상태여야 하며, 게임패드 포커스를 모달 안에 가두고 닫을 때 이전 포커스로 복귀한다. 구현은 references/ui-layout-and-screens.md와 references/ui-engine-cookbook.md 참조.

입력 장치 교체 시 화면 글리프와 튜토리얼 문구를 마지막 사용 장치로 바꾸고, 재시작 없이 핫스왑을 지원한다. Xbox, PlayStation, Switch의 페이스 버튼 표기가 다르므로 South/East/West/North 추상 글리프로 매핑한다 (출처: agas input-systems, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

## 6. 건너뛰기와 다시 보기

- 건너뛰기를 제공하되 다시 들어올 수 있게 한다. GAG 고급 단계는 "모든 서사와 교수 콘텐츠의 재생" 기능을 요구한다 (출처: GAG advanced, https://gameaccessibilityguidelines.com/advanced/).
- Pinelle 휴리스틱도 플레이 불가 콘텐츠와 반복 콘텐츠의 건너뛰기를 요구한다 (출처: Semantic Scholar, https://www.semanticscholar.org/paper/Heuristic-evaluation-for-games:-usability-for-video-Pinelle-Wong/60b1063b7bec0a5a90213fcb4b17e0e855797a1c).
- 건너뛰기는 단계 단위로 기록한다(`tutorial_skipped`에 건너뛴 단계 포함). 전체 스킵 한 번만 기록하면 어떤 교수 비트가 지루했는지 알 수 없다.
- 장르 숙련자를 위한 "튜토리얼 건너뛰기"는 첫 실행 시 선택지로 제시하고, 건너뛴 플레이어에게는 해당 메커닉 첫 등장 시 맥락 프롬프트를 그대로 띄운다.
- 설정 메뉴나 일시정지 메뉴에 "튜토리얼 다시 보기" 또는 교수 코덱스 항목을 둔다.

## 7. 복귀 플레이어 재온보딩

GAG 중급 단계는 플레이 중 조작과 목표 알림, 그리고 복귀 플레이어가 위치를 식별할 수 있게 세이브 파일에 게임플레이 썸네일을 붙이도록 요구한다 (출처: GAG intermediate, https://gameaccessibilityguidelines.com/intermediate/).

재온보딩 규칙:

- 마지막 세션과의 간격이 임계를 넘으면 이어하기 화면에 현재 목표, 최근 사건 한 줄 요약, 핵심 조작 알림을 보인다. 임계 일수는 D7 이후 이탈 곡선을 보고 정한다 (references/playtesting-and-telemetry.md 참조).
- 세이브 슬롯에 썸네일, 위치명, 플레이 시간, 현재 목표를 표시한다.
- 휴면 기간 중 추가된 시스템은 점진적 공개 규칙으로 하나씩 소개하고, 한 번에 여러 "신규" 배지를 쏟지 않는다.
- 조작 알림은 활성 입력 장치 기준 글리프로 표시한다.

## 8. 모바일 FTUE 퍼널 지표와 이탈 기준

FTUE는 단계마다 이벤트 하나를 둔 명시적 순서 퍼널로 계측해 이탈을 단일 화면으로 국소화한다 (출처: GameAnalytics funnels, https://docs.gameanalytics.com/products-and-features/analytics-iq/funnels/).

| 지표 | 수치 | 출처 |
|-|-|-|
| 첫 튜토리얼 퀘스트 미완료 | 약 20 퍼센트 | deltaDNA 분석 인용, https://www.blog.udonis.co/mobile-marketing/mobile-games/first-time-user-experience |
| 예시 퍼널: 튜토리얼 완료 | 30 퍼센트 | https://www.gameanalytics.com/blog/exploring-gaming-funnels |
| 같은 예시 퍼널: 레벨 5 도달 | 5 퍼센트 | 같은 출처 |
| 건강한 FTUE 완료율 하한 제안 | 70 퍼센트 이상 | https://keewano.com/blog/first-time-user-experience-ftue-mobile-games/ |
| 중앙 D1 리텐션 (2025 보고서, 2024년 연간) | 약 17 퍼센트 | https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks |
| 중앙 D7 / D28 | 3.42에서 3.94 퍼센트 / 0.9에서 1.1 퍼센트 | 같은 출처 |
| 상위 사분위 D1 | 26.48에서 27.69 퍼센트 | 같은 출처 |

모든 수치는 벤더 블로그 출처이므로 방향성 지표로 쓴다.

출처 간 차이와 채택 규칙:

- GameAnalytics 예시 퍼널의 튜토리얼 완료 30 퍼센트는 설명용 예시이고 Keewano의 70 퍼센트는 권장 하한이다. 이 스킬은 튜토리얼을 시작한 플레이어 기준 완료율 70 퍼센트를 목표 하한으로, deltaDNA의 약 80 퍼센트 완료(20 퍼센트 미완료)를 업계 관측값으로 채택한다. 30 퍼센트는 기준으로 쓰지 않는다.
- 널리 퍼진 "D1 40 퍼센트, D7 20 퍼센트, D30 10 퍼센트" 목표는 현재 중앙값이 아니다. GameAnalytics 2025 보고서(2024년 1월 1일부터 12월 31일, 게임 11,600개)의 중앙값은 위 표와 같다 (출처: GameAnalytics 2025, https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks). 2024년 1분기 스냅숏(3개 이상 지역 출시 10,000개 이상 프로젝트, MAU 27억, D1 중앙값 22.91 퍼센트)은 계절 비교용으로만 쓴다 (출처: GameAnalytics Q1 2024, https://www.gameanalytics.com/reports/mobile-games-benchmarks-q1-2024). 40 퍼센트 D1은 기준선이 아니라 상위권 결과이며, 목표는 장르가 맞는 사분위와 비교해 정한다.
- 단계별 이탈률은 인접 단계 대비로 계산한다. 한 단계에서 인접 단계 대비 이탈이 다른 단계 평균의 두 배 이상이면 그 화면을 먼저 조사한다(이 스킬의 진단 규칙).

튜토리얼 A/B 테스트는 목표(완료율, 이탈 단계, 첫 핵심 루프 행동까지 시간)를 먼저 정하고, 변형은 한 차원만 다르게 만든다. 예: 짧은 프롬프트와 이른 게임플레이 대 긴 교수 텍스트와 상호작용 단계 (출처: devtodev, https://www.devtodev.com/education/articles/en/351/a-b-testing-in-liveops). D7 목표 테스트는 최소 7일과 코호트 기간이 필요하므로 중간 확인으로 결론 내리지 않는다.

## 9. 플레이테스트에서 이해도 측정

이 스킬의 세션 프로토콜:

- 과업은 UI 지시가 아니라 플레이어 목표로 쓴다. 나쁜 예 "제작 탭을 클릭하라", 좋은 예 "밤을 버티는 데 도움이 될 무언가를 만들어라".
- 처음 N분은 손대지 않고 돕지 않는다. 막힘 기준은 사전에 정한다(이 스킬의 기본값: 3분간 진전 없음). 모든 개입을 기록한다.
- 사용성 질문에는 동시 발화 사고(concurrent think-aloud)를 쓴다. 타이밍과 흐름을 교란하므로 난이도 튜닝에는 쓰지 않는다.
- 표본: Nielsen과 Landauer 모델에서 L = 31 퍼센트일 때 5명이 문제의 약 85 퍼센트를 찾는다. 15명 한 번보다 5명 세 번이 낫다 (출처: NN/g, https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/). 게임에서는 숙련 계층별, 플랫폼별 5명이다. 장르 초보 5명과 숙련자 5명을 따로 둔다.
- 튜토리얼 수정에는 RITE를 쓴다. 참가자 사이에 빌드를 바꾸고, 즉시 수정은 다음 2명으로 재검증한 뒤 해결로 판정한다 (출처: RITE, https://en.wikipedia.org/wiki/RITE_Method).
- "재미있었나"를 묻지 않는다. "거기서 무엇을 하려 했나", "그 버튼이 무엇을 할 거라 예상했나", "언제 가장 막혔나" 같은 유도하지 않는 질문을 쓴다.
- 경험 척도는 PXI 또는 miniPXI를 쓴다. clarity of goals, progress feedback 구성개념이 온보딩 수정과 직접 연결된다 (출처: PXI, https://www.sciencedirect.com/science/article/pii/S1071581919301302; miniPXI, https://dl.acm.org/doi/10.1145/3549507).

이 스킬의 이해도 지표 세 가지:

| 지표 | 측정 | 판정 |
|-|-|-|
| 과업 완료율 | 교수한 메커닉을 요구하는 과업을 도움 없이 완료한 참가자 비율 | 목표 하한은 팀이 사전 선언 |
| 첫 성공까지 시간 | 메커닉 첫 노출부터 첫 의도적 성공까지 초 | 참가자 간 중앙값과 최댓값 보고 |
| 설명 질문 | 튜토리얼 직후 "X는 어떻게 작동하나" 자기 말로 설명, 정답/부분/오답 3단 채점 | 오답이 1명이라도 나오면 해당 비트를 재검토 |

관찰 기록은 타임스탬프, 참가자 ID, 심각도(blocker, major, minor, cosmetic), 관찰 증거, 추정 원인을 별도 필드로 둔다. 증거와 해석을 한 필드에 섞지 않는다. 절차 전체는 references/playtesting-and-telemetry.md 참조.

## 10. openai game-studio 플레이테스트 체크리스트 중 온보딩 항목

(출처: openai game-studio game-playtest, https://github.com/openai/plugins)

- 게임을 부팅하고 첫 조작 가능 화면을 확인한다(작업 흐름 1단계).
- 게임이 유용한 첫 상태로 부팅되는가.
- 주요 동사가 명확하고 반응적인가.
- 첫 플레이 화면이 대시보드 크롬보다 플레이를 우선하는가.
- 일반 플레이 중 중앙 플레이필드가 대부분 비어 있는가.
- 3D: 첫 로드 화면이 대시보드 같은 크롬보다 플레이 가능 상태를 먼저 보여 주는가.
- 브라우저: 플레이어가 움직이기 시작하면 일시적 온보딩 힌트가 사라지거나 페이드하는가.
- 브라우저: reduced-motion 설정을 따르고 포커스를 잃으면 일시정지하는가.
- 일시정지, 실패, 복구 상태가 작동하는가.

보고 기준: 발견 사항을 먼저 쓰고, 각 항목에 사용자가 보는 것, 재현 방법, 중요성, 담당 서브시스템(시뮬레이션, 렌더러, 프런트엔드, 에셋 파이프라인)을 적고, 시각적 발견에는 스크린샷을 첨부하고, 심각도 순으로 정렬한다.

## 11. FTUE 퍼널 이벤트 스키마

references/playtesting-and-telemetry.md의 최소 이벤트 세트(생명주기, FTUE 퍼널, 진행, 설정)와 짝을 이루는 순서형 단계 퍼널이다 (출처: GameAnalytics funnels, https://docs.gameanalytics.com/products-and-features/analytics-iq/funnels/; https://www.gameanalytics.com/blog/exploring-gaming-funnels). 원칙: 이벤트 이름은 안정적이고 버전이 붙은 스키마로 관리한다. 퍼널 단계는 성공과 실패를 모두 기록한다(성공만 있는 퍼널은 이탈과 크래시를 구분하지 못한다). 이벤트가 순서 없이 도착해도 복원할 수 있게 단조 증가 세션 시퀀스 번호를 넣는다(이 스킬의 채택 규칙).

공통 속성 (모든 이벤트, references/playtesting-and-telemetry.md 6절 봉투와 같은 이름):

| 속성 | 타입 | 설명 |
|-|-|-|
| `schema_version` | string | 예: "ftue.v1" |
| `event_name` | string | 아래 표의 이름 |
| `event_id` | string | 이벤트 고유 ID(중복 제거용) |
| `player_hash` | string | 솔트를 친 가명 해시. 이메일, 실명 금지 |
| `session_id` | string | 세션 식별자 |
| `session_seq` | int | 세션 내 단조 증가 번호 |
| `client_ts` | int | 클라이언트 시각(ms) |
| `ms_since_install` | int | 설치 후 경과 |
| `build` | string | 빌드 |
| `platform` | string | ios, android, pc, console, web |
| `input_device` | string | touch, gamepad, kbm |
| `ftue_variant` | string | A/B 변형 ID, 없으면 "control" |
| `consent` | string[] | 허용된 목적 목록 |

이벤트:

| 이벤트 | 시점 | 추가 속성 |
|-|-|-|
| `ftue_start` | 첫 실행 첫 조작 가능 화면 | `boot_ms` |
| `ftue_step_start` | 각 교수 단계 진입 | `step_index`, `step_id` |
| `ftue_step_complete` | 단계 성공 | `step_index`, `step_id`, `ms_in_step`, `attempt_index`, `hints_shown` |
| `ftue_step_fail` | 단계 내 실패(사망, 시간 초과) | `step_index`, `step_id`, `fail_reason`, `attempt_index`, `pos_x`, `pos_y`, `pos_z` |
| `tutorial_skipped` | 건너뛰기 | `step_index`, `step_id`, `skip_scope` (step, all) |
| `tutorial_replayed` | 다시 보기 진입 | `step_id`, `entry_point` (settings, pause, codex) |
| `hint_shown` | 맥락 힌트 표시 | `hint_id`, `trigger` (proximity, idle, fail_count) |
| `hint_dismissed` | 힌트 해제 | `hint_id`, `dismiss_reason` (used, moved, timeout, manual) |
| `first_core_action` | 핵심 동사 첫 성공 | `verb_id`, `ms_since_ftue_start` |
| `first_loop_complete` | 핵심 루프 첫 완주 | `ms_since_ftue_start`, `reward_id` |
| `ftue_complete` | 마지막 교수 단계 완료 | `ms_since_ftue_start`, `steps_skipped` |
| `app_background` | FTUE 중 백그라운드 전환 | `step_id` |
| `reonboarding_shown` | 복귀 플레이어 요약 표시 | `days_since_last_session`, `objective_id` |
| `setting_changed` | FTUE 중 설정 변경 | `setting_id`, `value` |

`ftue_step_complete`, `ftue_step_fail`은 `tutorial_step`(`result`=complete|fail)의 상세형이다.

퍼널 정의: `ftue_start` 이후 `ftue_step_complete`를 `step_index` 순으로 정렬하고 `first_core_action`, `first_loop_complete`, `ftue_complete`를 이어 붙인다. 각 단계 이탈률은 직전 단계 도달자 대비로 계산한다. `ftue_step_fail`의 위치 속성은 이탈 단계 히트맵에 쓴다. `setting_changed`는 FTUE 중 어떤 접근성 설정이 실제로 필요한지 보여 준다. 채팅 내용 등 개인정보는 수집하지 않으며 보존과 동의 규칙은 references/playtesting-and-telemetry.md 8절 참조.

## 체크리스트

- [ ] 부팅 후 여러 단계 메뉴 없이 첫 조작 가능 화면에 도달하는가
- [ ] 첫 로드에서 조작법, 목표, 노트, 로어가 모두 펼쳐져 있지 않은가
- [ ] 각 교수 비트가 새 개념을 하나만 도입하는가
- [ ] 새 메커닉이 치명적 시험 이전에, 실패 비용 없는 공간에서 등장하는가
- [ ] 교수 순서가 도입, 발전, 비틀기, 압박 시험 4단계를 따르는가
- [ ] 튜토리얼이 상호작용형이고 텍스트 프롬프트가 플레이어 입력으로만 넘어가는가
- [ ] 맥락 힌트가 첫 사용 후 또는 플레이어가 움직이면 사라지는가
- [ ] 튜토리얼 건너뛰기와 다시 보기가 모두 있는가
- [ ] 입력 장치를 바꾸면 튜토리얼 글리프가 즉시 바뀌는가
- [ ] 세이브 슬롯에 썸네일과 현재 목표가 표시되는가
- [ ] 장기 부재 후 복귀 시 목표와 조작 알림이 표시되는가
- [ ] 모바일에서 FTUE 도중 백그라운드 전환 후 정확한 화면으로 복귀하는가
- [ ] 핵심 루프 1회가 모바일 기준 3에서 7분 안에 완주되는가
- [ ] FTUE 이벤트가 버전 스키마, 단계별 성공과 실패, `session_seq`를 갖는가
- [ ] `tutorial_skipped`가 건너뛴 단계를 기록하는가
- [ ] FTUE 완료율 목표 하한(70 퍼센트)과 리텐션 목표가 장르 사분위 기준으로 선언되어 있는가
- [ ] 이해도 플레이테스트가 숙련 계층별 5명 단위로, 설명 질문을 포함해 수행되었는가
- [ ] 튜토리얼 A/B 변형이 한 차원만 다른가

## 출처

- https://www.gamedeveloper.com/design/the-secret-to-i-mario-i-level-design
- https://mcvuk.com/business-news/publishing/video-nintendos-level-design-secrets-in-four-steps/
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://www.youtube.com/watch?v=WGQlXcg8yC8
- https://www.nintendolife.com/features/soapbox-mega-man-xs-tutorial-is-the-perfect-intro-to-capcoms-sublime-sub-series
- https://www.gamedeveloper.com/design/10-years-of-design-lessons-from-em-portal-em-s-kim-swift
- https://gmtk.substack.com/p/valves-secret-weapon
- https://gameaccessibilityguidelines.com/basic/
- https://gameaccessibilityguidelines.com/intermediate/
- https://gameaccessibilityguidelines.com/advanced/
- https://ixdf.org/literature/article/design-for-working-memory-players-will-remember-what-matters
- https://ixdf.org/literature/topics/progressive-disclosure
- https://www.gamedeveloper.com/design/deep-dive-refreshing-the-crusader-kings-iii-tutorial-mode-through-optimized-ux
- https://github.com/openai/plugins
- https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks
- https://www.gameanalytics.com/reports/mobile-games-benchmarks-q1-2024
- https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks
- https://dl.acm.org/doi/10.1145/1152215.1152218
- https://www.semanticscholar.org/paper/Heuristic-evaluation-for-games:-usability-for-video-Pinelle-Wong/60b1063b7bec0a5a90213fcb4b17e0e855797a1c
- https://docs.gameanalytics.com/products-and-features/analytics-iq/funnels/
- https://www.gameanalytics.com/blog/exploring-gaming-funnels
- https://www.blog.udonis.co/mobile-marketing/mobile-games/first-time-user-experience
- https://keewano.com/blog/first-time-user-experience-ftue-mobile-games/
- https://www.devtodev.com/education/articles/en/351/a-b-testing-in-liveops
- https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/
- https://en.wikipedia.org/wiki/RITE_Method
- https://www.sciencedirect.com/science/article/pii/S1071581919301302
- https://dl.acm.org/doi/10.1145/3549507
