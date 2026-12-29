# 루프, 진행, 경제

언제 읽는가: 코어 루프와 메타 루프를 정의하거나, 경험치와 재화 곡선을 수식으로 정하거나, 인플레이션, 지배 전략, 난이도 불만을 수치로 진단할 때.
동기와 경험 층위 진단은 references/design-frameworks.md, 장르별 규칙은 references/genre-lenses.md 참조.

## 목차

- [1. 루프 계층과 시간 척도](#1-루프-계층과-시간-척도)
- [2. 흥미 곡선과 페이싱](#2-흥미-곡선과-페이싱)
- [3. 경험치와 레벨 곡선](#3-경험치와-레벨-곡선)
- [4. 레벨업 시간 예산, 벽과 평지](#4-레벨업-시간-예산-벽과-평지)
- [5. 경제 모델링](#5-경제-모델링)
- [6. 이행적 밸런스와 비용 곡선](#6-이행적-밸런스와-비용-곡선)
- [7. 비이행적 밸런스와 보수 행렬](#7-비이행적-밸런스와-보수-행렬)
- [8. 지배 전략 탐지](#8-지배-전략-탐지)
- [9. 난이도 튜닝과 DDA](#9-난이도-튜닝과-dda)
- [10. 튜닝은 점이 아니라 범위로](#10-튜닝은-점이-아니라-범위로)
- [11. 실습: scripts/curve-sim.mjs로 인플레이션 잡기](#11-실습-scriptscurve-simmjs로-인플레이션-잡기)
- [12. 디자인 카드에 튜닝 적기: scripts/design-card.mjs](#12-디자인-카드에-튜닝-적기-scriptsdesign-cardmjs)
- [13. 실패와 지식으로 진행하기](#13-실패와-지식으로-진행하기)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 루프 계층과 시간 척도

| 루프 | 시간 척도 | 내용 |
|-|-|-|
| Core loop | 30초에서 5분 | 가장 많이 반복하는 행동: 도전, 행동, 보상 |
| Meta loop | 세션에서 수 주 | 코어 루프에 걸린 장기 목표: 업그레이드, 스토리 진행, 코스메틱 |
| Macro/live loop | 수 주에서 수 개월 | 시즌, 배틀 패스, 콘텐츠 드롭, 라이브 이벤트 |

코어 루프는 수백에서 수천 번 경험하므로 즉시 만족스러워야 하며 도전, 행동, 보상 세 요소를 모두 갖춰야 한다 (출처: Game Design Skills core loops, https://gamedesignskills.com/game-design/core-loops-in-gameplay/).

Jaime Griesemer의 Halo 발언: "In Halo 1, there was maybe 30 seconds of fun that happened over and over and over and over again." 그는 이 인용이 의도와 반대로 쓰인다고 정정했다. 원래 뜻은 그 30초를 다른 환경, 무기, 차량, 적과 적 조합 속에서 다시 플레이하게 하는 것이다. 무기, 차량, 캐릭터, AI, 조작, 카메라, 이동 속도, 점프 높이가 샌드박스 변수다 (출처: Engadget Griesemer, https://www.engadget.com/2011-07-14-half-minute-halo-an-interview-with-jaime-griesemer/). 채택 규칙: 강한 코어 루프 하나에 조합형 샌드박스를 붙인다. 같은 루프를 동일하게 반복하지 않는다.

루프 사다리 원칙: "Each loop should unlock the next loop (better tools, reach new biomes, new resources, better crafts). When that ladder breaks, the game becomes a grind." (출처: awesome-gamedev-agent-skills survival-crafting, https://github.com/gamedev-skills/awesome-gamedev-agent-skills)

### 1.1 강박 루프와 윤리 경계

강박 루프(compulsion loop)는 "a habitual chain of activities that a user may feel compelled to repeat"이며 기대, 행동, 보상 세 단계로 이뤄진다. 도파민은 주로 기대 단계에서 분비된다 (출처: Wikipedia Compulsion loop, https://en.wikipedia.org/wiki/Compulsion_loop). 대부분의 게임에는 코어 루프가 있다. 강박 루프는 잠재 보상에 대한 기대로 플레이어를 유도하도록 설계된 경우에 한정된다.

경계선: 기대 단계를 무작위 유료 보상에 묶는 순간 규제 대상이 된다. 확률 사전 공개, 공개된 기대 지출 상한, 진행을 파괴하는 손실 회피 장치 금지, 미성년 대상 제품에서 가변 비율 수익화 금지를 기본값으로 둔다. 근거는 references/design-frameworks.md 3.6절, 법규는 references/ethics-monetization-and-regulation.md 참조.

## 2. 흥미 곡선과 페이싱

Schell의 interest curve (출처: Interest Curve wiki, https://game-studies.fandom.com/wiki/Interest_Curve):
1. 진입: 플레이어가 가져온 기본 흥미
2. 훅: 초반의 급등
3. 골짜기로 분리된 상승하는 봉우리들. 골짜기가 다음 봉우리의 기대를 만든다
4. 절정: 끝 근처의 최고점
5. 짧은 하강: 더 원하게 남긴다

곡선은 프랙털이다. 레벨, 보스전, 챕터마다 자체 곡선이 있다. 흥미는 내재적 흥미(위험, 새로움, 극적 변화), 표현의 시(아름다움), 투사(공감과 상상) 세 요인으로 분해된다 (출처: Schell lens summary, https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell).

페이싱을 데이터로 저작하는 패턴. 강도 열을 위에서 아래로 읽으면 전체로 상승하되 휴식에서 내려가는 톱니 모양이어야 하며 높은 값에서 평평하면 안 된다 (출처: awesome-gamedev-agent-skills level-design, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

Godot 4.7 GDScript

```gdscript
const BEATS := [
    { "room": "entry",      "type": "teach",   "intensity": 0.1 },
    { "room": "hall_1",     "type": "combat",  "intensity": 0.5 },
    { "room": "vista",      "type": "rest",    "intensity": 0.1 },  # breather + reward
    { "room": "gauntlet",   "type": "combat",  "intensity": 0.8 },
    { "room": "save_room",  "type": "rest",    "intensity": 0.2 },  # before the boss
    { "room": "boss",       "type": "climax",  "intensity": 1.0 },
]
```

운용: 빌드 전에 계획 곡선을 그리고, 플레이테스트 텔레메트리(세션 이탈 지점, 사망, 종료)으로 관측 곡선을 그려 비교한다. 두 곡선이 갈라지는 지점이 페이싱 버그다. 측정 설계는 references/playtesting-and-telemetry.md, 레벨 비트 설계는 references/level-narrative-systems.md 참조.

## 3. 경험치와 레벨 곡선

### 3.1 곡선 계열

| 계열 | 식 | 효과 | 맞는 경우 |
|-|-|-|-|
| Linear | XP(L) = a * L | 매 레벨 같은 증가폭. 예측 가능, 단조로울 수 있음 | 짧은 캠페인, 레벨이 콘텐츠 해금 표지일 뿐인 경우 |
| Polynomial | XP(L) = a * L^b | 기본값. 요구량 이차(b = 2)는 누적 삼차로 Pokemon류에 해당한다. D&D 3.x는 요구량 선형, 누적 이차다 | 초반 빠르고 후반 느린 일반 RPG |
| Exponential | XP(L) = a * r^(L-1) | 레벨마다 일정 배수로 비용 증가. 엔드게임 레벨업이 급격히 느려짐 | 최고 레벨이 드물어야 하는 장기 게임, 스킬 마스터리 |
| Piecewise/custom | 임계값 표 | 단계 변화로 게임 국면을 게이트 | 챕터, 티어, 승급 구간 |

(출처: Wikipedia Experience point, https://en.wikipedia.org/wiki/Experience_point) D&D 테이블탑은 캠페인이 수 주간 이어지고 고레벨 캐릭터가 드물어야 하므로 매우 가파른 곡선을, Pokemon은 여러 생물을 키우므로 완만한 곡선을 쓴다. 사소한 콘텐츠의 경험치를 낮춰 적정 레벨 도전으로 유도한다.

agas rpg 기본값: 초반 빠르고 후반 느린 곡선, 피해 편차 ±10%, 치명타 약 1.5배 (출처: awesome-gamedev-agent-skills rpg, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

엔진 중립 의사코드 (agas rpg, Python 표기):

```python
# Pseudocode. Quadratic curve: fast early levels, long late ones.
def xp_to_next(level, base=100): return base * level * level
```

### 3.2 RuneScape 곡선

레벨 L의 최소 누적 경험치 (출처: RuneScape Wiki Experience, https://runescape.wiki/w/Experience):

```text
xp(L) = floor( (1/4) * sum over n = 1 to L-1 of floor( n + 300 * 2^(n/7) ) )
```

- 99레벨은 13,034,431이다.
- 92레벨은 6,517,253이며 99레벨 값의 절반보다 37.5 많다. "92레벨이 99의 절반"은 사실상 정확하다. 93레벨은 7,195,629다. 위 식의 값은 위키 표와 일치한다 (출처: OSRS Wiki Experience, https://oldschoolrunescape.fandom.com/wiki/Experience).
- 다음 레벨 요구량은 레벨마다 약 10.4%, 즉 2^(1/7) 약 1.10409배 늘어 7레벨마다 두 배가 된다.
- 레벨 120 상한은 104,273,167, 단일 스킬 경험치 상한은 200,000,000이다 (출처: Wikipedia Experience point, https://en.wikipedia.org/wiki/Experience_point).

설계 함의: 레벨당 증가율이 아니라 두 배 주기를 정한다. K레벨마다 두 배가 되길 원하면 r = 2^(1/K)이다.

### 3.3 방치형 비용 곡선

Anthony Pecorella의 식 (출처: Math of Idle Games, https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i):

```text
cost_next        = cost_base * (rate_growth ^ owned)
production_total = (production_base * owned) * multipliers
cost of n units from k owned = b * r^k * (r^n - 1) / (r - 1)
max affordable with c        = floor( log_r( c*(r-1) / (b * r^k) + 1 ) )
```

비용은 지수로, 생산은 선형이나 다항으로 늘고, 지수는 계수와 무관하게 결국 다항을 넘는다. 성장률은 보통 1.07에서 1.15다 (출처: Clicker games architecture, https://medium.com/@tommcfly2025/clicker-games-a-technical-exploration-of-incremental-system-architecture-b6d842e6963e). AdVenture Capitalist Lemonade Stand는 기본 비용 3.738, 성장 1.07, 기본 생산 초당 1.67, 25개와 50개 보유 시 x2 배수를 쓴다. 생성기마다 배수 임계값을 엇갈리게 두면 단계별로 수입을 지배하는 생성기가 바뀌어 중반 결정이 살아 있다. 이 벽에 대한 설계된 답이 프레스티지 리셋이다.

### 3.4 프레스티지(환생) 통화

Pecorella는 환생 통화의 기준 축을 넷으로 나눈다: 회차 최대 획득량, 생애 누적 획득량, 마지막 리셋 이후 획득량, 리셋 이후 구매한 업그레이드 수. 축이 다르면 "언제 리셋할까"의 답이 달라진다 (출처: Math of Idle Games Part III, https://www.gamedeveloper.com/design/the-math-of-idle-games-part-iii).

| 게임 | 기준 축 | 공식 | 통화를 두 배로 하려면 |
|-|-|-|-|
| Realm Grinder | 회차 최대 획득량 c_M | p = (sqrt(1 + 8 * c_M / 10^12) - 1) / 2 | 직전 회차의 약 4배 |
| AdVenture Capitalist | 생애 누적 c_L | p = 150 * sqrt(c_L / 10^15) | 약 3배에서 4배 |
| Cookie Clicker | 생애 누적 c_L | p = cbrt(c_L / 10^12) | 약 8배 |
| Egg, Inc. | 리셋 이후 c_R | Δp = (c_R / 10^6)^0.14, 회차마다 더함 | 회차 지급량 기준 약 141배(2^(1/0.14)). 원문은 0.14를 1/7로 근사해 128배(2^7)로 설명 |

대부분 로그가 아니라 분수 지수(제곱근, 세제곱근)를 쓴다. 지수 a에서 지급 통화를 두 배로 하려면 기준 획득량이 2^(1/a)배 필요하다(생애 누적·회차 최대 기준은 총 보유량, 리셋 이후 기준은 회차 지급량에 대한 배수). 그래서 a가 작을수록 회차가 길어지고 리셋 판단이 무거워진다.

설계 순서:
1. 기준 축을 고른다. 생애 누적은 매 회차가 반드시 다음 회차를 돕고, 회차 최대는 "기록을 넘겨야 보상"이라 정체 구간이 생기며, 리셋 이후 기준은 짧은 회차 반복을 장려한다.
2. 지수 a와 포인트당 보너스 b를 정한다. 첫 회차에서 포인트가 0이면 첫 리셋이 아무것도 주지 않는다.
3. 회차 길이를 정하고 시뮬레이션한다. 아래 결과는 가설이다. 첫 리셋 시점과 리텐션의 관계는 일반 법칙으로 확인된 것이 아니므로 텔레메트리(첫 리셋 해금, 실행, 다음 접속)로 검증한다.

```
node scripts/curve-sim.mjs --model exp --base 100 --growth 1.15 --levels 40 --income 30 --income-growth 1.1 --prestige-runs 10 --run-hours 1 --prestige-bonus 0.05 --prestige-exponent 0.5 --prestige-basis lifetime
```

| 결과 | 의미 | 조정 |
|-|-|-|
| NO_FIRST_REWARD | 첫 리셋이 포인트를 주지 않는다 | 회차를 늘리거나 포인트 환산 기준을 낮춘다 |
| RESET_LOSES | 한 회차 시야에서 리셋 후 한 회차가 리셋하지 않고 한 회차 더 한 것보다 레벨이 낮다. 초반 회차에 나타나는 것은 흔하다. 배율과 gain이 오르는데도 끝까지 이어지면 리셋 보상이 약하다 | 끝까지 이어질 때만 b를 올리거나, 회차를 늘리거나, 리셋 해금을 늦춘다 |
| DEPTH_STALL 연속 | 리셋해도 이전 최고 레벨을 넘지 못한다. 보너스 성장이 곡선의 벽을 못 넘는다 | a 또는 b를 올리거나 벽 구간에 수입 계단을 넣는다 |
| FAST_RECOVERY | 이전 최고 레벨을 회차 시간의 --recovery-ratio(기본 10%) 안에 되찾는다. 초반 콘텐츠가 사라진다 | 의도한 가속인지 판단한다. 아니면 b를 낮추거나 다음 층 리셋을 연다 |
| runsToMax | 상한 레벨 도달 회차와 누적 플레이 시간 | 목표 총 플레이 시간과 비교한다 |

배율은 경험치 수입에만 곱한다. 화폐 경제(--sink-base)와 함께 쓰지 않는다. 장르 규칙과 함정은 references/genre-lenses.md G10.

## 4. 레벨업 시간 예산, 벽과 평지

시간 예산 식: 레벨 L 체류 시간 = XP(L) / (분당 수입 * 수입 성장^(L-1)). 먼저 목표 총 플레이 시간과 레벨당 중앙값 시간을 정하고, 곡선 계수는 그 뒤에 푼다. scripts/curve-sim.mjs가 이 계산을 수행한다.

| 판정 | curve-sim 기준 | 의미 |
|-|-|-|
| WALL | 이번 레벨 체류 시간 / 이전 레벨 체류 시간 >= 1.8 (--wall-ratio로 변경) | 체감 급정거. 국면 게이트라면 의도, 아니면 버그 |
| FLAT | 5레벨 이후 체류 시간이 이전 레벨의 50% 미만 | 진행이 갑자기 헐거워짐. 보상 과잉이나 수입 계단 |
| back-loaded | 마지막 20% 레벨이 총 시간의 50% 초과 | 엔드게임 그라인드형 |
| front-loaded | 마지막 20% 레벨이 총 시간의 25% 미만 | 후반이 헐거움 |

벽은 두 종류다. 구간형 곡선의 의도된 벽은 새 콘텐츠, 새 동사, 서사 전환이 함께 오면 국면 전환으로 읽힌다. 의도하지 않은 벽은 수입 성장이 곡선 성장을 못 따라가서 생긴다. 다항 곡선은 초반 레벨 비율이 커서 2, 3레벨에서 WALL이 뜬다(--model poly --exponent 2 --income-growth 1.05 로 재현된다). 이때 절대 시간이 수 분이면 체감 벽이 아니므로 비율과 절대 시간을 함께 본다.

## 5. 경제 모델링

### 5.1 Machinations 노드 어휘

Machinations는 코드 없이 경제를 도식화하고 시뮬레이션하는 시각 언어로, 닫힌 피드백 루프에 초점을 둔다 (출처: Dormans Machinations, https://www.gamedeveloper.com/design/the-designer-s-notebook-machinations-a-new-way-to-design-game-mechanics).

| 노드 | 기능 |
|-|-|
| Pool | 자원을 정수로 저장. 계좌, 탄약, 체력 |
| Source | 자원 생성. automatic(기본), interactive, passive 모드 |
| Drain | 자원을 영구 소비 |
| Converter | 소스를 발동시키는 드레인. 나무 1개를 판자 50개로 바꾸는 제재소 |
| Trader | 두 주체 간 교환. 양쪽 모두 필요한 자원을 보유해야 함 |
| Gate | 들어온 자원을 확률이나 조건으로 재분배 |
| Register | 입력값에서 수식으로 값을 계산(passive)하거나 실행 중 사용자 입력을 받아(interactive) 노드와 흐름에 영향을 줌 (출처: Machinations, https://machinations.io/) |

연결: resource connection(실선)은 흐름률로 자원을 옮기며 D6 같은 주사위 표기와 25% 같은 백분율을 지원한다. state connection(점선)은 label modifier로 흐름률을 바꾸고 activator로 노드를 켜고 끈다. 피드백은 positive(양의)와 negative(음의), constructive와 destructive, fast와 slow로 구분한다. Monopoly는 양의 루프(수입이 부동산을 사고 부동산이 수입을 올림), 변기 물탱크는 음의 루프다. 규칙: 출시 게임의 경제 문제는 거의 전부 그려지지 않은 피드백 루프다. 숫자를 만지기 전에 루프를 그린다.

### 5.2 Cook의 소스와 싱크 짝짓기

| 소스 | 행동 | 짝지을 싱크 |
|-|-|-|
| Capped | 총량 고정, 반복 불가나 수확 체감 | Fixed(1회 제거) |
| Trickle | 기간당 일정량, 선형 증가 | Repeatable(행동당 일정 비용) |
| Grind | 무제한, 플레이 시간에 비례, 인구 편차 큼 | Repeatable |
| Investment | positive 피드백, 지수 증가 | Exponential 또는 Competitive |
| Random | 다른 소스 위의 분산 | 기저 소스를 따름 |

(출처: Lost Garden value chains, https://lostgarden.com/2021/12/12/value-chains/) 핵심 규칙은 소스의 힘과 싱크의 힘을 맞추는 것이다. 상수 소스는 fixed 싱크, 선형 소스는 repeatable 싱크, 지수 소스는 exponential이나 competitive 싱크와 짝짓는다.

### 5.3 인플레이션 제어

같은 출처의 운용 규칙:
- 싱크를 소스보다 약간 크게 두어 자원이 고이지 않게 한다.
- 이상적 플레이어의 golden path로 획득과 지출 속도를 근사한다.
- 라이브 게임은 반복 시간 창(주간, 월간) 안에서 균형을 맞춘다.
- 순수 지수 소스를 피하고 투자 메커닉에 상한이나 슬롯 제한을 둔다.
- 모든 피드백 루프가 최악으로 악용된다고 가정한다.
- 고유 자원을 가진 병렬 체인으로 균형을 분리한다.
- 희소한 열쇠 자원이 여러 지출을 게이트하는 lock-and-key 선택으로 실제 교환을 만든다.

실패 모드: 과잉(싱크가 약해 자원이 고임), 콘텐츠 러닝머신(capped 소스와 싱크만 있어 콘텐츠를 계속 주입해야 함), 한계 가치 침식(기능이 같아도 반복이 심리적 가치를 잃음, 즉 번아웃).

장르의 구조적 폭주와 제동 장치: 4X는 확장, 생산, 확장의 양의 루프가 기본이라 부패, 불만, 보급 한도 같은 명시적 음의 루프가 필요하다. MOBA는 첫 14분 동안 포탑당 5장, 장당 175골드의 포탑 방패로 초반 스노우볼을 제한한다 (출처: Tear of the Goddess gold generation, https://tearofthegoddess.com/league-guide/gold-generation-and-comeback-mechanics-in-league-of-legends/). Riot은 컴백 장치를 스노우볼과 균형을 맞추는 대상으로 다루며 기술 표현을 지우지 않도록 조정한다 (출처: Riot comeback mechanics, https://www.leagueoflegends.com/en-us/news/dev/quick-gameplay-thoughts-2-25-comeback-mechanics/).

## 6. 이행적 밸런스와 비용 곡선

Schreiber와 Romero의 Game Balance, Game Balance Concepts 강좌. 밸런스는 transitive(비용으로 균형 맞춘 우열), intransitive(가위바위보), fruity(비교 불가) 셋이다 (출처: Schreiber level 3, https://gamebalanceconcepts.wordpress.com/2010/07/21/level-3-transitive-mechanics-and-cost-curves/).

```text
Total Cost = Sum of All Benefits
```

비용 곡선 만들기:
1. 비용과 이득 관계를 고른다: 선형, 증가형(RPG에 흔함), 감소형(후반으로 지출을 밀어냄), 국면 게이트용 임계 구간형.
2. 자주 쓰이는 흔한 대상 중 딱 한 가지 일만 하는 대상을 골라 그 한 가지의 값을 매긴다.
3. 직접 계산이 안 되면 변수 하나만 다른 거의 동일한 대상을 비교해 미지수를 푼다.

Magic 2011 값 (같은 출처):

| 구성요소 | 값 |
|-|-|
| 기본 존재 | 1 |
| 무색 마나 1당 | 1 |
| 첫 유색 마나 | 2 |
| 두 번째 유색 마나 | 3 |
| 4마나 이상 요구 보너스(일부 색) | +1 |
| 5마나 이상 보너스 | +1 |
| 한 단어 능력(Flying, Haste, Lifelink) | 각 1 |
| 공격력 또는 방어력 | 단위당 1 |
| Deathtouch | 2 |
| Defender 제약 | 비용 +1 |

예: 1W 백색 2/2 비행 = 1(기본) + 2(W) + 1(무색) + 2(공격력) + 2(방어력) + 1(비행) = 9.

| 진단 | 의미 | 처방 |
|-|-|-|
| Overpowered | 어떤 비용으로도 못 맞출 만큼 이득이 큼 | 이득 축소 |
| Underpowered | 이득이 약하고 비용을 더 낮출 수 없음 | 이득 상향 |
| Overcosted | 이득은 맞고 가격이 과함 | 가격 인하 |
| Undercosted | 이득은 맞고 가격이 부족 | 가격 인상 |

외울 규칙 셋:
1. 제한된 이득은 비용이 아니며 그 가치는 항상 0보다 조금 크다.
2. 플레이어가 효과 중 하나를 고르면 더 비싼 쪽 이상으로 가격을 매긴다.
3. 플레이테스트 자료가 적을 때는 약하게 잡는다. 약한 대상은 안 쓰일 뿐이지만 강한 대상은 전체 균형을 부순다.

확대 문제: 작은 오차가 누적되고 플레이어는 조금이라도 나은 선택지로 이동하므로 새 콘텐츠는 기존 곡선보다 비싸게 매겨야 쓰인다. 파워 크리프는 지속 운영 카드와 장비 게임의 구조적 속성이며 부정하지 말고 속도를 관리한다.

## 7. 비이행적 밸런스와 보수 행렬

| 행 | 대 Rock | 대 Paper | 대 Scissors |
|-|-|-|-|
| Rock | 0 | -1 | +1 |
| Paper | +1 | 0 | -1 |
| Scissors | -1 | +1 | 0 |

(출처: Schreiber level 9, https://gamebalanceconcepts.wordpress.com/2010/09/01/level-9-intransitive-mechanics/) 최적 혼합 전략의 세 원칙: 쓸 가치가 있는 선택지들의 보수는 서로 같다, 확률 합은 1이다, 대칭 제로섬 게임의 기대 보수는 0이다. 기본 RPS의 해는 1/3씩이다.

Rock 승리를 두 배로 하면 행렬은 Rock(0, -1, +2), Paper(+1, 0, -1), Scissors(-2, +1, 0)가 되고 해는 Rock 1/4, Paper 1/2, Scissors 1/4이다. Rock을 강화했는데 Rock 사용률은 떨어지고 Paper가 가장 많이 쓰인다. 플레이어가 두 배 손실을 피하려 Scissors를 줄이기 때문이다. 선택지를 강화하면 그 카운터의 카운터가 우세해져 강화한 선택지의 사용률이 오히려 내려갈 수 있다. 버프는 반드시 2차 효과까지 계산한다.

RTS처럼 비용과 부분 승리가 있으면 경제 가치로 표를 채운다. 50골드 기사가 20% 피해를 입고 75골드 궁수를 잡으면 +65다. 비용과 승리 폭을 조절하면 디자이너가 어떤 선택지를 가장 자주 쓰게 할지 정할 수 있다. 밸런스 목표는 동일 승률이 아니라 의도한 사용률의 선언이다.

## 8. 지배 전략 탐지

1. 보수 행렬을 풀어 해에서 확률 0이 나오는 선택지를 찾는다. 합리적 플레이어는 그 선택지를 쓰지 않는다 (출처: Schreiber level 9, https://gamebalanceconcepts.wordpress.com/2010/09/01/level-9-intransitive-mechanics/).
2. 비용 곡선에서 benefits 합이 cost를 넘는 undercosted 대상을 찾는다. 플레이어층은 그쪽으로 이동한다.
3. 의도 사용률과 관측 선택률(pick rate)을 비교한다. 설계 의도보다 선택률이 크게 높은 선택지가 후보다.
4. Schell Meaningful Choices 렌즈: 지배 전략이 있는가 (출처: Schell lens summary, https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell).
5. game-x 전략 렌즈: 정보가 의미 있는 결정을 할 만큼 주어지는가, 지배 전략이나 누적 우위가 선택을 없애는가 (출처: kalelooz/game-x, https://github.com/kalelooz/game-x).
6. 타워 디펜스: 적 다양성(빠름, 장갑, 비행, 떼, 보스)이 단일 빌드 승리를 막고, 타겟 우선순위가 원시 스탯보다 플레이를 더 바꾼다. 누출이 생명만 깎고 현상금을 안 깎으면 "leaking is sometimes optimal"이 된다 (출처: awesome-gamedev-agent-skills tower-defense, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

## 9. 난이도 튜닝과 DDA

| 방식 | 작동 | 위험 |
|-|-|-|
| Passive DDA | 사망, 클리어 시간, 명중률로 기술을 추론해 숨은 파라미터 조정 | 게임 내 자료가 불완전해 추론이 부정확하다(Chen). 들키면 러버밴딩 불만 |
| Active DDA | 게임플레이 선택이 곧 난이도 선택(flOw의 하강) | 선택지가 명확히 읽혀야 함 |
| 허구 밖 난이도 메뉴 | 명시 선택 | 자율성은 지키지만 몰입을 끊음 |

(출처: Chen Flow in Games, https://www.jenovachen.com/flowingames/Flow_in_games_final.pdf) 타워 디펜스는 플레이어 타워 구성, 적 체력, 선택을 입력으로 DDA를 쓰는 것이 표준이다 (출처: Game-Ace tower defense, https://game-ace.com/blog/engineering-of-tower-defense-games/). 감지되는 DDA는 Perceivable Consequence를 깨고 유능감을 훼손한다. 플레이어가 성공을 자기 기술로 귀속할 수 없기 때문이다. 채택 규칙: active DDA를 우선하고 passive DDA는 쓰더라도 결과가 설명 가능한 범위로 제한한다.

웨이브 곡선에서 출처가 갈린다. 한 출처는 웨이브당 적 체력 8에서 12% 증가와 더 느린 스폰 수 증가를 권하고 (출처: Cubix tower defense architecture, https://www.cubix.co/blog/demystifying-tower-defense-game-architecture-practical-guide/), agas는 기하 1.1에서 1.2배를 권한다 (출처: awesome-gamedev-agent-skills tower-defense, https://github.com/gamedev-skills/awesome-gamedev-agent-skills). 채택 규칙: 두 출처가 모두 허용하는 1.10을 기본값으로, 1.08에서 1.20을 튜닝 범위로 둔다. 수입은 "Player should almost afford each wave"가 되게 맞추고 페이싱은 "Spike, breather, spike, not monotonic"을 따른다.

## 10. 튜닝은 점이 아니라 범위로

game-x는 설계에 튜닝 값이나 범위를 "관측 후 바꿀 이유"와 함께 적고, 관찰 항목, 임계값, 시간 상자, 충족 여부에 따른 결정을 가진 시간 제한 프로토타입을 정의하도록 요구한다 (출처: kalelooz/game-x, https://github.com/kalelooz/game-x). 범위로 적어야 하는 이유: 플레이테스트 전 값은 추정이고, 범위의 양 끝이 무엇을 망가뜨리는지가 곧 튜닝 근거다. Schreiber 규칙 3에 따라 대상의 힘은 범위의 약한 쪽 끝에서 시작한다.

출처가 있는 장르별 경제, 진행 노브:

| 장르 | 노브 | 값 또는 범위 | 출처 |
|-|-|-|-|
| Idle | 비용 성장률 | 1.07에서 1.15 | https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i, https://medium.com/@tommcfly2025/clicker-games-a-technical-exploration-of-incremental-system-architecture-b6d842e6963e |
| Tower defense | 웨이브당 적 체력 | 기본 1.10, 범위 1.08에서 1.20(9절 채택 규칙) | https://github.com/gamedev-skills/awesome-gamedev-agent-skills |
| RPG | 피해 편차, 치명타 | ±10%, 약 1.5배 | https://github.com/gamedev-skills/awesome-gamedev-agent-skills |
| RPG | 곡선 두 배 주기 | r = 2^(1/K), RuneScape K = 7 | https://runescape.wiki/w/Experience |
| FPS | 헤드샷 배수, 거리 감쇠 | 약 1.5에서 2.0배, 약 20 m까지 최대, 약 60 m에서 최저 | https://github.com/gamedev-skills/awesome-gamedev-agent-skills |
| MOBA | 포탑 방패 | 첫 14분, 포탑당 5장, 장당 175골드 | https://tearofthegoddess.com/league-guide/gold-generation-and-comeback-mechanics-in-league-of-legends/ |
| Gacha | 천장 | 캐릭터 90회, 무기 80회(Genshin), 기본 5성 0.6%, 약 74회부터 상승(커뮤니티 측정) | https://game8.co/games/Genshin-Impact/archives/305937 |
| Battle royale | 페이즈당 세 수치 | 대기 시간, 축소 시간, 구역 밖 초당 피해. 초반 길고 약하게, 후반 짧고 강하게 | https://gamedesignskills.com/game-design/battle-royale/ |

## 11. 실습: scripts/curve-sim.mjs로 인플레이션 잡기

상황: 30레벨 RPG. 경험치는 지수 곡선(기본 100, 성장 1.15), 분당 경험치 20, 레벨마다 수입 1.08배. 레벨업 때 사는 장비 비용은 80에서 시작해 레벨마다 1.05배. 재화 수입은 경험치 수입과 같다고 가정한다(다르면 --currency-income, --currency-growth로 지정).

스킬 루트에서 실행:

```bash
node scripts/curve-sim.mjs --model exp --levels 30 --base 100 --growth 1.15 \
  --income 20 --income-growth 1.08 --sink-base 80 --sink-growth 1.05
```

출력 발췌:

```text
| level | xpToNext | cumulative | minToNext | cumHours | sinkCost | earned | surplusRatio | flags |
| 6 | 201.14 | 875.37 | 6.84 | 0.59 | 102.1 | 201.14 | 1.97 |  |
| 7 | 231.31 | 1106.68 | 7.29 | 0.71 | 107.21 | 231.31 | 2.16 | INFLATION |
| 30 | 5757.55 | 43474.51 | 30.9 | 7.17 | 329.29 | 5757.55 | 17.48 | INFLATION |

Total hours to max: 7.17
Wall levels: none
Inflation bands: 7-30
Curve shape: even
```

해석: surplusRatio는 해당 레벨 체류 동안 번 재화를 그 레벨 싱크 비용으로 나눈 값이다. 2.0 초과가 5레벨 연속이면 INFLATION, 0.8 미만이 5레벨 연속이면 STARVATION이다. 여기서는 7레벨부터 끝까지 인플레이션이며 30레벨에서 수입이 비용의 17.48배다. 소스는 지수(1.15), 싱크는 거의 상수(1.05)라서 Cook의 짝짓기 규칙을 어겼다. 처방은 싱크를 지수로 바꾸는 것이다.

```bash
node scripts/curve-sim.mjs --model exp --levels 30 --base 100 --growth 1.15 \
  --income 20 --income-growth 1.08 --sink-base 80 --sink-growth 1.15
```

surplusRatio가 전 구간 1.25로 고정되고 플래그가 사라진다. 총 시간 7.17시간은 그대로다. 싱크 성장률을 훑으면 30레벨 기준으로 1.12에서 INFLATION(19에서 30레벨), 1.18에서 STARVATION(19에서 30레벨)이 뜨고 1.13에서 1.17 사이는 플래그가 없다. 이 구간이 튜닝 범위다.

WALL 읽기: 10레벨에 국면 게이트를 넣은 표 모델.

```bash
node scripts/curve-sim.mjs --model table \
  --table 100,150,210,280,360,450,550,660,780,2000,2150,2300 --income 40
```

10레벨 체류 시간이 19.5분에서 50분으로 뛰어 WALL이 뜨고 곡선은 back-loaded다. 10레벨에서 새 지역, 새 동사, 서사 전환이 열리면 의도된 벽이다. 아무것도 열리지 않으면 수입을 올리거나 표를 완만하게 고친다.

RuneScape 곡선 재현(표 모델에 레벨별 증가분 주입):

```bash
T=$(node -e 'const xp=L=>{let s=0;for(let n=1;n<L;n++)s+=Math.floor(n+300*Math.pow(2,n/7));return Math.floor(s/4)};const t=[];for(let L=1;L<99;L++)t.push(xp(L+1)-xp(L));console.log(t.join(","))')
node scripts/curve-sim.mjs --model table --table "$T" --income 1000
```

98행의 누적값이 13,034,431(99레벨 도달)이고, 분당 1,000으로 217.24시간, back-loaded로 판정된다. 7레벨마다 두 배인 곡선은 마지막 20% 레벨이 시간 절반 이상을 차지한다는 뜻이다. 도구 전체 사용법은 references/tools.md 참조.

## 12. 디자인 카드에 튜닝 적기: scripts/design-card.mjs

```bash
node scripts/design-card.mjs --title "30레벨 장비 싱크 재조정" --genre rpg \
  --size card --lang ko --out docs/design/sink-rebalance.md
```

카드의 "튜닝 범위" 절은 파라미터, 기본값, 최소, 최대, 이유 열로 된 표이며 노출된 모든 파라미터를 안전 범위와 그 이유와 함께 적는다. 11절 결과를 채운 예:

| 파라미터 | 기본값 | 최소 | 최대 | 이유 |
|-|-|-|-|-|
| 경험치 성장 | 1.15 | 1.13 | 1.17 | 싱크 성장 1.15 고정 시 1.12에서 STARVATION, 1.18에서 INFLATION. 총 시간 5.20에서 10.04시간, 기본값 7.17시간 |
| 싱크 성장 | 1.15 | 1.13 | 1.17 | 1.12 이하 INFLATION, 1.18 이상 STARVATION (curve-sim, 30레벨) |
| 싱크 시작 비용 | 80 | 64 | 100 | 플래그 한계 50에서 125 중 surplusRatio 1.0에서 1.56 구간 채택, 플래그 없음 |

"최소 실험" 절은 관찰 항목, 임계값, 충족 시 결정, 미충족 시 결정, 시간 상자 열을 채운다. 예: 관찰 항목 "플레이테스터의 15레벨 시점 보유 재화 / 다음 장비 가격", 임계값 "1.0에서 2.0", 충족 시 결정 "싱크 성장 1.15 확정", 미충족 시 결정 "범위 안에서 조정 후 재측정", 시간 상자 "1주". --size full의 "진행과 경제" 절은 소스, 싱크, 커브 모델을 요구한다. 커브 모델 이름은 --lang en이면 curve-sim의 --model 값(linear, poly, exp, log, table)과 같고, --lang ko면 그 한국어 이름(선형, 다항, 지수, 로그, 테이블)이다. 문서 규모 선택은 references/process-and-docs.md 참조.

## 13. 실패와 지식으로 진행하기

진행은 아이템·경험치만이 아니다. 두 가지 대안 진행 축이 검증돼 있다.

- 지식 진행: 플레이어가 모으는 것이 정보일 때, 실패한 시도도 "여기엔 답이 없다"는 지식이 된다. Outer Wilds는 능력 잠금 없이 지식만으로 진행한다. 단서를 증거로 배치하는 설계 절차는 references/level-narrative-systems.md 2.6절 참조 (사례: references/goat-hard-cases.md 4절).
- 실패 전진: 반복 실패가 서사와 함께 쌓일 때, 죽음이 손실이 아니라 전진이 된다. Hades는 매 죽음마다 새 대사로 반응하도록 22,000줄을 쌓았다 (사례: references/goat-hard-cases.md 5절).

적용 순서: 코어 루프에서 실패가 어떤 피드백을 남기는지 먼저 정한다. 아이템 손실만 남기면 진행 축은 하나뿐이고, 지식이나 관계가 남으면 진행 축이 둘이 된다. 무작위가 진행 실패가 되는 구조(예: Blue Prince식 방 배치)에서는 실패가 누적된 진행을 지우지 않도록 보호 장치를 함께 둔다 (references/goat-hard-cases.md 1절).

## 체크리스트

- 코어, 메타, 매크로 루프가 각각 시간 척도와 함께 적혀 있는가?
- 코어 루프에 도전, 행동, 보상 세 요소가 모두 있는가?
- 각 루프가 다음 루프를 여는 사다리가 끊긴 구간이 없는가?
- 무작위 유료 보상에 확률 사전 공개와 기대 지출 상한이 있는가?
- 계획 흥미 곡선과 관측 곡선(이탈, 사망, 종료 지점)을 비교했는가?
- 경험치 곡선 계열과 계수가 코드가 아니라 데이터로 정의돼 있는가?
- 지수 곡선이면 두 배 주기 K가 명시돼 있는가?
- 목표 총 플레이 시간과 레벨당 중앙값 시간이 먼저 정해져 있는가?
- curve-sim 결과의 WALL마다 의도된 국면 게이트인지 판정했는가?
- 경제 도식에 모든 소스, 싱크, 피드백 루프가 그려져 있는가?
- 소스 유형과 싱크 유형이 Cook의 짝짓기 규칙을 따르는가?
- curve-sim 경제 모델에서 INFLATION과 STARVATION 구간이 없는가?
- 프레스티지가 있으면 기준 축, 지수, 포인트당 보너스가 정해져 있고 curve-sim 환생 모드에서 NO_FIRST_REWARD가 없으며 RESET_LOSES, DEPTH_STALL, FAST_RECOVERY마다 의도 여부를 판정했는가?
- 모든 아이템과 카드 가격이 비용 곡선(Total Cost = Sum of All Benefits)에서 도출되는가?
- 버프 전에 보수 행렬로 2차 사용률 변화를 계산했는가?
- 관측 선택률과 의도 사용률을 비교하는 텔레메트리가 있는가?
- DDA가 있다면 플레이어가 결과를 설명할 수 있는가?
- 모든 튜닝 값이 기본값, 최소, 최대, 이유를 가진 범위로 적혀 있는가?
- 최소 실험에 관찰 항목, 임계값, 충족 시 결정, 미충족 시 결정, 시간 상자가 있는가?

## 출처

- https://gamedesignskills.com/game-design/core-loops-in-gameplay/
- https://www.engadget.com/2011-07-14-half-minute-halo-an-interview-with-jaime-griesemer/
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://en.wikipedia.org/wiki/Compulsion_loop
- https://game-studies.fandom.com/wiki/Interest_Curve
- https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell
- https://en.wikipedia.org/wiki/Experience_point
- https://runescape.wiki/w/Experience
- https://oldschoolrunescape.fandom.com/wiki/Experience
- https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i
- https://www.gamedeveloper.com/design/the-math-of-idle-games-part-iii
- https://medium.com/@tommcfly2025/clicker-games-a-technical-exploration-of-incremental-system-architecture-b6d842e6963e
- https://www.gamedeveloper.com/design/the-designer-s-notebook-machinations-a-new-way-to-design-game-mechanics
- https://machinations.io/
- https://lostgarden.com/2021/12/12/value-chains/
- https://tearofthegoddess.com/league-guide/gold-generation-and-comeback-mechanics-in-league-of-legends/
- https://www.leagueoflegends.com/en-us/news/dev/quick-gameplay-thoughts-2-25-comeback-mechanics/
- https://gamebalanceconcepts.wordpress.com/2010/07/21/level-3-transitive-mechanics-and-cost-curves/
- https://gamebalanceconcepts.wordpress.com/2010/09/01/level-9-intransitive-mechanics/
- https://github.com/kalelooz/game-x
- https://www.jenovachen.com/flowingames/Flow_in_games_final.pdf
- https://game-ace.com/blog/engineering-of-tower-defense-games/
- https://www.cubix.co/blog/demystifying-tower-defense-game-architecture-practical-guide/
- https://game8.co/games/Genshin-Impact/archives/305937
- https://gamedesignskills.com/game-design/battle-royale/
