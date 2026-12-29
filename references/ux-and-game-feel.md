# UX 프레임워크와 게임 필(Game Feel)

언제 읽는가: 조작감, 피드백, HUD 인지 부하, 휴리스틱 평가를 설계하거나 점검할 때.
연관 문서: references/ui-hud-principles.md, references/onboarding-and-ftue.md, references/accessibility.md, references/playtesting-and-telemetry.md.

## 목차

- [1. 게임 UX 프레임워크](#1-게임-ux-프레임워크)
- [2. 게임 필](#2-게임-필)
- [3. agas game-feel 패턴](#3-agas-game-feel-패턴)
- [4. 모든 행동에 피드백: 매트릭스](#4-모든-행동에-피드백-매트릭스)
- [5. 주스 예산 규칙](#5-주스-예산-규칙)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 게임 UX 프레임워크

### 1.1 Hodent: 사용성(usability)과 몰입 가능성(engage-ability)

Celia Hodent는 게임 UX를 두 축으로 나눈다. 사용성은 "플레이어가 게임을 조작할 수 있는가", engage-ability는 "동기, 감정, 몰입(flow)이 유지되는가"를 묻는다 (출처: IxDF Game UX Twist, https://ixdf.org/literature/article/the-game-ux-twist-usability-principles-for-games).

| 사용성 기둥 | 점검 질문 |
|-|-|
| Signs and feedback | 할 수 있는 행동과 방금 일어난 결과를 알려 주는가 |
| Clarity | 그 신호가 지각 가능하고 모호하지 않은가 (가독 폰트, 대비, 게슈탈트 묶음) |
| Form follows function | 모양만 보고 기능을 추론할 수 있는가 |
| Consistency | 게임 내부와 장르 관습 양쪽에 일관적인가 |
| Minimum workload | 인지, 신체, 주의 부하가 메뉴와 아이콘 해석이 아니라 핵심 경험에 쓰이는가 |
| Error prevention and recovery | 되돌릴 수 없는 실수를 막고, 발생 시 복구할 수 있는가 |
| Flexibility | 숙련도와 능력이 다른 플레이어가 경험을 조정할 수 있는가 |

Engage-ability 기둥은 동기(자기결정성 이론의 유능감, 자율성, 관계성과 외적 보상 스케줄), 감정(존재감, 의미, 놀람, 게임 필 계층), 게임 플로우(명확한 목표, 즉시 피드백, 숙련도에 맞는 도전)다 (출처: Hodent GDC17, https://celiahodent.com/gamers-brain-part-3-ux-engagement-immersion-retention-gdc17-talk/).

### 1.2 Norman 원칙의 게임 번역

Norman의 일곱 원칙 가운데 discoverability를 뺀 여섯(affordance, signifier, constraint, mapping, feedback, conceptual model)을 게임에 옮기면 다음과 같다 (출처: principles.design, https://principles.design/examples/don-norman-s-principles-of-design; uxdesign.cc, https://uxdesign.cc/ux-psychology-principles-seven-fundamental-design-principles-39c420a05f84).

| 원칙 | 게임 표현 |
|-|-|
| Affordance | 캐릭터 컨트롤러가 실제로 잡을 수 있는 턱 지오메트리 |
| Signifier | 잡을 수 있는 턱의 노란 페인트, 분필 자국, 로프 (signifier는 affordance 자체가 아니다) |
| Constraint | 보이지 않는 벽, 쿨다운, 잠긴 문, 스태미나. 임의 제약보다 자연 제약을 우선 |
| Mapping | 스틱 방향과 카메라 기준 이동, 능력 아이콘 배치와 컨트롤러 버튼 배열의 일치 |
| Feedback | 입력 후 100 ms 안의 히트 스파크, 대미지 숫자, 진동, 사운드 |
| Conceptual model | 시스템에 대한 정신 모델. 튜토리얼이 가르친 모델을 중반부가 위반하면 붕괴 |

게임에서 가장 흔한 실패는 존재하는 affordance에 signifier가 없는 경우다. 메커닉은 작동하지만 아무도 그 존재를 모른다.

### 1.3 게임 전용 휴리스틱 세트

게임플레이 평가에는 Nielsen 10개 휴리스틱에 더해 다음 세트를 쓴다.

| 세트 | 구성 | 용도 |
|-|-|-|
| HEP (Desurvire, Caplan, Toth, CHI 2004) | 43개, 4범주: gameplay, game story, mechanics, usability | 초기 프로토타입과 목업. 사용자 테스트와 다른 문제를 찾으므로 병행 (출처: ACM, https://dl.acm.org/doi/10.1145/985921.986102) |
| PLAY (Desurvire, Wiberg, HCII 2009) | HEP 후속. 숙련 발달, 튜토리얼, 전략, 도전 추가, RTS/액션어드벤처/FPS 장르 세트 | 장르별 심화 평가 (출처: Springer, https://link.springer.com/chapter/10.1007/978-3-642-02774-1_60) |
| Pinelle, Wong, Stach (CHI 2008) | PC 게임 리뷰 108건에서 도출한 10개 | 게임 사용성을 "플레이어가 게임을 배우고, 조작하고, 이해하는 정도"로 정의. 재미는 제외 |
| Korhonen, Koivisto (MobileHCI 2006) | 3모듈: Game Usability, Mobility, Gameplay | Mobility 모듈이 중단, 한 손 조작, 조명 변화, 배터리를 다룸 (출처: ACM, https://dl.acm.org/doi/10.1145/1152215.1152218). 2007년 멀티플레이 모듈 추가 (출처: ACM, https://dl.acm.org/doi/10.1145/1306813.1306828) |

Pinelle 10개 항목: 행동에 일관된 반응; 영상, 음향, 난이도, 게임 속도 사용자 설정; 컴퓨터 제어 유닛의 예측 가능하고 합리적인 행동; 현재 행동에 맞는 가리지 않는 시야; 플레이 불가 콘텐츠와 반복 콘텐츠 건너뛰기; 직관적이고 재설정 가능한 입력 매핑; 다루기 쉽고 감도와 반응성이 적절한 조작; 게임 상태 정보 제공; 설명, 훈련, 도움말 제공; 해석이 쉽고 미시 관리 필요를 줄이는 시각 표현 (출처: Pinelle, Wong, Stach 2008, https://www.semanticscholar.org/paper/Heuristic-evaluation-for-games:-usability-for-video-Pinelle-Wong/60b1063b7bec0a5a90213fcb4b17e0e855797a1c).

운영 규칙: 휴리스틱 평가는 인터페이스와 전달(conveyance) 문제를 찾고 "핵심 루프가 지루하다"는 찾지 못한다. 빌드 N에는 휴리스틱, 빌드 N+1에는 플레이테스트를 돌려 둘을 분리한다 (출처: Experience Research Society, https://experienceresearchsociety.org/ux-methods/playability-heuristics/). 플레이테스트 절차는 references/playtesting-and-telemetry.md 참조.

### 1.4 인지 부하와 HUD의 작업 기억 한도

Miller의 7 ± 2는 대중적 수치이고 (출처: Laws of UX, https://lawsofux.com/millers-law/), Cowan의 재분석은 실용 한도를 약 4 청크로 본다. 새 정보는 간격을 두어 제시하고, 한 메커닉을 연습시킨 뒤 다음을 소개한다 (출처: IxDF working memory, https://ixdf.org/literature/article/design-for-working-memory-players-will-remember-what-matters; Nielsen cognitive load, https://jakobnielsenphd.substack.com/p/cognitive-load).

이 스킬이 채택하는 HUD 예산:

- 전투 중 동시에 변하며 추적해야 하는 HUD 요소는 4개에서 5개 이하. 초과분은 요청형, 디제틱(diegetic), 또는 복합 지표 하나로 합친다. 이는 측정값이 아니라 작업 기억 연구에서 유도한 휴리스틱이다.
- 데스크톱 상시 HUD는 뷰포트의 약 20에서 25 퍼센트 이하, 주 클러스터 하나와 작은 보조 클러스터 하나, 화면 중앙과 하단 중앙은 일반 플레이 중 비운다. 첫 화면은 몇 초 안에 플레이 가능하게 읽혀야 한다 (출처: openai game-studio, https://github.com/openai/plugins).
- 배치 규칙 세부는 references/ui-hud-principles.md와 references/ui-layout-and-screens.md 참조.

### 1.5 의도된 마찰과 우발적 마찰

모든 불편을 없애면 결정의 무게도 사라진다. 장르가 약속한 어려움(로그라이크의 영구 사망, 생존 게임의 자원 고갈, 익스트랙션의 장비 손실)은 지키고, 그 어려움과 무관한 불편만 지운다. 이 스킬은 아래 질문으로 판별한다.

| 질문 | 예이면 | 아니면 |
|-|-|-|
| 이 불편이 장르 판타지나 핵심 결정의 일부인가 | 의도된 마찰 후보 | 우발적 마찰 |
| 없애면 플레이어의 선택이 덜 중요해지는가 | 의도된 마찰 후보 | 우발적 마찰 |
| 같은 전략적 선택을 덜 부담스러운 입력으로 줄 수 있는가 | 입력을 바꾸고 선택은 남긴다 | 유지 |
| 되돌릴 수 없는 행동(구매, 삭제, 강화 소모)의 오류를 막는 확인인가 | 유지한다. 확인은 명시적이고 별도인 동작으로 (references/ethics-monetization-and-regulation.md) | 제거 후보 |
| 접근성 설정(홀드 대 토글, 반복 입력 대체, 자동 진행)과 충돌하는가 | 접근성 설정이 우선한다 (references/accessibility.md) | 판단 유지 |

우발적 마찰의 흔한 형태: 화면마다 다른 버튼 위치와 용어, 같은 정보를 찾으러 메뉴를 오가는 왕복, 결과가 뻔한 확인 창의 연속. 다음 둘은 위 질문으로 핵심 재미나 선택에 기여하지 않는다고 확인된 경우에만 우발적 마찰로 본다: 이미 숙달한 구간의 수동 반복(장르에 따라 자동 소탕이나 건너뛰기로 대체), 한 재료를 한 콘텐츠에서만 얻게 해 생기는 강제 반복. 반복 숙련이나 특정 보스 재료가 핵심 루프인 게임에서는 의도된 마찰이다.

## 2. 게임 필

### 2.1 Swink의 정의

Steve Swink는 게임 필을 "시뮬레이션된 공간 안의 가상 객체를 실시간으로 조작하는 경험이며, 그 상호작용이 폴리시(polish)로 강조된 것"으로 정의한다 (출처: Swink Game Feel ch.1, http://mycours.es/gamedesign2014/files/2014/10/Game-Feel-Steve-Swink-chapter-1.pdf).

1. Real-time control: 입력이 플레이어 자신의 행동으로 귀속될 만큼 빠르게 지각 가능한 반응을 만든다. 입력 응답 지연 100 ms 미만.
2. Simulated space: 이동과 충돌이 있는 2D 또는 3D 공간이 속도, 중력, 무게를 전달한다.
3. Polish: 아트, 사운드, 애니메이션, 이펙트가 그 공간 속 조작 감각을 판다.

Pichlmair와 Johansen(2020)은 200개 이상의 자료를 분석해 Physicality(튜닝), Amplification(주싱), Support(간소화, 플레이어 의도 해석)의 세 영역으로 나눈다. 코요테 타임, 무적 프레임, 코너 보정, 버튼 캐싱, 조준 보조는 Support에 속한다 (출처: Designing Game Feel survey, https://arxiv.org/pdf/2011.09201).

### 2.2 반응성 임계와 입력 지연 예산

| 계층 | 수치 | 출처 |
|-|-|-|
| Swink 실시간 조작 임계 | 입력 응답 지연 100 ms 미만 | http://mycours.es/gamedesign2014/files/2014/10/Game-Feel-Steve-Swink-chapter-1.pdf |
| 60 fps 한 프레임 | 16.7 ms | https://www.gameriously.com/how-to-tune-nvidia-reflex-and-in-game-settings-to-hit-sub-10ms-system-latency |
| 120 fps 한 프레임 | 8.3 ms | 1000 / 120 산술 |
| 종단 시스템 지연 "excellent" | 30 ms 미만 (이 스킬의 채택 규칙) | 시스템 지연 정의와 측정: NVIDIA Reflex, https://www.nvidia.com/en-us/geforce/technologies/reflex/ |
| "great" / "usable" | 30에서 45 ms / 45에서 60 ms (이 스킬의 채택 규칙) | 같은 출처 |
| 숙련 FPS 플레이어 변별 하한 | 15 ms까지 | https://arxiv.org/pdf/2202.06429 |
| 클라우드 왕복 QoE 상한 | 약 80 ms | https://www.kom.tu-darmstadt.de/papers/LWD+14.pdf |

예산 규칙: 입력 샘플링과 시뮬레이션 1프레임, 렌더 1프레임, 표시와 스캔아웃 1프레임을 합하면 60 fps에서 약 50 ms, 120 fps에서 약 25 ms가 추가 버퍼링 이전의 바닥이다. 60 fps에서 렌더 큐가 한 프레임 늘 때마다 16.7 ms를 잃는다. 렌더러 최적화보다 렌더 큐 축소가 대개 싸다. 측정은 click-to-photon으로 한다 (출처: NVIDIA Reflex, https://developer.nvidia.com/performance-rendering-tools/reflex).

### 2.3 코요테 타임과 입력 버퍼

| 메커닉 | 창 | 출처 |
|-|-|-|
| 코요테 타임, Celeste | 턱을 떠난 뒤 0.10초 (60 fps에서 6프레임, `JumpGraceTime = 0.1f`) | https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs |
| 코요테 타임, 흔한 관행 | 5에서 8프레임 (60 fps에서 약 83에서 133 ms) | https://www.gamejuice.co.uk/articles/coyote-time-input-buffering |
| 점프 버퍼, 일반 권장 | 6에서 9프레임 (100에서 150 ms) | https://www.gamejuice.co.uk/articles/coyote-time-input-buffering |
| 점프 버퍼, Mario / Braid | 1에서 2프레임 / 0.23초 | https://arxiv.org/pdf/2011.09201 |
| agas(awesome-gamedev-agent-skills) 상수 | BUFFER 0.12 s, COYOTE 0.10 s | https://github.com/gamedev-skills/awesome-gamedev-agent-skills |

이 스킬의 채택값은 코요테 0.10초(60 fps에서 6프레임)이고, 5에서 8프레임은 흔한 관행 범위다. 창은 프레임이 아니라 초로 저장한다. 0.10 s 코요테는 60 fps에서 6프레임, 120 fps에서 12프레임이 되고, 0.12 s 버퍼는 각각 7.2프레임과 14.4프레임이 되어 체감이 프레임레이트와 무관해진다. 버퍼 창은 코요테 창보다 길어도 된다. 늦게 인정된 점프는 관대함으로 느껴지지만 늦게 인정된 발판은 땅이 움직인 것처럼 느껴진다. 버퍼는 발동 시 소모하고 점프 성공 시 코요테를 리셋해 한 번 입력이 한 번 행동이 되게 한다.

Godot 4.7 GDScript (agas input-systems, 원문 유지):

```gdscript
# Buffer: a jump pressed slightly BEFORE landing still triggers on touchdown.
# Coyote: a jump pressed slightly AFTER walking off a ledge still works.
const BUFFER := 0.12   # seconds an early press stays "remembered"
const COYOTE := 0.10   # seconds after leaving ground you can still jump
var _buffer_timer := 0.0
var _coyote_timer := 0.0

func _physics_process(dt):
    _buffer_timer -= dt
    _coyote_timer = COYOTE if is_on_floor() else _coyote_timer - dt
    if Input.is_action_just_pressed("jump"):
        _buffer_timer = BUFFER                  # remember the press
    if _buffer_timer > 0.0 and _coyote_timer > 0.0:
        velocity.y = JUMP_VELOCITY
        _buffer_timer = 0.0; _coyote_timer = 0.0  # consume both so it fires once
```

### 2.4 히트 스톱

히트 스톱은 접촉 순간 충돌한 캐릭터를 멈춘다. 충돌 발생을 확정하고, 눈이 인식할 몇 프레임을 주고, 팔다리를 멈추게 한 힘을 암시하며, 공격자에게 캔슬 확인 창을 준다 (출처: critpoints, https://critpoints.net/2017/05/17/hitstophitfreezehitlaghitpausehitshit/). Street Fighter V 가드 히트 스톱은 약 8, 중 12, 강 15프레임, 60 fps에서 133, 200, 250 ms다 (출처: Shoryuken, http://shoryuken.com/2016/06/07/hitstop-in-street-fighter-v-kens-not-so-little-secret/).

Freeze frame은 게임 시간 전체를 멈추고, 히트 스톱은 충돌한 객체만 멈춘다 (출처: https://arxiv.org/pdf/2011.09201). 비격투 장르 이식 규칙: 대미지나 충격 무게에 비례시키고, 약타는 약 5프레임 미만으로 두어 DPS 빌드가 둔해지지 않게 하며, 카메라나 플레이어가 피하는 투사체에는 적용하지 않는다. agas는 0.04 s(약타)에서 0.15 s(강타)를 권장하고 공격자와 대상만 멈추는 방식을 허용한다.

출처 간 차이: agas 코드 예시는 `Engine.time_scale`로 전역을 늦춘다. 이는 freeze frame에 가깝다. 이 스킬은 단일 플레이어 액션에서는 전역 방식을 허용하고, 다수 객체가 동시에 움직이는 전투나 멀티플레이에서는 대상 한정 정지를 채택한다.

### 2.5 스크린 셰이크

Jan Willem Nijman(Vlambeer)의 "The Art of Screenshake"(2013)는 밋밋한 횡스크롤 슈터에 30개의 작은 수정을 차례로 적용한다. 문서화된 예는 사격 반대 방향으로 화면을 살짝 흔들기와 적이 33 퍼센트 확률로 무해하게 폭발하기(변주를 필 기법으로 사용) 두 가지다 (출처: Game Developer, https://www.gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games). 나머지 범주(큰 탄, 빠른 탄, 총구 화염, 히트 스톱, 조준점 방향 카메라, 시체와 탄피의 영속성, 넉백, 반동, 무작위 변주)는 강연 영상과 재현 실험에서 재구성된 것이다 (출처: talk video, https://www.youtube.com/watch?v=AJdEqssNZ-U; Blue Tengu, https://www.bluetengu.com/2014/12/12/art-of-screenshake-experiments/).

셰이크 규칙:

- 0에서 1의 trauma 값을 두고 시간에 따라 감쇠시킨다. 오프셋과 회전에는 trauma의 제곱이나 세제곱을 적용한다.
- 매 프레임 난수가 아니라 부드러운 노이즈로 구동한다. 난수는 충격이 아니라 잡음처럼 읽힌다.
- 최대 변위는 세이프 에어리어 여백보다 충분히 작게 잡는다.
- 0 위치가 있는 셰이크 강도 슬라이더를 반드시 출시한다 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/; XAG 117, https://learn.microsoft.com/en-us/gaming/accessibility/xag-version-history).

agas 튜닝 시작값: `max_offset = (8..16, 6..10) px`, `max_roll = 0.05..0.12 rad`, `decay = 1.0..1.5` trauma/sec, 타격당 trauma 0.15(약)에서 0.8(강) (출처: agas game-feel, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

### 2.6 Juice it or lose it와 반론

Martin Jonasson과 Petri Purho의 "Juice it or lose it"(GDC Europe 2012)는 회색 벽돌깨기에 효과를 하나씩 더해 즐거운 게임으로 바꾸고, 효과별 슬라이더가 있는 브라우저 데모로 이 분야의 표준 시연이 되었다 (출처: 강연 영상, https://www.youtube.com/watch?v=Fy0aCDmgnxg; roblog, https://roblog.co.uk/2024/03/juicy-games/). 반론은 과도한 주싱이 가독성을 묻는다는 것이다 (출처: Game Developer, https://www.gamedeveloper.com/design/video-indies-resist-the-urge-to-juice-it-or-lose-it-). 이 스킬의 채택 규칙: 모든 주스 효과는 상태를 전달하거나 행동을 보상해야 하며, 둘 다 아닌 효과는 프레임 시간과 가독성을 소모하는 잡음이다.

### 2.7 대미지 숫자

대미지 숫자는 Amplification과 Support에 걸친 impact marker다. 규칙: 겹침 방지를 위해 생성 오프셋을 무작위화하고, 크기는 절대값이 아니라 최대 체력 대비 비율로 조정하고, 치명타는 색만이 아니라 형태와 크기로 구분하고 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/), 끄는 옵션을 둔다. agas 규칙: 위로 떠오르며 페이드하고, 수평 방향 무작위 드리프트와 ease-out을 쓴다.

### 2.8 애니메이션 12원칙의 UI 적용

Disney 12원칙은 인터페이스와 전투 피드백에 대응된다 (출처: IxDF UI animation, https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design). 게임 UI에서 비중이 큰 원칙:

| 원칙 | 게임 UI 적용 |
|-|-|
| Squash and stretch | 버튼 누름 변형이 사운드 없이 촉감을 준다. 부피 보존: 한 축을 늘리면 다른 축을 줄인다 |
| Anticipation | 윈드업 프레임이 결과 전에 입력 접수를 알린다 |
| Slow in and slow out, Timing | 선형 이동은 기계적, ease-out은 물리적으로 읽힌다 |
| Follow through and overlapping action | 패널이 멈춘 뒤 내용물이 약간 늦게 안착한다 |

Staging(한 순간에 주 이벤트 하나), Exaggeration(짧게 과장 후 휴지로 복귀), Arcs(획득 아이템이 곡선으로 인벤토리에 비행)도 UI에 쓰인다. 나머지는 UI 코드보다 아트 제작 원칙이다.

## 3. agas game-feel 패턴

핵심 원칙: "만족스러운 타격 하나는 보통 약 100 ms 안에 함께 터지는 5개에서 8개의 작은 반응이다: 사운드, 파티클, 짧은 히트 스톱, 플래시, 넉백, 작은 셰이크, 숫자 팝." 두 규칙: 짧게 과장하고 휴지로 돌아온다, 주스를 이벤트 중요도에 비례시킨다 (출처: agas game-feel, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

7단계 작업 흐름: 1. 이벤트 훅(`on_hit`, `on_land`, `on_pickup`, `on_death`, `on_fire`)이 있는지 확인하고 없으면 먼저 추가한다. 2. 이벤트별 채널을 고른다. 2개에서 3개로 시작해 읽힐 때까지 더하고 멈춘다. 3. 선형이 아닌 이징. 4. 히트 스톱과 셰이크는 충격에만. 5. 피드백을 핵심 시뮬레이션에서 분리한다(셰이크는 카메라, 히트 스톱은 time scale이나 실시간 일시정지). 6. 중요도 티어로 튜닝. 7. 직접 플레이하며 확인.

Godot 4.7 GDScript, trauma 기반 셰이크:

```gdscript
# Godot 4.7. Store trauma 0..1; shake = trauma^2 so small hits barely move, big hits punch.
# Drives a Camera2D OFFSET (the visual), never the player body. Decays every frame.
@export var decay := 1.2          # trauma lost per second
@export var max_offset := Vector2(12, 8)
@export var max_roll := 0.1       # radians
var trauma := 0.0
var _t := 0.0

func add_trauma(amount: float) -> void:
    trauma = clampf(trauma + amount, 0.0, 1.0)   # hits ADD; they don't reset

func _process(dt: float) -> void:
    if trauma <= 0.0: return
    trauma = maxf(trauma - decay * dt, 0.0)
    var shake := trauma * trauma                  # quadratic: gentle low, sharp high
    _t += dt * 30.0
    # Smooth pseudo-random via sampled noise/sin, NOT rand each frame (that buzzes).
    offset = Vector2(max_offset.x * shake * sin(_t * 1.7),
                     max_offset.y * shake * sin(_t * 2.3))
    rotation = max_roll * shake * sin(_t * 1.1)
# Unity 6.3 LTS: identical model on a CinemachineCamera via CinemachineBasicMultiChannelPerlin
# (set AmplitudeGain/FrequencyGain from trauma^2) (see references/level-narrative-systems.md).
```

Godot 4.7 GDScript, 애드온 없는 노이즈 샘플러:

```gdscript
# 1D value-noise-ish sampler without an addon: layered sines at incommensurate rates.
func _shake_axis(seed: float, t: float) -> float:
    return 0.6 * sin(t * 11.0 + seed) + 0.4 * sin(t * 23.0 + seed * 2.0)
```

Godot 4.7 GDScript, 히트 스톱:

```gdscript
# Godot 4.7. Drop time scale, then restore after a REAL-TIME delay (unaffected by time_scale).
func hit_stop(duration := 0.08, scale := 0.05) -> void:
    Engine.time_scale = scale
    # 4th arg ignore_time_scale=true → the timer still fires while the game is frozen.
    await get_tree().create_timer(duration, true, false, true).timeout
    Engine.time_scale = 1.0
```

Unity 6.3 LTS C#, 히트 스톱:

```csharp
// Unity 6.3 LTS (C#). WaitForSecondsRealtime ignores Time.timeScale, so the timer still elapses.
IEnumerator HitStop(float duration = 0.08f, float scale = 0.05f) {
    Time.timeScale = scale;
    yield return new WaitForSecondsRealtime(duration);
    Time.timeScale = 1f;            // RIGHT: real-time wait. WRONG: WaitForSeconds (never resumes at scale 0)
}
```

Godot 4.7 GDScript, 스쿼시 앤드 스트레치 팝:

```gdscript
# Godot 4.7. Conserve volume: stretch one axis, squash the other, then spring back with overshoot.
func pop(node: Node2D) -> void:
    node.scale = Vector2(1.3, 0.7)                       # instant squash on the event
    var tw := create_tween()
    tw.tween_property(node, "scale", Vector2.ONE, 0.18) \
      .set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)   # BACK = overshoots past 1, settles
# RIGHT: ease back (TRANS_BACK/ELASTIC) for life. WRONG: linear tween → mechanical, dead.
```

Unity 6.3 LTS C#, 외부 의존 없는 이징 팝 코루틴 (Unity 6.3 LTS에는 내장 트윈 라이브러리가 없다):

```csharp
// Unity 6.3 LTS: a minimal eased scale "pop" in a coroutine (no external deps).
IEnumerator Pop(Transform t, float dur = 0.18f) {
    var from = new Vector3(1.3f, 0.7f, 1f);
    t.localScale = from;                                     // squash on the event
    for (float e = 0; e < dur; e += Time.deltaTime) {
        float k = e / dur;
        float s = 1f + 2.70158f * Mathf.Pow(k - 1f, 3) + 1.70158f * Mathf.Pow(k - 1f, 2); // ease-out-back: overshoots past 1, settles
        t.localScale = Vector3.LerpUnclamped(from, Vector3.one, s);
        yield return null;
    }
    t.localScale = Vector3.one;
}
```

Godot 4.7 GDScript, 티어별 피드백 묶음:

```gdscript
# One call per event; the tier decides intensity so the whole game stays consistent.
func feedback(event_pos: Vector2, tier: String) -> void:
    match tier:
        "small":  AudioBus.play("tick");  Camera.add_trauma(0.15)
        "medium": AudioBus.play("hit");   Camera.add_trauma(0.4);  hit_stop(0.05); spawn_particles(event_pos, 6)
        "large":  AudioBus.play("boom");  Camera.add_trauma(0.8);  hit_stop(0.12); spawn_particles(event_pos, 30); flash_white(0.06)
```

중요도 티어 표:

| 티어 | Trauma | 히트 스톱 | 파티클 | 추가 | 예시 이벤트 |
|-|-|-|-|-|-|
| small | 0.10에서 0.20 | 없음 | 0에서 4 | tick SFX | 발소리, UI hover, 코인 |
| medium | 0.30에서 0.50 | 0.04에서 0.06 s | 6에서 12 | 플래시 | 일반 타격, 착지, 획득 |
| large | 0.70에서 1.00 | 0.10에서 0.15 s | 20에서 40 | 플래시, 줌, 숫자 | 치명타, 보스 타격, 사망, 폭발 |

이징 표:

| 목적 | 이징 | Godot `Tween` |
|-|-|-|
| UI 팝 인 | overshoot | `TRANS_BACK`, `EASE_OUT` |
| 통통 튀는 착지 | bounce/elastic | `TRANS_ELASTIC`/`TRANS_BOUNCE`, `EASE_OUT` (드물게, 만화적으로 읽힘) |
| 정지, 감속 | ease-out | `TRANS_CUBIC`/`TRANS_QUAD`, `EASE_OUT` (기본값) |
| 예비 동작 | ease-in | `TRANS_CUBIC`, `EASE_IN` |
| 양끝 부드러운 이동 | ease-in-out | `TRANS_SINE`, `EASE_IN_OUT` (카메라, 메뉴 슬라이드) |

나머지 메뉴: 플래시는 1에서 3프레임 흰색 틴트 후 복귀, 넉백은 타격 법선 반대 방향의 짧고 제한된 임펄스와 짧은 조작 잠금, 파티클은 접촉점 단발 버스트이며 반드시 풀링한다. 크로매틱 애버레이션, 비네트, 줌 펀치는 큰 순간에만 짧게 쓴다.

함정 8가지: 카메라 오프셋 대신 플레이어 몸체를 흔들기(충돌과 조준 비동기화), 매 프레임 무작위 오프셋, `WaitForSeconds`나 스케일된 타이머로 히트 스톱(time scale 0에서 재개 불가), 지속 공격의 매 프레임 히트 스톱, 전부 선형 트윈, 영구 과장, 일상 행동의 과잉 주싱, 입력을 막는 피드백.

웹은 Phaser `this.cameras.main.shake()`와 `requestAnimationFrame` 기반 이징을 쓴다. 엔진별 상세는 references/ui-engine-cookbook.md와 references/web-game-ui.md 참조.

## 4. 모든 행동에 피드백: 매트릭스

완결성 규칙: 모든 플레이어 행동은 최소 두 채널(시각과 청각, 또는 시각과 햅틱)로 피드백한다. 실패한 행동은 "입력 미수신"과 "수신했으나 거부"를 구분해 알린다. 이 스킬의 채택 규칙: 조작감 불만은 두 번째 경우부터 의심한다. 이 규칙은 Hodent의 signs and feedback 기둥과 주스 문헌을 결합한 것이다 (출처: IxDF Game UX Twist, https://ixdf.org/literature/article/the-game-ux-twist-usability-principles-for-games). 햅틱은 중복된 세 번째 채널이며 유일한 정보 전달 수단이 되어서는 안 된다 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/).

| 행동 | 시각 | 청각 | 햅틱 | UI |
|-|-|-|-|-|
| 착지 (medium) | 스쿼시 후 TRANS_BACK 복귀, 먼지 6에서 12 | 무게에 비례한 thud | 약한 단발 | 없음 |
| 공격 적중 (medium) | 1에서 3프레임 플래시, 히트 스파크, 넉백 | 타격음 | 짧은 펄스 | 대미지 숫자 |
| 치명타, 보스 타격 (large) | 플래시, 줌 펀치, 파티클 20에서 40 | 강한 타격음 | 강한 펄스 | 형태와 크기가 다른 치명타 숫자 |
| 피격 | 화면 가장자리 붉은 비네트와 형태 표시, 캐릭터 플래시 | 피격음, 방향성 사운드 | 방향성 펄스 | 체력 바 감소 애니메이션 |
| 아이템 획득 | 아이콘이 곡선으로 인벤토리로 비행 | 획득음 | 없음 또는 약한 틱 | 카운터 팝 |
| 입력 거부 (쿨다운, 자원 부족) | 아이콘 흔들림, 회색 처리 | 거부음 (성공음과 구분) | 없음 | 사유 텍스트 ("쿨다운 2초") |
| UI hover, 포커스 | 포커스 링, 스케일 1.05 | 부드러운 tick | 없음 | 포커스 스타일은 색만으로 구분하지 않음 |
| UI 확정 | 버튼 스쿼시 | 확정음 | 선택적 약한 틱 | 화면 전환 |
| 레벨업, 보상 (state change) | 전용 연출, 파티클 | 팡파르 | 선택적 | 변경된 수치 요약 |
| 저체력 위험 | 비네트, 심장박동 형태 표시 | 심장박동 루프 | 선택적 주기 펄스 | 체력 바 강조와 아이콘 |
| 사망 (large) | 슬로모션 또는 freeze frame | 사망 스팅어 | 강한 펄스 | 재시도 버튼에 즉시 포커스 |

## 5. 주스 예산 규칙

강한 모션과 강한 피드백은 상태 변화, 보상, 위험(그리고 온보딩)에만 쓴다. 지속적인 마이크로 애니메이션보다 소수의 의미 있는 전환을 택하고, 비필수 애니메이션은 reduced-motion 설정을 존중하며, 3D HUD 모션이 카메라 모션과 경쟁하지 않게 한다 (출처: openai game-studio, https://github.com/openai/plugins).

운영 규칙:

- 이벤트마다 small, medium, large 중 하나의 티어를 명시한다. 티어 없는 이벤트에는 주스를 붙이지 않는다.
- large 티어는 동일 이벤트 빈도가 초당 1회 이하인 사건에만 쓴다. 초당 여러 번 일어나는 이벤트가 large면 진짜 큰 사건이 묻힌다(agas 함정: 일상 행동 과잉 주싱).
- 한 화면에 동시에 활성인 large 연출은 하나. 두 번째는 medium으로 강등한다.
- 접근성 토글 3개를 기본값과 함께 출시한다: 셰이크 감소(trauma 출력 0에서 100 퍼센트 배율, 기본 약 60에서 80 퍼센트), 플래시 감소(흰색 플래시를 정적 틴트로 대체), 카메라 모션 감소(셰이크 롤과 줌 펀치 제거) (출처: agas game-feel, https://github.com/gamedev-skills/awesome-gamedev-agent-skills). 광과민성 기준은 references/accessibility.md 참조.

## 체크리스트

- [ ] 이벤트 훅(`on_hit`, `on_land`, `on_pickup`, `on_death`, `on_fire`)이 코드에 존재하는가
- [ ] 모든 주스 이벤트에 small, medium, large 티어가 지정되어 있는가
- [ ] 셰이크가 카메라 오프셋에 적용되고 플레이어 몸체나 충돌체를 움직이지 않는가
- [ ] 셰이크가 trauma 제곱 이상과 부드러운 노이즈로 구동되는가 (매 프레임 난수 아님)
- [ ] 히트 스톱 복귀가 실시간 타이머(`ignore_time_scale` 또는 `WaitForSecondsRealtime`)로 되어 있는가
- [ ] 약타 히트 스톱이 약 5프레임 미만이고 카메라와 회피 대상 투사체에 적용되지 않는가
- [ ] 코요테 타임과 입력 버퍼가 초 단위 상수로 정의되고 발동 시 소모되는가
- [ ] 60 fps 기준 입력에서 화면까지 파이프라인이 3프레임(약 50 ms) 이내인가, 추가 렌더 큐가 없는가
- [ ] 모든 플레이어 행동에 최소 2채널 피드백이 있는가
- [ ] 입력 거부 피드백이 성공 피드백과 구분되고 사유를 표시하는가
- [ ] 치명타 숫자가 색 외에 형태나 크기로 구분되고, 대미지 숫자 끄기 옵션이 있는가
- [ ] 트윈에 이징이 쓰이고 파티클이 풀링되는가
- [ ] 셰이크 감소(0 포함), 플래시 감소, 카메라 모션 감소 설정이 있는가
- [ ] 전투 중 동시에 추적할 HUD 요소가 5개 이하이고 상시 HUD가 뷰포트의 25 퍼센트 이하인가
- [ ] 휴리스틱 평가(HEP, Pinelle, 모바일은 Korhonen)를 플레이테스트와 별도 빌드에서 수행했는가
- [ ] 제거하려는 불편마다 1.5의 질문으로 의도된 마찰인지 판별했고, 되돌릴 수 없는 행동의 확인과 접근성 설정은 남겼는가
- [ ] 웹 UI에서 scripts/ui-audit.mjs가 NO_REDUCED_MOTION(애니메이션이 있는데 `prefers-reduced-motion` 없음), HUD_COVERAGE_OVER_BUDGET을 보고하지 않는가

## 출처

- https://ixdf.org/literature/article/the-game-ux-twist-usability-principles-for-games
- https://celiahodent.com/gamers-brain-part-3-ux-engagement-immersion-retention-gdc17-talk/
- https://principles.design/examples/don-norman-s-principles-of-design
- https://uxdesign.cc/ux-psychology-principles-seven-fundamental-design-principles-39c420a05f84
- https://dl.acm.org/doi/10.1145/985921.986102
- https://link.springer.com/chapter/10.1007/978-3-642-02774-1_60
- https://www.semanticscholar.org/paper/Heuristic-evaluation-for-games:-usability-for-video-Pinelle-Wong/60b1063b7bec0a5a90213fcb4b17e0e855797a1c
- https://dl.acm.org/doi/10.1145/1152215.1152218
- https://dl.acm.org/doi/10.1145/1306813.1306828
- https://experienceresearchsociety.org/ux-methods/playability-heuristics/
- https://lawsofux.com/millers-law/
- https://ixdf.org/literature/article/design-for-working-memory-players-will-remember-what-matters
- https://jakobnielsenphd.substack.com/p/cognitive-load
- http://mycours.es/gamedesign2014/files/2014/10/Game-Feel-Steve-Swink-chapter-1.pdf
- https://arxiv.org/pdf/2011.09201
- https://www.gameriously.com/how-to-tune-nvidia-reflex-and-in-game-settings-to-hit-sub-10ms-system-latency
- https://www.nvidia.com/en-us/geforce/technologies/reflex/
- https://arxiv.org/pdf/2202.06429
- https://www.kom.tu-darmstadt.de/papers/LWD+14.pdf
- https://developer.nvidia.com/performance-rendering-tools/reflex
- https://www.gamejuice.co.uk/articles/coyote-time-input-buffering
- https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs
- https://critpoints.net/2017/05/17/hitstophitfreezehitlaghitpausehitshit/
- http://shoryuken.com/2016/06/07/hitstop-in-street-fighter-v-kens-not-so-little-secret/
- https://www.gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games
- https://www.youtube.com/watch?v=AJdEqssNZ-U
- https://www.bluetengu.com/2014/12/12/art-of-screenshake-experiments/
- https://www.youtube.com/watch?v=Fy0aCDmgnxg
- https://roblog.co.uk/2024/03/juicy-games/
- https://www.gamedeveloper.com/design/video-indies-resist-the-urge-to-juice-it-or-lose-it-
- https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design
- https://gameaccessibilityguidelines.com/basic/
- https://learn.microsoft.com/en-us/gaming/accessibility/xag-version-history
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://github.com/openai/plugins
