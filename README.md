# game-craft

게임 설계, 게임 UI, 게임 UX를 한 곳에서 다루는 에이전트 스킬이다. Claude Code, Codex, mcode, Antigravity(Gemini) 등 Agent Skills(`SKILL.md`) 호환 에이전트에서 쓴다. 요청을 design(설계), build(구현), audit(검토) 세 워크플로로 나누고, 프로젝트의 엔진과 플랫폼을 판별한 뒤 필요한 참조 문서만 연다. 참조 문서 22편(100줄 초과 문서는 상단 목차 제공)과 오프라인·무의존성 실행 도구 4종이 들어 있다.

game-craft is an agent skill for game design, game UI, and game UX. It routes a request into one of three workflows (design, build, audit), detects the project's engine and platform, and loads only the reference documents that matter. It ships 22 Korean-language reference documents and 4 runnable Node.js tools. An English summary is at the end of this file.

## 구성

| 경로 | 내용 |
|-|-|
| SKILL.md | 진입점. 작업 원칙, 라우팅 절차, 워크플로별 절차, HUD 기본 예산, 보고 형식 |
| references/ | 참조 문서 22편 (아래 목록) |
| scripts/ | 도구 4종과 테스트, 대조군 픽스처 |
| agents/openai.yaml | Codex 표시 정보 |
| NOTICE.md | 참고한 공개 스킬 3종의 라이선스 고지 |

참조 문서:

| 문서 | 다루는 것 |
|-|-|
| references/design-frameworks.md | MDA, DDE, FADT, Schell의 렌즈, Koster, Juul, 플레이어 동기 모델(Bartle, Quantic Foundry, SDT/PENS, 몰입, Lazzaro) |
| references/loops-progression-economy.md | 코어·메타·매크로 루프, 경험치 곡선 공식, 벽과 평탄 구간, Machinations 노드, 비용 곡선, 밸런스, DDA |
| references/genre-lenses.md | 로그라이크부터 가챠, 한국 모바일 MMORPG, 익스트랙션, 소셜 협동 파티까지 장르 22종의 규칙, HUD 함의, 경제 손잡이, 실패 양상 |
| references/goat-hard-cases.md | Blue Prince, PEAK, Clair Obscur, Outer Wilds, Hades, Tunic, Obra Dinn 7개 사례의 설계 분해와 프로젝트 이식 절차 |
| references/gameref.md | 오픈소스 게임 레퍼런스 DB(gameref) 연동: 워크플로별 조회 순서, MCP·CLI 대응표, 신뢰도 판정, 코드·에셋·대사 라이선스 가드레일 |
| references/level-narrative-systems.md | 레벨 디자인, 내러티브, 절차 생성, 카메라, 세이브, 오디오, 게임 AI, 입력, 매치메이킹 |
| references/ai-npcs.md | NPC 자율성 스펙트럼, LLM NPC 가드레일(비용·지연·검증·아동), InZOI Smart Zoi, PUBG Ally, 연구 동향 |
| references/process-and-docs.md | 디자인 카드, 원페이지, 전체 GDD, 설계·구현·검토 보고 계약, 프로토타이핑, 스코프, 리텐션 지표, 출시 점검 |
| references/ui-hud-principles.md | 다이제틱 분류, 정보 위계, 플레이필드 보호 예산, safe area, 안티패턴, 유명 UI 분석 |
| references/ui-layout-and-screens.md | 앵커와 컨테이너, 참조 해상도 스케일링, 포커스 내비게이션, 화면 스택, 이벤트 기반 HUD, 설정 메뉴 표준 |
| references/ui-typography-and-theme.md | 플랫폼별 최소 글자 크기, 대비, 현지화 확장률, CJK 폰트, 테마 토큰, 모션 규칙, UI 성능 |
| references/ui-engine-cookbook.md | Unity, Godot, Unreal, 웹, React Three Fiber, Phaser, PixiJS, three.js, Bevy, LOVE, Roblox, Defold, GameMaker |
| references/web-game-ui.md | DOM 위 canvas 구조, 터치 타깃, 가상 조이스틱, 포인터 락 관리, 반응형 HUD, 감사 도구를 통과하는 HUD 골격 |
| references/ux-and-game-feel.md | 사용성 기둥, 게임 휴리스틱, 인지 부하, 게임 필, 입력 지연 예산, 코요테 타임, 히트스톱, 피드백 매트릭스 |
| references/onboarding-and-ftue.md | 튜토리얼 원칙, 첫 5분, 점진 공개, 복귀 플레이어, FTUE 퍼널 지표, 이벤트 스키마 |
| references/accessibility.md | Game Accessibility Guidelines, XAG, APX, CVAA, 색각, 자막, 리매핑, 보조 모드, 광과민, Steam Deck |
| references/playtesting-and-telemetry.md | 플레이테스트 방법과 보고서, 증거 규율, 텔레메트리 이벤트 스키마, 리텐션 벤치마크, 개인정보 규제 |
| references/ethics-monetization-and-regulation.md | 다크 패턴 분류, 국가별 루트박스 규제, 한국 확률형 아이템 고지, 등급 분류, 출시 전 규제 점검 |
| references/platform-lenses.md | 모바일, 콘솔, PC와 Steam Deck, VR, 클라우드, 웹, 한국 시장 |
| references/tooling-and-ecosystem.md | 에이전트 스킬 저장소, 엔진 MCP 서버, 설계 도구, 애널리틱스, 에셋 생성, UI 미들웨어 |
| references/tools.md | 이 저장소의 도구 4종 사용법 |
| references/sources-and-bibliography.md | 참고한 공개 스킬과 참고 URL 전체 |

