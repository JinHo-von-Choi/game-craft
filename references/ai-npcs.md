# 게임 안 AI NPC 설계

언제 읽는가: 적·동료 NPC의 행동 로직을 설계할 때, LLM을 게임에 넣을지 판단할 때, 대화형 캐릭터의 비용과 안정성을 예산할 때. 서사와 레벨 안에서 NPC를 배치하는 절차는 references/level-narrative-systems.md 4.4절, 진행 루프에 NPC 반응을 넣는 방법은 references/loops-progression-economy.md 참조.

## 1. 자율성 스펙트럼 — FSM부터 LLM까지

NPC 자율성은 하나의 스위치가 아니라 계층으로 나뉜다. 아래로 갈수록 예측 가능성은 높고, 위로 갈수록 유연성은 높다.

| 계층 | 방식 | 강점 | 약점 |
|-|-|-|-|
| FSM | 상태와 전이 조건 목록 | 예측 가능, 비용 없음 | 상태가 늘면 관리 불가 |
| Behavior Tree | 분기 구조로 행동 선택 | 디자이너가 트리로 편집 | 깊은 트리 디버깅 어려움 |
| Utility AI | 후보 행동에 점수를 매겨 선택 | 상황 확장에 강함 | 점수 함수 튜닝이 필요 |
| LLM 혼합 | 상황 판단·대화는 LLM, 조작은 하위 시스템 | 자연어 대화, 상황 적응 | 지연·비용·환각 위험 |

핵심 규칙: LLM에 모든 것을 맡기지 않는다. 프레임 단위 반응(조준, 이동, 피격)은 기존 시스템이 맡고, LLM은 느린 결정(무엇을 말할까, 어디로 갈까)에만 쓴다. PUBG Ally도 말(대화)과 행동(게임 조작)을 분리한 파이프라인으로 동작한다.

재사용 조건: 적 AI를 고칠 때, "LLM으로 바꾸자"는 제안이 나오면 먼저 이 스펙트럼 표로 어디까지 올릴지 정한다.

## 2. 검증된 생산 사례

### 2.1 InZOI Smart Zoi — 성격 기반 자율 NPC

