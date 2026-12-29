# 레벨·내러티브·설계 제약 시스템

언제 읽는가: 레벨을 블록아웃하거나 페이싱을 짤 때, 분기 서사와 대화 시스템을 고를 때, 절차적 생성을 검증할 때, 그리고 카메라, 저장, 오디오, AI, 입력, 매치메이킹이 설계 결정을 제약할 때.
코드는 원 출처의 표기를 그대로 두고 엔진과 판을 위에 적는다. agas 코드의 기준선은 Godot 4.7, Unity 6.3 LTS다 (출처: agas VERSION-SUPPORT, https://github.com/gamedev-skills/awesome-gamedev-agent-skills). 이하 "agas <이름>"은 이 저장소의 해당 스킬을 가리킨다.

## 목차

- [1. 레벨 설계](#1-레벨-설계)
- [2. 내러티브 설계](#2-내러티브-설계)
- [3. 절차적 생성](#3-절차적-생성)
- [4. 설계를 제약하는 시스템](#4-설계를-제약하는-시스템)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 레벨 설계

### 1.1 지표 먼저

최대 점프 높이와 거리, 달리기 속도, 도달 거리, 카메라 범위를 먼저 재고 고정한다. 모든 틈, 턱, 복도는 이 단위로 잰다. 블록아웃은 무텍스처 기본 도형을 정확한 축척으로 쓰고, 잘 놀아질 때만 꾸민다 (출처: agas level-design).

Godot 4.7 GDScript (agas level-design):

```gdscript
# Measure the character ONCE, then size geometry in these units. If the jump
# changes, gaps must be re-derived: never eyeball reachability.
const RUN_SPEED      := 240.0   # px/s (or m/s in 3D)
const MAX_JUMP_H     := 96.0    # peak height of a full jump
const MAX_JUMP_DIST  := 200.0   # horizontal distance of a running jump
const SAFE_GAP       := MAX_JUMP_DIST * 0.7   # comfortable, not pixel-perfect
const HARD_GAP       := MAX_JUMP_DIST * 0.95  # a deliberate skill check
# Build platforms so required jumps use SAFE_GAP; reserve HARD_GAP for optional reward.
```

2D는 타일 격자와 카메라 창으로 생각하고 화면 밖 위협을 소리와 접근 시간으로 예고한다. 3D는 사이트라인, 수직성, 내비게이션으로 생각하며 좁은 실내와 시야 원뿔이 지각상 도달 가능한 범위를 바꾼다 (출처: agas level-design).

### 1.2 가르치는 루프: 기승전결과 네 단계

Super Mario 3D World의 스테이지는 Koichi Hayashida가 4컷 만화에서 가져온 기승전결을 따른다 (출처: Game Developer, https://www.gamedeveloper.com/design/the-secret-to-i-mario-i-level-design; Engadget, https://www.engadget.com/2015-03-17-super-mario-3d-world-design/).

| 박자 | Nintendo 기승전결 | agas 가르치는 루프 |
|-|-|-|
| 1 | 기: 안전한 맥락에서 기교를 배운다 | 실패가 무해한 곳에서 단독으로 소개 |
| 2 | 승: 같은 기교로 조금 복잡한 상황 | 이동이나 두 번째 요소와 결합 |
| 3 | 전: 예상 밖 변화가 기교를 다시 생각하게 한다 | 맥락을 바꿔 외운 동작이 아니라 원리를 적용하게 한다 |
| 4 | 결: 숙달을 보여준다 | 시간이나 체력 압박 아래서 시험 |

두 출처는 4박에서 갈린다. Nintendo는 숙달 시연 뒤 기교를 약 5분 만에 버린다 (출처: Game Developer Mario). agas는 압박 아래 시험을 둔다 (출처: agas level-design). 채택: 4박에서 압박 시험을 하고, 그 기교는 이후 새 기교의 재료로만 재등장시킨다. 네 박자를 넘겨 머무는 기교는 Koster의 "이해하고 걸러낸" 패턴이 된다 (출처: Theory of Fun, https://www.theoryoffun.com/press.shtml). 규칙 하나: 새 기교는 치명적 시험 전에 만나야 하고 시험 도중에 만나서는 안 된다 (출처: agas level-design).

### 1.3 Valve의 cabal 공정

Half-Life 2는 거의 독립적인 설계 cabal 셋이 각각 게임의 약 1/3을 맡았고, 각 설계팀 한 명씩과 아트, 사운드, 애니메이션으로 이뤄진 Overwatch Cabal이 알파 동안 전체 품질의 높낮이를 모든 팀에 전달했다 (출처: Valve 발표 자료, https://www.gamedevs.org/uploads/valve-design-process-for-creating-half-life2.ppt; Game Developer, https://www.gamedeveloper.com/design/the-cabal-valve-s-design-process-for-creating-i-half-life-i-). 그대로 쓸 규칙 둘: 이야기, 아트, 메커닉 제약을 먼저 정하고 그 안에서 자유롭게 실험한다. 설계 논쟁의 판정자는 의견도 연차도 아닌 플레이테스트다 (출처: Valve 발표 자료). 시험 절차는 references/playtesting-and-telemetry.md 참조.

### 1.4 어포던스, weenie, 랜드마크, 사이트라인

weenie는 디즈니 이매지니어링 용어로, 긴 사이트라인을 가진 크고 눈에 띄는 랜드마크가 방문객을 끌어당기는 시각적 자석이다(잠자는 숲속의 공주 성). 각 테마 구역은 weenie 하나를 중심으로 짜인다 (출처: Wikipedia Weenie, https://en.wikipedia.org/wiki/Weenie_(design); Level Design Book, https://book.leveldesignbook.com/studies/irl/disneyland).

- 이동 가능한 공간마다 weenie를 하나 이상 둔다.
- 갈림길은 결과 없이 갈라졌다가 임계 경로로 돌아오게 해 자유감을 주되 진행을 쪼개지 않는다.
- 모든 전망은 약속(보이는 보상, 보이는 위협, 보이는 경로)을 담는다 (출처: Level Design Book).
- 표면의 모양이 할 수 있는 행동을 광고해야 플레이어가 지시 없이 Church의 Intention을 세운다 (출처: Church, https://www.gamedeveloper.com/design/formal-abstract-design-tools).

유도 기법 다섯: 빛과 대비, 유도선, 멀리서 보이는 독특한 실루엣의 랜드마크, "상호작용·출구"용 색과 재질 일관성, 내려가기 전 높은 곳에서 다음 목표를 보여주는 전망 프레이밍. 플레이테스트에서 길을 잃으면 벽이 아니라 사이트라인이나 조명으로 고친다 (출처: agas level-design).

### 1.5 경로와 게이팅

임계 경로는 시작에서 목표까지의 최소 경로로, 순서대로 얻을 수 있는 능력과 열쇠로 항상 풀려야 한다. 황금 경로는 대부분이 실제로 가는 길이고 페이싱은 여기에 맞춘다. 가지는 추진력을 잃지 않고 합류할 만큼 짧게 두고 우회를 보상한다. 루프와 지름길이 역행 피로를 줄인다. 게이팅 도구 넷: 자물쇠와 열쇠, 능력 게이트(획득 순서 검증 필수), 일방통행 낙하와 무너지는 길(예고 필수), 적·위험·난도로 "아직"을 암시하는 소프트 게이트 (출처: agas level-design).

Godot 4.7 GDScript (agas level-design):

```gdscript
# Model the level as rooms + gated connections. Validate that the goal is
# reachable with the keys/abilities the player can actually obtain in order.
const ROOMS := {
    "entry":   { "exits": [ { "to": "hall_1" } ] },
    "hall_1":  { "exits": [ { "to": "vista", "needs": "double_jump" },
                            { "to": "side_room" } ] },           # optional branch
    "side_room": { "exits": [ { "to": "hall_1" } ], "grants": "double_jump" },
    "vista":   { "exits": [ { "to": "boss", "needs": "red_key" } ] },
}
# Validation (do this!): from "entry", can the player reach "boss" given that
# "double_jump" is granted in "side_room" before "vista" requires it? A flood
# fill that only traverses an exit when its `needs` is already satisfiable
# proves the critical path isn't soft-locked.
```

위 예에서 `red_key`를 주는 방이 없으므로 flood fill은 `boss`에 닿지 못하고 소프트락을 보고해야 한다. 이 검사를 레벨 데이터 로더의 단위 시험으로 둔다.

### 1.6 페이싱 비트

Schell의 interest curve: 진입, 초반 훅, 골짜기로 나뉜 상승하는 봉우리들, 끝 부근 절정, 여운을 남기는 짧은 하강. 곡선은 프랙털이라 레벨, 보스전, 장마다 안에 같은 곡선이 있다. 계획한 곡선을 먼저 그리고 플레이테스트 텔레메트리(이탈 지점, 사망, 종료)로 관찰 곡선을 그려 비교한다. 어긋나는 지점이 페이싱 버그다 (출처: Interest Curve, https://game-studies.fandom.com/wiki/Interest_Curve; Schell lenses, https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell).

긴장 곡선은 전체적으로 오르되 국소적으로 내려가는 톱니 모양이다. 가장 어려운 박자 직전에 세이브 지점, 전망, 자원 저장소를 둔다. 리듬은 소개, 고조, 정점, 해소, 더 높이 반복이며 매 주기의 정점은 이전보다 높고 해소 바닥도 조금씩 올라간다 (출처: agas level-design).

Godot 4.7 GDScript (agas level-design):

```gdscript
# Author the level as a sequence of beats with an intended intensity (0..1).
const BEATS := [
    { "room": "entry",      "type": "teach",   "intensity": 0.1 },
    { "room": "hall_1",     "type": "combat",  "intensity": 0.5 },
    { "room": "vista",      "type": "rest",    "intensity": 0.1 },  # breather + reward
    { "room": "gauntlet",   "type": "combat",  "intensity": 0.8 },
    { "room": "save_room",  "type": "rest",    "intensity": 0.2 },  # before the boss
    { "room": "boss",       "type": "climax",  "intensity": 1.0 },
]
# Read the intensity column top-to-bottom: it should rise overall but dip for rests
# (a sawtooth), never flatline high. Drive spawns/music intensity from this.
```

### 1.7 조우 설계

- 조우 하나를 반복할 가치가 있게 만들고 구조가 아닌 맥락(무기, 적 종류와 조합, 환경, 이동 속도)을 바꾼다 (출처: Engadget Halo, https://www.engadget.com/2011-07-14-half-minute-halo-an-interview-with-jaime-griesemer/).
- 적 구성은 한 가지 해법을 꺾도록 섞는다: 빠름, 장갑, 비행, 떼, 보스 (출처: agas tower-defense).
- 모든 실패는 원인이 읽혀야 한다. "실패했을 때 이유를 아는가"가 FADT의 가장 강한 단일 시험이다 (출처: Church).
- 조우의 강도는 1.6의 BEATS 열에서 가져오고, 적 AI는 4.4의 결정·조향·경로 층으로 만든다.
- 대상층이 넓으면 DDA를 검토하되 조정 변수를 플레이어에게 숨길지 공개할지 먼저 정한다 (출처: Game-Ace, https://game-ace.com/blog/engineering-of-tower-defense-games/).

### 1.8 지식 게이트와 퍼즐 레벨

진행을 아이템 잠금이 아니라 플레이어가 아는 것으로 여는 구조다. Outer Wilds는 능력 잠금 해제 없이 단서의 발견만으로 모든 문제를 풀 수 있게 만들었고, Tunic은 게임의 매뉴얼 자체를 수집품으로 두어 "모으는 재미"와 "아는 재미"를 겹쳤다 (사례: references/goat-hard-cases.md 4절, 6절).

퍼즐 레벨은 세 구간을 한 덩어리로 배치한다.

1. 가르침: 안전한 환경에서 규칙을 한 번 보여준다.
2. 확인: 플레이어가 방금 배운 것을 조금 다른 맥락에서 한 번 더 쓴다.
3. 적용: 규칙을 조합해 새로운 답을 요구한다.

단서가 있으면 "알고 있는가 아닌가"가 명확히 갈리게 둔다. 막힌 곳의 답은 안내문이 아니라 다른 곳의 장면이나 기록으로 준다. 힌트를 늘리는 것이 아니라 증거를 배치하는 일이다.

## 2. 내러티브 설계

### 2.1 막 구조와 서사 예산

3막 구조(설정, 대립, 해결)는 영화 작법의 관습이고 게임에서는 interest curve가 실제로 조작하는 도구다. 1막 끝을 훅 뒤 첫 봉우리, 2막을 봉우리와 골짜기의 반복, 3막을 절정과 짧은 하강에 대응시킨다 (곡선 출처: Interest Curve, 1.6 URL).

Juul의 구분: 창발형은 작은 규칙이 거대한 가능성 공간을 만들어 재플레이성이 높지만 특정 서사를 붙이기 어렵고, 진행형은 미리 정한 도전의 연속으로 일관된 서사가 쉽지만 재플레이성이 낮다 (출처: Juul, https://jesperjuul.net/text/openandtheclosed.html). 재플레이 예산과 서사 예산은 서로 교환된다. 둘 다 원하면 창발 샌드박스와 작가형 진행 척추의 분리된 두 층이 필요하고, 오픈월드가 비싼 이유가 이것이다. Church는 Story를 우선하면 Intention이 줄어든다고 경고한다 (출처: Church).

### 2.2 분기 비용

| 구조 | 형태 | 비용 |
|-|-|-|
| 분기 트리 | 초반 선택이 갈라지고 거의 합류하지 않음 | 조합 폭발, 콘텐츠 대부분이 미관람 |
| 허브 앤 스포크 | 공통 루트, 캐릭터별 루트, 결말 | 비주얼 노벨 표준형, 관리 가능 |
| 폴드백 | 갈라졌다 고정 노드에서 합류 | 체감 주체성을 지키는 가장 싼 방법 |

완전 분기는 소수의 결정적 순간으로 제한하고 나머지는 폴드백으로 둔다. 선택점마다 즉각적 보상(새 정보, 인물 반응), 지연된 영향, 또는 둘 다를 낳는다 (출처: VNDev Wiki, https://vndev.wiki/Branching). 합류는 비용을 줄이지만, 선택 직후 곧바로 합류하는 분기는 공허하게 느껴진다 (출처: agas rpg). 분기 수는 글, 그림, 음성, 현지화 작업의 배수이므로 출시 언어 수를 곱해 예산을 잡는다 (references/process-and-docs.md 참조).

### 2.3 환경 스토리텔링

컷신이나 텍스트가 아니라 공간 배치로 서사를 전하는 기법이다. weenie(1.4)와 perceivable consequence의 교차점으로 다룬다. 공간은 원인이 보이는 사건의 여파로 읽혀야 한다. 점검 질문: 이 방에 들어선 플레이어가 무엇이 일어났는지 한 문장으로 말할 수 있는가, 그 문장을 증명하는 물체가 사이트라인 안에 있는가.

### 2.4 Ludonarrative dissonance

Clint Hocking이 2007년 10월 BioShock을 두고 만든 용어다. 게임플레이는 이기심을, 서사는 이타심을 권해 미적 거리를 깨고 플레이어를 끌어낸다. 일반 정의는 텍스트의 놀이 주제와 서사 주제가 불일치해 가능한 행동이 이야기의 가치와 모순되는 상태다 (출처: Wikipedia, https://en.wikipedia.org/wiki/Ludonarrative_dissonance). 점검: 가장 자주 쓰는 동사 셋이 주제를 지지하는가, 보상 구조가 이야기가 비난하는 행동을 장려하지 않는가.

### 2.5 대화 시스템 패턴

선택지 셋: Ink(산문 우선, 작가 친화, weave와 gather 흐름, 대화 중심과 CYOA에 강함), Yarn Spinner(노드 기반, 명시적 `<<commands>>`, 엔진 훅이 많은 게임 주도 대화에 강함), 자체 러너(JSON이나 리소스 그래프와 작은 인터프리터). "언어를 만들지 말고 그래프를 만든다." 노드는 대사(화자와 텍스트), 선택지 집합, 명령이나 부수효과, 종료나 점프 중 하나를 낸다 (출처: agas dialogue-systems).

엔진 중립 JSON (agas dialogue-systems, 문자열은 현지화 ID):

```json
{
  "start": "guard_intro",
  "nodes": {
    "guard_intro": {
      "speaker": "Guard", "line": "DLG_GUARD_001",
      "choices": [
        { "text": "DLG_OPT_BRIBE", "to": "bribe", "if": "gold >= 50" },
        { "text": "DLG_OPT_LEAVE", "to": "end" }
      ]
    },
    "bribe": {
      "speaker": "Guard", "line": "DLG_GUARD_BRIBED",
      "set": { "gate_open": true, "gold": "gold - 50" },
      "next": "end"
    },
    "end": { "end": true }
  }
}
```

Godot 4.7 GDScript 계열 러너 (agas dialogue-systems):

```gdscript
# The runner holds the current node and a variable store; the UI calls advance().
func present(node):
    if node.has("line"):
        ui.show_line(node.speaker, localize(node.line))
    if node.has("choices"):
        var shown = node.choices.filter(func(c): return eval_cond(c.get("if", "")))
        ui.show_choices(shown)            # only choices whose condition passes

func choose(choice):                       # called when the player clicks a choice
    apply_set(choice.get("set", {}))       # write variables
    goto(choice.to)

func goto(id):
    current = graph.nodes[id]
    apply_set(current.get("set", {}))
    if current.get("end", false): ui.close(); return
    present(current)
    if current.has("next") and not current.has("choices"):
        goto(current.next)                 # auto-advance linear nodes
```

Ink (agas dialogue-systems):

```ink
// Ink: '*' = once-only choice, '+' = sticky. [bracketed] text shows only in the
// choice, not the printed result. '->' diverts; '-> END' stops the flow.
VAR gold = 60

=== guard_intro ===
The guard blocks the gate.
* {gold >= 50} [Offer 50 gold]   "Here, take it."
    ~ gold = gold - 50
    The guard pockets it and steps aside. -> END
* [Leave]   You turn back. -> END
```

Yarn Spinner 2.x (agas dialogue-systems):

```yarn
title: GuardIntro
---
<<declare $gold = 60>>
Guard: You can't pass.
-> Offer 50 gold <<if $gold >= 50>>
    <<set $gold = $gold - 50>>
    Guard: ...fine. Go on through.
    <<set $gate_open to true>>
-> Leave
    Guard: Good choice.
===
```

함정 여섯: 줄 ID 대신 표시 문자열 하드코딩, 단순 분기 트리에 스크립트 언어 발명("JSON 그래프와 50줄 러너가 유지해야 할 파서보다 낫다"), UI에 묶인 변수, 도달 불가·막다른 노드(`next`, 선택지, 종료가 없는 노드는 조용히 멈춘다), 다시 방문 가능한 대사 노드에서 상태 변경(이중 적용, 전이에서 `set`을 적용하거나 seen 플래그로 막기), Ink의 `*`(1회)와 `+`(고정)를 실수로 섞기 (출처: agas dialogue-systems). 선택은 대화, 퀘스트 플래그, 장면 전환, 저장·로드를 거쳐 추적하고 어느 분기를 실행했는지 기록한다 (출처: game-x game-system-checks, https://github.com/kalelooz/game-x).

### 2.6 지식 진행과 미스터리 단서 설계

미스터리·탐험 서사는 2.2의 분기 비용 없이 진행을 만든다. 플레이어가 모으는 것은 아이템이 아니라 답이고, 실패한 시도도 "여기엔 답이 없다"는 지식이 남는다. Outer Wilds는 22분 루프를 진행 손실이 아니라 기억을 쌓는 구조로 썼다 (사례: references/goat-hard-cases.md 4절, 루프 연결: references/loops-progression-economy.md 13절).

단서를 배치하는 절차:

1. 결론을 먼저 적는다. 플레이어가 알아야 할 사실 하나.
2. 그 사실을 가리키는 증거를 두 곳 이상에 둔다. 한 증거는 발견, 다른 증거는 확인.
3. 증거가 있는 장소 사이에 이동 경로를 만든다. 답이 있는 곳으로 가는 동기에 장면을 넣는다.
4. 증거 하나는 다른 사실의 단서이기도 하게 겹친다. 같은 장소에서 답이 두 개 나오면 탐험이 풍요로워진다.

정답 인정 주기는 추론의 질을 정한다. Obra Dinn은 남은 운명 중 3건을 확신으로 채운 뒤에야 확정되므로 모르는 것을 모른 채 두고 돌아올 수 있다. 한 번에 전부 확인하는 구조에서는 찍어맞히기가 이긴다 (사례: references/goat-hard-cases.md 7절).

설계 점검: 단서를 읽은 플레이어와 안 읽은 플레이어가 갈리는 행동이 정확히 한 곳인가. 갈리는 지점이 두 곳이면 단서가 아니라 우회로다.

## 3. 절차적 생성

### 3.1 Spelunky 알고리즘

레벨은 방 16개의 4 x 4 격자, 방 하나는 10 x 8 = 80타일이며 문자열 템플릿으로 정의한다. 방 유형: 0(해답 경로 밖), 1(좌우 출구), 2(좌, 우, 아래), 3(좌, 우, 위). 절차: 1. 맨 윗줄 어딘가에 시작 방. 2. 좌, 우, 아래로 걸으며 맨 아랫줄까지 방을 놓아 보장된 해답 경로를 만든다. 3. 나머지 칸을 0형으로 채운다. 4. 타일 세트당 약 50개의 수작업 템플릿에 지형, 적, 아이템의 확률 배치를 더한다 (출처: PCG Wiki, https://procedural-content-generation.fandom.com/wiki/Spelunky). 옮길 원리: 보장(연결성, 풀이 가능성)을 먼저 생성하고 장식한다. 생성해 놓고 풀리기를 바라지 않는다.

### 3.2 Berlin Interpretation

2008년 베를린 국제 로그라이크 개발 회의의 산물로, 필요충분조건이 아닌 가족 유사성 체계이며 개발자를 제약하려는 목적이 아니라고 스스로 밝힌다. 고가치 요인 아홉: 무작위 환경 생성, 퍼마데스, 턴제, 격자 세계, 비모달, 복잡성(같은 문제의 복수 해법), 자원 관리, 핵 앤 슬래시, 탐험과 발견. 저가치 요인 여섯에는 ASCII 표시, 던전, 단일 플레이어 캐릭터 등이 있다 (출처: RogueBasin, https://www.roguebasin.com/index.php/Berlin_Interpretation; Cartlidge, https://gamestudies.org/2403/articles/cartlidge). 가장 강한 비판은 재료 목록 정의가 케이크를 밀가루, 버터, 달걀, 설탕으로 환원하는 것과 같다는 것이다 (출처: Cartlidge). 장르 규칙은 references/genre-lenses.md G1 참조.

### 3.3 시드와 결정론

시드 하나가 같은 세계를 재현해야 버그가 반복되고 시드를 공유할 수 있다. 시드 RNG 인스턴스 하나를 만들어 모든 선택 함수에 넘기고 전역 random을 쓰지 않는다. 생성은 렌더링과 분리된 평범한 격자·배열에 먼저 채운다. 시드를 고정한 채 파라미터를 하나씩 바꾸고, 그다음 시드를 훑어 한 장의 행운 맵이 아니라 분포를 본다 (출처: agas procedural-gen).

엔진 중립 Python (agas procedural-gen):

```python
import random
rng = random.Random(seed)        # a dedicated instance, NOT the global random.*
room_count = rng.randint(5, 12)  # same seed -> same sequence, every run
# RIGHT: thread `rng` through every function that makes a choice.
# WRONG: calling random.randint(...) (global state), order-dependent, unseedable.
```

엔진 대응: Godot `var rng = RandomNumberGenerator.new(); rng.seed = s`, Unity `var rng = new System.Random(seed)` 또는 `UnityEngine.Random.InitState`. 시드는 세이브에 저장해 세계를 재생성할 수 있게 한다 (출처: agas procedural-gen). 고도와 습도 노이즈는 다른 시드로 둬 생물군 경계가 띠로 정렬되지 않게 한다. 옥타브를 더하면 진폭 합으로 나눠 0..1로 되돌린다. 방 배치 루프는 시도 횟수에 상한을 둔다. 시각, 물리, 해시 무작위화 같은 비결정 입력이 생성에 새면 재현성이 깨진다 (출처: agas procedural-gen).

### 3.4 생성 검증

- 스폰에서 flood fill해 도달 불가 영역을 버리거나 다시 잇는다. 스폰이 안전한지, 출구 경로가 있는지 본다 (출처: agas procedural-gen).
- 알려진 시드를 재생해 필수 도달성과 제약을 확인하고 실패한 시드는 보존한다. 의도한 변이는 지키고, 작은 표본으로 "모든 시드가 된다"고 주장하지 않는다 (출처: game-x game-system-checks).
- 가중 루트 테이블은 가중치의 상대값으로 굴린다. 가중치 합이 100일 필요는 없다. 연속 불운은 pity나 가방 방식으로 막는다 (출처: agas procedural-gen). 유료 뽑기라면 references/ethics-monetization-and-regulation.md의 고지 의무가 붙는다.

## 4. 설계를 제약하는 시스템

### 4.1 카메라

카메라가 무엇을 섬기는지 먼저 정한다. 플랫포머는 점프 방향을 앞서 보고 위험을 보여준다. 탑다운은 데드존으로 중앙을 잡는다. 3인칭은 충돌을 가진 궤도 카메라, 1인칭은 시선만 다룬다. 따라가기는 부드럽고 프레임레이트 독립적이어야 하며, 데드존과 이동 방향 앞보기, 레벨 경계 클램프를 두고, 목표가 움직인 뒤(late/post 단계) 갱신한다 (출처: agas camera-systems).

Godot 4.7 GDScript (agas camera-systems, `rate`는 약 5에서 12):

```gdscript
# RIGHT: exponential smoothing, same feel at any FPS. `rate` ~ 5..12.
func _follow(dt: float) -> void:
    var t := 1.0 - exp(-rate * dt)               # converges correctly regardless of dt
    global_position = global_position.lerp(target.global_position, t)
# WRONG: global_position = global_position.lerp(target.global_position, 0.1)
#        → faster smoothing at higher FPS; different feel on every machine.
# Unity 6.3 LTS: Vector3.SmoothDamp(transform.position, target.position, ref vel, smoothTime) in
# LateUpdate gives the same spring behavior with built-in frame-rate correction.
```

설계 제약: 데드존 예시 `Vector2(48, 32)`px. Godot 3D 궤도는 SpringArm3D로 벽 충돌 시 당겨 들이고 pitch를 `-1.2`에서 `0.4`라디안으로 클램프한다. Unity 6.3 LTS는 Cinemachine 3 `CinemachineCamera`(namespace `Unity.Cinemachine`)에 Orbital Follow와 Cinemachine Deoccluder를 붙인다. 함정: 클램프 없는 pitch는 머리 위로 뒤집히므로 약 ±80도로 제한, 경계 클램프는 뷰포트 반 크기를 반영해 중심이 아니라 화면이 레벨 안에 머물게, 순간이동과 리스폰은 의도적 컷과 스무딩 초기화, 흔들림은 추적 목표가 아니라 가산 오프셋에 (출처: agas camera-systems). 흔들림 크기는 trauma^2 모델로 정한다 (references/ux-and-game-feel.md 참조). 레벨 설계 영향: 보스방과 좁은 복도는 카메라 충돌 반경만큼 여유를 두고, 2D 레벨의 수직 도약 구간은 카메라 앞보기 거리 안에 착지점이 보이게 만든다.

### 4.2 저장

저장할 것은 엔진 객체나 씬 노드가 아니라 데이터다: hp, 위치, 시드, 해금 플래그. `version` 정수는 패치할 게임에서 가장 중요한 필드다. 형식은 JSON으로 시작한다. 로드는 방어적으로: 버전을 읽고, 순서대로 마이그레이션하고, 검증하고, 인스턴스화하며 마지막 정상 세이브를 백업으로 둔다. 자동 저장은 안전한 경계에서, 제한을 걸어, 별도 슬롯에 한다. 검증은 저장, 완전 종료, 재실행, 로드와 이전 판 세이브 로드다 (출처: agas save-systems).

Godot 4.7 GDScript (agas save-systems):

```gdscript
# RIGHT: write to a temp file, then atomically rename over the target.
func save_atomic(path: String, data: Dictionary) -> void:
    var tmp := path + ".tmp"
    var f := FileAccess.open(tmp, FileAccess.WRITE)
    f.store_string(JSON.stringify(data))
    f.flush()                                    # ensure bytes hit disk
    f.close()
    DirAccess.rename_absolute(tmp, path)         # replaces the target; atomic on POSIX
# WRONG: opening `path` directly and writing in place: a crash mid-write leaves a
# truncated, unloadable save and destroys the player's progress.
```

같은 볼륨에서 이름 바꾸기 덮어쓰기는 POSIX에서 원자적이지만 Windows에서는 보장되지 않는다. 이름 바꾸기 전에 이전 파일을 `path + ".bak"`으로 남기고, 실제 복구를 보장하는 것은 그 백업이다 (출처: agas save-systems).

엔진 중립 Python (agas save-systems):

```python
SAVE_VERSION = 3

def load_save(raw_bytes):
    data = parse(raw_bytes)                  # JSON/binary -> dict
    v = data.get("version", 0)
    if v > SAVE_VERSION:
        raise NewerSaveError(v)              # save is from a newer build; refuse
    while v < SAVE_VERSION:                   # apply migrations in order, v -> v+1
        data = MIGRATIONS[v](data)
        v += 1
        data["version"] = v
    validate(data)                            # check required keys / ranges
    return data

# Each migration is a pure function from one version's shape to the next.
def migrate_1_to_2(d):
    d["flags"] = {k: True for k in d.pop("completed_quests", [])}  # list -> set-map
    return d
MIGRATIONS = {1: migrate_1_to_2, 2: migrate_2_to_3}
```

자동 저장은 최대 1분에 한 번(쿨다운 60초), 체크포인트와 레벨 전환에서는 즉시, 전투 중에는 하지 않으며 수동 슬롯을 덮지 않는 별도 파일에 쓴다. 함정 일곱: 엔진 객체·노드 경로 직렬화, 버전 필드 없음, 제자리 쓰기, 파일 맹신(잘리거나 수정되거나 클라우드에서 낡은 판이 동기화됨), 부동소수와 로케일(쉼표 소수점, 로케일 불변 직렬화기 사용), 수동 저장을 덮거나 행동 중에 터지는 자동 저장, 멀티플레이에서 비밀 저장이나 클라이언트 세이브 신뢰 (출처: agas save-systems). 장르 제약: 비주얼 노벨은 어디서나 저장, 로그라이크는 RUN과 PROFILE 분리, RPG는 퀘스트 상태 저장 (references/genre-lenses.md 참조). 호환성 검사는 지원하는 옛 세이브 로드, 일회용 픽스처에서 쓰기 중단, 손상 데이터 투입이다 (출처: game-x game-system-checks).

### 4.3 오디오 설계 훅

소리를 개별 볼륨이 아니라 버스로 묶는다. 전형적 트리는 `Master <- {Music, SFX, Ambience, UI, Voice}`. 데시벨로 작업하고 Master 피크를 0 dBFS 아래로 둔다. 평균 라우드니스는 홈 콘솔 -24 LUFS(±2), 휴대 기기 -18 LUFS(±2)를 목표로 한다 (출처: Sony ASWG-R001, http://gameaudiopodcast.com/ASWG-R001.pdf). 경쟁하는 소리는 사이드체인 컴프레서로 덕킹한다: Voice 버스 기준 임계 약 -30 dB, 비율 약 8:1, 어택 약 10ms, 릴리스 약 300에서 500ms. 반복 효과음은 샘플 풀 순환과 약 ±6% 피치 흔들림으로 변주한다. 적응형 음악은 수직 레이어링과 수평 재배열로 만든다 (출처: agas audio-design).

Godot 4.7 GDScript (agas audio-design):

```gdscript
# Route sounds to named buses; control GROUPS, not individual clips.
sfx_player.bus = "SFX"
music_player.bus = "Music"

# Map a 0..1 settings slider to decibels (linear_to_db), the perceptual unit.
func set_bus_volume(bus_name: String, slider01: float) -> void:
    var idx := AudioServer.get_bus_index(bus_name)
    var db := linear_to_db(clamp(slider01, 0.0001, 1.0))   # 0 -> silence, 1 -> 0 dB
    AudioServer.set_bus_volume_db(idx, db)
# RIGHT: slider -> dB via linear_to_db. WRONG: assigning slider01 straight as dB
# (a "0.5" would be only +0.5 dB, almost no change, and 0 would be 0 dB, full).
```

설계 훅: 레벨 BEATS의 intensity 열(1.6)로 음악 레이어를 구동한다. 박자 동기 이벤트는 프레임 시간이 아니라 오디오 재생 위치로 계산하고 다음 박 경계로 양자화하며 출력 지연을 반영한다 (출처: agas audio-design). 화면을 보지 않는 자동 전투나 주변 시야 신호에는 소리를 상태 전달의 중복 채널로 쓴다. 함정: 슬라이더 값을 dB로 사용, 클립별 볼륨, Master 클리핑(리미터는 안전망이지 믹서가 아님), 펌핑하는 덕킹(릴리스를 늘리고 비율을 낮춤), 게임 전체에 음악 한 곡 반복, 해제되지 않는 원샷 플레이어 (출처: agas audio-design). 자막과 음량 분리 설정은 references/accessibility.md 참조.

### 4.4 게임 AI 기초: FSM, behavior tree, utility AI

NPC는 분리된 세 층으로 만든다. 결정(무엇을 할지), 조향(어떻게 움직일지), 경로(맵을 어떻게 돌아갈지). 결정 층은 목표 위치나 행동 같은 의도만 내고, 경로 탐색이 웨이포인트를, 조향이 그 추종을 맡는다 (출처: agas game-ai).

| 모델 | 언제 | 근거 |
|-|-|-|
| FSM | 전이가 뻔한 상태 2에서 5개 | 한 상태가 한 행동을 소유해 읽기 쉽다 |
| Behavior tree | 우선순위, 중단, 재사용이 필요한 많은 반응형 행동 | 구조화된 우선순위 논리를 매 틱 평가 |
| Utility AI | 대상 선택, 욕구, 아이템 선택처럼 "각 선택지를 지금 얼마나 원하는가" | 정규화 곡선으로 모든 행동을 점수화 |
| 하이브리드 | 구조와 등급형 절충이 모두 필요 | BT 잎이 "어떤 공격, 어떤 대상"을 utility 평가기에 위임 |

(출처: agas game-ai; agas ai-behavior-trees-utility-ai)

Godot 4.7 GDScript (agas game-ai):

```gdscript
# A node's tick() returns SUCCESS, FAILURE, or RUNNING (still working this frame).
enum Status { SUCCESS, FAILURE, RUNNING }

# Sequence: run children in order; stop at the first non-SUCCESS (logical AND).
func sequence_tick(children, agent, dt) -> int:
    for child in children:
        var s = child.tick(agent, dt)
        if s != Status.SUCCESS:
            return s                 # FAILURE or RUNNING short-circuits the sequence
    return Status.SUCCESS

# Selector: try children until one succeeds or is RUNNING (logical OR / fallback).
func selector_tick(children, agent, dt) -> int:
    for child in children:
        var s = child.tick(agent, dt)
        if s != Status.FAILURE:
            return s                 # SUCCESS or RUNNING stops the search
    return Status.FAILURE
```

C# 엔진 중립 (agas ai-behavior-trees-utility-ai):

```csharp
// A consideration maps one raw fact to 0..1 through a response curve.
float Score(Blackboard bb)
{
    float distance01 = Curves.InverseLerp01(bb.Get<float>("distToPlayer"), 20f, 2f); // near = 1
    float health01   = Curves.Sigmoid(bb.Get<float>("health01"), k: 8f, mid: 0.4f);  // hurt = low
    // Compensation offsets the shrinkage of many factors; a single 0 still vetoes.
    return Curves.CompensatedProduct(new[] { distance01, health01 });
}
```

규칙: Blackboard(에이전트별 타입 키-값 저장소)를 먼저 설계해 노드끼리 참조하지 않게 한다. 조건 잎은 즉시 Success나 Failure, 행동 잎은 끝날 때까지 Running. 모든 고려 요소는 0..1을 낸다. 동점 근처 진동은 현재 행동에 작은 가산점을 주는 hysteresis로 막는다. 트리는 스폰 때 한 번 만들고 틱마다 할당하지 않는다. 틱은 렌더보다 느린 결정 단계마다 돈다. 경로는 매 프레임이 아니라 타이머나 목표가 타일을 옮길 때 재계산하고, A* 휴리스틱은 과대평가하지 않는다(4방향 Manhattan, 8방향 octile). 끼임 감지에 시간 제한을 둬 재경로나 상태 전환을 강제한다 (출처: agas ai-behavior-trees-utility-ai; agas game-ai). 설계 영향: 조율 중 활성 경로와 행동별 점수를 화면에 그려 플레이테스트 관찰자가 AI의 선택을 읽게 한다. 플레이어가 적의 의도를 읽을 수 있어야 1.7의 "실패 원인이 읽힌다"가 성립한다.

이 세 층 위에 LLM을 얹을지 판단하는 문제(자율성 스펙트럼, 비용·지연 예산, 출력 검증, 아동 대상 검증)는 references/ai-npcs.md에서 다룬다. InZOI Smart Zoi, PUBG Ally처럼 이미 출시된 LLM NPC의 사례도 거기 있다.

### 4.5 입력 시스템

게임플레이를 원시 키에 묶지 않는다. 물리 입력을 이름 붙은 행동에 매핑하고 게임플레이는 행동을 읽는다. 이 간접층 하나로 재매핑, 다중 기기, 접근성이 거의 공짜로 따라온다 (출처: agas input-systems).

Godot 4.7 GDScript (agas input-systems):

```gdscript
# Gameplay reads ACTIONS. The mapping from key/button to action lives in data.
# Discrete (edge): fire once on the press frame.
if Input.is_action_just_pressed("jump"):
    try_jump()
# Continuous (held): read every frame as an axis.
var move := Input.get_axis("move_left", "move_right")   # -1..1
player.velocity.x = move * RUN_SPEED
# RIGHT: name actions ("jump"); rebinding/devices just change the binding data.
# WRONG: `if Input.is_key_pressed(KEY_SPACE)`: unrebindable, keyboard-only,
# and `is_key_pressed` is a held check that would re-fire jump every frame.
```

Godot 4.7 GDScript (agas input-systems):

```gdscript
# Capture the next physical input, reject duplicates, then persist.
func rebind(action: String, event: InputEvent) -> bool:
    for other in actions:                        # conflict check across actions
        if other != action and binding_of(other) == event:
            return false                         # already used -> let UI warn/swap
    set_binding(action, event)                   # engine: erase old + add new event
    save_bindings()                              # persist (see save-systems)
    return true
# Always provide "reset to defaults", and never let the player unbind a key they
# need to reach the menu without an alternative.
```

설계를 제약하는 수치와 규칙:
- 버퍼 창은 약 100에서 150ms(60Hz 6에서 9프레임), 코요테는 약 80에서 120ms. 프레임이 아니라 초로 표현하고, 발동하면 소비해 한 번 누름이 한 행동이 되게 한다 (출처: agas input-systems). 장르별 채택값은 references/genre-lenses.md G3.
- 스틱은 축별이 아니라 벡터 길이 기준 방사형 데드존(예시 0.2)으로 대각선이 축에 달라붙지 않게 한다 (출처: agas input-systems).
- 실시간 조작의 지각 한계는 100ms 미만 보정 주기다 (출처: Swink, http://mycours.es/gamedesign2014/files/2014/10/Game-Feel-Steve-Swink-chapter-1.pdf). 인위적 입력 지연을 두지 않는다.
- 활성 기기는 마지막으로 입력을 보낸 기기이며 화면 프롬프트를 즉시 바꾼다. Valve는 Steam Deck에서 비활성 입력의 마우스·키보드 글리프 표시를 금지한다 (출처: Steamworks, https://partner.steamgames.com/doc/steamdeck/compat). 패드 배치는 제조사마다 다르므로 South, East, West, North 추상 글리프에 매핑하고 재시작 없이 핫스왑을 지원한다 (출처: agas input-systems).
- 모든 행동을 모든 기기에서 재매핑, 충돌 감지, 기본값 복원. 누르고 있기 대신 토글 옵션, 필수 행동에 동시 입력 요구 금지, 감도·데드존 조절, X와 Y 독립 반전, 가능한 곳의 타이밍 창 확장 (출처: agas input-systems; Game Accessibility Guidelines, https://gameaccessibilityguidelines.com/full-list/).
- 터치 컨트롤도 같은 행동 층을 거친다. 가상 스틱은 엄지가 닿은 곳을 원점으로 삼고 정밀한 멀티터치 조합을 피한다 (출처: agas input-systems).
- 누름은 이벤트나 프레임마다 래치하는 just-pressed 플래그로 받아 물리 틱 사이 입력을 잃지 않게 하고, 바인딩은 첫 게임플레이 프레임 전에 로드한다 (출처: agas input-systems).

레벨 설계 영향: 퀵타임 프롬프트와 튜토리얼 문구는 키 이름이 아니라 행동에 바인딩된 글리프로 렌더링해야 재매핑 뒤에도 틀리지 않는다. 동시 입력을 전제로 한 퍼즐이나 보스 패턴은 대체 입력이 없으면 설계 결함이다.

### 4.6 멀티플레이 공정성과 매치메이킹

| 체계 | 연도 | 핵심 성질 |
|-|-|-|
| Elo | 1950년대 | 고정 실력 레이팅, 승률은 레이팅 차이의 함수, 최초의 확률적 실력 모델 |
| Glicko | 1995 (Glickman) | 신뢰도 매개변수 RD 추가, 변화폭이 신뢰도에 따라 달라짐 |
| TrueSkill | 2007 (Microsoft Research) | 베이지안, 2인 초과와 다팀 지원, 기간 단위가 아니라 매 게임 갱신 |

(출처: Wikipedia TrueSkill, https://en.wikipedia.org/wiki/TrueSkill)

설계 고려:
- 공정(같은 승률)과 즐거움은 같은 목표가 아니다. 완벽하게 공정한 매치는 동전 던지기이고 자동으로 만족스럽지 않다.
- 대기 시간, 파티 크기, 역할 선호, 연결 품질이 레이팅 정밀도와 교환된다. 매치메이커는 정렬 함수가 아니라 다목표 최적화기다.
- 불확실성 큰 신규 계정을 안정된 레이팅과 붙이는 것이 체감 불공정의 가장 흔한 원인이다. Glicko의 RD와 TrueSkill의 분산이 존재하는 이유다.
- 대칭 경쟁 모드에 유료 우위를 두지 않는다 (출처: Defining F2P ethics, https://www.gamedeveloper.com/blogs/defining-free-to-play-ethics).
- 로컬 협동은 참여, 연결 끊김, 재접속, 메뉴 열기에서 플레이어와 컨트롤러 소유권, 포커스를 검증한다. 로컬 플레이만으로는 네트워크 백엔드의 증거가 되지 않는다 (출처: game-x game-system-checks).
- 한국 PC방 세션은 인접 좌석 파티 형성과 시간제 과금 때문에 매치 단위 세션 길이와 빠른 파티 구성이 유리하다 (출처: 82crafted, https://82crafted.com/tech/korean-pc-bang-explained).

## 체크리스트

- [ ] 플레이어 지표(점프 높이·거리, 속도)가 상수로 고정돼 있고 모든 필수 점프가 SAFE_GAP 이내인가
- [ ] 레벨이 게이팅 그래프 데이터로 표현되고, 획득 순서 flood fill 시험이 임계 경로의 소프트락 부재를 증명하는가
- [ ] 새 기교가 치명적 시험 전에 안전하게 소개되고 네 박자 뒤 재료로만 재등장하는가
- [ ] 페이싱 데이터의 intensity가 톱니 모양이고 각 주요 급등 직전에 휴식 박자가 있는가
- [ ] 모든 이동 공간에 weenie나 랜드마크가 있고 길 잃음 문제를 벽이 아니라 유도로 고쳤는가
- [ ] 무텍스처 블록아웃 상태에서 플레이테스트를 거쳤고 설계 논쟁을 시험 결과로 판정했는가
- [ ] 분기 구조(트리, 허브 앤 스포크, 폴드백)가 명시되고 분기 수 x 출시 언어 수로 예산을 잡았는가
- [ ] 모든 선택이 즉각적 보상이나 지연된 영향을 낳고 곧바로 합류하는 빈 분기가 없는가
- [ ] 대화 문자열이 줄 ID로 현지화되고 도달 불가·막다른 노드 검사가 있는가
- [ ] 재방문 가능한 노드의 상태 변경이 전이 시점에 적용되거나 seen 플래그로 막혀 있는가
- [ ] 생성 코드가 시드 RNG 인스턴스 하나만 쓰고 시드가 세이브에 저장되는가
- [ ] 생성 결과마다 도달성 검증이 돌고 실패 시드가 보존되는가
- [ ] 카메라 스무딩이 `1 - exp(-rate * dt)` 또는 SmoothDamp이고 pitch와 경계가 클램프되며 흔들림이 가산 오프셋인가
- [ ] 세이브에 `version` 필드, 원자적 쓰기, `.bak` 백업, 순차 마이그레이션, 이전 판 세이브 로드 시험이 있는가
- [ ] 자동 저장이 별도 파일에, 최소 60초 간격 제한과 안전 경계에서만 실행되는가
- [ ] 오디오가 버스로 묶이고 볼륨 슬라이더가 `linear_to_db` 같은 dB 변환을 거치며 음성 재생 시 음악이 덕킹되는가
- [ ] AI 결정 모델(FSM, BT, utility, 하이브리드)의 선택 근거가 기록되고 Running 행동이 매 틱 재시작되지 않는가
- [ ] 게임플레이 코드가 원시 키가 아닌 행동을 읽고, 재매핑·충돌 감지·기본값 복원·기기별 글리프 전환이 있는가
- [ ] 매치메이킹이 신규 계정 불확실성을 반영하고 대칭 경쟁 모드에 유료 우위가 없는가

## 출처

- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://github.com/kalelooz/game-x
- https://www.gamedeveloper.com/design/the-secret-to-i-mario-i-level-design
- https://www.engadget.com/2015-03-17-super-mario-3d-world-design/
- https://www.theoryoffun.com/press.shtml
- https://www.gamedevs.org/uploads/valve-design-process-for-creating-half-life2.ppt
- https://www.gamedeveloper.com/design/the-cabal-valve-s-design-process-for-creating-i-half-life-i-
- https://en.wikipedia.org/wiki/Weenie_(design)
- https://book.leveldesignbook.com/studies/irl/disneyland
- https://www.gamedeveloper.com/design/formal-abstract-design-tools
- https://game-studies.fandom.com/wiki/Interest_Curve
- https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell
- https://www.engadget.com/2011-07-14-half-minute-halo-an-interview-with-jaime-griesemer/
- https://game-ace.com/blog/engineering-of-tower-defense-games/
- https://jesperjuul.net/text/openandtheclosed.html
- https://vndev.wiki/Branching
- https://en.wikipedia.org/wiki/Ludonarrative_dissonance
- https://procedural-content-generation.fandom.com/wiki/Spelunky
- https://www.roguebasin.com/index.php/Berlin_Interpretation
- https://gamestudies.org/2403/articles/cartlidge
- http://mycours.es/gamedesign2014/files/2014/10/Game-Feel-Steve-Swink-chapter-1.pdf
- https://partner.steamgames.com/doc/steamdeck/compat
- https://gameaccessibilityguidelines.com/full-list/
- https://en.wikipedia.org/wiki/TrueSkill
- https://www.gamedeveloper.com/blogs/defining-free-to-play-ethics
- https://82crafted.com/tech/korean-pc-bang-explained
- http://gameaudiopodcast.com/ASWG-R001.pdf
