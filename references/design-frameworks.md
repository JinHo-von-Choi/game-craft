# 디자인 프레임워크와 플레이어 심리

언제 읽는가: 기능 제안을 플레이어 경험으로 번역하거나, 재미없음과 이탈의 원인을 진단하거나, 동기 모델로 대상 플레이어를 정의할 때.
수치 튜닝과 경제 설계는 references/loops-progression-economy.md, 장르별 규칙은 references/genre-lenses.md 참조.

## 목차

- [1. 형식 프레임워크](#1-형식-프레임워크)
- [2. Schell 렌즈: 운용 가치가 높은 20개](#2-schell-렌즈-운용-가치가-높은-20개)
- [3. 플레이어 동기](#3-플레이어-동기)
- [4. 프레임워크를 재현 가능한 규칙 검사로 바꾸기](#4-프레임워크를-재현-가능한-규칙-검사로-바꾸기)
- [5. 프레임워크 선택 가이드](#5-프레임워크-선택-가이드)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 형식 프레임워크

### 1.1 MDA: Mechanics, Dynamics, Aesthetics

Hunicke, LeBlanc, Zubek가 AAAI-04 Game AI 워크숍에서 발표했다. LeBlanc가 2001년부터 2004년까지 GDC에서 진행한 Game Design and Tuning Workshop에서 나왔다 (출처: AAAI MDA paper, https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/).

| 층위 | 정의 | 누가 만드는가 |
|-|-|-|
| Mechanics | 규칙, 플레이어 행동, 엔진의 알고리즘과 자료구조 | 디자이너가 직접 작성 |
| Dynamics | 메커닉이 플레이어 입력, 그리고 서로와 만날 때 런타임에 창발하는 행동 | 창발하며 직접 작성할 수 없음 |
| Aesthetics | 플레이어에게 일어나는 감정 반응 | 플레이어가 먼저 경험 |

디자이너는 아래에서 위로(M, D, A 순) 만들고 플레이어는 위에서 아래로(A, D, M 순) 읽는다 (출처: Wikipedia MDA framework, https://en.wikipedia.org/wiki/MDA_framework). 변경은 항상 메커닉 층에서 하지만 평가는 미학 층에서 한다. 따라서 "Y를 느끼게 하려고 X 기능을 넣자"는 제안은 중간의 dynamics를 추적하기 전에는 받지 않는다.

8가지 미학("8 kinds of fun") (출처: Wikipedia MDA framework, https://en.wikipedia.org/wiki/MDA_framework):

1. Sensation: 감각적 쾌감으로서의 게임
2. Fantasy: 가상 놀이로서의 게임
3. Narrative: 드라마로서의 게임
4. Challenge: 장애물 코스로서의 게임
5. Fellowship: 사회적 틀로서의 게임
6. Discovery: 미지의 영역으로서의 게임
7. Expression: 자기 발견으로서의 게임
8. Submission: 소일거리로서의 게임

Competition을 아홉 번째로 드는 경우도 있다.

알려진 비판 (출처: Wikipedia MDA framework, https://en.wikipedia.org/wiki/MDA_framework):
- 여덟 가지 목록이 자의적이며 아홉 번째를 찾아낼 생성 원리가 없다.
- 메커닉에 과도하게 무게를 두어 경험 우선 설계나 게이미피케이션에 맞지 않는다.
- 디자이너가 의도한 경험과 플레이어가 실제로 겪은 경험을 구분하지 못한다 (출처: DDE chapter, https://link.springer.com/chapter/10.1007/978-3-319-53088-8_3).

운용법: 양방향 감사로 쓴다. 하향 감사는 "이 메커닉은 어떤 dynamics를 만드는가"를 묻고, 상향 감사는 "플레이어가 지루하다고 보고했다. 어떤 dynamics가 그것을 만들었고, 어떤 메커닉이 그 dynamics를 만들었는가"를 묻는다.

### 1.2 DDE: Design, Dynamics, Experience

Walk, Gorlich, Barrett(2017), Springer Game Dynamics 수록, DOI 10.1007/978-3-319-53088-8_3 (출처: DDE chapter, https://link.springer.com/chapter/10.1007/978-3-319-53088-8_3). MDA의 세 층 구조를 유지하며 두 가지를 더한다.

1. 의도한 경험(디자이너 측)과 실제 경험(플레이어 측)의 명시적 구분.
2. 전이(transfer): 지식, 행동, 감정이 게임 세계와 현실 사이를 양방향으로 오가는 효과.

첫 층 Design을 blueprint, mechanics, interface 셋으로 나눈다 (출처: DDE on Semantic Scholar, https://www.semanticscholar.org/paper/Design,-Dynamics,-Experience-(DDE):-An-Advancement-Walk-G%C3%B6rlich/f6cafb04f69b88d47b4b841bc28bc88bb97a78ae). 설계 문서 요구: 모든 설계 문서는 의도한 경험과 관측한 경험을 따로 적고, 전이 효과(플레이어가 게임 밖으로 가져가는 기술이나 태도)가 있으면 이름을 붙인다.

### 1.3 Doug Church, Formal Abstract Design Tools (FADT)

Church의 주장: 공유 어휘가 없어서 디자인은 장르를 넘어 축적되지 못한다. 그래서 분류 체계 대신 이름 붙인 도구를 제안한다 (출처: Church FADT, https://www.gamedeveloper.com/design/formal-abstract-design-tools).

| 도구 | 원문 정의 |
|-|-|
| Intention | "Making an implementable plan of one's own creation in response to the current situation in the game world and one's understanding of the game play options." |
| Perceivable Consequence | "A clear reaction from the game world to the action of the player." |
| Story | "The narrative thread, whether designer-driven or player-driven, that binds events together and drives the player forward toward completion." |

예시: Mario 64는 여러 규모의 목표(이 다리 건너기, 빨간 코인 모두 모으기)가 동시에 쌓이므로 Intention을 지원하고, 실패한 점프의 원인(거리 부족, 얼음이 바꾼 관성)이 즉시 읽히므로 Perceivable Consequence를 지원한다. RPG는 결과가 선택의 결과가 아니라 임의로 읽힐 때 Perceivable Consequence에서 자주 실패한다 (출처: Church FADT, https://www.gamedeveloper.com/design/formal-abstract-design-tools).

Church가 미개발 과제로 남긴 도구: resource economies, learning, player power-up curves, punishment/reward. 도구끼리 충돌한다는 점이 핵심이다. Story를 우선하면 Intention이 줄어든다. 좋은 설계는 의도한 경험에 쓸 도구를 고르고 나머지를 의식적으로 포기하는 일이다 (출처: Church FADT, https://www.gamedeveloper.com/design/formal-abstract-design-tools).

FADT 점검 세 가지:
- 플레이어가 계획을 세울 수 있는가 (Intention)
- 세계가 그 계획에 눈에 보이게, 읽을 수 있게 응답하는가 (Perceivable Consequence)
- 계획이 실패했을 때 플레이어가 이유를 아는가 (가장 강한 단일 시험)

### 1.4 Schell의 Elemental Tetrad

The Art of Game Design 4장은 게임을 Mechanics, Story, Aesthetics, Technology 넷으로 분해한다 (출처: Schell lens summary, https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell).

- Mechanics: 규칙, 목표, 제약
- Story: 선형 사전 작성형, 또는 분기와 창발형
- Aesthetics: 플레이어 경험과 직접 닿는 감각적 관계
- Technology: 설계 가능성을 열고 막는 것

용어 충돌: tetrad의 aesthetics는 룩앤필(look and feel)이고 MDA의 aesthetics는 감정 반응이다. 두 뜻을 섞지 않는다.

### 1.5 Koster, A Theory of Fun

재미는 학습 성공에 대해 뇌가 주는 피드백이다. "Games are just exceptionally tasty patterns to eat up." (출처: Theory of Fun, https://www.theoryoffun.com/press.shtml)

실패 모드 둘, 둘 다 지루함으로 나타난다:
- 사소함(trivial): 패턴을 이미 다 익혀 새로 배울 것이 없고 뇌가 게임을 걸러낸다.
- 불투명(opaque): 패턴을 식별조차 못 해 학습이 시작되지 않는다.

운용상 결론: 콘텐츠 수명은 콘텐츠 물량이 아니라 패턴 깊이가 제한한다. 이미 익힌 패턴을 반복하는 레벨을 더해도 참여 기간은 늘지 않는다. 이는 3.4절 flow의 지루함과 불안 채널을 학습 이론 쪽에서 본 것이다.

### 1.6 Juul: 창발(emergence)과 진행(progression)

Juul이 2002년 논문에서 제시하고 Half-Real(2005)에서 확장했다 (출처: Juul open and closed, https://jesperjuul.net/text/openandtheclosed.html; Half-Real dictionary, https://half-real.net/dictionary/).

| 유형 | 구조 | 결과 |
|-|-|-|
| Emergence | 작은 규칙 집합이 매우 큰 가능성 공간을 생성 (체스, 카드, 전략 게임) | 재플레이성 높음, 특정 서사 부착 어려움 |
| Progression | 연속된 사전 정의 도전 (Myst) | 재플레이성 낮음, 일관된 저작 서사 쉬움 |

둘은 배타적 분류가 아니라 스펙트럼의 양 끝이며 Juul이 드는 혼합형 예는 Grand Theft Auto다. 재플레이성 예산과 서사 예산은 서로 교환된다. 둘 다 필요하면 분리 가능한 두 층(창발 샌드박스와 저작 진행 척추)이 필요하고, 오픈월드가 비싼 이유가 이것이다. 레벨과 서사 구조는 references/level-narrative-systems.md 참조.

## 2. Schell 렌즈: 운용 가치가 높은 20개

원서에는 약 100개의 렌즈가 있다. 아래 20개는 설계 검토에 바로 쓸 수 있는 질문 세트다 (출처: Schell lens summary, https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell).

| 렌즈 | 핵심 질문 |
|-|-|
| Essential Experience | 플레이어가 어떤 경험을 해야 하는가? 그 경험의 본질은 무엇인가? 어떻게 포착하는가? |
| Problem Statement | 어떤 문제를 푸는가? 어떤 가정을 했는가? 게임이 최선의 해법인가? 성공을 어떻게 측정하는가? |
| Elemental Tetrad | 네 요소를 모두 쓰는가? 강화할 요소가 있는가? 서로 맞물려 작동하는가? |
| The Toy | 목표가 없어도 재미있는가? 사람들이 즉시 만져 보고 싶어 하는가? |
| Endogenous Value | 플레이어에게 무엇이 가치 있는가? 어떻게 더 가치 있게 만드는가? 동기와 어떻게 연결되는가? |
| Flow | 목표가 명확한가? 플레이어가 목표를 잊는가? 도전 수준이 적절한가? 기술이 늘고 있는가? |
| Meaningful Choices | 어떤 선택을 요구하는가? 의미 있는가? 지배 전략이 있는가? |
| Goals | 최종 목표는 무엇이고 명확한가? 목표의 연쇄가 있고 서로 의미 있게 연결되는가? |
| Skills | 어떤 기술을 요구하는가? 빠진 범주는? 어떤 기술이 지배적인가? 연습으로 나아지는가? |
| Challenges | 너무 쉬운가, 어려운가? 난이도는 어떻게 오르는가? 다양성이 충분한가? 천장은 어디인가? |
| Expected Value | 각 사건의 실제 확률과 체감 확률은? 결과의 가치는? 기댓값이 만족스러운가? |
| Balance | 게임이 맞게 느껴지는가? (원서 밸런스 장의 12가지 유형과 함께) |
| Economy | 어떻게 벌고 무엇을 사는가? 너무 쉽거나 어려운가? 벌기와 쓰기 선택이 의미 있는가? 범용 화폐인가 전용 화폐인가? |
| Rewards | 현재 보상은? 플레이어가 흥분하는가 지루해하는가? 너무 규칙적이거나 너무 변동적인가? 너무 빠르거나 느리게 쌓이는가? |
| Punishment | 벌은 무엇이고 왜 주는가? 공정해 보이는가? 보상으로 바꿀 수 있는가? |
| Elegance | 각 요소가 몇 가지 목적을 수행하는가? 단일 목적 요소를 없애거나 다른 요소에 흡수시킬 수 있는가? |
| Visible Progress | 진행이란 무엇인가? 충분한가? 중간 단계를 넣을 수 있는가? 숨겨진 것을 어떻게 드러내는가? |
| Feedback | 플레이어가 지금 알아야 할 것은? 피드백이 플레이어의 목표에 복무하는가? |
| Interest Curve | 곡선 모양은? 훅은? 휴식을 끼고 상승하는가? 피날레가 정점인가? 프랙털인가? |
| Eight Filters | 맞게 느껴지는가? 대상이 좋아할까? 잘 설계됐는가? 혁신적인가? 수익이 나는가? 기술적으로 만들 수 있는가? 사회적 목표를 충족하는가? 테스터가 즐기는가? |

특정 작업에서 추가로 부를 렌즈: Emergence(동사 수, 동사당 대상 수, 목표 도달 경로 수), State Machine(객체, 속성, 상태, 트리거), Secrets(누가 무엇을 아는가), Juiciness(일관된 피드백, 2차 움직임), Story Machine(규칙이 플레이어가 다시 이야기하고 싶은 이야기를 만드는가). 피드백과 손맛은 references/ux-and-game-feel.md 참조.

## 3. 플레이어 동기

### 3.1 Bartle 유형 (1996)

"Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs". 두 축은 acting 대 interacting, players 대 world다 (출처: Wikipedia Bartle taxonomy, https://en.wikipedia.org/wiki/Bartle_taxonomy_of_player_types).

| 유형 | 수트 | 정의 |
|-|-|-|
| Achievers | Diamonds | 점수, 레벨, 장비 등 구체적 성공 척도 |
| Explorers | Spades | 지역 발견, 세계 몰입, 숨은 콘텐츠 |
| Socializers | Hearts | 게임 자체보다 사회적 측면 |
| Killers | Clubs | 파워게이밍과 타인 압도 |

세 번째 축 implicit 대 explicit을 더한 8유형 (출처: Skeleton Code Machine Bartle, https://www.skeletoncodemachine.com/p/bartle-taxonomy-of-player-types):

| 기본 유형 | Explicit | Implicit |
|-|-|-|
| Achiever | Planner | Opportunist |
| Explorer | Scientist | Hacker |
| Socializer | Networker | Friend |
| Killer | Politician | Griefer |

사용 시 반드시 함께 적을 한계 (출처: Skeleton Code Machine Bartle, https://www.skeletoncodemachine.com/p/bartle-taxonomy-of-player-types):
- Nick Yee는 상호 배타적 범주보다 구성요소 모델의 설명력이 크다고 본다.
- MMO 플레이어 약 7,000명 요인 분석에서 Explorer 하위 요인은 모델의 예측대로 상관하지 않았다.
- Bartle Test는 강제 이분 문항으로 비판받는다.
- 흔히 반복되는 네 유형 인구 비율(10/10/10/70 등)은 출처가 없으므로 인용하지 않는다.
- MUD(지속 공유 세계)용 모델이다. 싱글플레이 게임에 적용하면 범주 오류다.

### 3.2 Quantic Foundry Gamer Motivation Model

Yee와 Ducheneaut가 대규모 설문 요인 분석으로 도출했고 GDC 2019 발표는 40만 명 이상의 결과를 보고한다. 12개 동기가 6개 클러스터로 묶인다 (출처: GDC Vault Quantic Foundry, https://www.gdcvault.com/play/1025742/a-deep-dive-into-the; Game Developer 12 motivations, https://www.gamedeveloper.com/design/video-a-data-driven-deep-dive-into-the-12-motivations-for-players).

| 클러스터 | 동기 A | 동기 B |
|-|-|-|
| Action | Destruction | Excitement |
| Social | Competition | Community |
| Mastery | Challenge | Strategy |
| Achievement | Completion | Power |
| Immersion | Fantasy | Story |
| Creativity | Design | Discovery |

묶음은 편집이 아니라 경험적 결과다. Destruction 동기가 강한 플레이어는 Excitement 동기도 강했기에 둘이 Action 클러스터가 됐다 (출처: Quantic Foundry reference PDF, https://quanticfoundry.com/wp-content/uploads/2019/04/Gamer-Motivation-Model-Reference.pdf). 용도는 포지셔닝이다. Mastery와 Achievement가 높고 Social이 낮은 게임은 그 반대 게임과 리텐션 문제도, 마케팅 대상도 다르다. Bartle과 충돌하면 이 모델을 채택한다. 요인 분석 기반이고 싱글플레이까지 포괄하기 때문이다.

### 3.3 Self-Determination Theory와 PENS

Ryan, Rigby, Przybylski, "The Motivational Pull of Video Games: A Self-Determination Theory Approach", Motivation and Emotion 30(4), 2006, 347~363쪽. 연구 4건 (출처: Ryan Rigby Przybylski 2006, https://selfdeterminationtheory.org/wp-content/uploads/2020/10/2006_RyanRigbyPrzybylski_MandE.pdf).

- 게임 내 자율성과 유능감 지각이 즐거움, 게임 선호, 플레이 전후 웰빙 변화를 예측한다.
- 멀티플레이에서는 자율성, 유능감, 관계성이 각각 독립적으로 즐거움과 향후 플레이를 예측한다.
- 기본 욕구 충족이 몰입과 지속으로 가는 경로다.

PENS(Player Experience of Need Satisfaction) (출처: SDT PENS page, https://selfdeterminationtheory.org/player-experience-of-needs-satisfaction-pens/):

| 하위 척도 | 설계 번역 |
|-|-|
| Autonomy | 플레이어가 목표와 전략을 실제로 선택한다 |
| Competence | 조작을 쉽게 익히고 피드백이 명확하고 일관된다 |
| Relatedness | 협력적 사회 상호작용 기회가 있다 |
| Presence (immersion) | 게임 세계 안에 있다는 감각 |
| Intuitive Controls | 조작이 의식되지 않고 의도가 곧 행동이 된다 |

SDT 사이트의 PENS 페이지가 명시하는 1차 하위 척도는 앞의 셋이다. Presence와 Intuitive Controls는 흔히 PENS 척도로 인용되지만 그 페이지에 별도 척도로 나열되지 않으므로 보조 척도로만 쓴다.

SDT가 Bartle보다 쓸모 있는 이유: 누가 좋아하는가가 아니라 왜 작동하는가를 설명한다. "이 그라인드는 자율성을 없앤다"는 행동 가능한 진단이고 "이 그라인드는 Achiever용이다"는 아니다.

### 3.4 Flow 채널과 Chen의 active DDA

Flow는 관리 가능한 도전을 넘는 데 기술이 온전히 쓰이는 자기목적적 상태이며 지루함과 불안 사이의 채널로 그린다. 도전이 기술을 넘으면 불안, 기술이 도전을 넘으면 지루함이다. 기술은 플레이하며 오르므로 채널은 움직이는 표적이고 도전도 올라가야 한다 (출처: Yu-kai Chou flow guide, https://yukaichou.com/gamification-analysis/flow-theory-complete-guide-csikszentmihalyi-optimal-experience/). Schell의 Lens of Flow는 이를 명확한 목표, 방해 없음, 직접 피드백, 계속 적절한 도전 네 가지로 줄인다.

Jenova Chen의 USC MFA 논문은 flow에 기반한 플레이어 중심 DDA(Dynamic Difficulty Adjustment)를 제안한다. 핵심은 passive가 아니라 active DDA다. 불완전한 게임 내 텔레메트리로 난이도를 추론하는 대신, 플레이어가 무의식적 선택으로 스스로 난이도를 조절하게 한다. flOw에서 큰 생물을 피할지 내려가 맞설지 고르는 행동은 게임플레이이면서 난이도 선택기다. flOw는 출시 2주 만에 약 35만 다운로드를 기록했다 (출처: Chen Flow in Games, https://www.jenovachen.com/flowingames/Flow_in_games_final.pdf).

채택 규칙: 허구 밖 난이도 메뉴나 숨은 러버밴딩보다 게임플레이 선택으로 읽히는 허구 안 난이도 선택기를 우선한다. 허구 밖 메뉴는 자율성은 지키지만 몰입을 끊고, 숨은 러버밴딩은 Perceivable Consequence를 깬다. 수치 조정과 DDA 선택지는 references/loops-progression-economy.md 참조.

### 3.5 Lazzaro의 4 Keys to Fun

XEODesign의 플레이어와 비플레이어 관찰 연구 (출처: Lazzaro 4 Keys, https://www.nicolelazzaro.com/the4-keys-to-fun/).

| 키 | 목표 감정 | 정의 |
|-|-|-|
| Hard Fun | Fiero(역경을 이긴 승리감) | 좌절을 넘어 승리 상태에 도달하는 기쁨 |
| Easy Fun | Curiosity | 긴장 없는 흥미로운 활동, 느긋한 탐색 |
| People Fun | Amusement | 다른 사람과의 경쟁과 협력 |
| Serious Fun | Relaxation, excitement | 자기계발, 돈, 영향력처럼 현실에 차이를 만드는 플레이 |

플레이어는 한 세션 안에서 키를 오가며, 베스트셀러 게임은 넷 중 최소 셋을 제공한다 (출처: Yu-kai Chou on Lazzaro, https://yukaichou.com/gamification-study/4-keys-2-fun-game-design-framework-by-nicole-lazzaro-part-2-of-4/). 플레이어 분류기가 아니라 커버리지 감사로 쓴다.

### 3.6 손실 회피, 가변 비율 강화, 윤리적 경계

Skinner의 실험 결과: 예측할 수 없는 횟수 뒤에 보상하는 가변 비율 강화(variable ratio)는 모든 강화 계획 중 반응률이 가장 높고 소거에 가장 강하다. 루트 드롭, 가챠, 무작위 보상의 리텐션이 높은 이유다 (출처: Variable ratio reinforcement, https://medium.com/design-bootcamp/variable-ratio-reinforcement-beyond-the-skinner-box-191d3e86d86f).

같은 출처가 기록한 피해와 규제: 2018년부터 루트박스와 문제성 도박 연구가 등장했고, 벨기에와 네덜란드는 일부 루트박스를 무허가 도박으로 분류했으며, BMJ 동료심사 연구는 청소년의 루트박스 지출과 문제성 도박 행동을 연결했다. 한국은 2024년 3월 22일부터 확률형 아이템 확률 공개가 법적 의무다 (출처: ZDNet Korea, https://zdnet.co.kr/view/?no=20240102151926).

손실 회피(loss aversion)는 이미 얻은 것을 잃는 상황을 같은 크기의 이득보다 강하게 느끼는 성향이다. 연속 출석 끊김, 유료 보호가 붙은 랭크 감소처럼 획득한 진행을 파괴해 결제를 강요하는 장치로 쓰면 윤리 경계를 넘는다.

기본으로 적용할 제약:
- 구매 전에 확률을 공개한다.
- 하드 천장으로 기대 지출에 상한을 두고 그 상한을 공개한다.
- 획득한 진행을 파괴해 결제를 강요하는 손실 회피 장치를 쓰지 않는다.
- 미성년자 대상 등급 제품에 가변 비율 수익화를 쓰지 않는다.

강박 루프의 구조는 references/loops-progression-economy.md, 법규와 수익화 윤리는 references/ethics-monetization-and-regulation.md 참조.

## 4. 프레임워크를 재현 가능한 규칙 검사로 바꾸기

프레임워크는 질문을 준다. 그 질문을 판정하는 것은 플레이어 증거다. game-x의 규칙: "Do not call a design fun or balanced without relevant player evidence." (출처: kalelooz/game-x, https://github.com/kalelooz/game-x)

game-x design-and-content가 요구하는 설계 서술 순서 (출처: kalelooz/game-x, https://github.com/kalelooz/game-x):
1. 플레이어가 느끼거나 이뤄야 할 것을 한 문장으로 쓴다(MDA의 aesthetics, DDE의 intended experience).
2. 그것을 입증할 관측 가능한 행동을 정한다.
3. 필요한 최소 규칙과 피드백을 정한다.
4. 입력, 합법 행동, 상태 전이, 자원, 비용, 한계, 회복을 적는다.
5. 플레이어가 실행 전에 무엇을 지각하고 실패에서 어떻게 배우는지 적는다(FADT의 Intention과 Perceivable Consequence).
6. 튜닝 값이나 범위를, 관측 후 바꿀 이유와 함께 적는다.

진행 시스템 검토 항목: 의미 있는 선택, 반복 비용, 폭주하는 우위(runaway advantage), 나쁜 선택에서의 회복, 콘텐츠 제작 부담. 선택지가 실제로 있을 때만 최대 세 개를 비교하고, 양립할 수 없는 목표를 섞기보다 일관된 하나를 고른다.

프레임워크 질문과 game-system-checks의 재현 검사 대응 (출처: kalelooz/game-x, https://github.com/kalelooz/game-x):

| 프레임워크 질문 | 재현 검사 |
|-|-|
| Perceivable Consequence: 실패 이유를 아는가 | 퍼즐에서 한 수 두고 되돌린 뒤 규칙 상태, 카운터, 승패 상태, 자원 사용을 원래와 비교한다. 불법 수가 상태를 일부 바꾸거나 undo 단계를 소모하면 실패 |
| Competence: 조작이 공정한가 | 착지 직전과 가장자리 이탈 직후 점프를 눌러 승인된 점프 버퍼, 코요테 타임 값과 여러 프레임레이트에서 비교한다 |
| Meaningful Choices: 선택이 살아남는가 | 선택을 대화, 퀘스트 플래그, 씬 전환, 저장과 불러오기까지 따라가 이전 선택이 유지되는지 기록한다 |
| Economy 렌즈: 자원이 새지 않는가 | 생산 출력을 가득 채우고 생산자를 멈춘 뒤 용량을 비운다. 소비, 생산, 대기, 환불된 모든 자원을 회계한다 |
| Rewards 렌즈: 오프라인 보상이 공정한가 | 같은 부재에 대해 두 번 재접속하고, 시계를 되돌리고, 긴 부재를 모의한다. 승인된 상한과 시간 출처와 비교한다 |

혼합 장르 규칙: 두 개의 무관한 장르 체크리스트보다 공유 트랜잭션을 가로지르는 시험 하나를 우선한다. 예: 카드 사용이 생산 작업을 시작한다면, 비용 지불 직후 중단되고 다시 불러올 때 작업이 사라지거나 복제되는가. 기록 필드는 기대 규칙, 초기 상태, 행동 또는 중단, 관측 결과, 판정 증거 다섯 가지다. 제안한 시험을 실행한 시험처럼 보고하지 않는다. 플레이테스트 설계는 references/playtesting-and-telemetry.md 참조.

## 5. 프레임워크 선택 가이드

| 상황 | 적용할 프레임워크 | 던질 질문 |
|-|-|-|
| "X 기능을 넣으면 Y를 느낄 것"이라는 제안 | MDA 하향 감사 | X가 만드는 dynamics는 무엇이며 그것이 Y로 이어지는가? |
| 플레이테스트에서 지루하다는 보고 | MDA 상향 감사, Koster | 패턴이 이미 소진됐는가(사소함), 식별되지 않는가(불투명)? |
| 기획서에 의도와 실제 반응이 섞여 있음 | DDE | 의도한 경험과 관측한 경험을 따로 적었는가? 전이 효과가 있는가? |
| 죽음이나 실패가 억울하다는 피드백 | FADT | 플레이어가 실패 이유를 한 문장으로 말할 수 있는가? |
| 시스템이 너무 많고 무겁다 | Elegance 렌즈, Juul | 단일 목적 요소를 없앨 수 있는가? 창발과 진행 중 어느 쪽에 예산을 쓰는가? |
| 대상 플레이어 정의, 마케팅 포지셔닝 | Quantic Foundry | 12개 동기 중 상위 셋은? 그 조합의 리텐션 문제는 무엇인가? |
| MMO, 지속 공유 세계의 사회 생태계 | Bartle 4 및 8유형 | Killer 행동이 Socializer를 몰아내지 않는가? |
| 그라인드, 강제 루틴, 조작 불만 | SDT, PENS | 이 장치가 자율성, 유능감, 관계성 중 무엇을 깎는가? |
| 난이도 불만이 양쪽에서 동시에 나옴 | Flow, Chen active DDA | 난이도를 게임플레이 선택으로 플레이어에게 넘길 수 있는가? |
| 세션 내 감정 다양성 부족 | Lazzaro 4 Keys | 네 키 중 최소 셋을 제공하는가? |
| 보상 주기, 루트, 가챠 설계 | 가변 비율 강화, 윤리 제약 | 확률을 사전 공개하고 기대 지출 상한이 있는가? 진행 파괴로 결제를 강요하지 않는가? |
| 게임 전체 균형 점검 | Schell 20 렌즈 | Meaningful Choices, Economy, Rewards, Punishment 질문에 모두 답했는가? |
| 설계를 구현 승인으로 넘기기 전 | game-x 설계 계약 | 관찰 항목, 임계값, 충족 시 결정, 미충족 시 결정, 시간 상자가 있는 최소 실험이 정의됐는가? |

설계 산출물 양식은 references/process-and-docs.md, 신규 플레이어 경험 적용은 references/onboarding-and-ftue.md 참조.

## 체크리스트

- 모든 기능 제안에 mechanics, dynamics, aesthetics 세 층이 적혀 있는가?
- 설계 문서가 의도한 경험과 관측한 경험을 별도 항목으로 구분하는가?
- 핵심 실패 상황마다 플레이어가 실패 이유를 알 수 있는 피드백이 명시돼 있는가?
- tetrad의 aesthetics와 MDA의 aesthetics를 같은 문서에서 혼용하지 않는가?
- 콘텐츠 확장 계획이 새 패턴을 도입하는가, 아니면 기존 패턴을 반복하는가?
- 게임이 창발과 진행 스펙트럼에서 어디에 있는지, 그에 맞게 재플레이성과 서사 예산을 배분했는지 적혀 있는가?
- Bartle을 인용한다면 적용 대상이 지속 공유 세계이고 인구 비율을 인용하지 않는가?
- 대상 플레이어를 Quantic Foundry 12개 동기 중 상위 동기로 정의했는가?
- 반복 루틴과 그라인드마다 자율성, 유능감, 관계성 영향이 평가돼 있는가?
- 난이도 조정이 숨은 러버밴딩이 아니라 플레이어가 인지할 수 있는 선택으로 제공되는가?
- Lazzaro의 네 키 중 최소 셋이 한 세션 안에서 제공되는가?
- 무작위 보상에 사전 확률 공개와 공개된 기대 지출 상한이 있는가?
- 획득한 진행을 파괴해 결제를 유도하는 장치가 없는가?
- 재미나 균형을 주장하는 문장마다 플레이어 증거가 붙어 있는가?
- 제안된 규칙 검사가 기대 규칙, 초기 상태, 행동, 관측 결과, 판정 증거 다섯 필드를 갖췄는가?

## 출처

- https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/
- https://en.wikipedia.org/wiki/MDA_framework
- https://link.springer.com/chapter/10.1007/978-3-319-53088-8_3
- https://www.semanticscholar.org/paper/Design,-Dynamics,-Experience-(DDE):-An-Advancement-Walk-G%C3%B6rlich/f6cafb04f69b88d47b4b841bc28bc88bb97a78ae
- https://www.gamedeveloper.com/design/formal-abstract-design-tools
- https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell
- https://www.theoryoffun.com/press.shtml
- https://jesperjuul.net/text/openandtheclosed.html
- https://half-real.net/dictionary/
- https://en.wikipedia.org/wiki/Bartle_taxonomy_of_player_types
- https://www.skeletoncodemachine.com/p/bartle-taxonomy-of-player-types
- https://www.gdcvault.com/play/1025742/a-deep-dive-into-the
- https://www.gamedeveloper.com/design/video-a-data-driven-deep-dive-into-the-12-motivations-for-players
- https://quanticfoundry.com/wp-content/uploads/2019/04/Gamer-Motivation-Model-Reference.pdf
- https://selfdeterminationtheory.org/wp-content/uploads/2020/10/2006_RyanRigbyPrzybylski_MandE.pdf
- https://selfdeterminationtheory.org/player-experience-of-needs-satisfaction-pens/
- https://yukaichou.com/gamification-analysis/flow-theory-complete-guide-csikszentmihalyi-optimal-experience/
- https://www.jenovachen.com/flowingames/Flow_in_games_final.pdf
- https://www.nicolelazzaro.com/the4-keys-to-fun/
- https://yukaichou.com/gamification-study/4-keys-2-fun-game-design-framework-by-nicole-lazzaro-part-2-of-4/
- https://medium.com/design-bootcamp/variable-ratio-reinforcement-beyond-the-skinner-box-191d3e86d86f
- https://zdnet.co.kr/view/?no=20240102151926
- https://github.com/kalelooz/game-x