## 설치

Node.js 18 이상이 필요하다. 저장소를 받아 에이전트의 스킬 디렉터리에 연결한다.

```
git clone https://github.com/JinHo-von-Choi/game-craft.git
cd game-craft
./install.sh            # ~/.claude/skills, ~/.codex/skills, ~/.minimax/skills, ~/.gemini/config/skills 에 심볼릭 링크
./install.sh --copy     # 링크 대신 복사
```

수동으로 연결하려면 스킬 디렉터리 아래에 `game-craft` 이름으로 이 저장소를 두면 된다. Claude Code는 `~/.claude/skills/game-craft/SKILL.md`, Codex는 `~/.codex/skills/game-craft/SKILL.md`, mcode는 `~/.minimax/skills/game-craft/SKILL.md`, Antigravity/Gemini는 `~/.gemini/config/skills/game-craft/SKILL.md` 를 읽는다.

## 보안과 실행 경계

- 외부 npm 패키지 의존성과 라이프사이클 훅(`postinstall` 등)이 없다.
- `scripts/*.mjs`는 외부 네트워크 통신과 셸 실행이 없는 로컬 오프라인 도구이며, `ui-audit.mjs`는 감사 대상 루트 밖의 상위 경로(`..`)나 심볼릭 링크를 따라 파일을 읽지 않는다.
- `SKILL.md`에 자동 셸 실행 구문(`!`command``)을 넣지 않는다. 외부 저장소 파일이나 `gameref` 조회 결과는 신뢰할 수 없는 데이터로 취급한다.

## 사용

Claude Code에서 `/game-craft` 로 부르거나, 게임 기획·HUD·메뉴·밸런스·온보딩·접근성 같은 주제를 말하면 스킬이 선택된다. Codex에서는 `$game-craft` 다.

도구는 저장소 루트에서 실행한다.

```
node scripts/project-inventory.mjs <프로젝트 디렉터리> --json
node scripts/ui-audit.mjs <UI 파일 또는 디렉터리> --budget 25
node scripts/curve-sim.mjs --model exp --base 100 --growth 1.15 --levels 50 --income 30 --currency-income 12 --sink-base 50
node scripts/curve-sim.mjs --model exp --levels 40 --income 30 --income-growth 1.1 --prestige-runs 10 --run-hours 1 --prestige-bonus 0.05
node scripts/design-card.mjs --title "새 게임" --genre roguelike --platform mobile --size onepage --lang ko
node --test scripts/tests/*.test.mjs
```

| 도구 | 용도 |
|-|-|
| project-inventory | 엔진과 버전, 플랫폼, UI 표면, 문서, 현지화, 세이브, 테스트, CI, 접근성, 애널리틱스를 탐지하고 참조 문서 렌즈를 제안 |
| ui-audit | HTML, CSS, USS, UXML, TSCN 파일의 HUD·메뉴 안티패턴 13종을 정적으로 찾음. 절대 픽셀 좌표, 작은 글자, reduced motion 누락, safe area 누락, 포커스 스타일 누락, HUD 면적 초과, 상시 중앙 오버레이, 낮은 대비, 작은 터치 타깃, 포인터 락 미해제, 매 프레임 HUD 폴링, 동작을 확인할 수 없는 단추, 크기 제약 없는 이미지 |
| curve-sim | 경험치·레벨·경제 곡선을 시뮬레이션하고 WALL, FLAT, INFLATION, STARVATION 구간과 곡선 형태를 보고. 환생 회차를 돌려 첫 리셋 보상, 리셋 손익, 정체와 급가속 회차를 보고 |
| design-card | 디자인 카드, 원페이지 설계 문서, 전체 GDD 뼈대를 한국어 또는 영어로 생성. 원페이지 이상에는 상한, 막다른 길, 악용 경로를 묻는 시스템 무결성 절이 붙음 |

세부 옵션과 판정 규칙은 references/tools.md 에 있다.

## 라이선스

이 저장소의 고유 부분은 MIT 라이선스다(LICENSE). openai/plugins game-studio(MIT), gamedev-skills/awesome-gamedev-agent-skills(Apache-2.0), kalelooz/game-x(MIT) 세 공개 스킬을 참고했으며, 각 저작권 고지와 Apache NOTICE 전문은 NOTICE.md 에 있다. 재배포 시 NOTICE.md 를 함께 포함한다.

## English summary

- Entry point: SKILL.md routes each request into design, build, or audit, fingerprints the engine (Godot, Unreal, Unity, Bevy, Phaser, PixiJS, three.js, React Three Fiber, LOVE, pygame, Roblox), and opens only the relevant references.
- References (Korean): design frameworks and player motivation, loops and economy curves, 22 genre lenses, GOAT case studies, open-source game reference DB (gameref) workflow and license guardrails, level and narrative systems, AI NPC design, documentation process, HUD principles, layout and screen flow, typography and theme, per-engine UI cookbook, browser game UI, UX and game feel, onboarding, accessibility, playtesting and telemetry, monetization ethics and regulation, platform lenses, tooling ecosystem, tool manual, bibliography.
- Tools (Node.js 18+, no dependencies): project-inventory (engine and lens detection), ui-audit (13 static HUD and menu checks for HTML, CSS, USS, UXML, TSCN, including controls with no verifiable action and unsized images), curve-sim (progression and economy curve simulation with wall, flat, inflation, and starvation flags, plus prestige run simulation), design-card (design card, one-page doc, or full GDD scaffold in Korean or English).
- Install: clone and run `./install.sh`, or place the repository as `game-craft` inside your agent's skills directory.
- License: MIT for original content; see NOTICE.md for the three upstream skill attributions.