KRAFTON의 라이프 시뮬레이터 InZOI에 2025년 3월 들어간 실험 기능. NVIDIA CPC(Co-Playable Character) 기술과 온디바이스 SLM로, Zoi가 성격에 따라 스스로 판단하고 행동한다. 배고픈 NPC에게 음식을 주거나 길 잃은 사람을 도와주는 식이다. 행동마다 AI가 만든 이유를 내놓고, 낮에 한 행동을 밤에 분석해 다음 날 성격을 조정한다 (출처: PC Gamer, https://www.pcgamer.com/games/life-sim/inzoi-is-creating-a-newfangled-life-sim-npc-that-can-grow-and-develop-its-own-personality-with-nvidias-ai-tech).

다만 출시 직전 GDC 라이브 데모를 본 기자의 평가는 "종이 위로는 훌륭해 보이는데 데모는 기대만큼이 아니었다"였다. 발표 자료와 실제 체감의 간극이 그대로 기록돼 있다 (출처: PC Gamer, https://www.pcgamer.com/games/life-sim/inzois-smart-zoi-ai-system-sounds-great-on-paper-but-seeing-it-in-a-live-demo-didnt-exactly-wow-me).

옮길 것:
- NPC에게 성격(개인성)을 부여하고, 행동 선택지를 성격 점수로 고르게 한다. LLM 없이도 구현 가능한 층이다.
- 행동마다 이유를 기록해 두면, 플레이어가 "왜 저랬나"를 읽을 수 있고 버그 추적도 쉬워진다.

### 2.2 PUBG Ally — 온디바이스 SLM 파트너

KRAFTON과 NVIDIA가 만든 PUBG의 AI 팀원. 플레이어 음성과 게임 상태를 입력으로 받아, 말(대화)과 행동(게임 조작) 두 가지 출력을 낸다. 음성 인식(ASR), 2B 파라미터 소형 언어 모델(Mistral-NeMo-Minitron), 음성 합성(TTS)을 모두 플레이어 GPU 위에서 로컬로 돌려서 네트워크 지연을 없앴다 (출처: NVIDIA 기술 블로그, https://developer.nvidia.com/blog/how-krafton-built-pubg-ally-a-co-playable-character-powered-by-nvidia-ace).

GDC 2026 발표 버전은 워크플로 기반 SLM이었고, 이후 언어 모델의 역할이 응답 생성에서 도구 사용 의사결정으로 넓어지면서 자율 에이전트 구조로 바뀌었다 (출처: KRAFTON AI 블로그, https://www.krafton.ai/blog/pubg_ally_nemotron/). 2026년 6월에 2주 베타가 PUBG Arcade에서 열렸고 영어·한국어·중국어를 지원했다 (출처: arXiv 논문 "PUBG Ally: A Conversational Embodied Agent as an AI Teammate", https://arxiv.org/abs/2609.29837).

옮길 것:
- 입력·출력을 나눠 설계한다. 입력은 (플레이어 말, 게임 상태), 출력은 (NPC 말, 실행 가능한 행동)으로 고정하면 검증이 쉬워진다.
- 온디바이스 2B급 SLM이 실시간 액션 게임에서 돌아가는 것을 검증했다. 클라우드 호출이 지연·비용 문제라면 이 방향이 대안이다.

## 3. LLM NPC 가드레일

LLM을 넣기 전에 다음 네 가지를 예산으로 먼저 정한다.

- 비용과 지연: 세션당 토큰 예산과 응답 지연 상한을 정한다. 실시간 게임이면 지연 상한이 먼저다. 온디바이스든 클라우드든 이 상한을 넘으면 LLM 대신 규칙 기반으로 폴백한다.
- 출력 검증: LLM 출력을 게임에 그대로 실행하지 않는다. 허용된 행동 목록과 형식에 맞는지 검증한 뒤, 실제 실행은 게임 로직이 맡는다.
- 아동 대상 주의: 아동 플레이어는 NPC와의 관계를 실제처럼 신뢰하고 구분이 약하다. 성인 대상보다 행동 검증과 관계 설계가 까다롭다 (출처: 아동 대상 AI 연구, https://arxiv.org/abs/2610.21233).
- 실패 모드 대비: 환각(존재하지 않는 아이템 언급), 무한 대화 루프, 성격 이탈에는 항상 기본 대사와 상태 초기화로 돌아오는 경로를 둔다.

## 4. 연구 동향 — 장기 자율 에이전트

LLM 에이전트가 게임 안에서 장시간 자율 작업을 하는 수준은 연구 단계다. Gemini 기반 4개 에이전트가 Minecraft에서 서로 협동해 2,783개 프로그램을 만들고 27시간 이상 활동하며 605번 죽는 실험이 대표적이다. 인간 플레이어 수준에는 미치지 못하지만, 긴 호흡의 자율 협동이 가능하다는 신호다 (출처: arXiv, https://arxiv.org/abs/2610.22319).

또한 제로샷으로 여러 에이전트의 협동 정책을 학습시키는 연구(MATE)도 나와 있다. 게임 내 NPC 군집이 서로 조율하는 방식의 후보 기술로 참고한다 (출처: arXiv, https://arxiv.org/abs/2610.06025).

이 수준을 프로젝트에 넣는 것은 아직 섣부르다. 지금 쓸 수 있는 것은 2절의 생산 사례 층이다.

## LLM NPC를 넣기 전 점검

- [ ] FSM·Behavior Tree·Utility로는 부족한 이유를 한 줄로 쓴다.
- [ ] 응답 지연 상한과 세션당 비용 예산을 숫자로 정한다.
- [ ] LLM 출력을 검증하는 형식(허용 행동, 금지 표현)을 정의한다.
- [ ] 폴백 동작(기본 대사, 상태 초기화)을 만들었다.
- [ ] 아동 대상이면 추가로 행동 검증 규칙을 정한다.

## 출처

- arxiv.org (아동 대상 AI 8–10세 검증): https://arxiv.org/abs/2610.21233
- arxiv.org (Gemini Minecraft 에이전트): https://arxiv.org/abs/2610.22319
- arxiv.org (PUBG Ally 논문): https://arxiv.org/abs/2609.29837
- arxiv.org (MATE 제로샷 협동): https://arxiv.org/abs/2610.06025
- developer.nvidia.com (PUBG Ally 구축): https://developer.nvidia.com/blog/how-krafton-built-pubg-ally-a-co-playable-character-powered-by-nvidia-ace
- krafton.ai (PUBG Ally 아키텍처 진화): https://www.krafton.ai/blog/pubg_ally_nemotron/
- pcgamer.com (InZOI Smart Zoi 소개): https://www.pcgamer.com/games/life-sim/inzoi-is-creating-a-newfangled-life-sim-npc-that-can-grow-and-develop-its-own-personality-with-nvidias-ai-tech
- pcgamer.com (Smart Zoi 라이브 데모 평가): https://www.pcgamer.com/games/life-sim/inzois-smart-zoi-ai-system-sounds-great-on-paper-but-seeing-it-in-a-live-demo-didnt-exactly-wow-me
