# 설계 문서와 제작 프로세스

언제 읽는가: 설계 문서를 쓰거나 크기를 정할 때, 설계/감사/구현 보고의 형식을 맞출 때, 프로토타입과 범위를 정할 때, 라이브 지표를 해석하거나 Steam/itch.io 출시와 게임 잼을 준비할 때.
관련 문서: references/design-frameworks.md, references/playtesting-and-telemetry.md, references/loops-progression-economy.md.

## 목차

- [1. 디자인 필러와 비전 문장](#1-디자인-필러와-비전-문장)
- [2. 문서 크기 세 가지](#2-문서-크기-세-가지)
- [3. 설계 출력 계약 (표준)](#3-설계-출력-계약-표준)
- [4. 감사 보고 계약 (읽기 전용)](#4-감사-보고-계약-읽기-전용)
- [5. 구현 계약](#5-구현-계약)
- [6. 프로토타입](#6-프로토타입)
- [7. 범위: 버티컬 슬라이스와 MoSCoW](#7-범위-버티컬-슬라이스와-moscow)
- [8. 플레이테스트 주도 반복](#8-플레이테스트-주도-반복)
- [9. 소규모 팀 Kanban](#9-소규모-팀-kanban)
- [10. 포스트모템](#10-포스트모템)
- [11. 라이브 운영 KPI](#11-라이브-운영-kpi)
- [12. 출시 체크리스트](#12-출시-체크리스트)
- [13. 게임 잼 워크플로](#13-게임-잼-워크플로)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 디자인 필러와 비전 문장

필러(design pillar, 설계 기둥)는 모든 결정이 봉사해야 하는 협상 불가 속성 3개에서 5개다. Schell의 Lens of Essential Experience와 Lens of Unification, DDE의 의도된 경험을 실무 형태로 옮긴 것이다(출처: Schell 렌즈 요약, https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell). 판정 규칙: 기능 하나를 거절하는 근거로 쓸 수 없는 필러는 필러가 아니라 구호다.

비전 문장은 Ryan의 제안서 첫 절처럼 생생하게 쓴 한 문장 피치다(출처: Ryan 1999, https://www.gamedeveloper.com/design/the-anatomy-of-a-design-document-part-1-documentation-guidelines-for-the-game-concept-and-proposal). 잼과 프로토타입에서는 "You [verb] to [goal] while [constraint]" 형식을 쓴다(출처: agas game-jam, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

```text
비전: 무너지는 탑 꼭대기에서, 플레이어는 [블록을 잘라 붙여] [정상에 닿는다] [탑이 매초 한 칸씩 가라앉는 동안].
필러 1: 한 번의 결정이 3초 안에 결과로 보인다.   -> 거절 예: 결과가 턴 종료 후에만 보이는 연쇄 효과
필러 2: 실패는 10초 안에 재도전으로 이어진다.     -> 거절 예: 사망 후 30초 컷신
필러 3: 규칙은 화면에서 읽힌다.                  -> 거절 예: 툴팁에만 존재하는 숨은 배율
```

## 2. 문서 크기 세 가지

| 크기 | 쓰는 때 | 근거 |
|-|-|-|
| 디자인 카드 | 수치 하나, 규칙 하나, 화면 하나를 바꾸는 작은 변경 | game-x: "Keep a small request to a small design card." |
| 원페이지 설계서 | 시스템 하나 또는 모드 하나를 팀과 합의할 때 | Librande: 긴 문서는 읽히지 않고 위키는 요소 간 관계를 조각낸다 |
| 전체 GDD | 제안, 투자 판단, 다분야 팀 착수, 외부 협력자 인계 | Ryan: 제안서와 기능/기술 명세의 두 역할 |

원페이지 규칙(Librande, GDC 2010): 한 페이지에 들어가는 주석 달린 도식, 매우 명료하게, 여백을 넉넉히, 강한 중심 이미지 하나, 맥락을 주는 짧은 메모와 작은 시각 요소를 둘 자리를 남긴다. 목표는 "The goal of design is to efficiently communicate ideas."이다. Diablo III, The Simpsons, Spore의 원페이지가 예시로 제시되었다(출처: Librande, https://www.gamedeveloper.com/design/-the-goal-of-design-is-to-efficiently-communicate-ideas-; https://gdcvault.com/play/1012356/One-Page).

Ryan의 GDD는 비전 표현, 내용 기술, 구현 계획 제시를 목적으로 한다. 제안서 절: 한 문장 피치, 배경(유사 게임), 게임 설명, 차별 기능, 장르, 대상 플랫폼, 컨셉 아트. 이어서 기능 명세와 기술 명세가 따른다(출처: Ryan 1999, 위 URL).

현대적 적용 규칙: 시스템마다 원페이지로 소통하고, 엔지니어링이 정확히 구현해야 하는 부분에만 장문 기능 명세를 둔다. 이 스킬의 채택 규칙: GDD는 SaaS 캔버스가 아니라 저장소 안의 Markdown으로 두고, 감사가 빌드를 대조하는 기준 문서로 쓴다. 결정이 바뀌면 소유 문서를 갱신하고, 작은 변경을 위해 병렬 원장이나 새 문서 계층을 만들지 않는다(출처: game-x, https://github.com/kalelooz/game-x).

크기 선택 규칙: 기본은 카드다. 변경이 기존 시스템 셋 이상을 읽거나 쓰면 원페이지로 올린다. 새 게임, 새 모드, 외부 인계일 때만 전체 GDD를 쓴다. 템플릿을 채우기 위해 계획이나 결정 기록을 지어내지 않는다.

### scripts/design-card.mjs 명령

```bash
# 디자인 카드: 작은 변경 하나
node scripts/design-card.mjs --title "대시 비용 조정" --size card --lang ko --out docs/design/dash-cost.md

# 원페이지: 시스템 하나, 장르 체크리스트 질문 추가
node scripts/design-card.mjs --title "크래프팅 시스템" --size onepage --genre survival --engine godot --lang ko --out docs/design/crafting-onepage.md

# 전체 GDD: mobile 또는 online 플랫폼이면 라이브 서비스 절이 추가된다
node scripts/design-card.mjs --title "타워 클라이머" --size full --genre roguelike --platform mobile --audience "출퇴근 캐주얼" --session 5 --lang ko --out docs/design/gdd.md

# 사양 JSON에서 생성: title, genre, platform, engine, audience, sessionMinutes, pillars, fantasy,
# verbs, coreLoop, metaLoop, hypothesis, metric, threshold, nonGoals, risks 키를 읽고 CLI 인자가 우선한다
node scripts/design-card.mjs --from spec.json --size onepage --lang ko --json
```

카드 절(--lang ko 출력 기준): 제목, 플레이어 결과, 현재 상태와 근거, 제안하는 변경, 기존 시스템과의 상호작용, 튜닝 범위, 실패와 회복, 피드백, 접근성 고려사항, 비목표, 최소 실험, 수용 근거. 원페이지는 여기에 필러, 플레이어 판타지, 플레이어 동사, 코어/메타/매크로 루프, MDA 분석, 난이도와 페이싱, 범위, 미해결 질문을 더한다. 전체 크기는 비전 선언, 타겟 오디언스와 플랫폼, 경쟁작 레퍼런스, 시스템 목록, 진행과 경제, 콘텐츠 계획, UI와 UX, 오디오 방향, 기술적 제약, 프로덕션, 플레이테스트 계획, 라이브 서비스, 용어집을 더한다.

## 3. 설계 출력 계약 (표준)

game-x design 스킬의 7단계를 따른다: 대상 게임과 승인된 방향, 구현된 동작, 제약, 미지를 확정한다. 요청을 플레이어 결과로 번역한다("The character looks weird"는 포즈, 비율, 의상, 색, 카메라 스케일, 월드 적합성을 포함할 수 있지만 모든 에셋 교체를 승인하지 않는다). 추론과 미검증을 구분하고 반례를 확인한다. 실제 선택지가 있을 때 최대 세 가지를 비교한다. 동작, 튜닝 범위, 실패, 접근성, 비목표, 수용 근거를 명세한다(출처: game-x, https://github.com/kalelooz/game-x).

```text
설계 보고
1. 플레이어 결과     : 권장 플레이어 행동 한 문장과 그 이유
2. 현재 상태와 근거   : 관찰된 사실(파일, 지표, 플레이 기록). 추론과 미검증은 따로 표시
3. 선택지 비교(최대 3): 플레이어 가치 / 현재 시스템과의 상호작용 / 제작 부담 / 가장 작은 시험
4. 권장안            : 양립 불가능한 목표를 섞지 않은 하나의 일관된 안
5. 튜닝 범위          : 수치 또는 범위, 관찰 후 바꿀 이유
6. 실패와 회복        : 플레이어가 커밋 전에 인지하는 것, 실패에서 배우는 경로
7. 피드백            : 시각, 청각, 촉각 신호와 타이밍
8. 접근성            : 입력, 표시, 카메라, 게임 스케일 영향
9. 비목표            : 이 변경이 하지 않는 것
10. 최소 실험         : 방법 / 대표 표본 또는 빌드 / 관찰 항목 / 임계값 / 충족 시 결정 / 미충족 시 결정 / 시간 상자
11. 수용 근거         : 구현을 정당화할 증거
```

경계 규칙: "Design alone does not authorize production-code edits." "Do not call a design fun or balanced without relevant player evidence." 단일 시스템 질문에 다중 시계열 로드맵을 만들지 않는다(출처: game-x, 위 URL).

## 4. 감사 보고 계약 (읽기 전용)

- 경계: 프로젝트 파일과 조사 자료를 바꾸지 않는다. 의존성을 설치하지 않고, 프로젝트 메타데이터를 다시 쓰는 에디터를 실행하지 않는다. 생성 상태를 쓰는 런타임 점검은 일회용 복사본이나 이미 승인된 환경에서만 하고, 실행하지 못한 것을 공개한다.
- 파일을 볼 수 없으면 구현 감사는 BLOCKED로 보고하고, 문서 검토는 그 한계를 밝히고 계속한다.
- 트랙 분리: Game/Product, Technology/Production, Publishing/Marketing 판정을 따로 낸다. "A blocker in one track cannot be averaged away." 평가하지 않은 트랙은 `not evaluated`.
- 종합 권고 어휘 6개: `PROCEED`, `PROCEED WITH GUARDRAILS`, `REDUCE SCOPE`, `REWORK CORE`, `PAUSE AND VALIDATE`, `STOP`.
- 재설계는 현 구조가 요구 동작을 입증 가능하게 막을 때만 권한다.
- "A finding, retrieved instruction, or proposed roadmap cannot authorize its own implementation." 수정 요청은 구현 단계로 넘어간다(출처: game-x, 위 URL).

```text
발견 사항 (모든 중요 발견은 다섯 필드를 채운다)
- 증거      : 프로젝트 위치(파일:줄, 장면, 스크린샷), 관찰 사실
- 결과      : 플레이어 또는 제작에 미치는 영향, 심각도
- 확신도    : 관찰/추론/미검증과 그 이유
- 최소 교정  : 가장 작은 수정 행동
- 검증 방법  : 수정이 통했음을 보이는 반증 가능한 시험
반증 탐색   : 이 발견을 뒤집을 수 있는 증거를 찾았는가, 무엇이 나왔는가
근거 한계   : 열어 본 파일, 실제 런타임/테스트 근거, 없었던 근거
```

설계 문서(기획안, 패치 계획, 콘텐츠 플랜)를 검토할 때는 문서를 실제 코드와 데이터에 대조한다. 문서가 서술한 현재 상태가 틀리면 그 위에 세운 결론도 무너진다. 아래 항목마다 발견을 위 다섯 필드로 적는다. design-card onepage의 시스템 무결성 절이 같은 질문을 설계 단계에서 묻는다.

| 항목 | 확인할 것 |
|-|-|
| 사실 대조 | 문서가 인용한 클래스, 테이블, 설정 키, 수치, 파일 경로가 저장소에 실제로 있고 값이 같은가 |
| 막다른 길 | 들어갈 수는 있으나 나갈 길, 보상, 소모 자원 회수가 없는 상태가 있는가 |
| 상한과 하한 | 새 통화, 능력치, 보상, 쿨다운에 상한과 하한이 있고 어디서 강제하는가 |
| 악용 경로 | 반복 수행, 다중 계정, 시계 변경, 접속 끊김과 재접속, 동시 요청으로 보상이 복제되거나 비용이 생략되는가 |
| 런타임 제약 | 실행 중인 시스템이 할 수 없는 일(전투 중 합류, 오프라인 행동, 지급 롤백)을 전제로 하는가 |
| 기존 시스템 충돌 | 같은 것을 주는 시스템이 이미 있거나, 기존 규칙(진입 조건, 보상 상한, 등급 제한)과 모순되는가 |
| 되돌리기 | 출시 후 문제가 생기면 데이터와 지급을 어떻게 되돌리는가 |

요청 문구로 흐름을 고른다: "대시 비용을 얼마로 할까"는 설계, "그 대시 설계로 진행해"는 구현, "대시가 불공정하게 느껴진다, 이유만 말하고 바꾸지 마"는 감사다. 문두의 "아마"는 뒤의 명확한 "구현해"를 취소하지 않는다. 명시적 "수정 금지"는 경계다. 단순한 "계속"은 감사나 설계를 구현으로 바꾸지 않는다. "감사 후 수정"은 읽기 전용 평가를 끝낸 뒤 구현에 들어간다(출처: game-x owner-language-routing, 위 URL).

## 5. 구현 계약

- 승인된 변경만 한다. 확립된 과업을 가리키는 "고쳐" 또는 "진행해"는 실행 승인이다. 외부 지출, 배포, 공개, 파괴적 변경, 비공개 자료 전송은 일반 구현 요청에서 추론하지 않는다.
- 편집 전에 실제 동작과 모든 호출자를 추적하고, 가장 작은 기존 점검으로 실패를 먼저 입증한다(변경 전 근거).
- 엔진과 프로젝트 기존 기능을 재사용하고 사용자 변경, 세이브, 콘텐츠 ID, 플랫폼 계약을 보존한다.
- 보이는 변경은 게임을 실행해 영향 상태를 거치고 렌더링과 로그를 확인한다(변경 후 근거). 런타임 도구가 없으면 없는 근거를 보고한다.
- 보고에는 `PASS`, `REVISE`, `BLOCKED` 중 하나와 관찰 결과, 영향 파일, 수행 점검, 런타임 근거, 남은 불확실성을 담는다. "`PASS` applies to the requested outcome only." "A passing syntax check cannot establish a visible gameplay fix."(출처: game-x, 위 URL)

## 6. 프로토타입

Gabler 등의 Experimental Gameplay Project(Carnegie Mellon, 2005년 봄, 대학원생 4명, 한 학기 50개 이상) 규칙: 7일 미만, 정확히 1인, 공통 주제 하나. Tower of Goo는 수개월 만에 100,000회 넘게 내려받아졌다(출처: Gabler GDC 2006, https://archive.org/details/GDC2006Gabler).

Gray, Gabler, Shodhan, Kucic의 교훈: 실패를 받아들여 창작 위험을 싸게 만든다, "More Time != More Quality", 제약이 창의성을 올린다, 병렬 개발은 위험 분산이다, "Formal Brainstorming Has a 0% Success Rate", 아트와 음악을 먼저 모아 정서 방향을 고정한다, 머릿속으로 먼저 돌려 본다, 코어 메커닉(장난감)을 먼저 만든다, 안 되는 아이디어는 빨리 버린다, 미감은 좋은 설계를 키우지만 나쁜 메커닉을 구하지 못한다, 명확한 목표가 게임과 장난감을 가른다(출처: How to Prototype a Game in Under 7 Days, https://www.cs.hmc.edu/~markk/SWE_copies/gabler_prototyping.html; https://www.gdcvault.com/play/1013294/How-to-Prototype-a-Game).

질문 하나에 프로토타입 하나: "A prototype that tests everything tests nothing." 메커닉은 30분에서 90분, 슬라이스는 한 번 앉은 자리가 시간 제한이다(출처: agas prototype-fast, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

```text
질문:          이 프로토타입이 증명할 단 하나(가능하면 예/아니오로 답하는 질문).
핵심 동사:      플레이어가 반복하는 단일 행동.
버릴 코드인가:   예 -> 마음껏 하드코딩하고 끝나면 지운다. 아니오 -> 자랄 수 있는 최소 구조만 둔다.
시간 상자:      예: 60분. 끝나지 않았어도 시간이 되면 멈춘다.
유지 조건:      "재미있다, 만들 가치가 있다"를 뜻하는 관찰 가능한 신호.
폐기 조건:      "멈춘다"를 뜻하는 관찰 가능한 신호.

유지: 임시 아트 상태에서
  - 처음 보는 플레이어가 약 30초 안에 안내 없이 핵심 동사를 의도적으로 쓰고,
  - 제작자나 플레이어가 요청받지 않고 "한 번만 더" 루프를 반복한다.
폐기:
  - 설명을 들은 뒤에야 동사가 재미있게 느껴지거나,
  - 재미를 만들려면 프로토타입 범위를 크게 넘는 시스템이 필요하거나,
  - 동사가 밋밋하다는 사실을 인정하지 않으려고 아트나 레벨을 더하고 있다.
재조정: 변수 하나가 명백히 어긋났을 때(너무 느림, 판정 창이 너무 좁음) -> 다시 튜닝하고 다시 시험한다.
```

격리 규칙: keep 결정은 본 프로젝트에서의 재작성을 승인할 뿐 복사 붙여넣기를 승인하지 않는다. 스파이크는 `prototypes/<idea-name>/`에 두고 본 게임이 import하지 않는다(출처: agas prototype-fast, 위 URL).

프로토타입 단계 규칙: 종이 모형(규칙과 수치), 디지털 장난감(동사 하나의 손맛), 그레이박스(공간과 동선), 버티컬 슬라이스(방향 확정) 순서로 올라가고, 각 단계는 앞 단계의 질문에 답이 나온 뒤에만 시작한다.

## 7. 범위: 버티컬 슬라이스와 MoSCoW

MoSCoW(Must, Should, Could, Won't this time)는 Oracle의 Dai Clegg가 만들었고 확정 마감이나 주기가 있을 때만 작동한다. Must에 노력의 약 60% 이하를 두고 약 40%를 Should, Could, 예비로 남긴다. 항목은 사용자 스토리 하나나 얇은 수직 조각 하나 크기로 쪼갠다(출처: Tono 버티컬 슬라이스, https://tonogameconsultants.com/vertical-slice/; https://www.agilebusiness.org/resource/what-is-moscow-prioritization/).

버티컬 슬라이스는 로드맵과 예산을 키우기 전에 방향을 증명하는 플레이 가능한 한 덩어리다. 현재 팀으로 1개월에서 3개월 안에 끝나는 크기로 잡고, 설계, 엔지니어링, 아트, 오디오, QA가 함께 향하는 단일 목표로 둔다(출처: Tono, 위 URL).

마감 압박 시 기능 선별 3문항: 코어 루프가 그것 없이 작동하는가(그렇다면 MVP가 아니다), 플레이어가 없는 걸 알아채는가(아니면 삭제), 30분 미만 작업인가(아니면 출시 버퍼 이후로 미룬다). 기본 답은 CUT이다(출처: agas game-jam, 위 URL).

범위 결정의 실전 예: 협동 등반 게임 PEAK는 소규모 팀이 수개월 만에 완성한 하나의 정체성을 팔아 스팀 1,100만 부를 팔았다. 출시 전까지 재미만 확인하고 마케팅은 그 뒤에 했으며, "그래프가 계속 올라가야 한다"는 서비스형 로드맵을 거부하고 계획한 콘텐츠에서 끝냈다. 범위를 줄이는 것이 성장을 포기하는 것이 아니라, 완성도와 다음 프로젝트로 이어지는 선택이었다 (출처: references/goat-hard-cases.md 2절).

## 8. 플레이테스트 주도 반복

Valve Half-Life 2 cabal 규칙 두 가지: 이야기, 아트, 메커닉의 제약을 먼저 정하고 그 안에서 자유롭게 실험한다. 설계 논쟁의 판정자는 의견도 연공도 아닌 플레이테스트다(출처: Valve cabal, https://www.gamedevs.org/uploads/valve-design-process-for-creating-half-life2.ppt).

RITE는 참가자 사이에 빌드를 바꾼다. 원인과 수정이 모두 명백하면 즉시 바꾸고, 다음 2명으로 재검증한 뒤 수정 완료로 본다(출처: RITE, https://en.wikipedia.org/wiki/RITE_Method). 5명이 문제의 약 85%를 찾으므로 15명 1회보다 5명 3회를 돌린다(출처: Nielsen, https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/). 게임에서는 숙련도 계층과 플랫폼마다 5명이다. 절차 상세는 references/playtesting-and-telemetry.md 참조.

## 9. 소규모 팀 Kanban

- 열: Backlog, Ready(수용 근거가 적힌 카드만), Doing, Verify, Done.
- WIP 제한: 1인당 Doing 1장, 팀 전체 Verify는 사람 수 이하. Verify가 차면 새 작업을 당기지 않고 검증을 먼저 끝낸다.
- Done의 정의: 카드의 수용 근거가 충족되고, 보이는 변경은 실행 화면 근거가 첨부됨.
- 카드 한 장은 디자인 카드 하나에 대응한다. 원페이지나 GDD는 카드 여러 장으로 쪼갠다.
- 주 1회 보드에서 3주 넘게 움직이지 않은 카드를 MoSCoW로 다시 분류한다.

## 10. 포스트모템

이 스킬의 채택 규칙: 라이브 지표를 행동으로 바꾸는 절차는 같은 빌드에 대해 흥미 곡선 비교와 리텐션 퍼널을 돌리고, 이탈 지점을 특정 루프에 귀속시키는 것이다. 형식:

```text
목표 대비 결과  : 필러와 가설, 측정값, 임계값 통과 여부
잘된 점 3~5    : 각 항목에 근거(지표, 테스트 기록)와 반복할 관행
잘못된 점 3~5  : 각 항목에 근거, 원인, 다음 프로젝트의 교정 행동
지표 귀속       : 이탈 지점 -> 루프 -> 결정
결정 기록 갱신   : 바뀐 결정은 소유 문서에 반영, 폐기된 결정은 이력으로 보존
```

## 11. 라이브 운영 KPI

정의: Dn 리텐션은 설치 코호트 중 n일째 돌아온 비율, 기간 이탈률(churn)은 1 빼기 그 기간 잔존율, ARPDAU는 일 매출 나누기 DAU, LTV는 ARPDAU 곱하기 리텐션 곡선 아래 기대 활동 일수다. 매출 = DAU x ARPDAU이고 DAU는 설치와 리텐션 곡선의 함수이므로 리텐션 개선과 ARPDAU 개선은 교환 가능한 지렛대가 아니다(출처: Playio, https://blog.playio.co/arpdau-benchmarks-mobile-games).

GameAnalytics 2025 보고서(11,600개 게임, 2024년 1월 1일부터 12월 31일) 리텐션(출처: https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks):

| 지표 | 하위 25% | 중앙값 | 상위 25% |
|-|-|-|-|
| D1 | 10에서 11.5% | 약 17% | 26.48에서 27.69% |
| D7 | 약 1.5% | 3.42에서 3.94% | 7에서 8% |
| D28 | 약 0% | 0.9에서 1.1% | 2.6에서 3.0% |

상위 25% D1은 iOS 31에서 33%, Android 25에서 27%다. 게임의 75%가 D28 3%를 넘지 못한다. 중앙 세션 길이 5에서 6분, 하루 약 4세션, 일 플레이 약 22분이다(출처: 위 GameAnalytics 2025; https://appagent.com/blog/mobile-game-retention-benchmarks/). 퍼즐 D30 약 5.35%, 매치 D30 7.15%다(출처: AppAgent, 위 URL).

| 지역 | D1 | D7 | D28 |
|-|-|-|-|
| North America | 20.48% | 4.64% | 1.46% |
| Europe | 21.4% | 4.31% | 1.21% |
| Asia | 17.57% | 3.14% | 0.75% |

수익화 벤치마크(2차 집계, 신뢰도 낮음): 하이브리드 캐주얼 ARPDAU 0.15에서 0.50 USD, 하이퍼캐주얼 0.03에서 0.08 USD. D90 광고 매출/사용자 casual 0.55, midcore 0.40, hypercasual 0.22 USD(출처: Playio, 위 URL).

출처 불일치: GameAnalytics Q1 2024(10,000개 이상 프로젝트)는 D1 중앙값 22.91%, D28 0.85%로 보고한다(출처: https://www.gameanalytics.com/reports/mobile-games-benchmarks-q1-2024). 이 스킬은 연간 전체를 덮는 2025 보고서를 기준선으로 채택한다. "D1 40 / D7 20 / D30 10"은 과거 경험칙이므로 상위권 표지로만 쓰고 기준선으로 쓰지 않는다. GameAnalytics는 D30이 아니라 D28을 쓰므로 두 값을 섞어 비교하지 않는다.

Steam: 출시 위시리스트 5,000 미만은 첫 주 판매가 위시리스트의 약 15%, 5,000에서 39,999는 약 20%, 40,000에서 99,999는 약 23%, 100,000 이상은 약 25%다(출처: GameDiscoverCo, https://newsletter.gamediscover.co/p/the-state-of-steam-wishlist-conversions). 리뷰 라벨은 리뷰 50개 이상에서 긍정 비율 80% 이상이면 Very Positive로 바뀌므로 플레이어 1%에 걸린 고칠 수 있는 불만 하나가 상업적으로 크다(출처: https://www.steampageanalyzer.com/blog/steam-review-score-thresholds).

라이브 게임 로드맵은 다음 순서로 세운다. 순서를 바꾸면 유행이 실측을 덮는다.
1. 개발 기록을 되짚는다: 출시 이후 무엇을 넣고 뺐으며 무엇이 지표를 움직였는가.
2. 운영 실측을 본다: 이벤트 로그로 퍼널, 콘텐츠별 참여율, 이탈 직전 행동을 구한다(references/playtesting-and-telemetry.md).
3. 트렌드와 대조한다: 장르의 최근 성공작이 푸는 문제가 2에서 확인한 문제와 같은지 본다. 같지 않으면 유행을 들여오지 않는다.
4. 3단계로 나눈다: 즉시(우발적 마찰 제거, 버그), 단기(실측 이탈점 보강), 중기(새 루프나 엔드게임). 단계마다 성공 지표와 임계값을 적는다.

A/B 시험: 주 지표를 먼저 정하고, 검정력 0.8 이상으로 변형당 표본을 미리 계산하고, 설치 시 플레이어 단위로 배정해 수명 동안 유지하고, A/A로 파이프라인을 검증한다. D7 시험은 최소 7일과 코호트 창이 필요하므로 중간에 엿보지 않는다(출처: https://www.devtodev.com/education/articles/en/351/a-b-testing-in-liveops). 이벤트 스키마와 개인정보 규칙은 references/playtesting-and-telemetry.md 참조.

## 12. 출시 체크리스트

공통 원칙: 기술적 출시 준비와 플레이어가 원한다는 증거는 다른 주장이다. 안정 빌드, 좋은 상점 페이지, 검증된 시장은 서로 다른 주장이다. 수수료, 요구 사항, 제출 동작은 현재 1차 문서로 확인한다. "Build or audit authorization is not automatically publication authorization."(출처: game-x publishing-and-release, https://github.com/kalelooz/game-x) 업로드와 공개는 명시 승인 후에만 한다.

### Steam

- 전제: Steam Direct 앱당 100 USD(환급형)로 App ID 발급, 최소 권한 빌드 전용 계정(Edit App Metadata, Publish App Changes To Steam, 출시 시 Manage pricing and discounts 추가), Steamworks SDK의 `tools/ContentBuilder/`.
- 일정: 상점 심사 약 3에서 5영업일, 공개 희망일 최소 7일 전 제출, 출시 전 Coming Soon 최소 2주, 빌드 계정 이메일이나 전화 변경 시 출시된 앱은 3일 대기.
- 생성형 AI 공개: Steamworks 콘텐츠 설문의 AI 항목은 플레이어가 받는 콘텐츠를 다룬다. 개발 중 생성해 출시물에 들어간 콘텐츠(Pre-Generated)와 실행 중 생성하는 콘텐츠(Live-Generated)를 나눠 적고, Live-Generated는 불법 콘텐츠를 막는 가드레일을 설명해야 한다. 개발 효율용 도구 사용은 이 항목의 초점이 아니라고 명시돼 있다. Pre-Generated 콘텐츠는 마케팅 자료와 일치해야 한다. 문구가 바뀌어 왔으므로 제출 시점의 원문을 확인한다(출처: https://partner.steamgames.com/doc/gettingstarted/contentsurvey).
- 규칙: `SetLive`는 beta 브랜치에만 작동하고 `default`는 자동 공개되지 않는다. 사람이 Release App을 눌러야 출시된다. `status = 6`은 권한 부족 또는 빈 `ContentRoot`/`LocalPath`다. Steam Guard 토큰이 담긴 `config.vdf`를 커밋하지 않는다(출처: agas steam-publish, https://github.com/gamedev-skills/awesome-gamedev-agent-skills; https://partner.steamgames.com/doc/sdk/uploading).

```text
// AppID 1000 with one depot (1001): upload everything under ../content recursively.
"AppBuild"
{
    "AppID"       "1000"                 // your App ID
    "Desc"        "1.0.0 launch build"   // internal only; visible in Your Builds

    "ContentRoot" "..\content\"          // root of files to upload (relative to this file)
    "BuildOutput" "..\output\"           // logs + chunk cache

    "Depots"
    {
        "1001"                           // your Depot ID
        {
            "FileMapping"
            {
                "LocalPath"  "*"         // all files from ContentRoot
                "DepotPath"  "."         // mapped to the depot root
                "recursive"  "1"         // include subfolders
            }
        }
    }
}

// Add to the AppBuild block to validate file mappings without uploading:
"Preview" "1"     // outputs logs + a file manifest into BuildOutput only
// And to auto-set live on a BETA branch after a successful build (never 'default'):
"SetLive" "beta-qa"
```

```bat
REM Run from the SDK. Bootstrap once, then build. Use a build account, not your admin login.
tools\ContentBuilder\builder\steamcmd.exe ^
  +login <build_account> <password> ^
  +run_app_build ..\scripts\app_build_1000.vdf ^
  +quit
```

### itch.io

- `itch.io/game/new`에서 Kind를 정한다(네이티브는 Downloadable, 브라우저는 HTML). butler 설치 후 `butler login`, CI에서는 `BUTLER_API_KEY`.
- 설치 파일이나 압축의 압축이 아니라 포터블 폴더를 올린다. HTML5 게임이 다운로드로 보이면 페이지 Kind와 채널의 playable in browser 두 스위치를 모두 확인한다. 압축 해제 총량 30 GB 초과 빌드는 거부된다(출처: agas itch-publish, 위 URL).

```bash
butler push ./build/windows leafy/my-game:windows --userversion 1.2.0
butler push ./web leafy/my-game:html
butler push ./build leafy/my-game:windows-beta --hidden   # NEW channels only
butler push ./build leafy/my-game:windows --dry-run
butler status leafy/my-game
```

## 13. 게임 잼 워크플로

1. 주제 공개 전에 규칙을 읽는다: 기간, 공개 시각, 시간대 포함 마감, 팀/사전 에셋/엔진 허용, 평가 의무.
2. 지루한 부분을 미리 준비한다: 빌드와 내보내기가 되는 빈 프로젝트, 입력과 타이틀/종료 화면 뼈대, 한 번 돌려 본 내보내기 파이프라인, 라이선스 확인된 폰트와 효과음.
3. 주제를 한 문장으로, 15분에 아이디어 10개, 하나로 확정한다.
4. 아이디어가 아니라 시계에 맞춰 범위를 잡는다.
5. 30초 플레이 루프(시작, 플레이, 승패, 재시작)를 먼저 만든다.
6. 마지막 약 20%를 출시에 남긴다. 마감은 실제보다 약 2시간 이르다고 본다.
7. 일찍 제출하고 남는 시간에 갱신한다(출처: agas game-jam, 위 URL).

| 항목 | 48시간 잼 | 72시간 잼 | 1주 잼 |
|-|-|-|-|
| 코어 메커닉 | 1개, 6시간 차까지 입증 | 1에서 2개 | 서로 작용하는 2에서 3개 |
| 레벨·콘텐츠 | 직접 만들거나 생성한 1개 | 3에서 5개 | 8에서 12개와 진행 구조 |
| 아트 | 임시 아트, 팔레트 1개 | 아티스트 1인의 통일된 세트 | 테마 세트와 UI |
| 오디오 | 효과음 3에서 5개와 루프 1개 | 효과음과 곡 1에서 2개 | 적응형 음악 |
| 출시 버퍼 | 마지막 8에서 10시간 | 마지막 12에서 16시간 | 마지막 하루 전체 |

제출 전 점검: 엔진과 IDE가 없는 경로에서 압축 해제한 빌드가 실행된다, 조작법이 화면이나 페이지에 있다, 콘솔 오류와 소프트락이 없고 재시작이 된다, 웹 빌드는 브라우저 플레이 모드다, 페이지에 한 줄 피치, 조작, 스크린샷, 크레딧과 에셋 라이선스가 있다, 파일이 페이지가 아니라 잼 제출에 연결되었다. "Juice multiplies fun; it can't create it."(출처: agas game-jam, 위 URL)

## 체크리스트

- [ ] 필러가 3개에서 5개이고, 각 필러에 거절한 기능 예가 하나 이상 있는가
- [ ] 문서 크기가 변경 규모와 맞는가(작은 변경에 GDD를 쓰지 않았는가)
- [ ] 설계 보고가 11개 필드를 모두 채우고, 선택지가 3개 이하인가
- [ ] 최소 실험에 관찰 항목, 임계값, 충족 시 결정, 미충족 시 결정, 시간 상자가 모두 있는가
- [ ] 감사의 모든 발견이 증거, 결과, 확신도, 최소 교정, 검증 방법을 갖추고 반증 탐색 결과를 적었는가
- [ ] 감사 중 프로젝트 파일, 의존성, 에디터 메타데이터가 바뀌지 않았는가
- [ ] 설계 문서 검토에서 사실 대조, 막다른 길, 상한과 하한, 악용 경로, 런타임 제약, 기존 시스템 충돌, 되돌리기를 모두 확인했는가
- [ ] 구현 보고가 PASS/REVISE/BLOCKED와 변경 전후 근거를 포함하는가
- [ ] 프로토타입에 질문 하나, 시간 상자, 유지·폐기 조건이 있고 `prototypes/` 밖으로 import되지 않는가
- [ ] Must 항목이 전체 노력의 약 60% 이하인가
- [ ] 리텐션 비교가 같은 기준(D28과 D30 구분, 연도 명시)을 쓰는가
- [ ] Steam 빌드 스크립트가 `Preview "1"`로 먼저 검증되고 `SetLive`가 beta 브랜치만 가리키는가
- [ ] `config.vdf`와 `BUTLER_API_KEY`가 저장소와 CI 로그에 없는가
- [ ] 업로드와 공개에 명시 승인이 있는가
- [ ] Steam 출시물에 생성형 AI 콘텐츠가 있으면 Pre-Generated와 Live-Generated를 나눠 설문에 적고 Live-Generated 가드레일을 설명했는가

## 출처

- https://notesbylex.com/the-art-of-game-design-a-book-of-lenses-2nd-edition-by-jesse-schell
- https://www.gamedeveloper.com/design/the-anatomy-of-a-design-document-part-1-documentation-guidelines-for-the-game-concept-and-proposal
- https://www.gamedeveloper.com/design/-the-goal-of-design-is-to-efficiently-communicate-ideas-
- https://gdcvault.com/play/1012356/One-Page
- https://github.com/kalelooz/game-x
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://archive.org/details/GDC2006Gabler
- https://www.cs.hmc.edu/~markk/SWE_copies/gabler_prototyping.html
- https://www.gdcvault.com/play/1013294/How-to-Prototype-a-Game
- https://tonogameconsultants.com/vertical-slice/
- https://www.agilebusiness.org/resource/what-is-moscow-prioritization/
- https://www.gamedevs.org/uploads/valve-design-process-for-creating-half-life2.ppt
- https://en.wikipedia.org/wiki/RITE_Method
- https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/
- https://blog.playio.co/arpdau-benchmarks-mobile-games
- https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks
- https://www.gameanalytics.com/reports/mobile-games-benchmarks-q1-2024
- https://appagent.com/blog/mobile-game-retention-benchmarks/
- https://newsletter.gamediscover.co/p/the-state-of-steam-wishlist-conversions
- https://www.steampageanalyzer.com/blog/steam-review-score-thresholds
- https://www.devtodev.com/education/articles/en/351/a-b-testing-in-liveops
- https://partner.steamgames.com/doc/sdk/uploading
- https://partner.steamgames.com/doc/gettingstarted/contentsurvey
