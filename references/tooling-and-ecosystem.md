# 외부 도구와 생태계

언제 읽는가: 이 스킬 밖의 스킬 모음, 엔진 MCP 서버, 설계/분석/플레이테스트 서비스, 에셋 생성, UI 미들웨어를 골라야 할 때, 또는 스킬을 여러 에이전트 호스트에 배포할 때.
원칙: MCP 서버는 손이고 스킬은 판단이다. 엔진 API 교재, 에디터 조작, 에셋 생성, 스튜디오 역할극은 이미 포화 상태이므로 다시 만들지 않고 해당 도구로 넘긴다.

별 수와 라이선스는 2026-09-11 기준이다. 변동이 크므로 인용 전에 다시 확인한다.

## 목차

- [1. 게임 개발용 에이전트 스킬 모음과 플러그인](#1-게임-개발용-에이전트-스킬-모음과-플러그인)
- [2. 엔진 MCP 서버](#2-엔진-mcp-서버)
- [3. 설계 도구](#3-설계-도구)
- [4. 분석과 플레이테스트 서비스](#4-분석과-플레이테스트-서비스)
- [5. 에셋 생성](#5-에셋-생성)
- [6. UI 미들웨어와 Figma 연계](#6-ui-미들웨어와-figma-연계)
- [7. Agent Skills 형식](#7-agent-skills-형식)
- [8. 알아둘 정정 사항](#8-알아둘-정정-사항)
- [9. 요청 유형별 외부 도구 선택](#9-요청-유형별-외부-도구-선택)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 게임 개발용 에이전트 스킬 모음과 플러그인

| 저장소 | 별 | 라이선스 | 다루는 범위 | 가져올 것 |
|-|-|-|-|-|
| openai/plugins, plugins/game-studio | 6379(저장소 전체) | 저장소 수준 미검출, `plugin.json`에 MIT 선언 | 웹 게임 9개 스킬: game-ui-frontend, game-playtest, phaser-2d-game, three-webgl-game, react-three-fiber-game, sprite-pipeline 등 | 수치 HUD 예산(지속 HUD 20에서 25%, 중앙과 하단 중앙 비움), 캔버스 작업의 스크린샷 필수 규칙 |
| gamedev-skills/awesome-gamedev-agent-skills | 929 | Apache-2.0 | 10개 엔진, 73개 스킬, 라우터 | 첫 일치 우선 엔진 지문 라우터, 재라우팅은 과업 전환 때만, `validate-skills.py` |
| kalelooz/game-x | 1 | MIT | design, build, audit 3개 스킬과 스크립트 | 5필드 발견 계약, 읽기 전용 경계, 3트랙 판정 |
| majidmanzarpour/threejs-game-skills | 1939 | MIT | three.js 9개 스킬(director, ui-designer, qa-release 등) | 캡처 전에 선언하는 증거 매니페스트, 실패 슬롯 삭제 금지, 상태 훅 |
| Donchitos/Claude-Code-Game-Studios | 24953 | MIT | 49개 에이전트, 72개 워크플로 스킬 | 가져올 것 적음: 검증 가능한 산출물 없는 조직도 역할극, 마지막 push 2026-05 |
| htdt/godogen | 6819 | MIT | Godot, Bevy, Babylon.js 자율 개발 | 엔진별 파일 하나를 스크립트로 호스트별 메타데이터로 렌더링 |
| aldegad/sprite-gen | 1101 | Apache-2.0 | 2D 스프라이트와 아틀라스 파이프라인 | 상태 행, 알파 정리, 프레임 추출 |
| zenstory-ai/novel-to-game | 774 | MIT | 소설을 게임으로 | 모든 게임 사실이 원문에 추적되는 근거 제약 |
| jame581/GodotPrompter | 690 | MIT | Godot 4.x 다중 호스트 | 호스트 간 공유 구조 |
| quodsoler/unreal-engine-skills | 335 | MIT | Unreal C++ 27개 스킬 | Unreal API 과업의 위임처 |
| EpicGames/unreal-engine-skills-for-claude-code-plugin | 275 | MIT | Epic 1차 플러그인: unreal-mcp, unreal-skill, create-toolset | 매 턴 프로젝트 맥락을 주입하는 `hooks/unreal-context.sh` |
| guiguiyan930-source/game-ui-design-workflow | 175 | MIT | Cursor용 게임 UI 설계 워크플로 | 다중 화면 일관성을 위한 visual contract와 에셋 매니페스트 |
| Nice-Wolf-Studio/unity-claude-skills | 30 | MIT | Unity 6 문서 범위 20개 스킬 | Unity API 과업의 위임처 |
| Yakoub-ai/phaser4-gamedev | 23 | 없음 | Phaser 4 API | 드문 Phaser 4 대응 사례 |
| Shilo/pixellab-pip | 24 | MIT | PixelLab 워크플로 라우터 | MCP 표면 위의 의도 라우팅 |
| CitiesSkylinesModding/agents-plugins | 5 | MIT | Coherent Gameface UI를 구동하는 MCP와 스킬 | HTML 기반 게임 UI 미들웨어 대상의 유일한 사례 |
| obra/superpowers | 284660 | MIT | 과정 스킬(브레인스토밍, 디버깅, TDD, 완료 전 검증) | 과정 스킬을 구현 스킬보다 먼저 거는 우선순위 |

(출처: https://github.com/openai/plugins/tree/main/plugins/game-studio; https://github.com/gamedev-skills/awesome-gamedev-agent-skills; https://github.com/kalelooz/game-x; https://github.com/majidmanzarpour/threejs-game-skills; https://github.com/Donchitos/Claude-Code-Game-Studios; https://github.com/htdt/godogen)

형식 참조와 목록: anthropics/skills 175641별(게임 내용 없음, 형식 참조), ComposioHQ/awesome-claude-skills 74823별, VoltAgent/awesome-agent-skills 34038별 MIT. skills.sh는 `npx skills add <name>` 방식이며 Snyk와 Socket으로 자동 보안 감사를 한다(출처: https://github.com/anthropics/skills; https://www.agensi.io/learn/complete-list-ai-agent-skill-directories-2026).

빈 자리: 소스에서 뷰포트 점유율을 계산하는 저장소, `.tscn`/`.uxml`/`.uss`/UMG 자산의 UI 안티패턴을 파싱하는 저장소, 선언 색에서 WCAG 대비를 계산하는 게임 스킬은 공개 저장소에 없다(2026-09 기준). scripts/ui-audit.mjs가 이 영역을 다룬다.

라이선스: game-studio와 game-x는 MIT, agas는 Apache-2.0이다. 함께 배포하면 세 저작자 표시가 모두 필요하고, Apache-2.0 NOTICE 원문과 "파일이 변경되었다"는 고지가 가장 엄격한 요구다(출처: https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

## 2. 엔진 MCP 서버

### Unity

| 서버 | 별 | 노출하는 것 |
|-|-|-|
| CoplayDev/unity-mcp | 14099, MIT | 에디터 브리지: 에셋, 씬, 스크립트 관리. 사실상 표준 |
| AnkleBreaker-Studio/unity-mcp-server | 417 | 도구 268개 |
| Glade-tool/glade-mcp | 210, MIT | Unity와 Godot을 한 클라이언트에서, 도구 275개 이상. 유일한 이중 엔진 MCP |
| nurture-tech/unity-mcp-server | 33, MIT | 소형 대안 |

Unity 1차 AI: AI 메뉴와 기능은 Unity 6000.0.76f1 또는 6.3(6000.3) 이상이 필요하다. Assistant(에디터 안내와 코드), Generators(스프라이트, 텍스처, 사운드, 애니메이션, 머티리얼), Sentis(런타임 추론)로 구성된다. 6.3 이상이면 일부 에셋 생성에 외부 서비스가 필요 없다(출처: https://docs.unity3d.com/6000.3/Documentation/Manual/ai-menu-access.html; https://github.com/CoplayDev/unity-mcp).

### Godot

| 서버 | 별 | 노출하는 것 |
|-|-|-|
| Coding-Solo/godot-mcp | 5612, MIT | 에디터 실행, 프로젝트 실행, 출력 캡처 |
| yurineko73/Godot-MCP-Native | 771 | 설치 의존성 없는 네이티브 GDScript 서버 |
| youichi-uda/godot-mcp-pro | 591 | 도구 162개: 씬, 애니메이션, 3D, 물리, 파티클, 오디오, 셰이더, 입력 시뮬레이션 |
| tugcantopaloglu/godot-mcp | 454, MIT | 도구 157개, GDScript와 C#/.NET |
| satelliteoflove/godot-mcp | 159, MIT | 씬 편집, 입력 주입, 결정적 플레이테스트. 감사에 가장 유용 |
| ee0pdt/Godot-MCP | 613, MIT | 마지막 push 2025-03, 참고용 |

(출처: https://github.com/Coding-Solo/godot-mcp; https://github.com/satelliteoflove/godot-mcp; https://github.com/youichi-uda/godot-mcp-pro)

### Unreal

| 서버 | 별 | 노출하는 것 |
|-|-|-|
| chongdashu/unreal-mcp | 2075 | 널리 인용되나 마지막 push 2025-04, 참고용 |
| ChiR24/Unreal_mcp | 861, MIT | 활발히 유지되는 종합 서버 |
| kvick-games/UnrealMCP | 610 | 마지막 push 2025-06, 참고용 |
| winyunq/UnrealMotionGraphicsMCP | 197, MIT | UMG 레이아웃 전용, 좁은 컨텍스트 창에 맞춘 설계. 유일한 UI 특화 엔진 MCP |
| runreal/unreal-mcp | 115 | Unreal Python Remote Execution 사용 |
| ZiggyMar/unreal-mcp | 35 | UE 5.6/5.8, 토큰 효율적 Blueprint 읽기와 영속 프로젝트 색인 |

(출처: https://github.com/ChiR24/Unreal_mcp; https://github.com/winyunq/UnrealMotionGraphicsMCP; https://github.com/chongdashu/unreal-mcp)

### Roblox, 웹, 에셋, 분석

- Roblox/studio-rust-mcp-server(486, MIT): 공식 Roblox Studio MCP, Rust. Chrrxs/robloxstudio-mcp(209, MIT): 플레이테스트 제어, 스크린샷과 입력, 멀티플레이 시험, 피어별 상태. QA에 가장 적합.
- phaserjs/editor-mcp-server(35): 공식 Phaser Editor MCP이나 마지막 push 2025-09로 휴면, Phaser 4 이전.
- pixellab-code/pixellab-mcp(42): 캐릭터, 회전, 애니메이션, 타일셋, UI 패널, 폰트, 아이콘 생성.
- gameref MCP / CLI: 오픈소스 게임 저장소에서 추출·교차 검수한 구현 사례, 튜닝 수치, 커밋 수정 이력, 스토리·캐릭터·대사, 상업 이용 근거가 확인된 에셋을 검색하고 `ATTRIBUTION.md`와 함께 내보낸다. 상세 호출 순서와 라이선스 규칙은 `references/gameref.md` 참조.
- Meshy: MCP 서버, Blender와 Unity 1차 플러그인, REST API.
- GameAnalytics, ByteBrew, Amplitude가 공식 MCP 서버를 낸다(출처: https://github.com/pixellab-code/pixellab-mcp; https://www.meshy.ai/blog/best-ai-tools-for-3d-game-assets; https://tech-insider.org/unity-analytics-vs-gameanalytics-vs-playfab-insights-2026/).

### MCP 사용 규칙

- 설치를 가정하지 않는다. "Do not assume a named plugin, model, retriever, or engine is installed." 없으면 빠진 역량을 밝히고 그것에 의존하지 않는 작업을 계속한다. 전문 도구 출력은 실행 중인 게임으로 대조한 뒤 성공을 보고한다(출처: game-x specialist-routing, https://github.com/kalelooz/game-x).
- 감사 모드에서는 쓰기 도구를 호출하지 않는다. Godot과 Unity 에디터 실행은 실제로 프로젝트 메타데이터를 다시 쓰므로, 에디터를 띄우는 MCP는 일회용 복사본에서만 쓴다.
- 마지막 push가 1년 넘은 서버는 참고로만 쓰고 의존성으로 들이지 않는다.
- 생성보다 검증 루프가 병목이다. 엔진 MCP나 브라우저 자동화가 있으면 실행, 콘솔 오류와 런타임 로그 읽기, 화면 확인, 수정, 재실행을 한 단위로 돈다. 정지 화면은 동작을 증명하지 못하므로 상호작용은 입력을 주입해 상태 변화(열기, 닫기, 포커스 복귀)로 확인한다. 루프를 돌 도구가 없으면 확인하지 못한 동작을 보고에 적는다.

## 3. 설계 도구

| 도구 | 용도와 선택 기준 |
|-|-|
| Machinations | 자원, 풀, 게이트, 변환기를 도식으로 그려 경제를 시뮬레이션. 출시 전 대규모 시뮬레이션과 라이브 모니터링 서비스 추가 |
| 스프레드시트 + scripts/curve-sim.mjs | 대부분 팀의 기본 밸런싱 면. 구독 없이 같은 결정 가치를 내는 결정적 곡선 시뮬레이션과 CSV |
| articy:draft X | 분기 이야기, 대화, 퀘스트, 캐릭터의 상용 중앙 데이터베이스 |
| Twine | 가장 빠른 시작, 브라우저 인터랙티브 픽션과 첫 프로토타입 |
| Ink | 상태가 많은 게임에서 가장 멀리 확장되는 장기 도구 |
| Yarn Spinner | Ink와 Twine 사이의 스크립트형 문법. Unity에서 성숙, 2026년 Godot과 Unreal 통합 출시 |
| arcweave | 브라우저 기반 협업 분기 서사 |
| Ludo.ai | AI 게임 기획 보조와 도구 비교 자료 |

라우팅 파일 신호: `*.ink`, `*.yarn`, `*.twee`는 대화 시스템 또는 비주얼 노벨 과업이다. GDD는 Notion, Milanote, Miro가 흔하지만 이 스킬은 저장소 안 Markdown으로 쓴다(출처: https://machinations.io/; https://blog.arcweave.com/top-10-tools-for-narrative-design; https://narrativeflow.dev/blog/twine-vs-yarn-spinner-vs-ink-vs-narrativeflow-which-branching-dialogue-tool-is-right-for-your-game/; https://ludo.ai/compare/best-ai-game-makers). 경제 모델링은 references/loops-progression-economy.md, 서사 구조는 references/level-narrative-systems.md 참조.

## 4. 분석과 플레이테스트 서비스

| 서비스 | 2026년 상태 |
|-|-|
| GameAnalytics | 인디와 모바일의 무료 출발점. Unity, Cocos2D, GameMaker, Cordova, Flutter와 JS, C++, C# 라이브러리 등 가장 넓은 엔진 SDK. 하루 안에 리텐션 곡선, DAU, 세션, 기본 퍼널 |
| Unity Analytics | Unity 스택 안의 최소 저항 경로 |
| PlayFab | Microsoft 백엔드. PlayFab Insights Management는 2026-03-31 종료로 공지되었고 그 날짜는 이미 지났다. 권할 때 반드시 이 사실을 밝힌다 |
| Firebase | 모바일 기본 권장 |
| Mixpanel, Amplitude, Mitzu | 교차 플랫폼과 웨어하우스 네이티브 |

(출처: https://tech-insider.org/unity-analytics-vs-gameanalytics-vs-playfab-insights-2026/; https://hintway.app/blog/gameanalytics-vs-playfab-vs-unity-analytics/)

플레이테스트:
- PlaytestCloud: PC, 모바일, Steam 대상, 전 세계 150만 명 패널로 배포.
- Antidote: 설문, 게임플레이와 얼굴 녹화, think-aloud, 터치와 컨트롤러 입력, 게임 이벤트, Steam과 Xbox 연동.
- Steam Playtest: 상점 페이지에서 제한 접근 빌드를 여는 Valve 내장 기능.
- 비중재 원격 시험(PlaytestCloud, Emhance, Playcocola)은 잘 정의된 질문 하나에 싸고 빠르다. 열린 탐색은 중재 시험이다(출처: https://www.emhance.ai/blog/best-playtesting-tools-for-games-in-2026; https://sourceforge.net/software/product/PlaytestCloud/).

모든 서비스는 모집 전에 연구 질문을 쓰게 한다. 이 스킬도 플레이테스트 전에 질문과 성공 기준을 선언하게 한다. 이벤트 설계와 지표 기준선은 references/playtesting-and-telemetry.md, references/process-and-docs.md 참조.

## 5. 에셋 생성

- 기존 에셋 우선 확인: `gameref`가 연결되어 있으면 신규 생성 전에 `search_assets(commercial_only=True)`와 `view_asset`으로 상업 이용 근거가 확인된 오픈소스 에셋을 먼저 찾고, 채택 시 `export_asset`으로 복사해 `ATTRIBUTION.md`를 배포물에 포함한다(`references/gameref.md`).
- 픽셀아트(캐릭터 스프라이트, 8방향 회전, 애니메이션, 타일셋, 맵, UI 패널, 폰트, 아이콘)는 /pixellab 스킬로 넘긴다. 이 스킬 안에서 픽셀아트 생성 절차를 다시 만들지 않는다.
- 3D: Meshy는 MCP, Blender/Unity 플러그인, REST API를 갖는다. Tripo는 더 깨끗하고 닫힌 메시를 낸다고 보고되지만 네이티브 리깅이 없고 하위 요금제에서 내보내기 형식이 제한된다. 엔진 공통 기본 형식은 메시, 텍스처, 스켈레톤을 묶는 `.glb`다(출처: https://www.meshy.ai/blog/best-ai-tools-for-3d-game-assets; https://www.tripo3d.ai/compare/tripo-vs-meshy).
- 2D와 컨셉: Scenario, Layer, Unity 6.3 Generators가 같은 영역을 덮는다. 스프라이트 정규화는 openai game-studio의 `normalize_sprite_strip.py` 계열 스크립트와 aldegad/sprite-gen이 참조점이다.
- 생성 에셋의 수용 조건: 기술 제약(크기, 팔레트, 프레임 수), 일관성 게이트, 게임 화면 안의 QA, 출처 기록. 프롬프트만으로는 부족하다(출처: agas SKILL-FORMAT 검토 기준, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

## 6. UI 미들웨어와 Figma 연계

| 제품 | 마크업 | 비고 |
|-|-|-|
| NoesisGUI | XAML | 경량 C++ GPU 최적화. Baldur's Gate 3, Ninja Theory, Riot, Capcom 타이틀 |
| Coherent Gameface | HTML, CSS, JavaScript | Civilization VII, World of Tanks 2.0 |
| RmlUi | HTML/CSS 부분집합 | 4427별, MIT, 오픈소스 선택지 |

Gameface와 RmlUi는 HTML과 CSS를 소비하므로 scripts/ui-audit.mjs의 웹 점검이 거의 그대로 옮겨진다(출처: https://www.noesisengine.com/; https://github.com/mikke89/RmlUi).

Figma에서 엔진으로:
- TrackMan/Unity.Package.FigmaToUnity(247별): Figma 페이지를 UXML과 USS로 변환하는 오픈소스, UI Toolkit 작업에 가장 직접적.
- D.A. Assets Figma to UI Toolkit Converter(유료): UXML, USS, 컴포넌트 템플릿.
- Unity 공식 Editor UI Toolkit 컴포넌트 라이브러리가 Figma 커뮤니티에 있다.
- 유지되는 Figma to Godot, Figma to UMG 경로는 없다. Godot과 Unreal은 PSD 임포터가 대안이다(출처: https://github.com/TrackMan/Unity.Package.FigmaToUnity; https://da-assets.com/uitk-converter; https://www.figma.com/community/file/1159561885404235152/unity-editor-ui-toolkit-library).

엔진별 구현은 references/ui-engine-cookbook.md, 웹 오버레이는 references/web-game-ui.md 참조.

## 7. Agent Skills 형식

Anthropic은 2025-12-18 Agent Skills를 공개 표준으로 발표했다(agentskills.io 명세). 스킬은 `SKILL.md`를 가진 디렉터리이며 YAML frontmatter 다음에 Markdown 본문이 온다(출처: https://www.agensi.io/learn/agent-skills-open-standard).

| 필드 | 필수 | 제약 |
|-|-|-|
| `name` | 예 | 소문자, 숫자, 하이픈. 최대 64자. 앞뒤 하이픈과 연속 하이픈 금지 |
| `description` | 예 | 최대 1024자. 무엇을 하는지와 언제 쓰는지를 모두 적는다 |
| `license`, `compatibility`, `metadata`, `allowed-tools` | 아니오 | 명세의 선택 필드. 인식하지 못하는 키는 호환 런타임이 무시한다 |

출처 불일치: agas는 커밋된 `SKILL.md`에 정확히 `name`과 `description`만 두고 `name`이 디렉터리 이름과 같아야 한다고 정한다(출처: https://github.com/gamedev-skills/awesome-gamedev-agent-skills). 이 스킬은 명세를 따른다: name과 description은 필수이고 그 밖의 필드(version, license, metadata 등)는 선택이다. 인식하지 못하는 키는 호환 런타임이 무시하므로 이식성을 해치지 않으며, `name`은 디렉터리 이름과 같게 둔다.

작성 규칙: 본문 약 500줄 이하, 상세는 `references/`, `scripts/`, `assets/`로 필요 시 로딩. frontmatter에 `<`와 `>`를 쓰지 않는다. description은 3인칭으로 쓰고 사용자가 실제로 칠 명사와 동사, 엔진 이름, "Use when" 트리거를 넣는다(출처: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices).

호스트 디렉터리:

| 호스트 | 경로 |
|-|-|
| Claude Code | `~/.claude/skills/`, `.claude/skills/` |
| Codex CLI | `~/.codex/skills/`, `.codex/skills/`, 지시문은 `AGENTS.md`와 `~/.codex/AGENTS.md` |
| Cursor | `.cursor/skills/`, 호환용으로 `.claude/skills/`, `.codex/skills/`도 읽음 |
| 교차 호스트 관례 | `.agents/skills/` |

한 원본을 여러 호스트에서 쓰려면 심볼릭 링크를 건다: `ln -s ~/.claude/skills/ ~/.codex/skills/`. Gemini CLI도 같은 `SKILL.md` 형식을 읽는다(출처: https://implexa.ai/blog/use-claude-skills-in-cursor-codex-gemini; https://cursor.com/docs/skills).

Codex UI 메타데이터 `agents/openai.yaml`은 키 세 개를 둔다. `short_description`은 25자에서 64자, 기본 프롬프트는 스킬을 `$skill-name`으로 언급한다(출처: https://github.com/openai/plugins; https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

```yaml
interface:
  display_name: "Game UI Frontend"
  short_description: "Design browser-game HUDs, menus, and overlays"
  default_prompt: "Design a browser-game UI layer that supports the play experience without crowding the playfield."
```

패키징: `.claude-plugin/`(agas, Epic 플러그인), `.codex-plugin/plugin.json`(openai/plugins, game-x, 선택적으로 `skills/`, `.mcp.json`, `agents/`, `commands/`, `hooks.json`). frontmatter는 CI에서 검증한다. 형식이 틀린 description은 스킬을 조용히 무력화한다(출처: https://developers.openai.com/plugins/build/skills).

## 8. 알아둘 정정 사항

| 흔한 가정 | 사실 | 출처 |
|-|-|-|
| Phaser 4는 WebGPU 엔진이다 | v4.0 "Caladan" 2026-04-10, v4.1.0 안정판 2026-04-30. WebGL2 재작성이며 WebGPU는 기반 작업뿐. 파이프라인은 render node 구조로, FX와 Mask는 Filter 시스템으로 통합 | https://phaser.io/news/2026/04/phaser-4-renderer-faster-cleaner-and-built-for-modern-games, https://phaser.io/news/2026/05/phaser-3-vs-phaser-4 |
| Godot 최신은 4.6 또는 4.7.0이다 | 4.7 안정판 2026-06-18, 4.7.2가 2026-08-18 기준 최신 안정판. 4.7은 Control offset transform, 내장 VirtualJoystick 추가 | https://github.com/godotengine/godot/releases/tag/4.7-stable, https://endoflife.date/godot |
| TextMeshPro를 UI Toolkit에서 쓴다 | TextMeshPro는 uGUI 전용. UI Toolkit은 자체 텍스트 렌더링을 쓴다 | https://discussions.unity.com/t/is-textmesh-pro-supported-in-ui-toolkit-in-unity-6-3/1689521 |
| Unity MCP는 justinpbarnett/unity-mcp다 | 정본은 CoplayDev/unity-mcp이며 두 이름이 같은 저장소 객체를 반환한다 | https://github.com/CoplayDev/unity-mcp |
| uGUI는 폐기되었다 | 유지 모드이나 장기 투자가 재확인됨. UI Toolkit이 전진 경로 | https://unity.com/blog/unity-6-ui-toolkit-updates |
| PlayFab Insights를 새 프로젝트에 권한다 | Insights Management는 2026-03-31 종료 | https://tech-insider.org/unity-analytics-vs-gameanalytics-vs-playfab-insights-2026/ |

Phaser 버전 불일치: agas는 새 프로젝트 기준선을 Phaser 4.2로 둔다(2026-08-08 기준). 채택 규칙: 프로젝트의 `package.json`과 잠금 파일 버전을 먼저 읽고, 그 버전에 맞는 API만 쓰며, 서로 다른 메이저의 코드 조각을 섞지 않는다(출처: https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

## 9. 요청 유형별 외부 도구 선택

| 요청 유형 | 1순위 | 대안 또는 조건 |
|-|-|-|
| 오픈소스 게임 구현·수치·수정 사례·스토리·상업 에셋 레퍼런스 | gameref MCP / CLI (`references/gameref.md`) | 미설치 시 `references/goat-hard-cases.md`와 장르·UX 문서 |
| Unity 에디터 조작(씬, 프리팹, 에셋) | CoplayDev/unity-mcp | Unity 6.3 이상은 Unity AI Assistant/Generators |
| Godot 씬 편집과 결정적 플레이테스트 | satelliteoflove/godot-mcp | 실행과 출력 캡처만이면 Coding-Solo/godot-mcp |
| Unity와 Godot 병행 프로젝트 | Glade-tool/glade-mcp | 엔진별 전용 서버 |
| Unreal UMG 레이아웃 | winyunq/UnrealMotionGraphicsMCP | 일반 조작은 ChiR24/Unreal_mcp, Epic 플러그인 |
| Roblox 플레이테스트와 스크린샷 | Chrrxs/robloxstudio-mcp | 공식 Roblox/studio-rust-mcp-server |
| 엔진 API 구현 질문 | awesome-gamedev-agent-skills 해당 스킬 | Unreal은 quodsoler, Unity는 Nice-Wolf |
| 웹 게임 HUD 설계와 QA | 이 스킬 + openai game-studio 규칙 | three.js 증거 수집은 threejs-game-skills |
| 픽셀아트 에셋 | /pixellab 스킬 | pixellab-mcp 직접 호출 |
| 3D 에셋 | Meshy(MCP, REST) | 닫힌 메시 우선이면 Tripo, 결과는 `.glb` |
| 경제와 곡선 밸런싱 | scripts/curve-sim.mjs + 스프레드시트 | 시각적 협업 모델링은 Machinations |
| 분기 대화 | Ink(상태 많음), Yarn Spinner(Unity) | 빠른 시제품은 Twine, 대규모 데이터베이스는 articy:draft X |
| 설계 문서 | scripts/design-card.mjs로 저장소 Markdown | 워크숍은 Miro, Milanote |
| 제품 분석 | GameAnalytics | Unity 스택이면 Unity Analytics, 모바일은 Firebase |
| 외부 플레이테스트 | Steam Playtest(Steam 출시작) | 정의된 질문 하나는 PlaytestCloud, 녹화와 입력 로그는 Antidote |
| Figma 시안을 Unity로 | TrackMan FigmaToUnity(UXML/USS) | Godot과 Unreal은 PSD 임포터 |
| HTML 기반 게임 UI | scripts/ui-audit.mjs | Gameface 구동은 CitiesSkylinesModding/agents-plugins |
| 스킬 배포 | `~/.claude/skills/`와 심볼릭 링크 | Codex UI는 `agents/openai.yaml` 추가 |

## 체크리스트

- [ ] 외부 도구를 권하기 전에 설치 여부를 확인했고, 없으면 빠진 역량을 밝혔는가
- [ ] 권장한 MCP 서버의 마지막 push가 1년 이내인가, 아니면 참고용으로 표시했는가
- [ ] 감사 중 에디터를 띄우거나 쓰기 도구를 호출하지 않았는가
- [ ] 픽셀아트 요청을 /pixellab 스킬로 넘겼는가
- [ ] 생성 에셋에 기술 제약, 일관성 게이트, 게임 화면 QA, 출처 기록이 있는가
- [ ] PlayFab을 권했다면 Insights Management 종료를 밝혔는가
- [ ] Phaser, Godot, Unity 버전을 프로젝트 파일에서 읽고 그 버전의 API만 썼는가
- [ ] UI Toolkit 코드에 TextMeshPro를 쓰지 않았는가
- [ ] 스킬 `SKILL.md` frontmatter에 필수 필드 `name`과 `description`이 있고 `name`이 디렉터리명과 같은가(그 밖의 필드는 선택)
- [ ] description이 1024자 이하, 3인칭, `<`와 `>` 없이 트리거 문구를 담는가
- [ ] 여러 원본을 합칠 때 MIT 저작권 줄과 Apache-2.0 NOTICE, 변경 고지를 모두 실었는가
- [ ] 별 수를 인용할 때 조회 날짜를 붙였는가

## 출처

- https://github.com/openai/plugins
- https://github.com/openai/plugins/tree/main/plugins/game-studio
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://github.com/kalelooz/game-x
- https://github.com/majidmanzarpour/threejs-game-skills
- https://github.com/Donchitos/Claude-Code-Game-Studios
- https://github.com/htdt/godogen
- https://github.com/anthropics/skills
- https://www.agensi.io/learn/complete-list-ai-agent-skill-directories-2026
- https://github.com/CoplayDev/unity-mcp
- https://docs.unity3d.com/6000.3/Documentation/Manual/ai-menu-access.html
- https://github.com/Coding-Solo/godot-mcp
- https://github.com/satelliteoflove/godot-mcp
- https://github.com/youichi-uda/godot-mcp-pro
- https://github.com/ChiR24/Unreal_mcp
- https://github.com/winyunq/UnrealMotionGraphicsMCP
- https://github.com/chongdashu/unreal-mcp
- https://github.com/pixellab-code/pixellab-mcp
- https://www.meshy.ai/blog/best-ai-tools-for-3d-game-assets
- https://www.tripo3d.ai/compare/tripo-vs-meshy
- https://machinations.io/
- https://blog.arcweave.com/top-10-tools-for-narrative-design
- https://narrativeflow.dev/blog/twine-vs-yarn-spinner-vs-ink-vs-narrativeflow-which-branching-dialogue-tool-is-right-for-your-game/
- https://ludo.ai/compare/best-ai-game-makers
- https://tech-insider.org/unity-analytics-vs-gameanalytics-vs-playfab-insights-2026/
- https://hintway.app/blog/gameanalytics-vs-playfab-vs-unity-analytics/
- https://www.emhance.ai/blog/best-playtesting-tools-for-games-in-2026
- https://sourceforge.net/software/product/PlaytestCloud/
- https://www.noesisengine.com/
- https://github.com/mikke89/RmlUi
- https://github.com/TrackMan/Unity.Package.FigmaToUnity
- https://da-assets.com/uitk-converter
- https://www.figma.com/community/file/1159561885404235152/unity-editor-ui-toolkit-library
- https://www.agensi.io/learn/agent-skills-open-standard
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- https://implexa.ai/blog/use-claude-skills-in-cursor-codex-gemini
- https://cursor.com/docs/skills
- https://developers.openai.com/plugins/build/skills
- https://phaser.io/news/2026/04/phaser-4-renderer-faster-cleaner-and-built-for-modern-games
- https://phaser.io/news/2026/05/phaser-3-vs-phaser-4
- https://github.com/godotengine/godot/releases/tag/4.7-stable
- https://endoflife.date/godot
- https://discussions.unity.com/t/is-textmesh-pro-supported-in-ui-toolkit-in-unity-6-3/1689521
- https://unity.com/blog/unity-6-ui-toolkit-updates
