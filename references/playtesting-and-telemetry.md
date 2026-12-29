# 플레이테스트와 텔레메트리

언제 읽는가: 빌드를 사람 앞에 내놓기 전에 질문, 참가자, 기록 방식을 정할 때. 출시 이후 수치로 튜닝 근거를 만들거나 이벤트 스키마를 설계할 때.
산출물: 플레이테스트 스크립트, 발견 사항 보고서, 증거 매니페스트, 이벤트 스키마, 리텐션 곡선 판독.

## 목차

- [1. 방법 분류](#1-방법-분류)
- [2. 원칙](#2-원칙)
- [3. 자동 실행 런타임 검증](#3-자동-실행-런타임-검증)
- [4. 플레이테스트 스크립트 템플릿](#4-플레이테스트-스크립트-템플릿)
- [5. 발견 사항 보고서 템플릿](#5-발견-사항-보고서-템플릿)
- [6. 텔레메트리: 무엇을 계측하는가](#6-텔레메트리-무엇을-계측하는가)
- [7. 지표와 기준치](#7-지표와-기준치)
- [8. 개인정보 제약](#8-개인정보-제약)
- [9. 텔레메트리에서 튜닝으로](#9-텔레메트리에서-튜닝으로)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 방법 분류

질문을 먼저 고르고 방법을 고른다.

| 방법 | 답하는 질문 | 참가자 | 시점 |
|-|-|-|-|
| Heuristic evaluation(휴리스틱 평가) | 알려진 사용성 원칙을 어기는가 | 평가자 3~5명, 플레이어 없음 | 아무 빌드, 가장 저렴 |
| Usability test(사용성 테스트) | 조작할 수 있는가, 게임이 원하는 것을 이해하는가 | 사용자 집단당 회차별 5명 | 새 인터페이스나 튜토리얼이 들어올 때마다 |
| RITE | 얼마나 빨리 고치고 재검증하는가 | 1명씩, 참가자 사이에 수정 | 마일스톤 직전, 튜토리얼 |
| Playtest(태도 측정, Microsoft 정의) | 즐기는가, 어느 부분을 | 25~100명 이상, 설문 중심 | 반응할 만큼 경험이 갖춰진 뒤 |
| Focus test(포커스 테스트) | 콘셉트, 아트 방향, 이름을 어떻게 받아들이는가 | 8~12명 집단 | 프리프로덕션, 마케팅 |
| Telemetry, A/B | 대규모로 실제 무엇을 하는가 | 수천 명 | 라이브 |
| Biometrics(생체 신호) | 순간순간 각성과 정서가 어디서 바뀌는가 | 10~30명, 실험실 | 보조 수단으로만 |

(사용성 테스트 5명: NN/g, https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/. 나머지 인원은 이 스킬의 채택 규칙)

Usability test와 playtest의 구분은 Microsoft Studios User Research(Randy Pagulayan 외)가 정식화했다. Usability test는 "조작할 수 있는가"를, consumer playtest는 "좋아하는가"를 구조화된 설문과 실험 통제로 측정하며, Microsoft 랩은 참가자 간 상호작용을 막은 채 최대 17명을 동시에 돌렸다 (출처: Pagulayan 외, https://dl.acm.org/doi/10.5555/772072.772128). 포커스 그룹의 호평을 사용성 통과로 보고하지 않는다.

## 2. 원칙

### Valve 방식

Valve의 특징은 양과 이른 시점이다. Portal은 제작 첫 주부터 외부 플레이테스트를 돌렸고, Chet Faliszek는 원하는 곳을 보지 않는 테스터를 테스터의 실패로 취급하지 말라고 했다 (출처: Game Developer, https://www.gamedeveloper.com/game-platforms/valve-s-faliszek-playtesters-aren-t-idiots-it-s-you). Kim Swift의 표현으로는 플레이어가 잘못 배웠다면 "플레이어의 잘못이 아니라 당신의 잘못이다." (출처: Game Developer, https://www.gamedeveloper.com/design/10-years-of-design-lessons-from-em-portal-em-s-kim-swift). Half-Life 2는 소규모 팀이 레벨을 독립적으로 만들고 잦은 플레이테스트로 반복했으며, 설계 논쟁은 직급이 아니라 플레이테스트로 결론을 낸다 (출처: Valve cabal 발표, https://www.gamedevs.org/uploads/valve-design-process-for-creating-half-life2.ppt).

프로토타입 단계의 최소형은 한 명의 외부 플레이어에게 조작법을 설명하지 않고 쥐여 주는 것이다. 유지 신호는 임시 아트 상태에서 처음 보는 플레이어가 약 30초 안에 핵심 동사를 의도적으로 실행하고, 요청 없이 "한 판 더"를 반복하는 것이다. 설명을 들은 뒤에야 재미있는 동사는 폐기 신호다 (출처: awesome-gamedev-agent-skills prototype-fast, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

### RITE

RITE(Rapid Iterative Testing and Evaluation)는 Medlock, Wixon, Fulton, Terrano, Romero가 정의하고 Microsoft Game Studios에서 Wixon이 확산시켰다. 연구가 끝나기를 기다리지 않고 참가자 사이에 빌드를 바꾸는 것이 핵심 규칙이다 (출처: Wikipedia RITE, https://en.wikipedia.org/wiki/RITE_Method; UXPA, https://uxpamagazine.org/get_it_rite/).

참가자 한 명이 끝날 때마다 관찰된 문제를 셋으로 분류한다.
1. 원인과 수정이 모두 명백하다: 즉시 고친다.
2. 원인은 명백하나 수정이 불명확하다: 논의 후 고친다.
3. 원인이 불명확하다: 계속 관찰한다.
즉시 고친 항목은 다음 참가자 2명으로 재검증한 뒤에야 해결로 표시한다.

### 몇 명을 부르는가

Nielsen과 Landauer 모델에서 발견 문제 수는 N(1 - (1 - L)^n)이고, 사용자 한 명이 찾는 비율 L의 전형값은 31%다. 이때 5명이 약 85%를 찾으며, 15명 한 번보다 5명씩 세 번이 낫다 (출처: NN/g, https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/). 조건이 붙는다. 비슷한 사용자가 비슷하게 쓸 때만 성립하고, 재현 연구에서 5명의 발견률은 인터페이스에 따라 약 55%에서 100% 가까이까지 흔들렸으며, 5명은 정성 표본이라 비율이나 평균을 주장하는 근거가 되지 못한다 (출처: NN/g, https://www.nngroup.com/articles/5-test-users-qual-quant/; Faulkner, https://www.researchgate.net/publication/200553185_Why_and_when_five_test_users_aren't_enough).

이 스킬의 규칙: 숙련 등급별, 플랫폼별로 5명. 트윈스틱 슈터라면 장르 숙련자 5명과 장르 초심자 5명이 필요하다. 플레이 가능한 빌드가 생기면 관련 장애가 있는 참가자를 최소 1명 포함한다. 이는 GAG 중급 항목이며 고급 항목은 비례 대표성을 요구한다 (출처: GAG intermediate, https://gameaccessibilityguidelines.com/intermediate/; GAG advanced, https://gameaccessibilityguidelines.com/advanced/). 모집 기준은 "게이머"가 아니라 장르 친숙도와 실제 목표 세그먼트다.

### "재미있었나요"라고 묻지 않는다

직접 질문은 묵종 편향과 사회적 바람직성 편향을 부르고 진단 가치가 없는 숫자 하나만 남긴다. 대신 행동 관찰(어디서 멈추고 무엇을 다시 시도했는가), 유도하지 않는 질문("거기서 무엇을 하려고 했나요", "그 버튼이 무엇을 할 거라 예상했나요"), 검증된 척도(PXI, GEQ), 의도 척도("계속 하시겠어요")를 쓴다. 플레이어는 증상은 정확히 보고하고 처방은 서툴게 하므로 설계를 시키지 않는다.

### 설문 도구

| 도구 | 측정 대상 | 상태 |
|-|-|-|
| GEQ | 역량, 몰입, 흐름, 긴장, 도전, 부정 정서, 긍정 정서의 7차원과 사회적 존재감, 사후 모듈 | 널리 쓰이나 동료 심사 출판이 없고, 73편 체계적 문헌 고찰이 7요인 구조를 지지하지 않았다 (출처: ACM, https://dl.acm.org/doi/10.1145/3242671.3242683; TU/e, https://research.tue.nl/en/publications/the-game-experience-questionnaire/) |
| PENS | 자기결정이론 구성개념: 역량, 자율성, 관계성, 존재감, 직관적 조작 | 독점 라이선스 (출처: SDT, https://selfdeterminationtheory.org/player-experience-of-needs-satisfaction-pens/) |
| PXI | 10개 구성개념, 각 3문항. 기능적 결과(시청각 매력, 도전, 조작 용이성, 목표 명확성, 진행 피드백)와 심리사회적 결과(자율성, 호기심, 몰입, 숙달, 의미) | 전문가 64명, 플레이어 529명으로 개발, CHI 2024에서 독립 검증 (출처: IJHCS, https://www.sciencedirect.com/science/article/pii/S1071581919301302; CHI 2024, https://dl.acm.org/doi/10.1145/3613904.3642270) |
| miniPXI | 구성개념당 1문항에 즐거움 1문항, 총 11문항 | 3개 연구, 전문가 15명, 플레이어 628명으로 검증 (출처: ACM, https://dl.acm.org/doi/10.1145/3549507) |

채택 규칙: 기본값은 PXI 또는 miniPXI다. 구성 타당도가 출판되어 있고 "목표 명확성", "진행 피드백"처럼 바로 고칠 수 있는 설계 레버로 이어진다. GEQ는 기존 GEQ 문헌과 비교할 때만 쓰고, 보고서에 요인 구조가 논쟁 중임을 적는다.

### Think-aloud와 관찰 프로토콜

동시 think-aloud(말하며 플레이)는 사용성 질문에 쓴다. 타이밍과 흐름을 교란하므로 난이도 튜닝에는 쓰지 않고, 흐름이 중요한 세션은 녹화를 보며 회고형으로 한다. 막힘 기준(이 스킬의 기본값: 3분간 진전 없음)을 미리 정하고 그 전에는 개입하지 않으며, 모든 개입을 기록한다. 관찰 기록은 사건당 한 줄(타임스탬프, 참가자 ID, 심각도, 증거, 추론한 원인)이고, 증거와 해석을 같은 칸에 섞지 않는다.

### 원격 도구, 생체 신호, 히트맵

비모더레이션 원격 테스트(PlaytestCloud, Antidote, Steam Playtest)는 잘 정의된 단일 질문에, 모더레이션 테스트는 탐색형 질문에 쓴다 (출처: Emhance, https://www.emhance.ai/blog/best-playtesting-tools-for-games-in-2026). 생체 신호의 각성만으로는 흥분과 좌절을 구별하지 못하므로 판정이 아니라 영상에서 다시 볼 타임스탬프를 가리키는 포인터로만 쓴다 (출처: Biometric Storyboards, https://www.researchgate.net/publication/326671034_Biometric_Storyboards_A_Games_User_Research_Approach_for_Improving_Qualitative_Evaluations_of_Player_Experience). Bungie가 공개한 Halo 3 킬과 데스 히트맵처럼, 킬에서 데스를 뺀 차이 맵은 통계적으로 유리한 위치를 드러낸다 (출처: Halo wiki, https://halo.fandom.com/wiki/Heatmaps). 히트맵은 시공간 행동 분석의 출발점이지 결론이 아니다 (출처: Drachen, https://andersdrachen.com/wp-content/uploads/2014/07/spatialgameanalytics_cig2013.pdf).

### A/B 테스트

1. 주 지표를 테스트 전에 정한다.
2. 모집단, 최소 검출 효과, 검정력(통상 하한 0.8)으로 변형별 필요 표본을 출시 전에 계산한다.
3. 설치 시점에 플레이어 단위로 무작위 배정하고, 세션 단위가 아니라 테스트 기간 내내 같은 변형을 유지한다.
4. A/A 테스트로 배정과 파이프라인을 먼저 검증한다.
(출처: devtodev, https://www.devtodev.com/education/articles/en/351/a-b-testing-in-liveops; LiveOps Standard, https://theliveopsstandard.com/ab-tests-and-experiments-in-games/; Unity, https://docs.unity.com/en-us/game-overrides/ab-testing)

게임 특유의 위험: 리텐션 지표는 후행한다. D7 테스트는 최소 7일에 코호트 기간 전체가 필요하므로 중간 확인을 반복하면 거짓 양성률이 크게 오른다. 요일과 유입 경로 효과 때문에 변형을 획득 채널별로 균형 배정한다. 개인화 가격 고지를 요구하는 관할(예: EU 소비자권리지침 제6조 제1항 (ea)호, 2022-05-28 적용, https://eur-lex.europa.eu/eli/dir/2019/2161/oj/eng)에서는 라이브 수익화 A/B가 공정성과 법적 문제를 낳는다(references/ethics-monetization-and-regulation.md 참조). 변형은 한 차원만 다르게 만든다.

## 3. 자동 실행 런타임 검증

스크립트나 봇의 자동 플레이는 사람 플레이테스트가 아니다. 두 가지를 섞어 보고하지 않는다.

### openai game-playtest 절차

1. 게임을 부팅하고 첫 조작 가능 화면을 확인한다. 2. 주요 동사를 실행한다. 3. 대표 상태에서 스크린샷을 찍는다. 4. UI 레이어를 렌더 레이어와 따로 점검한다. 5. 재현 절차와 함께 심각도 순으로 보고한다. 캔버스나 WebGL 비중이 큰 게임은 DOM 단언만으로 시각 회귀를 놓치므로 스크린샷이 필수다. 3D 렌더링 버그나 설명되지 않는 프레임 비용은 코드 추측 대신 SpectorJS와 브라우저 성능 도구로 잡는다 (출처: openai/plugins game-studio, https://github.com/openai/plugins).

공통 점검: 첫 화면이 대시보드 크롬보다 플레이를 우선하는가, 중앙 플레이필드가 평상시 대부분 비어 있는가, 일시정지, 실패, 복구가 작동하는가, 뷰포트 변경을 견디는가. 브라우저에서는 reduced-motion, 포커스 이탈 시 일시정지, 오버레이가 열릴 때 pointer-lock 해제를 추가로 본다. 발견 사항은 사용자가 보는 것, 재현 방법, 중요한 이유, 담당 서브시스템(simulation, renderer, frontend, asset pipeline)을 적는다. HUD 수치 기준은 references/ui-hud-principles.md 참조.

### game-x 증거 규칙

엔진별 분리 규칙 (출처: kalelooz/game-x, https://github.com/kalelooz/game-x):
- Godot: 스크립트와 상태 점검을 씬, 입력, 렌더링 점검과 분리한다.
- Unity: 동작에 맞춰 기존 Edit Mode 또는 Play Mode 테스트를 쓴다.
- Unreal: 기존 automation/functional 테스트와 해당 플레이 가능 맵을 점검한다.
- 브라우저 게임: 규칙 테스트를 실제 브라우저 입력, 포커스, 저장소 점검과 분리한다.
- Ren'Py: lint만으로 분기와 저장, 불러오기 동작을 입증하지 못한다.

증거 기록은 빌드, 환경, 관련 입력, 관찰 결과, 로그를 담는다. 스크린샷은 애니메이션 타이밍, 반응성, 플레이 세션 전체를 입증하지 못한다. 시각 비교는 네이티브 게임플레이 배율에서 하고, 스크린샷은 과제가 더 요구하지 않는 한 최대 3장이다. 성능 주장은 하드웨어, 시나리오, 측정 방법, 전후 결과를 기록한다. 에이전트가 스크립트 시퀀스를 완주한 것은 대표 플레이어 반응의 증거가 아니며, 수행하지 않은 플레이테스트는 절대 보고하지 않는다. 실행이 에디터 메타데이터를 쓴다면 승인된 일회용 사본을 쓰거나 런타임 점검 불가를 보고한다.

시각 증거 수집 규칙: 팔레트, 조명, 애니메이션, 가독성이 걸린 판단은 이미지나 재생을 직접 본다. 이미지를 설명한 텍스트는 본 것을 대신하지 못하고, 모델이 만든 관찰은 독립 교차 검증이 아니다. 영상 대본과 그 프레임은 하나의 증거 계열로 묶어 원본과 타임스탬프를 기록한다. 드문드문한 프레임은 연속 동작, 정확한 클릭, 읽을 수 없는 라벨을 입증하지 못한다.

시스템 점검 한 건은 다섯 칸으로 기록한다: 기대 규칙, 초기 상태, 행동 또는 중단, 관찰 결과, 판단에 필요한 증거. 제안한 테스트를 실행한 테스트로 바꿔 쓰지 않는다. 장르가 섞인 게임은 공유 트랜잭션 하나를 가로지르는 테스트를 두 개의 무관한 장르 체크리스트보다 우선한다.

### 증거 매니페스트

캡처 전에 뷰포트와 상태 쌍을 선언하고, 캡처 뒤 선언과 대조한다. 요청된 상태를 모두 포함하고, 실패한 슬롯을 지워 매니페스트를 통과시키지 않는다 (출처: threejs-game-skills, https://github.com/majidmanzarpour/threejs-game-skills). 타이틀 화면 캡처는 활성 플레이의 증거가 아니다. 상태 훅은 `{ state: name }`을 확인 응답해야 하고 `setPausedForScreenshot`은 렌더링을 유지한 채 시뮬레이션을 즉시 멈춰야 하며, 훅 누락이나 불일치 응답은 실패다. color entropy, edge density, luminance contrast, dominant-color share 같은 픽셀 지표는 공개 임계값이 없는 휴리스틱이므로 프로젝트가 합격 범위를 정한다. 통과한 픽셀과 상태 훅은 미적 품질이나 게임플레이 성공을 입증하지 않는다.

```text
EVIDENCE MANIFEST  build: 0.4.2+a1b9c  date: 2026-09-11
slot  viewport     state           input     required  result
S1    1920x1080    active-play     keyboard  yes
S2    390x844      active-play     touch     yes
S3    1920x1080    pause-settings  gamepad   yes
S4    390x844      fail-retry      touch     yes
S5    1280x800     active-play     gamepad   yes
rule: every declared slot reports PASS, FAIL, or NOT RUN with a reason. no slot is deleted.
```

정적 점검은 이 앞 단계다. scripts/ui-audit.mjs는 html, css, uss, uxml, tscn에서 HUD_COVERAGE_OVER_BUDGET, CENTER_OVERLAY_PERSISTENT, TOUCH_TARGET_SMALL, NO_FOCUS_STYLE 같은 코드를 찾는다. 정적 감사 통과는 런타임 증거가 아니며 플레이테스트는 더더욱 아니다.

## 4. 플레이테스트 스크립트 템플릿

```text
PLAYTEST SCRIPT
question:        하나의 질문. 둘이면 세션을 둘로 나눈다.
success signal:  관찰 가능한 합격 신호 (예: 5명 중 4명이 도움 없이 5분 안에 첫 제작 완료)
build / platform / input:
participants:    세그먼트, 숙련 등급, 인원 (등급별 5명), 장애 참가자 여부
method:          usability | RITE | playtest | focus | unmoderated remote
think-aloud:     concurrent (사용성) | retrospective (흐름, 난이도) | none

1. 동의와 녹화 허락. "테스트 대상은 게임이지 당신이 아닙니다."
2. 배경: 장르 친숙도, 플랫폼, 주당 플레이 시간, 비교 대상 게임.
3. 진행 규칙: 손대지 않는다. 막힘 기준 3분 무진전. 모든 개입을 시각과 함께 기록.
4. 과제 (플레이어 목표로 표현, UI 지시 금지)
   T1  "밤을 버티는 데 도움이 될 무언가를 만들어 보세요."   성공 기준:
   T2  ...
5. 사후: miniPXI 11문항 -> 개방형 질문 -> "친구에게 뭐라고 소개하겠어요?"
6. 디브리핑과 보상.

observation log (사건당 한 줄, 증거와 해석 분리)
time   pid  severity  evidence (관찰된 사실)          inferred cause (해석)
04:12  P3   major     제작 탭을 세 번 지나침            아이콘이 탭으로 읽히지 않음
```

## 5. 발견 사항 보고서 템플릿

game-x audit 스킬은 발견 사항마다 다섯 칸을 요구한다: 프로젝트 증거, 결과, 확신도, 가장 작은 교정 행동, 검증 방법. 그리고 반증을 찾으라고 한다. 같은 저장소의 report-contracts는 심각도, 위치, 결과, 확신도, 교정 행동, 검증의 여섯 칸을 적는다 (출처: kalelooz/game-x, https://github.com/kalelooz/game-x). 이 스킬은 다섯 칸을 본문으로, 심각도와 위치를 머리줄로 쓰고, 발견 사항 순위는 심각도와 빈도의 곱으로 매긴다. 발견 사항은 스스로 구현을 승인하지 않는다.

```text
PLAYTEST REPORT  build: ...  method: ...  N = 10 (novice 5, genre-experienced 5)
decision: PROCEED | PROCEED WITH GUARDRAILS | REDUCE SCOPE | REWORK CORE | PAUSE AND VALIDATE | STOP

F1  severity: blocker   locator: scenes/craft_menu.tscn, CraftTab   affected: 4/5 novice, 1/5 experienced
    evidence:      P1 03:40, P2 05:10, P4 02:55, P5 06:02 영상. 제작 탭을 지나쳐 인벤토리를 3회 이상 열었다.
    consequence:   첫 제작 실패 -> 첫 밤 사망 -> FTUE 단계 3 이탈과 같은 지점.
    confidence:    high (행동 관찰, 복수 참가자). 원인 해석은 medium.
    smallest fix:  탭 아이콘에 텍스트 라벨 추가, 첫 자원 획득 시 탭 하이라이트 1회.
    verification:  RITE 다음 참가자 2명이 도움 없이 5분 안에 첫 제작. 텔레메트리 tutorial_step 3 완료율 비교.
    counterevidence: 숙련자 4/5는 바로 찾았다. 장르 관습에 기대는 설계라면 초심자 대상 문제로 한정.

evidence limits: 점검한 파일, 실제 런타임 증거, 수행하지 않은 것 (예: 컨트롤러 미시험).
appendix: 원자료 관찰 기록.
```

## 6. 텔레메트리: 무엇을 계측하는가

scripts/project-inventory.mjs는 분석 SDK 존재를 탐지한다. 탐지되지 않으면 아래 최소 집합부터 넣는다.

| 범주 | 이벤트 |
|-|-|
| 생명주기 | install, first launch, session start, session end, app background, crash, version |
| FTUE 퍼널 | 튜토리얼 단계마다 순서 있는 이벤트 하나, 건너뛴 단계를 담은 tutorial_skipped |
| 진행 | 레벨이나 챕터의 시작, 완료, 실패와 시도 번호, 경과 시간 |
| 사망과 실패 | 원인, 위치 (x, y, z), 적이나 위험 요소 유형, 플레이어 상태(체력, 자원, 빌드) |
| 경제 | 모든 재화의 source와 sink를 따로, 전후 잔액과 함께 기록(순증감 금지) |
| 선택 | 모든 분기 결정과 고른 선택지 |
| 설정 | 접근성과 편의 토글 변경과 값. 최초 변경 시와 세션 종료 시 |
| 상거래 | 상점 열기, 아이템 조회, 구매 시작, 구매 완료, 사유를 담은 구매 실패 |
| 소셜 | 초대 발송, 초대 수락, 길드 가입, 채팅 메시지 수(내용은 절대 기록하지 않음) |
| 성능 | 프레임 시간 백분위, 로딩 시간, 기기 모델, 해상도, GPU |

규칙: 이벤트 이름은 버전이 붙은 안정적 스키마로 짓는다. 공간성이 있는 것은 모두 위치를 기록한다. 성공만 있는 퍼널은 이탈과 크래시를 구별하지 못하므로 실패도 기록한다. 순서가 뒤바뀌어 도착해도 재구성할 수 있게 세션 내 단조 증가 번호를 넣는다.

### 이벤트 스키마

모든 이벤트가 공유하는 봉투: `schema_version`, `event_name`, `event_id`, `session_id`, `session_seq`, `client_ts`, `build`, `platform`, `player_hash`(솔트를 친 해시), `consent`(허용된 목적 목록).

| event_name | 발생 시점 | 필수 필드 | 쓰임 | 동의 목적 |
|-|-|-|-|-|
| session_start | 포그라운드 진입 | entry_point, locale, device_class | 세션 수, 세션 길이, 리텐션 | analytics |
| session_end | 백그라운드, 종료 | duration_s, last_screen | 세션 길이, 중단 지점 | analytics |
| tutorial_step | 단계 완료 또는 실패 | step_index, step_id, result, elapsed_s | FTUE 퍼널 | analytics |
| level_end | 레벨 종료 | level_id, result, attempt, elapsed_s | 진행 곡선, 벽 탐지 | analytics |
| player_death | 사망 | level_id, cause, x, y, z, hp_before, build_id | 사망 히트맵, 난이도 급등 | analytics |
| choice_made | 분기 결정 | choice_id, option_id, options_shown | 선택 분포 | analytics |
| currency_source | 재화 획득 | currency, amount, source_id, balance_before, balance_after | 인플레이션 | analytics |
| currency_sink | 재화 소모 | currency, amount, sink_id, balance_before, balance_after | 기아, 소모처 건전성 | analytics |
| setting_changed | 설정 변경 | setting_id, value, first_change | 접근성 사용률 | analytics |
| purchase | 구매 단계 | sku, stage, price_local, currency_code, fail_reason | 상점 퍼널 | commerce |
| perf_sample | 주기 샘플 | p50_ms, p95_ms, p99_ms, scene_id | 성능 회귀 | diagnostics |

광고 식별자는 별도 목적이므로 이 표에 넣지 않는다.

## 7. 지표와 기준치

### 리텐션과 세션

GameAnalytics 2024년 1분기 스냅숏(1만 개 이상 프로젝트, MAU 27억): D1 중앙값 22.91%, D7 4.2%, D28 0.85%, 상위 사분위 iOS D1 31~33% (출처: GameAnalytics Q1 2024, https://www.gameanalytics.com/reports/mobile-games-benchmarks-q1-2024).

GameAnalytics 2025 보고서(2024년 1월 1일부터 12월 31일, 게임 11,600개, 평균 MAU 14.8억):

| 지표 | 하위 25% | 중앙값 | 상위 25% |
|-|-|-|-|
| D1 | 10~11.5% | 약 17% | 26.48~27.69% |
| D7 | 약 1.5% | 3.42~3.94% | 7~8% |
| D28 | 약 0% | 0.9~1.1% | 2.6~3.0% |

게임의 75%가 D28 3%를 넘지 못한다. 아시아의 지역 중앙값은 D1 17.57%, D7 3.14%, D28 0.75%다 (출처: GameAnalytics 2025, https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks).

두 자료의 D1 중앙값이 약 6%p 다르다. 이 스킬은 연간 전체를 덮는 2025 보고서를 기준선으로, 분기 스냅숏은 계절 비교용으로 쓴다. "D1 40%, D7 20%, D30 10%"는 현재 중앙값과 모순되는 옛 경험칙이라 상위권 표지로만 쓰고 기준선으로 쓰지 않는다. 장르별 수치가 따로 있으면 장르 기준을 우선한다.

세션: 중앙값 5~6분, 상위 사분위 8~9분, 미드코어 10~15분, 하루 평균 약 4회(미드코어 6~7회), 일일 플레이 시간 중앙값 22분 (출처: GameDev Reports, https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks; Udonis, https://www.blog.udonis.co/mobile-marketing/mobile-games/session-length). 설계 귀결: 모바일 핵심 루프는 3~7분 안에 만족스러운 멈춤 지점에 도달하고, 모든 화면은 임의 시점 중단을 견뎌야 한다(references/platform-lenses.md 참조).

매출 항등식: Revenue = DAU x ARPDAU이고 DAU는 설치 수와 리텐션 곡선의 함수다. 리텐션 수정과 ARPDAU 수정은 서로 대체되는 레버가 아니다 (출처: Playio, https://blog.playio.co/arpdau-benchmarks-mobile-games).

### Steam 지표

2026년 분석은 유료 Steam 출시 전체 중앙값을 위시리스트 100개당 첫 주 10~11개로 보며 개별 결과는 10~20배씩 흔들린다. 위시리스트가 많을수록 알고리즘 노출이 늘어나므로 이 비율은 순수 전환율이 아니다 (출처: GameDiscoverCo, https://newsletter.gamediscover.co/p/the-state-of-steam-wishlist-conversions; Steam Page Analyzer, https://www.steampageanalyzer.com/blog/steam-store-page-conversion-benchmarks). 비교 대상의 성공은 조사 단서이지 이 게임의 예측이 아니다.

Steam 리뷰 등급(Valve 공식 표는 없고 커뮤니티 관측으로 일관된 경계):

| 라벨 | 긍정 비율 | 최소 리뷰 수 |
|-|-|-|
| Overwhelmingly Positive | 95% 이상 | 500 이상 |
| Very Positive | 80% 이상 | 50 이상 |
| Positive | 80% 이상 | 10~49 |
| Mostly Positive | 70~79% | 10 이상 |
| Mixed | 40~69% | 10 이상 |
| Mostly Negative | 20~39% | 10 이상 |

관측된 최고 Mostly Positive는 79.984%, 최저 Very Positive는 정확히 80.000%다. 79.9%와 80.0%의 차이가 스토어 라벨을 바꾸므로 플레이어 1%에게 걸리는 고칠 수 있는 불만 하나가 큰 상업적 가치를 갖는다 (출처: Steam Page Analyzer, https://www.steampageanalyzer.com/blog/steam-review-score-thresholds; Bugnet, https://bugnet.io/blog/steam-review-score-thresholds-explained).

## 8. 개인정보 제약

GDPR: 기기 식별자, IP 주소, 광고 ID를 담은 텔레메트리는 개인정보다. 동의는 자유롭고, 구체적이고, 고지되고, 명확하며, 목적별로 분리 가능해야 한다. 분석과 광고는 별개 목적이다. 안드로이드 앱 측정 연구에서 게임 앱은 유효한 동의 전에 광고 식별자를 제3자에게 보내는 주요 위반원이었다 (출처: arXiv, https://arxiv.org/pdf/2602.20222). GDPR-K의 디지털 동의 연령은 회원국별로 13~16세라 동의 흐름을 지역별로 분기해야 하며, 자기 신고형 연령 확인만으로 부족하다고 보는 관할이 있으므로(예: 영국 Online Safety Act 연령 확인 의무, 2025-07-25 시행, https://www.gov.uk/government/news/whats-changing-for-children-on-social-media-from-25-july-2025) 대상 관할 요건을 확인한다.

COPPA(미국, 13세 미만): FTC 2025년 개정은 생체 식별자와 정부 발급 식별자를 개인정보에 추가하고(영구 식별자와 위치는 2013년부터 포함), 표적 광고 목적 제3자 공개에 별도 동의와 서면 보존 정책을 요구한다. 2025년 6월 23일 시행, 준수 기한 2026년 4월 22일 (출처: FTC, https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-finalizes-changes-childrens-privacy-rule-limiting-companies-ability-monetize-kids-data; Cookie-Script, https://cookie-script.com/guides/kid-safe-online-a-practical-guide-to-coppa-gdpr-k-age-verification-and-parental-consent-management-with-your-cmp; Pandectes, https://pandectes.io/blog/childrens-online-privacy-rules-around-coppa-gdpr-k-age-verification/).

한국 개인정보 보호법(PIPA): 개정 시행령이 2024년 3월 15일, 동의 일반 원칙을 정한 제17조 제1항이 2024년 9월 15일 시행되었다. 묶음 동의는 허용되지 않고, 동의 없는 수집은 제15조 제1항 각 호(계약 체결·이행, 법률상 의무, 급박한 생명·신체·재산 이익, 명백히 우선하는 정당한 이익 등)에 해당할 때만 가능하다 (출처: Kim & Chang, https://www.kimchang.com/en/insights/detail.kc?sch_section=4&idx=30360; Securiti, https://securiti.ai/south-korea-personal-information-protection-act/).

실무 규칙:
- 채팅 내용, 실명, 정밀 위치를 기본으로 기록하지 않는다.
- 분석에 쓰는 플레이어 식별자는 해시하고 솔트를 친다.
- 이벤트와 목적의 대응표를 유지해 목적별 동의 철회를 이행한다.
- 광고 SDK는 앱 시작이 아니라 동의 이후에 초기화한다.
- 아동 대상 가능성이 있으면 references/ethics-monetization-and-regulation.md의 연령 적합 설계를 따른다.

## 9. 텔레메트리에서 튜닝으로

텔레메트리는 증상을 보여주고 원인은 플레이테스트가 확인한다. 순서는 신호, 가설, 조정, 재측정이다. 조정 도구와 곡선 수식은 references/loops-progression-economy.md를 따른다.

| 신호 | 판독 | 조정 레버 | 검증 |
|-|-|-|-|
| 특정 level_end의 실패율과 시도 수 급등, 그 직후 이탈 | 난이도 벽 | 해당 구간 요구치 완화, 복구 비용 축소. scripts/curve-sim.mjs의 wall 플래그로 곡선 재확인 | 다음 코호트 해당 단계 완료율, 플레이테스트 2회차 |
| player_death가 한 좌표에 밀집 | 레벨 설계 결함 또는 가독성 문제 | 위협 가시성, 엄폐, 체크포인트 위치 | 사망 히트맵 재생성, 해당 구간 영상 관찰 |
| currency_source 합이 sink 합을 계속 앞섬, 잔액 중앙값 상승 | 인플레이션 | sink 추가 또는 source 감축. curve-sim.mjs inflation 플래그 | 주간 잔액 분포, 가격 대비 구매력 |
| 잔액이 비용 아래에 머물고 구매 시도 실패 누적 | 기아 | source 증가 또는 비용 인하. curve-sim.mjs starvation 플래그 | 첫 구매 도달 시간 |
| choice_made가 한 선택지에 80% 이상 쏠림 | 지배 전략 또는 선택지 제시 문제 | 비용 곡선, payoff matrix 재계산 | 선택 분포 재측정, 인터뷰 |
| tutorial_step 한 단계에서 급락 | FTUE 결함 | references/onboarding-and-ftue.md의 단계 재설계 | 해당 단계 완료율 A/B |

경제는 전체 기간이 아니라 주간이나 월간처럼 반복되는 창 안에서 균형을 맞춘다 (출처: Lost Garden, https://lostgarden.com/2021/12/12/value-chains/). 관측된 이탈 곡선은 의도한 interest curve와 같은 빌드에서 겹쳐 보고, 이탈 지점을 특정 루프에 귀속시킨다. 논쟁이 되는 변경은 다시 플레이테스트로 판정한다 (출처: Valve cabal 발표, https://www.gamedevs.org/uploads/valve-design-process-for-creating-half-life2.ppt). 수익화 지표를 올리는 조정이 references/ethics-monetization-and-regulation.md의 다크 패턴에 해당하면 채택하지 않는다.

## 체크리스트

- 모든 세션에 하나의 질문과 관찰 가능한 합격 신호가 문서로 있는가.
- 참가자가 숙련 등급별, 플랫폼별로 5명씩 배정되었는가.
- 과제가 UI 지시가 아니라 플레이어 목표로 쓰였고, 막힘 기준과 개입 기록이 있는가.
- 관찰 기록에서 증거와 해석이 다른 칸에 있는가.
- 설문에 PXI 또는 miniPXI가 쓰였는가. GEQ를 썼다면 요인 구조 논쟁을 명시했는가.
- 모든 발견 사항이 증거, 결과, 확신도, 가장 작은 교정 행동, 검증 방법을 갖추었는가.
- 증거 매니페스트가 캡처 전에 선언되었고 실패 슬롯이 FAIL로 남아 있는가.
- 에이전트 자동 실행이나 스크린샷을 사람 플레이테스트, 타이밍, 성능의 증거로 쓰지 않았는가.
- 퍼널 이벤트가 성공과 실패를 모두 기록하고, 봉투에 schema_version과 session_seq가 있는가.
- 경제 이벤트가 source와 sink를 분리해 전후 잔액을 기록하고, 사망 이벤트에 좌표가 있는가.
- 채팅 내용, 실명, 정밀 위치를 기록하지 않고 식별자를 솔트 해시로 저장하는가.
- 광고 SDK가 동의 이후에만 초기화되는가.
- 리텐션 기준선으로 GameAnalytics 2025 중앙값을 쓰고 40/20/10 경험칙을 쓰지 않았는가.
- A/B 테스트가 사전 표본 계산, 플레이어 단위 배정, A/A 검증을 거쳤는가.
- 튜닝 변경마다 신호, 가설, 조정, 재측정 기록이 있는가.

## 출처

- https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/
- https://www.nngroup.com/articles/5-test-users-qual-quant/
- https://www.researchgate.net/publication/200553185_Why_and_when_five_test_users_aren't_enough
- https://dl.acm.org/doi/10.5555/772072.772128
- https://www.gamedeveloper.com/game-platforms/valve-s-faliszek-playtesters-aren-t-idiots-it-s-you
- https://www.gamedeveloper.com/design/10-years-of-design-lessons-from-em-portal-em-s-kim-swift
- https://www.gamedevs.org/uploads/valve-design-process-for-creating-half-life2.ppt
- https://en.wikipedia.org/wiki/RITE_Method
- https://uxpamagazine.org/get_it_rite/
- https://gameaccessibilityguidelines.com/intermediate/
- https://gameaccessibilityguidelines.com/advanced/
- https://dl.acm.org/doi/10.1145/3242671.3242683
- https://research.tue.nl/en/publications/the-game-experience-questionnaire/
- https://selfdeterminationtheory.org/player-experience-of-needs-satisfaction-pens/
- https://www.sciencedirect.com/science/article/pii/S1071581919301302
- https://dl.acm.org/doi/10.1145/3613904.3642270
- https://dl.acm.org/doi/10.1145/3549507
- https://www.emhance.ai/blog/best-playtesting-tools-for-games-in-2026
- https://www.researchgate.net/publication/326671034_Biometric_Storyboards_A_Games_User_Research_Approach_for_Improving_Qualitative_Evaluations_of_Player_Experience
- https://halo.fandom.com/wiki/Heatmaps
- https://andersdrachen.com/wp-content/uploads/2014/07/spatialgameanalytics_cig2013.pdf
- https://www.devtodev.com/education/articles/en/351/a-b-testing-in-liveops
- https://theliveopsstandard.com/ab-tests-and-experiments-in-games/
- https://docs.unity.com/en-us/game-overrides/ab-testing
- https://github.com/openai/plugins
- https://github.com/kalelooz/game-x
- https://github.com/majidmanzarpour/threejs-game-skills
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://www.gameanalytics.com/reports/mobile-games-benchmarks-q1-2024
- https://www.gameanalytics.com/reports/2025-mobile-gaming-benchmarks
- https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks
- https://www.blog.udonis.co/mobile-marketing/mobile-games/session-length
- https://blog.playio.co/arpdau-benchmarks-mobile-games
- https://newsletter.gamediscover.co/p/the-state-of-steam-wishlist-conversions
- https://www.steampageanalyzer.com/blog/steam-store-page-conversion-benchmarks
- https://www.steampageanalyzer.com/blog/steam-review-score-thresholds
- https://bugnet.io/blog/steam-review-score-thresholds-explained
- https://arxiv.org/pdf/2602.20222
- https://www.gov.uk/government/news/whats-changing-for-children-on-social-media-from-25-july-2025
- https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-finalizes-changes-childrens-privacy-rule-limiting-companies-ability-monetize-kids-data
- https://eur-lex.europa.eu/eli/dir/2019/2161/oj/eng
- https://cookie-script.com/guides/kid-safe-online-a-practical-guide-to-coppa-gdpr-k-age-verification-and-parental-consent-management-with-your-cmp
- https://pandectes.io/blog/childrens-online-privacy-rules-around-coppa-gdpr-k-age-verification/
- https://www.kimchang.com/en/insights/detail.kc?sch_section=4&idx=30360
- https://securiti.ai/south-korea-personal-information-protection-act/
- https://lostgarden.com/2021/12/12/value-chains/
