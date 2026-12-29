# 장르 렌즈

언제 읽는가: 요청 문장이나 프로젝트 인벤토리에서 장르가 드러났을 때, 그 장르의 검증된 규칙, HUD 우선순위, 경제 노브, 실패 양상, 참조작을 한 번에 불러온다.
장르 규칙은 기능 명령이 아니라 질문이다. 규칙이 설계 의도와 충돌하면 의도를 기록하고 규칙을 버린다.

## 목차

- [장르 판별 표](#장르-판별-표)
- [장르 밖 공통 렌즈 질문](#장르-밖-공통-렌즈-질문)
- [G1. 로그라이크·로그라이트](#g1-로그라이크로그라이트)
- [G2. RPG (JRPG, WRPG, 액션 RPG)](#g2-rpg-jrpg-wrpg-액션-rpg)
- [G3. 플랫포머](#g3-플랫포머)
- [G4. 퍼즐](#g4-퍼즐)
- [G5. FPS](#g5-fps)
- [G6. 카드 게임 (덱빌더, CCG)](#g6-카드-게임-덱빌더-ccg)
- [G7. 타워 디펜스](#g7-타워-디펜스)
- [G8. 서바이벌 크래프팅](#g8-서바이벌-크래프팅)
- [G9. 비주얼 노벨](#g9-비주얼-노벨)
- [G10. 방치형·증분형](#g10-방치형증분형)
- [G11. 4X 전략](#g11-4x-전략)
- [G12. MOBA](#g12-moba)
- [G13. 배틀로얄](#g13-배틀로얄)
- [G14. 스포츠](#g14-스포츠)
- [G15. 리듬](#g15-리듬)
- [G16. 메트로배니아](#g16-메트로배니아)
- [G17. 소울라이크](#g17-소울라이크)
- [G18. 가챠 (윤리 제약과 한국·일본·EU 규제)](#g18-가챠-윤리-제약과-한국일본eu-규제)
- [G19. 하이브리드·캐주얼 모바일](#g19-하이브리드캐주얼-모바일)
- [G20. 한국 모바일 MMORPG (자동 사냥 관습)](#g20-한국-모바일-mmorpg-자동-사냥-관습)
- [G21. 익스트랙션](#g21-익스트랙션)
- [G22. 소셜 협동 파티](#g22-소셜-협동-파티)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 장르 판별 표

| 요청·인벤토리 신호 | 장르 | 절 |
|-|-|-|
| 로그라이크, 로그라이트, 퍼마데스, 런, 시드, 던전 생성, 메타 진행 | 로그라이크 | G1 |
| RPG, JRPG, 레벨업, 경험치, 파티, 퀘스트, 장비, 액션 RPG | RPG | G2 |
| 플랫포머, 점프, 코요테 타임, 발판, `CharacterBody2D`, `is_on_floor` | 플랫포머 | G3 |
| 퍼즐, 매치3, 소코반, 되돌리기, 보드, 힌트 | 퍼즐 | G4 |
| FPS, 슈터, 히트스캔, 반동, TTK, 크로스헤어 | FPS | G5 |
| 카드, 덱빌딩, 덱빌더, CCG, TCG, 마나 커브, 손패 | 카드 게임 | G6 |
| 타워 디펜스, 웨이브, 레인, 경로, 타워 업그레이드 | 타워 디펜스 | G7 |
| 생존, 크래프팅, 배고픔, 제작대, 채집, 거점 | 서바이벌 크래프팅 | G8 |
| 비주얼 노벨, 미연시, 루트, 분기, 선택지, `*.ink`, `*.yarn`, `*.rpy` | 비주얼 노벨 | G9 |
| 방치형, 클리커, 증분, 환생(prestige), 오프라인 보상 | 방치형 | G10 |
| 4X, 문명류, 테크 트리, 외교, 헥스 맵 | 4X 전략 | G11 |
| MOBA, 라인전, 정글, 미니언, 챔피언 | MOBA | G12 |
| 배틀로얄, 자기장, 서클, 파밍 | 배틀로얄 | G13 |
| 스포츠, 축구, 농구, 시뮬레이션 스포츠, 아케이드 스포츠 | 스포츠 | G14 |
| 리듬, 노트, 판정, BPM, 채보, 싱크 오프셋 | 리듬 | G15 |
| 메트로배니아, 능력 게이트, 역행 탐색, 연결된 맵 | 메트로배니아 | G16 |
| 소울라이크, 스태미나, 화톳불, 보스 패턴 | 소울라이크 | G17 |
| 가챠, 뽑기, 천장, 픽업, 확률형 아이템, 루트박스 | 가챠 | G18 |
| 하이퍼캐주얼, 하이브리드 캐주얼, 원터치, 보상형 광고, 세로 화면 | 캐주얼 모바일 | G19 |
| MMORPG, 자동 사냥, 자동 전투, 혈맹, 강화, 리니지류 | 한국 모바일 MMORPG | G20 |
| 익스트랙션, 탈출 지점, 레이드 후 반출, 사망 시 장비 손실, `extraction shooter` | 익스트랙션 | G21 |
| 친구와 협동, 근접 음성 채팅, 4인 파티, 물리 기반 협동, 저가 협동 파티 게임 | 소셜 협동 파티 | G22 |

판별 규칙. 신호가 둘 이상이면 요청 문장이 주어로 삼은 장르를 주 장르로 두고 보조 장르는 알린 뒤 확인을 받아 불러온다. `*.yarn`, `*.ink`는 대화 시스템 신호이고 게임 전체가 대화면 비주얼 노벨 신호다 (출처: agas router, https://github.com/gamedev-skills/awesome-gamedev-agent-skills). `scripts/project-inventory.mjs`가 제안한 렌즈에서 출발한다. 하이브리드는 두 체크리스트를 따로 돌리지 않고 공유 트랜잭션 하나를 시험한다. 카드를 내면 생산 작업이 시작되는 게임이면, 비용 지불 직후 중단하고 재로드해 작업이 사라지거나 복제되는지 본다 (출처: game-x game-system-checks, https://github.com/kalelooz/game-x).

이 문서에서 "agas <이름>"은 agas 저장소의 해당 장르·분야 스킬(위 URL), "game-x"는 game-x 저장소(위 URL)를 가리킨다.

## 장르 밖 공통 렌즈 질문

기능 요구가 아니라 작업을 바꿀 수 있는 질문이다 (출처: game-x genre-and-platform-lenses). 전달 대상별 질문은 references/platform-lenses.md 참조.

| 렌즈 | 질문 |
|-|-|
| 호러·잠입 | 불확실성은 의도적인가, 그러면서도 결과는 이해 가능하고 공정한가? |
| 코지·캐주얼 | 압박, 실패 비용, 세션 길이, 가독성이 의도한 경험과 맞는가? 실패가 진행을 잃게 하는가, 시간만 쓰게 하는가? 하루 루틴(작물, 우편, 일일 교환)을 놓치면 벌을 받는가? |
| 소셜·멀티플레이 | 무엇이 로컬이고 원격인가? 참여, 이탈, 중단, 상충하는 요구는 어떻게 동작하는가? |

## G1. 로그라이크·로그라이트

판타지: 매번 다른 세계에서 판단력 하나로 살아남는다. 루프: 턴 / 층 / 런(사망 시 초기화) / 메타(로그라이트의 영구 해금).

1. 해결 가능성 보장을 먼저 생성하고 장식은 나중에 한다. Spelunky는 해답 경로를 먼저 걷고 나머지 칸을 채운다 (출처: PCG Wiki, https://procedural-content-generation.fandom.com/wiki/Spelunky). 알고리즘은 references/level-narrative-systems.md 참조.
2. Berlin Interpretation은 스펙이 아니라 가족 유사성 목록이다. 하중을 받는 요소는 무작위 환경 생성과 퍼마데스다 (출처: RogueBasin, https://www.roguebasin.com/index.php/Berlin_Interpretation; Cartlidge, https://gamestudies.org/2403/articles/cartlidge).
3. 비모달을 지킨다. 퍼마데스가 무게를 가지려면 자원 관리에서 잃을 것이 있어야 한다. 실행보다 정확한 위협 판단을 보상한다 (출처: Cartlidge).
4. 생성 직후 도달 가능성을 검증하고 시드는 항상 고정 가능하게 둔다 (출처: agas roguelike).
5. 시야는 재귀 또는 대칭 shadowcasting. 칸마다 광선을 쏘면 비대칭과 깜빡임이 생긴다. 기본 반경 8, 작을수록 무섭고 느리다 (출처: agas roguelike).
6. RUN 상태와 PROFILE 상태를 분리 저장한다. 로드 시 런 세이브를 무효화해 세이브 스컴을 막고 퍼마데스가 메타 해금을 지우지 않게 한다 (출처: agas roguelike).
7. 턴 순서는 에너지 스케줄러로 푼다.

엔진 중립 의사코드 (agas roguelike, Python 표기):

```python
# Pseudocode. A tick charges every actor before anyone is chosen, so no actor starves.
# Faster actors gain more per tick, so they act more often: no fixed "player then enemies".
TURN_COST = 100
def next_actor(actors):
    while True:
        ready = [a for a in actors if a.energy >= TURN_COST]
        if ready:
            best = max(ready, key=lambda a: a.energy)   # max keeps the first of equals: ties go by list order
            best.energy -= TURN_COST
            return best                  # this actor takes exactly one action now
        for a in actors:                 # nobody is ready: run one tick for everyone
            a.energy += a.speed          # e.g. speed 100 = normal, 150 = hasted
```

HUD: 상시는 HP, 핵심 소모 자원, 메시지 로그 최근 줄. 도감, 메타 트리, 런 통계는 숨긴다. 지도는 보임, 탐사됨(흐림), 미확인의 3단 상태 (출처: agas roguelike).
경제: 층별 몬스터 밀도, 깊이 비례 루트 가중치, 식량·HP·탄약 희소성, 메타 통화 획득률.
실패: 끊어진 던전, 평평한 난이도, 실시간 루프를 흉내 낸 턴제(입력 경합, 이중 이동), 읽을 수 없는 상태 (출처: agas roguelike).
참조작: Spelunky (해답 경로 우선 생성), NetHack (시스템 상호작용이 만드는 복수 해법), Hades (사망을 서사 진행으로 바꾸는 메타 루프).

## G2. RPG (JRPG, WRPG, 액션 RPG)

판타지: 약한 존재가 선택과 축적으로 강해지고 세계가 그 선택을 기억한다. 루프: 조우 / 퀘스트 / 레벨·장비 단계 / 캠페인. JRPG는 선형 서사와 파티 편성, WRPG는 선택의 결과, 액션 RPG는 실시간 조작과 루트 사냥에 무게가 실린다.

1. 곡선 계열을 의도적으로 고른다. 요구량 이차(b = 2)는 누적 삼차로 Pokemon류에 해당하고, D&D 3.x는 요구량 선형, 누적 이차다. 지수는 후반을 늦춘다. 가파른 곡선은 긴 캠페인, 완만한 곡선은 여러 유닛을 키우는 게임에 맞는다. 적정 레벨 미만 콘텐츠의 경험치는 낮춘다 (출처: Wikipedia Experience point, https://en.wikipedia.org/wiki/Experience_point).
2. 두 배 주기를 정한다. r = 2^(1/K)이면 K레벨마다 비용이 두 배. RuneScape는 K = 7, r 약 1.10409 (출처: RuneScape Wiki, https://runescape.wiki/w/Experience).
3. 장비는 비용 곡선(비용 = 이득의 합)으로 매기고 확신이 없으면 약하게 잡는다. 약한 아이템은 안 쓰일 뿐이지만 강한 아이템은 경제를 깬다. 파워 크리프는 예정된 일로 계획한다 (출처: Schreiber, https://gamebalanceconcepts.wordpress.com/2010/07/21/level-3-transitive-mechanics-and-cost-curves/).
4. 기본 능력치만 진실로 두고 전투 수치는 매번 파생한다. 장비는 modifier를 쌓고 뺀다. 곡선 기본형 `xp_to_next(level) = 100 * level * level`. 편차 ±10%, 치명타 약 1.5배가 안전한 기본값 (출처: agas rpg).
5. 퀘스트는 완료 여부가 아니라 상태(available, active, complete, turned-in)를 저장한다. 곧바로 합류하는 분기는 공허하다 (출처: agas rpg).
6. 전투 결과가 임의로 읽히면 perceivable consequence에 실패한다. 피해 원인과 수치를 보여준다 (출처: Church, https://www.gamedeveloper.com/design/formal-abstract-design-tools).

HUD: 상시는 HP·MP(수치와 바), 퀵슬롯, 목표 칩 하나. 시트, 인벤토리, 퀘스트 로그는 단축키 서랍으로 (출처: openai game-studio, https://github.com/openai/plugins).
경제: 곡선 지수, 두 배 주기, 골드 수입 대 상점 가격, 드롭률, 파워 게이팅.
실패: 버프로 기본 능력치 수정, 파생 수치 저장, 폭주하는 수치, 콘텐츠를 코드로 작성, 버전 없는 세이브 (출처: agas rpg).
참조작: Dragon Quest (짧은 전투 템포), The Witcher 3 (지연된 선택 결과), Diablo II (루트 희귀도 계층).

## G3. 플랫포머

판타지: 몸이 생각대로 움직이고 정밀함이 표현이 된다. 루프: 점프 / 도전 구간 / 스테이지(한 기교를 소개하고 폐기하기까지 약 5분) / 월드 (출처: Game Developer Mario, https://www.gamedeveloper.com/design/the-secret-to-i-mario-i-level-design).

1. 하강 중력 배율: 1.5에서 2.5배, Mario 약 2배, Celeste 약 2.5배 (출처: Designing a 2D Jump, https://www.gamedeveloper.com/design/designing-a-2d-jump). agas는 1.5에서 2.0배, 예시 1.8 (출처: agas platformer). 채택: 1.8에서 시작해 1.5에서 2.5로 조정.
2. 코요테 타임: 0.05에서 0.15초, 흔한 값 6프레임(100ms) (Designing a 2D Jump). agas 0.08에서 0.12초. Celeste 5프레임 (출처: Game Juice, https://www.gamejuice.co.uk/articles/coyote-time-input-buffering). 채택 0.10초.
3. 점프 버퍼: 0.1에서 0.2초 (Designing a 2D Jump), agas 0.10에서 0.15초. 채택 0.12초. 늦게 인정된 점프는 관용으로, 늦게 인정된 발판은 땅이 움직인 것으로 느껴지므로 버퍼가 코요테보다 길어도 된다 (출처: Game Juice).
4. 떼면 상승 속도에 0.4에서 0.5를 곱한다. 최대 높이 3에서 4타일, 정점 도달 0.30에서 0.40초, 최고 속도 도달 0.05에서 0.1초, 1에서 2px 걸림은 최대 약 4px 코너 보정 (출처: agas platformer). Mario급 중력은 지구의 8배를 넘는다고 자주 인용되므로 실제 물리를 흉내 내지 않는다 (Designing a 2D Jump).
5. 스테이지는 기승전결로 짜고 기교는 네 박자 뒤 단독 사용을 끝내고 이후 새 기교의 재료로만 쓴다 (출처: Game Developer Mario).
6. 필수 점프는 최대 점프 거리의 70%, 선택 보상 점프는 95% (출처: agas level-design).

엔진 중립 의사코드 (agas platformer, Python 표기, y축 아래 방향):

```python
# Pseudocode. Pick the FEEL you want, then derive the physics. y-axis points DOWN.
# From kinematics: h = (g * t^2) / 2  and  v0 = g * t.
JUMP_HEIGHT   = 3.5 * TILE      # how high, in world units
TIME_TO_APEX  = 0.35            # seconds to reach the top

gravity       = (2 * JUMP_HEIGHT) / (TIME_TO_APEX ** 2)   # rising gravity
jump_velocity = -(2 * JUMP_HEIGHT) / TIME_TO_APEX         # negative = upward
fall_gravity  = gravity * 1.8   # heavier on the way down → less floaty
```

HUD: 거의 비운다. 생명(분절)과 수집물만 상시. 화면 밖 위협은 소리와 접근 시간으로 예고한다 (출처: agas level-design).
경제: 수집물 대 해금, 체크포인트 간격, 생명 수.
실패: dt 미적용 이동, 대칭 중력, 버퍼·코요테 부재, 타일 이음매 걸림(해법: 단일 캡슐 콜라이더), 고속 터널링, 카메라 스냅, 가르치는 순서 오류 (출처: agas platformer). 착지 직전과 가장자리 직후 점프를 여러 프레임레이트에서 시험한다 (출처: game-x game-system-checks).
참조작: Super Mario 3D World (기승전결), Celeste (관용 창과 보조 모드), Super Meat Boy (즉시 재시작).

## G4. 퍼즐

판타지: 규칙을 꿰뚫고 "아하"를 스스로 발견한다. 루프: 한 수 / 한 퍼즐 / 퍼즐 묶음 / 월드.

1. 작은 규칙 집합이 만드는 아하 순간을 목표로 한다. 글이 아니라 레벨로 가르친다. Portal은 튜토리얼을 거의 모든 챔버에 분산한다 (출처: Game Design Skills, https://gamedesignskills.com/game-design/puzzle/).
2. Schell 10원칙: 이해 가능한 목표, 쉬운 시작, 진행감, 풀 수 있다는 감각, 점진적 난도, 병렬성, 피라미드 구조, 힌트, 답 제시, 신중한 지각 전환. 병렬성은 막힌 플레이어가 떠났다 돌아오는 휴식 장치다. 실패 후 답을 보여줘도 아하는 일어난다 (출처: Schell lenses, https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell).
3. 보드 모델이 유일한 진실이고 렌더링은 읽기만 한다. 해결은 안정될 때까지 반복하고 그동안 입력을 잠근다 (출처: agas puzzle).
4. 되돌리기는 이동 전에 스냅숏을 쌓아 보드, 점수, 수 카운터, 난수 상태를 모두 복원한다. 큰 보드는 역연산 가능한 명령 패턴으로 메모리를 아낀다. 잘못된 수는 상태를 일부 바꾸거나 되돌리기 단계를 소모하면 안 된다 (출처: agas puzzle; game-x game-system-checks).
5. 생성 보드는 생성 후 검증하거나 해답에서 거꾸로 만든다. 매치3에는 교착 감지. 수 제한은 퍼즐답고 시간 제한은 아케이드답다 (출처: agas puzzle).

HUD: 남은 수 또는 시간과 목표만 상시. 힌트는 요청형. 렌즈 질문: 규칙은 배울 수 있고 상태는 풀 수 있으며 리셋은 믿을 만한가 (출처: game-x genre-and-platform-lenses).
경제: 힌트 비용, 연쇄 점수 배율, 모바일의 생명·에너지.
실패: 로직과 비주얼 혼합, 한 번만 해결해 연쇄 누락, 시드 없는 리필, 풀 수 없는 보드 (출처: agas puzzle).
참조작: Portal (레벨이 곧 튜토리얼), Baba Is You (규칙을 조작하는 지각 전환), The Witness (병렬로 열린 영역).

## G5. FPS

판타지: 순간 판단과 조준으로 공간을 장악한다. 루프: 30초 교전 / 조우 / 레벨·매치 / 시즌.

1. 반복할 가치가 있는 30초 교전 하나를 만들고 구조가 아닌 맥락을 바꾼다: 무기, 차량, 적 종류와 조합, 환경, 이동 속도, 점프 높이. 문자 그대로의 반복으로 읽지 않는 것은 Griesemer 본인의 정정이다 (출처: Engadget, https://www.engadget.com/2011-07-14-half-minute-halo-an-interview-with-jaime-griesemer/).
2. TTK는 HP, 발당 피해, 연사 속도를 한 시스템으로 조정한다. `shots_to_kill = ceil(target_hp / damage_per_shot)`, `ttk_seconds = (shots_to_kill - 1) / fire_rate_per_second` (출처: agas fps-shooter).
3. 감쇠는 약 20m까지 전량, 약 60m에서 하한. 헤드샷 약 1.5에서 2.0배. 반동은 고정 패턴, 첫 발은 정확하고 연사 중 확산 증가. 재장전은 취약 창 (출처: agas fps-shooter).
4. 모든 죽음은 특정 실수로 읽혀야 한다 (출처: Church).
5. 전투 논쟁은 플레이테스트로 판정하고 레벨은 소유권이 분명한 cabal이 맡아 알파에서 교차 검토한다 (출처: Valve cabal, https://www.gamedeveloper.com/design/the-cabal-valve-s-design-process-for-creating-i-half-life-i-).
6. 복도가 아니라 사이트라인과 랜드마크로 유도한다 (출처: Level Design Book, https://book.leveldesignbook.com/studies/irl/disneyland).
7. 감도와 FOV는 항상 옵션으로 노출한다. 미노출은 멀미와 접근성 실패다 (출처: agas fps-shooter).

HUD: 중앙은 조준선만. 조준선은 윤곽선과 색 변경을 지원한다. 체력 좌하, 탄약 우하(수치), 미니맵 상단 코너. 피해 방향은 중앙 표시 하나로 부족하다. Destiny 발표에서 약 절반이 중앙 피해 UI를 알아채지 못했다는 2차 보고가 있으므로 가장자리 쐐기, 소리, 진동으로 중복 부호화한다 (출처: FPS damage indicators, https://medium.com/@jasper.stephenson/a-ux-analysis-of-first-person-shooter-damage-indicators-59ac9d41caf8).
경제: TTK, 탄창과 재장전, 무기 해금, 패드 조준 보조.
실패: 프레임 의존 시점, 무작위 반동, 감쇠 없는 히트스캔, 피격 피드백 부재, 클라이언트 신뢰 (출처: agas fps-shooter).
참조작: Halo: Combat Evolved (30초 샌드박스), Half-Life 2 (cabal 공정), DOOM (2016) (회복을 공격에 묶은 전진 압박).

## G6. 카드 게임 (덱빌더, CCG)

판타지: 제한된 손패로 최선의 수를 계산하고 덱이라는 작품을 만든다. 루프: 카드 / 턴(게임이 정의한 페이즈) / 한 판 / 덱 구축(CCG) 또는 런(덱빌더).

1. 비용 = 이득의 합. 단일 효과 카드로 기준값을 먼저 정하고 복합 카드는 비교로 푼다. 구조적 파워 크리프는 속도를 관리한다 (출처: Schreiber, G2 규칙 3 URL).
2. 마나 커브는 비용 곡선의 덱 구축 결과다. 커브대로 내는 플레이가 보상받게 해 템포 기준선을 정한다 (출처: MTG Wiki, https://mtg.fandom.com/wiki/Mana_curve).
3. 템포와 카드 어드밴티지는 서로 교환 가능해야 한다 (출처: Wizards, https://magic.wizards.com/en/news/feature/tempo-card-advantage-delicate-balance-2014-11-17).
4. 아키타입 간 비이행성으로 지배 덱을 막고 보수 행렬로 사용률을 푼다. 버프가 카운터의 카운터를 키워 사용률을 낮출 수 있다 (출처: Schreiber, https://gamebalanceconcepts.wordpress.com/2010/09/01/level-9-intransitive-mechanics/).
5. 카드는 데이터, 효과는 인터프리터 하나. 카드는 정확히 한 구역에만 있고 이동은 제거 후 추가. 동시 트리거는 정의된 순서(스택 LIFO 또는 큐 FIFO)로. 플레이는 비용과 대상 검증 후 커밋하는 원자 연산. 모든 위협에는 풀 안에 답이 있어야 한다 (출처: agas card-game).

엔진 중립 의사코드 (agas card-game, Python 표기):

```python
# Pseudocode. Effects are a data list interpreted by the engine, not bespoke code per card.
card = {
    "id": "fireball", "cost": 3, "type": "spell",
    "effects": [ {"op": "damage", "amount": 6, "target": "chosen_enemy"} ],
}
def play(card, caster):
    if resources[caster] < card.cost: return False     # can't afford
    resources[caster] -= card.cost
    move(card, from_zone=hand, to_zone=play_or_discard(card))
    for fx in card.effects:
        resolve_effect(fx, caster)                      # one interpreter handles every card
    return True
```

HUD: 손패, 자원, 덱·버림 더미 수, 양측 체력, 덱빌더의 적 의도는 상시. 전체 로그와 덱 목록은 숨긴다. 렌즈 질문: 결정에 필요한 정보가 충분한가, 복리 우위가 선택을 없애는가 (출처: game-x genre-and-platform-lenses).
경제: 시작 손패와 턴당 드로(많을수록 편차 감소), 손패 제한, 덱 최소 크기, 희귀도별 파워 예산 (출처: agas card-game).
실패: 두 구역 동시 존재, 재셔플 누락, 시드 없는 셔플, 대상 지정 상태 누수 (출처: agas card-game). 비용 지불과 효과 해결 사이 저장·로드로 소유권, 난수, 중복 해결을 검사한다 (출처: game-x game-system-checks).
참조작: Magic: The Gathering (마나 커브), Slay the Spire (적 의도 공개), Hearthstone (디지털 전용 효과).

## G7. 타워 디펜스

판타지: 한정된 자원으로 짠 방어선이 몰려오는 파도를 막는다. 루프: 배치 / 웨이브 / 맵 / 캠페인.

1. 위치가 전략적으로 달라야 한다. 모든 타일이 같으면 배치는 결정이 아니다 (출처: Game Developer TD rules, https://www.gamedeveloper.com/design/tower-defense-game-rules-part-1-).
2. 웨이브 관리, 경로 탐색, 조준, 투사체 풀링, 밸런스 수학 층을 분리한다. 경로는 격자 A*, 공유 목적지 flow field, 자유 3D NavMesh. 저항 유형은 고정 체크포인트에 도입해 구성 변경을 강제한다. 수학 층은 등급별 DPS, 웨이브별 HP, 업그레이드 비용의 세 곡선 (출처: Cubix, https://www.cubix.co/blog/demystifying-tower-defense-game-architecture-practical-guide/).
3. 적 HP 성장: Cubix 웨이브당 8에서 12%, agas 기하 1.1에서 1.2배. 채택: 1.10배로 시작해 `scripts/curve-sim.mjs --model exp --growth 1.10`으로 수입 곡선과 겹쳐 본다 (출처: Cubix; agas tower-defense).
4. 수입 대 HP는 "각 웨이브를 거의 감당할 수 있게". 누출은 생명과 현상금을 함께 잃게 한다. 아니면 누출이 최적해가 된다. 조준 우선순위가 원시 스탯보다 플레이를 더 바꾸며 기본은 가장 앞선 적(First). 페이싱은 급등, 휴식, 급등이고 다음 웨이브를 예고한다. 사거리 안 피해 합이 적 HP 이상이면 레인이 버틴다: `damage_dealt = tower.damage * tower.fire_rate * (range_coverage_length / enemy.speed)` (출처: agas tower-defense).
5. 대상층이 넓으면 타워, 적 체력, 선택에 반응하는 DDA를 검토한다 (출처: Game-Ace, https://game-ace.com/blog/engineering-of-tower-defense-games/).

HUD: 자원, 생명, 웨이브 번호와 다음 웨이브 미리보기는 상시. 사거리 원은 배치 중에만, 타워 상세와 조준 모드는 선택 시에만.
경제: 타워 정체성(싸고 넓음 대 비싸고 높음), 체감하는 업그레이드, 현상금, 적 다양성(빠름, 장갑, 비행, 떼, 보스) (출처: agas tower-defense).
실패: 수입보다 느린 HP 성장, 지배 타워, 경로를 막는 미로 배치 허용, 단조 증가 난이도 (출처: agas tower-defense).
참조작: Bloons TD 6 (조준 모드와 속성 카운터), Kingdom Rush (고정 슬롯), Plants vs. Zombies (레인과 웨이브 예고).

## G8. 서바이벌 크래프팅

판타지: 맨손에서 시작해 적대적 세계를 거점으로 길들인다. 루프: 채집·제작 / 하루(낮 채집, 밤 방어) / 기술 단계 / 세계.

1. 배고픔을 타이머로 쓸지 질감으로 쓸지 먼저 정한다. Minecraft는 오랫동안 배고픔 없이 건설과 방어의 여지를 줬고 Don't Starve는 모든 결정에 끼어드는 시한폭탄으로 쓴다. 두 번째 비물리 압력(Don't Starve의 정신력)은 막대가 아니라 게임플레이를 바꾼다 (출처: Switchblade, https://www.switchbladegaming.com/survival-games/best-crafting-games-2026/; Kokutech, https://www.kokutech.com/blog/gamedev/design-patterns/unique-mechanics/dont-starve).
2. 유지 루프마다 결정을 만드는지 시간만 걷는지 점검한다. 잡일 같은 자원 관리가 지배적 실패다. 하드코어 제목은 안내 없이 거의 불가능하다고 묘사되므로 가르치거나 좁은 대상층을 받아들인다 (출처: Switchblade).
3. 소스와 싱크의 힘을 맞춘다. 반복 원천에는 반복 소모, 투자 원천에는 지수적이거나 경쟁적 소모. 기능이 같은 반복은 수치가 같아도 심리적 가치를 잃는다 (출처: Lost Garden, https://lostgarden.com/2021/12/12/value-chains/).
4. 각 루프가 다음 루프를 연다. 사다리가 끊기면 그라인드다. 욕구 실패는 즉사가 아닌 지속 피해로 등급화한다. 제작은 모두 소모한 뒤 추가하는 원자 연산, 채집은 도구 등급 게이트, 노드는 재생성 (출처: agas survival-crafting).

HUD: 욕구 게이지는 평소 작게, 임계에서 강조. 핫바와 시간대는 상시, 제작 트리는 숨김. 렌즈 질문: 자원 흐름, 병목, 연쇄 실패를 추적할 수 있는가 (출처: game-x genre-and-platform-lenses).
경제: 욕구 감소율("탐험할 만큼 느리고 의미 있을 만큼 빠르게"), 거점 근처 희소성, 슬롯·무게 제한, 위협 곡선, 하루 길이 (출처: agas survival-crafting).
실패: 즉사 욕구, 비원자 제작, 무제한 인벤토리, 대형 세계의 취약한 세이브, 평평한 위협 (출처: agas survival-crafting). 생산자를 멈췄다 풀어 소모·생산·대기·환불 자원이 모두 맞는지 본다 (출처: game-x game-system-checks).
참조작: Don't Starve (배고픔과 정신력), Minecraft (느슨한 압박), Subnautica (수심을 기술 게이트로 쓰는 사다리).

## G9. 비주얼 노벨

판타지: 인물의 운명을 선택으로 바꾼다. 루프: 대사 / 장면 / 선택지 / 루트 / 전 루트.

1. 구조를 고른다: 분기 트리, 허브 앤 스포크(공통 루트, 캐릭터 루트, 결말), 폴드백. 완전 분기는 소수의 결정적 순간으로 제한하고 나머지는 폴드백. 모든 선택은 즉각적 보상, 지연된 영향, 또는 둘 다를 낳는다. 분기점은 메뉴가 아니어도 된다(누적 결정, 미니게임 성과). 쓰기 전에 흐름도를 그린다 (출처: VNDev Wiki, https://vndev.wiki/Branching).
2. 인터페이스가 허용하는 행동과 이야기가 말하는 가치의 불일치를 점검한다 (출처: Wikipedia Ludonarrative dissonance, https://en.wikipedia.org/wiki/Ludonarrative_dissonance).
3. 어디서나 저장한다: 스크립트 위치, 모든 플래그와 변수, 읽은 텍스트. 즉시 표시, 스킵(기본은 읽은 텍스트만), 자동 진행(선택지에서 정지), 백로그는 기본 기능이다 (출처: agas visual-novel).

HUD: 텍스트 박스와 화자 이름만 상시. 한국어 한 줄은 CJK 기준 40자 이하 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101). 대화 그래프 구현은 references/level-narrative-systems.md 참조.
경제: 루트 수, 분기 폭과 깊이(글과 그림 작업량 배수), 잠긴 선택지 노출 여부.
실패: 체크포인트만 저장, 스크립트에 연출 로직, 읽지 않은 텍스트 스킵, 결과 없는 선택, 하드코딩 언어 (출처: agas visual-novel). 선택과 저장 상태가 일치하고 분기를 현지화할 예산이 되는지 묻는다 (출처: game-x genre-and-platform-lenses).
참조작: Fate/stay night (허브 앤 스포크), Steins;Gate (휴대전화 응답을 분기 조건으로), Doki Doki Literature Club (인터페이스를 서사 도구로).

## G10. 방치형·증분형

판타지: 폭발하는 숫자를 보며 최적의 투자 순서를 찾는다. 루프: 구매 / 다음 문턱 / 환생 회차 / 다층 환생.

1에서 4 출처: Math of Idle Games, https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i
1. 비용은 지수, 생산은 선형 또는 다항: cost_next = cost_base * rate_growth^owned. 성장률 1.07에서 1.15, 1.07은 AdVenture Capitalist 레모네이드 스탠드 (추가 출처: Clicker architecture, https://medium.com/@tommcfly2025/clicker-games-a-technical-exploration-of-incremental-system-architecture-b6d842e6963e).
2. 보유 수 문턱에 배율(AdVenture Capitalist는 25개와 50개에서 x2). 생성기마다 문턱을 엇갈려 단계마다 주력이 바뀌게 한다.
3. 대량 구매는 닫힌 식: cost = b * r^k * (r^n - 1)/(r - 1), max = floor(log_r(c(r - 1)/(b * r^k) + 1)).
4. 지수 비용은 결국 다항 생산을 넘는다. 환생 리셋이 그 벽에 대한 설계된 답이다.
5. 오프라인 보상은 같은 부재에 두 번 재개, 시계 되돌리기, 긴 부재로 상한과 시간 원천을 검증한다. 오프라인 게임에 기본값으로 서버를 붙이지 않는다 (출처: game-x game-system-checks).
6. 환생 통화의 기준 축(회차 최대, 생애 누적, 리셋 이후), 지수, 포인트당 보너스는 references/loops-progression-economy.md 3.4의 공식으로 정하고 `scripts/curve-sim.mjs --prestige-runs`로 첫 리셋 보상, 리셋 손익, 정체 회차를 확인한다.

HUD: 주 통화(큰 수 표기), 초당 생산량, 다음 구매 비용과 도달 시간은 상시. 한국어는 만, 억 묶음 표기를 제공한다.
경제: 성장률, 문턱 배율, 환생 통화 공식, 오프라인 상한. `scripts/curve-sim.mjs --model exp --growth 1.07`로 첫 벽을 확인한다.
실패: 너무 이르거나 늦은 첫 환생 벽, 포인트를 주지 않는 첫 리셋, 리셋보다 계속 진행이 나은 회차, 시계 조작, 부동소수 한계를 넘는 수치.
참조작: AdVenture Capitalist (문턱 배율), Cookie Clicker (다층 환생), Universal Paperclips (단계마다 자원 체계 교체).

## G11. 4X 전략

판타지: 문명 하나를 탐험에서 패권까지 이끈다. 루프: 턴 / 시대 / 한 게임.

1. eXplore, eXpand, eXploit, eXterminate는 Alan Emrich의 1993년 Master of Orion 프리뷰에서 나왔다. 탐험은 도입부(안개, 지형, 자원, 경쟁자), 착취는 채취와 성장의 균형이다. 헥스 맵, 도시 관리, 기술 트리, 복수 승리 조건은 Civilization의 템플릿이다. 경제, 기술, 외교, 전쟁을 동시에 시뮬레이션하고 단일 축 승리를 피한다 (출처: Civilization Wiki, https://civilization.fandom.com/wiki/4X).
2. 확장이 생산을, 생산이 확장을 먹이는 스노우볼에 명시적 음의 루프(부패, 불만, 보급 한도)를 붙인다. 모든 양의 루프에 짝을 둔다 (출처: Machinations, https://www.gamedeveloper.com/design/the-designer-s-notebook-machinations-a-new-way-to-design-game-mechanics; Dormans, https://cdn.aaai.org/ojs/12477/12477-52-16005-1-2-20201228.pdf).
3. 결정에 필요한 정보가 충분한가, 복리 우위가 선택을 없애는가를 묻는다 (출처: game-x genre-and-platform-lenses).

HUD: 턴 수, 자원 수입, "다음 행동" 대기열, 북쪽 고정 미니맵은 상시. 턴 종료 전 미처리 항목 목록으로 결정 누락을 막는다.
경제: 도시당 수입, 도시 수 페널티, 기술 비용 곡선, 승리 조건별 속도.
실패: 후반 잡일 폭증, 초반에 결과가 정해진 뒤의 긴 소모전.
참조작: Civilization (템플릿), Master of Orion (4X의 원형), Stellaris (후반 위기 이벤트).

## G12. MOBA

판타지: 역할을 나눈 팀이 맵을 두고 싸우는 전략 스포츠. 루프: 교전·막타 / 라인전 / 오브젝트 / 한 판.

1에서 4 출처: Tear of the Goddess, https://tearofthegoddess.com/league-guide/gold-generation-and-comeback-mechanics-in-league-of-legends/
1. 라인 기반 맵이 역할을 만든다. 정글과 서포터는 맵 구조 때문에 존재한다.
2. 미니언은 반경 내 경험치(League of Legends 1200 유닛)와 막타 시에만 주는 골드, 두 경제를 준다.
3. 죽음은 복리로 쌓인다. 희생자가 잃는 라인 존재감, 골드, 경험치를 킬러가 얻는다.
4. 첫 14분 포탑 방패(포탑당 5장, 장당 175골드)처럼 시간 제한 구조 보호로 초반 스노우볼에 상한을 둔다.
5. 지는 팀에 달성 가능하지만 어려운 복귀 경로를 주되 기술 표현을 지우지 않게 스노우볼과 균형을 맞춘다 (출처: Riot, https://www.leagueoflegends.com/en-us/news/dev/quick-gameplay-thoughts-2-25-comeback-mechanics/).
6. 챔피언 역할 사이 비이행성으로 지배 조합을 막는다 (출처: Schreiber, G6 규칙 4 URL).

HUD: 미니맵은 코너 상시, 진영을 색만으로 구분하지 않는다. 쿨다운(수치와 스윕), 머리 위 체력 바, 골드는 상시. 스코어보드는 키를 누를 때만.
경제: 막타·킬·어시스트 골드, 현상금(복귀 장치), 경험치 반경, 방패 수치.
실패: 무제한 스노우볼, 과한 복귀로 초반 무의미, 불확실성 큰 신규 계정 매칭(references/level-narrative-systems.md 매치메이킹 참조).
참조작: League of Legends (방패와 현상금), Dota 2 (막타와 디나이), Heroes of the Storm (팀 공유 경험치).

## G13. 배틀로얄

판타지: 빈손으로 떨어져 마지막까지 살아남는다. 루프: 교전 / 자기장 페이즈 / 한 판 / 시즌.

1에서 5 출처: Game Design Skills battle royale, https://gamedesignskills.com/game-design/battle-royale/
1. 자기장이 1차 페이싱 레버다. 페이즈마다 수축 전 대기, 수축 시간, 구역 밖 초당 피해를 정한다.
2. 초반은 긴 대기와 낮은 피해로 파밍, 후반은 짧은 대기와 높은 피해로 교전 강제.
3. 마지막 원 위치를 무작위로 해 엔드게임 지형을 바꾼다.
4. 모두 빈손 시작이므로 루트 분포가 파워 곡선 전체를 정한다. 상자, 바닥, 보급 테이블이 시즌 밸런스의 표면이다. 누구에게나 기회가 있으면서 탐험과 위험이 보상받게 한다.
5. 페이싱을 판타지에 맞춘다. PUBG는 긴 정찰과 이동으로 의도적으로 느리다.

HUD: 자기장 타이머와 거리, 현재·다음 원 미니맵, 생존자 수, 탄약과 체력은 상시. 피해 방향은 문맥형.
경제: 페이즈 테이블, 루트 희귀도, 보급 빈도, 시즌 패스.
실패: 초반 탈락자의 긴 대기, 루트 운이 실력을 덮음, 원 위치 고정.
참조작: PUBG (느린 페이싱), Fortnite (건설 축), Apex Legends (핑 소통).

## G14. 스포츠

판타지: 실제 종목의 스타가 되거나 팀을 이끈다. 루프: 한 플레이 / 한 경기 / 시즌 / 커리어·카드팩 팀.

1에서 5 출처: Catch and Shoot, https://catch-and-shoot.com/sim-vs-arcade-the-design-war-that-decides-how-we-experience-sports-games/
1. 시뮬레이션과 아케이드 축에서 한 지점을 고르고 지킨다.
2. 시뮬레이션의 비용: 충실한 물리가 만든 실책과 흐름 반전은 획득이 아니라 임의로 읽힌다.
3. 아케이드의 비용: 이전 움직임과 무관한 캔 애니메이션은 운동량과 신뢰를 깬다.
4. 대형 타이틀 대부분은 대상층을 넓히고 카드팩 모드를 팔려고 아케이드 DNA를 품은 혼합형이다.
5. 라이선스는 구조적 제약이다. 2004년 EA의 NFL 계약이 NFL 2K를 밀어냈다.
6. 규칙이 주어져 있으므로 차별화는 느낌, 연출, 모드에서 나온다. 타이밍, 지연, 물리, 피드백은 실제 입력·디스플레이 조건에서 시험한다 (출처: game-x genre-and-platform-lenses).

HUD: 방송 그래픽 관습(점수, 시간, 조작 선수 표시)을 따르면 학습 비용이 거의 없다. 파워 게이지는 문맥형.
경제: 능력치 스케일, 난이도별 AI 보정, 카드팩 모드(G18 규제 적용).
실패: 캔 애니메이션, 부당하게 읽히는 시뮬 불운, 카드팩 확률 미고지.
참조작: EA Sports FC (카드팩 경제와 규제 사례), NBA 2K (방송 연출), Rocket League (물리 기반 새 종목).

## G15. 리듬

판타지: 음악과 한 몸이 되어 박에 맞춘다. 루프: 노트 / 곡 / 난이도 / 곡 팩.

1에서 4 출처: ARGW glossary, https://argw.miraheze.org/wiki/Glossary/General
1. 판정 창은 밀리초 단위로 이르고 늦음을 부호로 표시한다. 약 ±50ms가 전형적 만점 창, 경쟁 타이틀은 최상 판정 ±20ms. 판정은 쳤는가, 얼마나 정확한가의 2단계다.
2. 채보 난도는 손 속도, 패턴 복잡도, 리듬 변화의 독립 축이다. 한꺼번에 올리지 않는 사다리를 만들고 초보는 쉬운 채보에서 타이밍부터 쌓는다.
3. 모든 리듬 게임이 이진 타이밍은 아니다. Beat Saber는 자세와 정확도를 함께 가중한다.
4. 보정은 1급 기능이다. 디스플레이와 오디오 지연이 유효 판정 창을 옮긴다.
5. 타이밍은 프레임 델타가 아니라 오디오 재생 위치로 구동하고 출력 지연을 반영한다 (출처: agas audio-design).

HUD: 노트 레인이 곧 중앙 HUD다. 콤보, 짧은 판정 텍스트, 정확도는 상시. 1초 미만 반응이 필요한 판정 피드백은 색, 모양, 움직임, 소리로 중복 부호화한다 (출처: Peripheral Vision in Games, http://dundee.cs.queensu.ca/wiki/index.php/Peripheral_Vision_in_Games.html). 오프셋 설정은 첫 실행에 노출한다.
경제: 곡 해금, 난이도 등급 수, 접근성 옵션으로 넓히는 판정 창.
실패: 보정 부재, 프레임 시간 싱크, 난도 축 동시 상승.
참조작: Beat Saber (자세 가중), Rhythm Heaven (소리만으로 풀리는 신호), DJMAX Respect (버튼 수와 등급으로 나눈 난도 사다리).

## G16. 메트로배니아

판타지: 거대한 미로를 조금씩 열며 성장을 공간으로 확인한다. 루프: 방 / 능력 획득 / 역행 / 지도 완성.

1에서 5 출처: Making Sense of Metroidvania, https://www.gamedeveloper.com/design/making-sense-of-metroidvania-game-design
1. 지도는 여러 경로가 얽힌 하나의 연속된 세계다.
2. 진행은 능력으로 잠근다. 이단 점프나 내화복은 추론 가능한 자물쇠다. 자물쇠와 열쇠 그래프를 먼저 설계한다.
3. 첫 방문 때 접근 불가 경로를 보여 돌아올 이유와 성장의 기록을 남긴다.
4. 새 능력은 옛 공간을 재해석하게 하고 권한이 아니라 동사를 바꾼다(폭탄 이동, 위상 통과).
5. 건설적 역행이 코어 루프다. 새 길을 뚫고 지름길을 연다.
6. 획득 순서대로 임계 경로가 풀리는지 flood fill로 검증해 소프트락을 막는다 (출처: agas level-design). 코드는 references/level-narrative-systems.md.

HUD: 체력과 자원만 상시. 지도가 핵심 도구다. 미탐사 영역, 막힌 문 아이콘, 핀으로 "나중에"를 기록하게 한다.
경제: 능력 획득 간격, 세이브 룸 간격, 지름길 수.
실패: 소프트락, 목표 없는 역행, 이동감을 바꾸지 않는 능력.
참조작: Super Metroid (능력 게이트), Castlevania: Symphony of the Night (RPG 성장 결합), Hollow Knight (지도 구매와 핀).

## G17. 소울라이크

판타지: 가혹한 세계에서 패턴을 배우고 극복한다. 루프: 교전 / 화톳불 간 구간 / 보스 / 지역.

1에서 5 출처: Gameopedia, https://gameopedia.com/blogs/difficulty-deception-and-death-the-design-of-a-souls-like
1. 스태미나를 공격, 회피, 방어가 공유하는 단일 풀로 둬 모든 행동을 계산된 지출로 만든다. 무모한 플레이를 시스템으로 벌해 패턴 학습을 강제한다.
2. 화톳불은 체력과 회복 아이템을 되돌리고 빠른 이동을 열며 일반 적을 모두 부활시킨다. 휴식은 안도이자 비용이다. 이것이 장르의 중심 긴장이다.
3. 적은 자원으로 밀어붙일지 물러나 다시 달릴지의 고위험 결정을 루프 중심에 둔다.
4. Miyazaki는 죽음이 경험에 의미를 주고 목표 감정은 역경 극복의 기쁨이라고 밝혔다.
5. 비우호적 환경, 용서 없는 전투, 자원 관리를 결합한다. 하나를 빼면 나머지도 무너진다.
6. 모든 죽음이 특정 실수로 읽혀야 한다. 공격 예고 동작과 판정 일관성이 공정성을 만든다 (출처: Church).

HUD: 최소. 좌상단 체력·스태미나 바, 회복 아이템 수(셀 수 있는 분절), 통화. 보스 체력 바는 하단 중앙 문맥형.
경제: 사망 시 통화 손실과 1회 회수, 레벨업 비용 곡선, 회복 아이템 수, 화톳불 간 거리.
실패: 불공정 판정, 카메라가 벽에 끼는 보스방. 난이도 선택이 없으면 소환이나 빌드 다양성 같은 대체 경로를 준다 (references/accessibility.md 참조).
참조작: Dark Souls (연결된 세계), Sekiro (체간 게이지), Elden Ring (막힌 보스를 우회하는 오픈월드).

## G18. 가챠 (윤리 제약과 한국·일본·EU 규제)

판타지: 좋아하는 캐릭터를 모으고 키운다. 루프: 뽑기 / 배너 기간 / 육성 / 시즌.

1. 구매 전에 정확한 확률을 공개한다. 한국은 2024년 3월 22일 시행 게임산업진흥법 시행령 개정(제19조의2, 별표 3의2)으로 법적 의무다 (출처: ZDNet Korea, https://zdnet.co.kr/view/?no=20240102151926). 유형은 캡슐형, 강화형, 합성형, 컴플리트 가챠, 천장. 게임 내, 웹사이트, 광고에 표시하고 변경 전 사전 공지한다. 면제는 직전 3년 평균 매출 1억 원 미만 중소기업 등 (출처: 게임메카, https://www.gamemeca.com/view.php?gid=1744726).
2. 2025년 8월 시행 개정(제33조의2): 고의 위반 3배 징벌적 손해배상, 입증 책임 전환(사업자가 고의·과실 없음을 입증), 분쟁조정센터 (출처: Yoon & Yang, https://yoonyang.com/eng/insights/newsletter/2547). 매출 3%, 최대 10억 원 과징금은 발의안이며 시행법이 아니다 (출처: Inven Global, https://www.invenglobal.com/articles/20011/korea-moves-to-fine-game-companies-up-to-krw-1-billion-for-false-probability-based-item-disclosures).
3. 하드 천장: Genshin Impact는 캐릭터 배너 90회, 무기 배너 80회에 5성을 보장한다. 기본 0.6%, 약 74회부터 약 6.6%로 오르는 소프트 천장은 커뮤니티 측정값이고 공식 확인되지 않았다 (출처: Game8, https://game8.co/games/Genshin-Impact/archives/305937). 천장이 배너 유형별로 따로 세고 이월되지 않음을 UI가 분명히 한다 (출처: Gashapoint, https://gashapoint.com/gacha-games/pity-systems-explained/).
4. 컴플리트 가챠 금지. 일본 소비자청은 2012년 5월 경품표시법 위반으로 선언하고 7월부터 운용 기준을 적용했다 (출처: Game Developer, https://www.gamedeveloper.com/business/why-quot-kompu-gacha-quot-was-banned; Monolith, https://monolith.law/en/general-corporate/game-random-complete-illegal).
5. 루트박스 내용물을 양도 가능하게 만들지 않는다. 네덜란드 KSA 2018년 4월 기준에서 양도 불가 내용물은 합법적 게임 기능, 양도 가능하면 불법 도박이다. 벨기에 게임위원회는 2018년 Star Wars Battlefront 2, Overwatch, FIFA 18, CS:GO 중 3개가 도박법 위반이라 봤다. KSA는 FIFA Ultimate Team 건으로 EA에 주당 50만 유로, 최대 1,000만 유로 제재를 부과했고 2020년 10월 헤이그 법원이 이를 유지했다 (출처: PC Gamer, https://www.pcgamer.com/belgiums-gambling-commission-rules-against-loot-boxes-in-overwatch-fifa-18-and-csgo/). 이 제재는 2022년 3월 네덜란드 국무원(Raad van State)이 취소했다. FIFA 팩은 독립된 우연 게임이 아니라 더 큰 게임의 일부라는 판단이다 (출처: PocketGamer.biz, https://www.pocketgamer.biz/news/78356/ea-loot-box-fine-overturned/). 오스트리아 대법원도 FIFA 루트박스를 도박이 아니라고 봐 유럽 입장은 단일하지 않으므로 출시 전 관할별 법률 검토로 현행 기준을 확인한다.
6. ESRB와 PEGI는 2020년 4월 13일 "In-Game Purchases (Includes Random Items)"와 "Includes Paid Random Items" 표시를 도입했다 (출처: Reed Smith, https://www.reedsmith.com/en/perspectives/2020/04/esrb-and-pegi-introduce-loot-box-warnings).
7. 프리미엄 통화 옆 실제 화폐 가격, 일부러 남는 잔여 통화 번들 금지, 대칭 경쟁 모드의 유료 우위 금지, 계정별 누적 지출 표시와 한도, 거짓 카운트다운 금지 (출처: Defining F2P ethics, https://www.gamedeveloper.com/blogs/defining-free-to-play-ethics). 구매 확인은 명시적이고 인접하지 않은 별도 행동 (출처: FTC Epic order, https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-finalizes-order-requiring-fortnite-maker-epic-games-pay-245-million-tricking-users-making).
8. 미성년 대상 등급 제품에 싣지 않는다. GRAC 등급 판정 요소에 사행성이 있다 (출처: GRAC, https://www.grac.or.kr/board/Inform.aspx?type=view&bno=796).

UI: 배너는 픽업 아트, 종료 카운트다운, 1회·10회 버튼과 비용, 뽑기 버튼 위 천장 카운터, 확률 패널, 뽑기 기록. 천장 도달의 실제 화폐 비용이 흐름 안에 보이는지, 확률이 Details 링크 뒤가 아니라 구매 화면에 있는지 검토한다 (출처: Gashapoint). 상세는 references/ethics-monetization-and-regulation.md.
경제: 기본 확률, 하드·소프트 천장, 50/50 픽업 규칙, 무과금 월간 뽑기 수. 확률표는 클라이언트와 서버가 공유하는 버전 관리 데이터 하나에서 생성하고 변경마다 diff한다.
실패: 고지와 실제 확률의 불일치, 컴플리트 가챠, 숨은 천장 카운터, 거짓 한정 판매.
참조작: Genshin Impact (공개 하드 천장), Fate/Grand Order 한국 서비스 (2021년 1월 트럭 시위 뒤 사과와 절차 변경, 출처: 아시아경제, https://www.asiae.co.kr/article/2021011310562395356), Arknights (태그 조합으로 결과 일부를 예측하게 한 모집).

## G19. 하이브리드·캐주얼 모바일

판타지: 짧은 틈에 한 손으로 즐기고 조금씩 쌓이는 성장을 본다. 루프: 한 판 / 세션(중앙값 5에서 6분, 하루 약 4회) / 일일 / 메타 (출처: GameAnalytics 2025, https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks).

1. 완결 단위가 세션 하나에 들어가게 하고 저장과 보상은 루프 경계에 둔다.
2. 주 행동은 하단 1/3, 파괴적 행동은 엄지 호 밖, 반대편 상단 모서리에 자주 쓰는 컨트롤 금지. 관찰 연구에서 약 75%가 엄지로, 49%가 한 손으로 잡는다 (출처: A List Apart, https://alistapart.com/article/how-we-hold-our-gadgets/).
3. 혼합 ARPDAU는 하이브리드 캐주얼 약 0.15에서 0.50달러, 하이퍼캐주얼 0.03에서 0.08달러. Revenue = DAU x ARPDAU이고 DAU는 설치와 리텐션 곡선의 함수라 두 수정은 서로 대체되지 않는다 (출처: Playio, https://blog.playio.co/arpdau-benchmarks-mobile-games). 차이는 메타 층(수집, 업그레이드, 시즌)에서 나온다.
4. D1 중앙값은 GameAnalytics 2025 연간 보고서 약 17%, Q1 2024 보고서 22.91%로 엇갈린다. 2025 보고서의 상위 25%는 26.5에서 27.7%, D28 상위 25%는 약 3% (출처: GameAnalytics 2025; GameAnalytics Q1 2024, https://www.gameanalytics.com/reports/mobile-games-benchmarks-q1-2024). 채택: 연간 전체를 덮는 17%를 하한 목표로 두고 장르 사분위수와 비교한다. 퍼즐 D1 약 31.85%, 매치 D1 32.65% (출처: AppAgent, https://appagent.com/blog/mobile-game-retention-benchmarks/). "D1 40%"는 잘 투자된 캐주얼의 최상위 결과다 (출처: GameDevReports, https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks).
5. 전화, 알림, 잠금, 메모리 부족 종료에 살아남는다. 백그라운드 전환 시 일시정지와 저장, 구매 유실 금지, 떠난 화면으로 복귀.

HUD: 컴팩트한 상시 클러스터 하나와 일시적 프롬프트 (출처: openai game-studio). 세로 기준, HUD 층에만 세이프 에어리어 인셋을 적용 (references/ui-layout-and-screens.md 참조).
경제: 소프트 통화 수입, 보상형 광고 빈도와 상한, 에너지, 메타 업그레이드 곡선.
실패: 텍스트 벽 튜토리얼, 세션 밖 보상, 리텐션을 깎는 강제 광고, 인터럽트 뒤 메인 메뉴 복귀.
참조작: Archero (캐주얼 조작 위 로그라이트 메타), Royal Match (짧은 레벨), Subway Surfers (한 손 스와이프).

## G20. 한국 모바일 MMORPG (자동 사냥 관습)

판타지: 서버 사회에서 혈맹과 함께 강해지고 이름을 알린다. 루프: 자동 사냥 / 일일 콘텐츠 / 강화 / 공성·서버 경쟁.

1. 자동 사냥과 자동 전투는 표준 관습이다. Lineage M은 직접 플레이와 반복 사냥용 자동 전투를 모두 지원하고 Lineage 2: Revolution도 폭넓은 자동 플레이를 갖췄다 (출처: MMOBomb, https://www.mmobomb.com/best-auto-play-mmos; MMOHuts, https://mmohuts.com/review/lineage-m).
2. 2014년에서 2016년 다운로드 상위 5개 한국 모바일 RPG의 80%가 전투 자동을 완전 또는 부분 제공했다. 자동은 이동과 스킬 타이밍의 밸런싱 부담을 덜고 재미의 중심을 실행에서 성장과 전략 결정으로 옮긴다 (출처: ResearchGate, https://www.researchgate.net/publication/344027662_Age_group_differences_on_perception_of_autoplay_in_mobile_game_playing_among_korean_gamers).
3. 손실 없이 자동화되는 루프의 가치는 실행이 아니라 산출률이다. 긴장은 메타, 경제, PvP로 옮겨가고 수익화는 스탯 가속과 장비 강화에 몰린다. 그래서 확률 고지 의무가 가장 세게 걸리는 곳이 강화형이다 (G18).
4. 자동은 1급 모드다: 전용 UI, 타겟팅과 스킬 우선순위 설정, 자원 소비 규칙. 수동 층은 의미 있게 나아야 한다. 아니면 스프레드시트로 읽힌다. 진행 속도는 자동 처리량을 기준선으로 계산한다. 서구 청중은 "게임이 혼자 논다"로 읽기 쉬우므로 지역별 기본값이나 명확한 설명을 둔다 (출처: MassivelyOP, https://massivelyop.com/2020/08/19/the-soapbox-stubborn-mmo-players-are-sleeping-on-autoplay-mechanics/).
5. 최근 작품은 클라이언트를 닫은 뒤에도 사냥하고 시간대별 사냥터와 좌표를 예약하는 오프라인 자동화로 확장했다 (출처: BigGo, https://finance.biggo.com/news/3215c926-754e-455b-8771-caf5f85cb786).

HUD: 밀도는 결함이 아니라 관습이다 (출처: MY.GAMES, https://medium.com/my-games-company/asian-ui-design-what-sets-it-apart-from-western-designs-ab7225b05dd4). 관찰되는 어휘: 스킬 클러스터 옆 큰 자동 토글(물약 임계값, 줍기 필터, 스킬 순환, 타겟 우선순위, 다음 사냥터 이동), 우측 스킬 링과 쿨다운 스윕, 좌측 가상 스틱, 좌상단 초상화와 HP·MP·버프 행, 가장자리 상시 진입점 10에서 20개와 빨간 점 배지, 좌하단 채널 탭 채팅, 서버 전체 획득 티커, 모든 수치의 정확한 표시 (출처: MMOHuts). 자동 중에는 화면을 보지 않으므로 상태 변화는 토스트가 아니라 소리와 지속 배지로 알린다. 서구 출시판은 레이아웃을 둘로 나누지 않고 설정의 HUD 요소 표시 패널에서 요소를 끌 수 있게 한다 (references/ui-hud-principles.md 참조).
경제: 강화 확률(법정 고지 대상), 자동 사냥 시간당 산출, 일일 한도, 거래소 수수료. PC 병행 시 PC방 보상은 확립된 획득 수단이다 (출처: 82crafted, https://82crafted.com/tech/korean-pc-bang-explained).
실패: 무의미한 수동 층, 자동 처리량을 반영하지 않은 인플레이션, 확률 고지 누락, 수치 없는 패치 노트(은폐로 읽힘).
참조작: Lineage M (자동 사냥 기준점), Lineage 2: Revolution (광범위한 자동 플레이), Lineage2M (밀도 HUD 표본, 출처: App Store, https://apps.apple.com/us/app/lineage2m/id1575427154).

## G21. 익스트랙션

판타지: 위험한 구역에 들어가 전리품을 챙기고 살아서 나온다. 루프: 장비 준비 / 레이드 / 탈출 또는 사망 / 은신처 성장.

1. 판돈이 장르의 핵심이다. 가지고 들어간 것을 잃을 수 있어야 탈출의 안도가 생긴다. 반대로 신규 플레이어가 첫 레이드들에서 전부 잃고 끝나면 이탈한다. 무료 기본 장비, 보험(사망 시 일부 반환), 잃어도 되는 시험 구역 가운데 하나 이상을 둔다.
2. 레이드 기대 가치를 숫자로 본다: 탈출 확률 x 반출 가치 - 진입 장비 가치 x 사망 확률. 신규와 숙련 플레이어 각각 0 이상인 구간이 있어야 한다. 장비 격차가 이 값을 지배하면 장비 수준별 매칭이나 구역을 나눈다.
3. 지급은 정확히 한 번이다. 탈출 판정, 레이드 종료 타이머, 접속 끊김, 크래시가 같은 틱에 겹칠 때 전리품이 두 번 들어가거나 사라지지 않는지 서버 권한 트랜잭션으로 시험한다. 탈출 직전 강제 종료와 재접속을 반드시 넣는다.
4. 탈출 지점, 남은 시간, 소음과 시야 규칙은 지도와 HUD로 학습 가능해야 한다. 정보 비대칭은 의도할 수 있지만 규칙 자체의 비대칭은 불공정으로 읽힌다.
5. ARC Raiders(Embark Studios, 2025)는 2026년 8월 보도 기준 누적 판매 1,600만 장 이상으로, PvPvE 익스트랙션이 대중 시장에 닿을 수 있음을 보였다 (출처: Gamereactor, https://www.gamereactor.eu/arc-raiders-continues-to-provide-growth-for-embark-studios-parent-company-despite-falling-steam-figures-1760553/).

HUD: 남은 레이드 시간, 탈출 지점 방향, 보유 가치 요약, 체력과 탄약. 인벤토리는 무게와 칸 수를 함께 보여 주고 반출 전 잃을 것을 분명히 한다.
경제: 진입 비용, 보험 비용과 반환율, 은신처 업그레이드 싱크, 상인 가격, 레이드당 반출 가치 분포.
실패: 신규 플레이어 학살, 전리품 복제, 탈출 판정 경합, 장비 격차로 정해지는 승패.
참조작: Escape from Tarkov (장르 기준점), Hunt: Showdown (PvPvE 현상금), ARC Raiders (대중화된 PvPvE).

## G22. 소셜 협동 파티

판타지: 친구들과 함께 엉망진창으로 실패하고 웃는다. 루프: 로비 / 과제 / 혼돈 / 결과 공유.

1. 협동이 필요한 과제를 설계한다. 혼자 할 수 있으면 협동은 장식이다. 두 명 이상이 동시에 있어야 풀리는 과제(같이 들기, 서로 끌어올리기, 역할 분담)를 루프 중심에 둔다.
2. 근접 음성 채팅은 웃음의 원천이지만 필수가 되면 안 된다. 핑, 손짓, 짧은 신호만으로 협력할 수 있는지 음성 없는 그룹으로 플레이테스트한다.
3. 실행부터 친구와 함께 플레이하기까지의 시간을 잰다. 초대, 로비, 호스트 선택에서 막히면 친구가 떠난다. 중간 합류와 이탈은 세션을 깨지 않아야 하고, 호스트 이탈 시 진행 처리(호스트 이전, 저장 후 종료)를 정한다.
4. 물리 기반 연출을 쓰는 작품이 많다. 엉성한 조작과 물리가 실패를 웃음으로 바꾸기 때문이다. 어떤 연출이든 실패가 누적 진행 손실로 이어지면 웃음이 다툼이 되므로, 실패 비용은 누적 진행보다 시간으로 치르게 하는 편이 이 장르에 맞다.
5. 2025년 Steam 유료 게임 판매량(장 수) 상위 10개 중 4개가 저가 협동 파티 게임(R.E.P.O. 1,850만, PEAK 1,540만, Schedule I 910만, RV There Yet? 570만 장)이었다는 집계가 있다. 업계에서는 이 묶음을 "friendslop"이라 부르기도 한다 (출처: gameindustrylibrary, GameDev Reports 인용, https://gameindustrylibrary.com/research/shared/6-how-has-the-friendslop-genre-evolved). Steam 전체 신작의 캡슐 설명문에 co-op이 들어간 비율은 2023년 1.4%에서 2025년 2.1%로 늘었다 (출처: GameDiscoverCo, https://newsletter.gamediscover.co/p/what-game-descriptions-tell-us-about).

HUD: 동료 위치와 상태, 공유 목표, 짧은 신호 휠. 화면을 채우는 개인 정보보다 모두가 같이 보는 정보를 우선한다.
경제: 판매 가격(저가 정책), 세션당 시간, 친구 초대 전환, 공유 진행과 개인 진행의 비율.
실패: 혼자 해도 되는 과제, 음성 없이는 불가능한 협력, 초대 흐름에서 이탈, 호스트 이탈 시 세션 붕괴.
참조작: Lethal Company (근접 음성과 공포 협동), R.E.P.O. (물리 운반 협동), PEAK (함께 오르기).

## 체크리스트

- [ ] 요청과 인벤토리 신호로 주 장르 하나와 보조 장르를 판별하고 근거를 기록했는가
- [ ] 하이브리드라면 공유 트랜잭션 하나를 중단·재로드로 시험했는가
- [ ] 채택하지 않은 장르 규칙과 그 이유가 설계 문서에 있는가
- [ ] 출처가 엇갈리는 수치(하강 배율, 코요테, 버퍼, TD HP 성장, D1 중앙값)에 채택값이 명시돼 있는가
- [ ] 퍼즐·카드·로그라이크의 난수가 시드 고정 가능하고 세이브에 시드가 들어가는가
- [ ] 퍼즐 되돌리기가 보드, 점수, 수 카운터, 난수 상태를 모두 복원하는가
- [ ] 카드가 정확히 한 구역에만 존재함을 단언하는 검사가 있는가
- [ ] 타워 디펜스에서 경로를 막는 배치가 거부되고 누출이 현상금도 깎는가
- [ ] 방치형 비용이 지수, 생산이 선형·다항이고 `scripts/curve-sim.mjs`로 첫 벽을 확인했는가
- [ ] 방치형 환생이 있으면 `curve-sim --prestige-runs`로 첫 리셋 보상과 리셋 손익을 확인했는가
- [ ] 익스트랙션의 전리품 지급이 탈출, 종료 타이머, 접속 끊김이 겹쳐도 정확히 한 번인가
- [ ] 소셜 협동 과제가 음성 없는 그룹으로도 풀리고, 중간 합류·이탈·호스트 이탈에도 세션이 유지되는가
- [ ] 능력 게이트 레벨에서 획득 순서 flood fill로 소프트락이 없음을 증명했는가
- [ ] MOBA·4X의 모든 양의 피드백 루프에 음의 루프가 짝지어져 있는가
- [ ] 리듬 게임에 오프셋 보정이 있고 타이밍이 오디오 재생 위치로 구동되는가
- [ ] 가챠 확률이 구매 화면에, 천장 카운터가 뽑기 버튼 위에 있고, 한국 출시 시 게임 내·웹·광고 고지와 변경 사전 공지가 준비됐는가
- [ ] 컴플리트 가챠와 양도 가능한 루트박스 내용물이 없는가
- [ ] 한국 MMORPG 경제가 자동 사냥 처리량을 기준선으로 계산됐고 자동 중 상태 변화가 소리와 지속 배지로 전달되는가
- [ ] 캐주얼 모바일의 완결 루프가 5에서 6분 세션 안에 끝나고 백그라운드 전환 시 저장되는가
- [ ] `scripts/ui-audit.mjs` 결과 HUD_COVERAGE_OVER_BUDGET, CENTER_OVERLAY_PERSISTENT가 0건인가 (밀도 HUD를 의도한 G20은 예외 사유를 기록)

## 출처

- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://github.com/kalelooz/game-x
- https://github.com/openai/plugins
- https://procedural-content-generation.fandom.com/wiki/Spelunky
- https://www.roguebasin.com/index.php/Berlin_Interpretation
- https://gamestudies.org/2403/articles/cartlidge
- https://en.wikipedia.org/wiki/Experience_point
- https://runescape.wiki/w/Experience
- https://gamebalanceconcepts.wordpress.com/2010/07/21/level-3-transitive-mechanics-and-cost-curves/
- https://gamebalanceconcepts.wordpress.com/2010/09/01/level-9-intransitive-mechanics/
- https://www.gamedeveloper.com/design/formal-abstract-design-tools
- https://www.gamedeveloper.com/design/the-secret-to-i-mario-i-level-design
- https://www.gamedeveloper.com/design/designing-a-2d-jump
- https://www.gamejuice.co.uk/articles/coyote-time-input-buffering
- https://gamedesignskills.com/game-design/puzzle/
- https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell
- https://www.engadget.com/2011-07-14-half-minute-halo-an-interview-with-jaime-griesemer/
- https://www.gamedeveloper.com/design/the-cabal-valve-s-design-process-for-creating-i-half-life-i-
- https://book.leveldesignbook.com/studies/irl/disneyland
- https://medium.com/@jasper.stephenson/a-ux-analysis-of-first-person-shooter-damage-indicators-59ac9d41caf8
- https://mtg.fandom.com/wiki/Mana_curve
- https://magic.wizards.com/en/news/feature/tempo-card-advantage-delicate-balance-2014-11-17
- https://www.gamedeveloper.com/design/tower-defense-game-rules-part-1-
- https://www.cubix.co/blog/demystifying-tower-defense-game-architecture-practical-guide/
- https://game-ace.com/blog/engineering-of-tower-defense-games/
- https://www.switchbladegaming.com/survival-games/best-crafting-games-2026/
- https://www.kokutech.com/blog/gamedev/design-patterns/unique-mechanics/dont-starve
- https://lostgarden.com/2021/12/12/value-chains/
- https://vndev.wiki/Branching
- https://en.wikipedia.org/wiki/Ludonarrative_dissonance
- https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101
- https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i
- https://medium.com/@tommcfly2025/clicker-games-a-technical-exploration-of-incremental-system-architecture-b6d842e6963e
- https://civilization.fandom.com/wiki/4X
- https://www.gamedeveloper.com/design/the-designer-s-notebook-machinations-a-new-way-to-design-game-mechanics
- https://cdn.aaai.org/ojs/12477/12477-52-16005-1-2-20201228.pdf
- https://tearofthegoddess.com/league-guide/gold-generation-and-comeback-mechanics-in-league-of-legends/
- https://www.leagueoflegends.com/en-us/news/dev/quick-gameplay-thoughts-2-25-comeback-mechanics/
- https://gamedesignskills.com/game-design/battle-royale/
- https://catch-and-shoot.com/sim-vs-arcade-the-design-war-that-decides-how-we-experience-sports-games/
- https://argw.miraheze.org/wiki/Glossary/General
- http://dundee.cs.queensu.ca/wiki/index.php/Peripheral_Vision_in_Games.html
- https://www.gamedeveloper.com/design/making-sense-of-metroidvania-game-design
- https://gameopedia.com/blogs/difficulty-deception-and-death-the-design-of-a-souls-like
- https://zdnet.co.kr/view/?no=20240102151926
- https://www.gamemeca.com/view.php?gid=1744726
- https://yoonyang.com/eng/insights/newsletter/2547
- https://www.invenglobal.com/articles/20011/korea-moves-to-fine-game-companies-up-to-krw-1-billion-for-false-probability-based-item-disclosures
- https://game8.co/games/Genshin-Impact/archives/305937
- https://gashapoint.com/gacha-games/pity-systems-explained/
- https://www.gamedeveloper.com/business/why-quot-kompu-gacha-quot-was-banned
- https://monolith.law/en/general-corporate/game-random-complete-illegal
- https://www.pcgamer.com/belgiums-gambling-commission-rules-against-loot-boxes-in-overwatch-fifa-18-and-csgo/
- https://www.pocketgamer.biz/news/78356/ea-loot-box-fine-overturned/
- https://www.reedsmith.com/en/perspectives/2020/04/esrb-and-pegi-introduce-loot-box-warnings
- https://www.gamedeveloper.com/blogs/defining-free-to-play-ethics
- https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-finalizes-order-requiring-fortnite-maker-epic-games-pay-245-million-tricking-users-making
- https://www.grac.or.kr/board/Inform.aspx?type=view&bno=796
- https://www.asiae.co.kr/article/2021011310562395356
- https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks
- https://www.gameanalytics.com/reports/mobile-games-benchmarks-q1-2024
- https://alistapart.com/article/how-we-hold-our-gadgets/
- https://blog.playio.co/arpdau-benchmarks-mobile-games
- https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks
- https://appagent.com/blog/mobile-game-retention-benchmarks/
- https://www.mmobomb.com/best-auto-play-mmos
- https://mmohuts.com/review/lineage-m
- https://www.researchgate.net/publication/344027662_Age_group_differences_on_perception_of_autoplay_in_mobile_game_playing_among_korean_gamers
- https://massivelyop.com/2020/08/19/the-soapbox-stubborn-mmo-players-are-sleeping-on-autoplay-mechanics/
- https://finance.biggo.com/news/3215c926-754e-455b-8771-caf5f85cb786
- https://medium.com/my-games-company/asian-ui-design-what-sets-it-apart-from-western-designs-ab7225b05dd4
- https://82crafted.com/tech/korean-pc-bang-explained
- https://apps.apple.com/us/app/lineage2m/id1575427154
