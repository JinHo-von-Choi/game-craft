# UI 타이포그래피, 테마, 모션, 아트 파이프라인

언제 읽는가: 게임 UI의 글꼴 크기, 대비, 한글 조판, 색 팔레트, 테마 토큰, 전환 모션, UI 스프라이트와 성능을 정하거나 검토할 때.
배치 원칙은 references/ui-hud-principles.md, 스케일링과 텍스트 크기 옵션 구현은 references/ui-layout-and-screens.md 참조.

## 목차

- [1. 코드보다 시각 방향이 먼저다](#1-코드보다-시각-방향이-먼저다)
- [2. 테마 토큰](#2-테마-토큰)
- [3. 최소 글꼴 크기](#3-최소-글꼴-크기)
- [4. 대비](#4-대비)
- [5. 텍스트 크기 조절](#5-텍스트-크기-조절)
- [6. 현지화 확장](#6-현지화-확장)
- [7. 한글과 CJK 조판](#7-한글과-cjk-조판)
- [8. SDF와 MSDF 텍스트 렌더링](#8-sdf와-msdf-텍스트-렌더링)
- [9. 색각 대응 팔레트](#9-색각-대응-팔레트)
- [10. 모션 규칙](#10-모션-규칙)
- [11. juice와 noise](#11-juice와-noise)
- [12. UI 아트 파이프라인](#12-ui-아트-파이프라인)
- [13. 성능](#13-성능)
- [14. ui-audit 대응 요약](#14-ui-audit-대응-요약)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 코드보다 시각 방향이 먼저다

openai game-ui-frontend의 첫 두 기준: 코드를 쓰기 전에 시각 방향을 정하고(장르와 판타지, 재질 언어, 타이포그래피, 팔레트, 모션 톤), UI 테마는 CSS 변수로 둔다 (출처: openai game-studio game-ui-frontend, https://github.com/openai/plugins). 같은 기준이 좋은 결과를 이렇게 정의한다: HUD가 장면을 납작하게 만들지 않고 읽히며, 메뉴가 SaaS 관리 화면이 아니라 게임 세계에 속한 것처럼 보인다. 안티패턴은 테마 없는 평면 스타일과 의도 없는 기본 글꼴 스택이다.

시각 방향 카드 다섯 칸:

| 축 | 정할 것 | 예 |
|-|-|-|
| 장르와 판타지 | 플레이어가 누구이고 어떤 세계인가 | 폐허 탐사 서바이벌, 아케이드 우주 슈터 |
| 재질 언어 | UI가 무엇으로 만들어진 것처럼 보이나 | 녹슨 금속과 스텐실, 양피지와 잉크, 홀로그램 |
| 타이포그래피 | 제목용 스타일 서체와 본문용 산세리프 | 제목 세리프 + 본문 산세리프 |
| 팔레트 | 배경, 표면, 강조, 위험, 보상 색 | 5~7개 토큰 |
| 모션 톤 | 절제, 빠름, 극적(중요 상태 변화에만) | openai HUD 프롬프트의 Motion 칸 |

HUD 구현을 모델에 요청할 때 openai 프롬프트는 Tone 칸에 "ornate, rugged, clean sci-fi, painterly, arcade" 중 하나를, Motion 칸에 "restrained, snappy, dramatic only on important state changes" 중 하나를 채우게 한다 (출처: openai game-studio frontend-prompts, https://github.com/openai/plugins). 스타일 서체를 쓰더라도 비스타일 대체 서체와 산세리프 하나를 제공한다 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101).

## 2. 테마 토큰

Design Tokens Community Group은 2025년 10월 28일 Design Tokens Format Module 2025.10을 첫 안정판으로 발표했다. 토큰마다 `$value`와 `$type`을 두는 JSON이고, shadow, gradient, typography, transition, border 복합 타입, 별칭과 상속, Display P3와 Oklch를 포함한 CSS Color Module 4 색 공간을 지원한다 (출처: W3C DTCG 발표, https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/). 토큰 파일 하나에서 Style Dictionary 같은 도구로 CSS custom property, Swift 상수, Android XML, Figma Variables를 생성한다 (출처: Design tokens JSON 정리, https://www.handoffpro.dev/blog/design-tokens-json).

엔진 대응: 웹은 CSS custom property, Godot은 `Theme` 리소스(colors, constants, fonts, font_sizes, icons, styles를 노드 타입별로 저장), Unity UI Toolkit은 `.tss` Theme Style Sheet, Unreal은 Common UI style data asset이다 (출처: Common UI 개요, https://dev.epicgames.com/documentation/en-us/unreal-engine/common-ui-plugin-for-advanced-user-interfaces-in-unreal-engine).

토큰 이름은 용도로 짓는다(surface, text, accent, danger, focus, 시간, easing). 색 이름(orange, red)으로 지으면 색각 모드나 테마 교체 때 이름과 값이 어긋난다.

Web (CSS, 토큰을 custom property로 옮긴 형태):

```css
:root {
  --ui-surface:        #14110f;
  --ui-surface-scrim:  rgb(20 17 15 / 0.72);
  --ui-text:           #f3ede2;
  --ui-accent:         #e69f00;
  --ui-danger:         #d55e00;
  --ui-focus:          #56b4e9;
  --ui-font-body:      "Noto Sans KR", sans-serif;
  --ui-size-body:      1.125rem;
  --ui-leading-ko:     1.6;
  --ui-dur-fast:       150ms;
  --ui-dur-base:       250ms;
  --ui-ease-standard:  cubic-bezier(0.2, 0, 0, 1);
}
.hud-chip {
  background:  var(--ui-surface);
  color:       var(--ui-text);
  font-family: var(--ui-font-body);
  font-size:   var(--ui-size-body);
  line-height: var(--ui-leading-ko);
  transition:  opacity var(--ui-dur-base) var(--ui-ease-standard);
}
@media (prefers-reduced-motion: reduce) {
  .hud-chip { transition: opacity var(--ui-dur-fast) linear; }
}
```

위 `.hud-chip`의 글자와 배경 대비는 16.14:1이다. 색과 크기가 `var()`라 ui-audit는 LOW_CONTRAST, FONT_TOO_SMALL을 평가하지 않는다. `prefers-reduced-motion` 분기가 있으므로 NO_REDUCED_MOTION에는 걸리지 않는다. 테마 전환은 여러 요소의 클래스 이름을 다시 쓰지 말고 custom property 값을 바꾼다.

## 3. 최소 글꼴 크기

Xbox Accessibility Guideline 101이 가장 정밀한 공개 기준이다. 크기는 하강부 + x-height + 상승부를 합친 본문 높이의 픽셀 값이다 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101).

| 플랫폼과 거리 | 기본 최소 크기 | 출처 |
|-|-|-|
| 콘솔(10-foot) | 1080p에서 26 px, 4K에서 52 px | Xbox XAG 101 |
| 10-foot UI(Amazon Fire TV) | 1080p, 10피트에서 28 px | Game Accessibility Guidelines |
| PC와 VR | 1080p에서 18 px, 4K에서 36 px | Xbox XAG 101 |
| 모바일과 Xbox 스트리밍 | 100 DPI에서 18 px, 200 DPI에서 36 px, 400 DPI에서 72 px(DPI에 비례) | Xbox XAG 101 |
| Steam Deck(약 1피트) | 1280x800에서 절대 하한 9 px, 권장 12 px | Valve |
| iOS | 최소 11 pt, 기본 본문 17 pt, Dynamic Type | Apple HIG |
| 자막 | 1080p에서 46 px 이상 | Ian Hamilton |

iOS 수치의 출처는 https://developer.apple.com/design/human-interface-guidelines/typography 이다. Amazon 수치의 출처는 https://gameaccessibilityguidelines.com/use-an-easily-readable-default-font-size/ 이며 20/20 시력의 Snellen 기준을 일부러 넘긴 하한이다. Steam Deck은 "the smallest on-screen font character should never fall below 9 pixels in height at 1280x800", "we recommend aiming for 12px whenever possible"이다 (출처: Steam Deck compatibility, https://partner.steamgames.com/doc/steamdeck/compat). 자막 46 px는 Channel 4 UK HD 요건과 같다 (출처: Ian Hamilton subtitles, https://ian-hamilton.com/how-to-do-subtitles-well-basics-and-good-practices/). Nintendo Switch는 공개 타이포그래피 지침이 없고 Lotcheck는 NDA이므로 Nintendo 수치를 인용하지 않는다.

조정 규칙: Xbox 26 px와 Amazon 28 px는 사실상 같은 권고다. 이 스킬은 콘솔 1080p 목표 28 px, 하한 26 px, PC 1080p 18 px, Steam Deck 1280x800 목표 12 px와 절대 하한 9 px를 채택한다. 출시작 격차 사례로 Switch의 Fire Emblem: Three Houses는 튜토리얼과 UI 대화상자가 17 px(세리프), 캐릭터 대사가 24 px로 측정되었다 (출처: Small type in a big game, https://clkoerner.com/2019/08/02/small-type-in-a-big-game/).

측정법: 스크린숏에서 가장 높은 상승부부터 가장 낮은 하강부까지 선택해 픽셀 높이를 읽는다. 배경 대비가 2:1을 넘는 가장자리 픽셀만 포함한다. 글리프 버튼 안 글자도 최소 크기를 지킨다. XAG는 주변 텍스트와 버튼 외곽은 18 px인데 안의 "X"가 13 px인 실패를 예로 든다. 플랫폼 확대 기능은 작은 글자의 대책이 아니다 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101).

ui-audit와의 차이: FONT_TOO_SMALL의 기본 `--min-font`는 12이고 Steam Deck 권장값과 같다. CSS px가 1080p 기준 해상도에 대응하는 PC UI는 `--min-font 18`, 콘솔 UI는 `--min-font 26`으로 실행한다. rem과 em은 16px, pt는 1.333px로 환산하고 Godot .tscn의 `*font_size` 속성도 검사한다.

## 4. 대비

WCAG 2.2 SC 1.4.3(AA): 일반 텍스트 4.5:1 이상, 큰 텍스트 3:1 이상. 큰 텍스트는 18 pt 또는 굵은 14 pt이며 약 24 px와 18.66 px에 해당한다. 값은 반올림하지 않는다("4.499:1 would not meet the 4.5:1 threshold"). 비활성 UI, 순수 장식, 로고 글자는 예외다. SC 1.4.6(AAA)은 7:1이다 (출처: WCAG 2.2 Understanding contrast minimum, https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

게임의 문제는 배경이 매 프레임 바뀌는 게임 세계라는 점이다. 견고한 해법 순서: 불투명 또는 반투명 판, 굵은 글자 외곽선(Immortals Fenyx Rising), 그림자, 가장자리 스크림 그라디언트 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101). 자막은 최소 뚜렷한 검은 외곽선, 더 좋게는 외곽선과 반투명 배경 띠이며 그림자만으로는 부족하다 (출처: Ian Hamilton subtitles, https://ian-hamilton.com/how-to-do-subtitles-well-basics-and-good-practices/). 판 위의 대비는 판 색 기준으로 계산하고, 판이 없으면 가장 밝은 장면과 가장 어두운 장면 스크린숏 양쪽에서 측정한다.

ui-audit 대응: LOW_CONTRAST는 같은 규칙에 불투명 `color`와 `background-color`(또는 `background`)가 모두 있을 때만 계산한다. 24 px 이상 또는 굵은 18.66 px 이상이면 3:1, 그 외 4.5:1이다. 반투명 판은 계산하지 않으므로 스크린숏 측정으로 보완한다.

## 5. 텍스트 크기 조절

XAG 101: 최소 크기의 200 퍼센트까지 내용, 기능, 의미 손실 없이 키울 수 있어야 한다. 예로 콘솔 1080p 텍스트는 26 px에서 52 px까지 커져야 한다. 최소 아래로 줄이는 것은 플레이어 선택으로 허용되고, 커진 텍스트가 한 UI에서 두 축 스크롤을 강요하면 안 된다. 사용자가 간격을 조절할 수 없을 때의 기준: 줄 길이 80자 이하(CJK 40자), 문단 안 줄 간격 1.5 이상, 문단 간격은 줄 간격의 2배 이상, 자간 0.12배, 어간 0.16배. 한두 단어 라벨을 뺀 문장은 강제 대문자 대신 문장형 대소문자로 쓰고, 가운데나 양쪽 정렬 대신 언어 방향에 맞춘 정렬을 쓴다 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101). 슬라이더 구현은 references/ui-layout-and-screens.md 9절 참조.

## 6. 현지화 확장

IBM의 영어 원문 대비 유럽어 번역 길이, W3C 재수록 (출처: W3C text size, https://www.w3.org/International/articles/article-text-size.en.html):

| 영어 원문 길이 | 번역 예상 길이 |
|-|-|
| 10자 이하 | 200~300 퍼센트 |
| 11~20자 | 180~200 퍼센트 |
| 21~30자 | 160~180 퍼센트 |
| 31~50자 | 140~160 퍼센트 |
| 51~70자 | 151~170 퍼센트 |
| 70자 초과 | 130 퍼센트 |

51~70자 행은 발표된 그대로 단조롭지 않으므로 규모 가늠용으로만 쓴다. 독일어와 핀란드어는 평균 20~35 퍼센트 길고 짧은 문자열은 두 배가 될 수 있다 (출처: SimpleLocalize, https://simplelocalize.io/blog/posts/text-expansion-ui-localization/). agas의 "German is ~30% longer"는 이 범위 안이다. 반대로 중국어와 일본어는 영어보다 짧은 경우가 많아 가운데 정렬 레이아웃이 비어 보인다. 한국 시장용으로 설계한 레이아웃에 영어와 독일어를 넣으면 크게 넘친다.

## 7. 한글과 CJK 조판

- 글꼴: Noto Sans KR은 현대 한글 음절 11,172자 전체와 KS X 1001 기호 대부분을 담는다 (출처: Noto Sans CJK KR, https://notofonts.github.io/noto-docs/specimen/NotoSansCJKkr/; Google Fonts Noto Sans KR, https://fonts.google.com/noto/specimen/Noto+Sans+KR). 고정폭이 필요하면 Noto Sans Mono CJK KR을 쓴다 (출처: https://notofonts.github.io/noto-docs/specimen/NotoSansMonoCJKkr/). XAG는 지원 언어 전체의 완전한 문자 집합을 요구하므로 출시 빌드의 두부(tofu) 상자는 인증에서 보이는 결함이다.
- 줄 높이와 어간: CJK 글리프는 전각이고 조밀해 라틴보다 행간이 더 필요하다. 한국어는 line-height 약 1.6, word-spacing 약 0.1em으로 수렴한다 (출처: CJK 웹 글꼴 정리, https://www.az-loc.com/best-fonts-for-chinese-japanese-korean-websites/). Noto의 기본 수직 메트릭은 커서 엔진에서 재정의가 자주 필요하다.
- 줄 길이: CJK는 40자 이하(라틴 80자). CJK 한 글자가 담는 정보가 약 두 배이기 때문이다 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101).
- 줄바꿈: 한국어는 강제 양쪽 정렬이 필요 없고 어절 경계 줄바꿈을 선호한다. 폴백 체인이 실제로 해석되는지 확인한다.
- 크기: 한글은 작은 크기에서 라틴보다 자모 구별을 빨리 잃으므로 한글 UI는 플랫폼 최소 글꼴 크기보다 한 단계 크게 잡는다.
- 아틀라스 비용: 라틴 SDF 아틀라스는 약 100글리프, 모든 한글 완성형은 11,172글리프다. 선호 순서는 런타임 동적 SDF 아틀라스 생성(Unity TextMeshPro dynamic font asset), 출시 문자열에 실제로 쓰인 음절만 서브셋, 자모 조합이다. CJK 전체를 담은 정적 아틀라스는 출시하지 않는다 (출처: TextMeshPro SDF font assets, https://docs.unity3d.com/Packages/com.unity.ugui@2.0/manual/TextMeshPro/FontAssetsSDF.html).

## 8. SDF와 MSDF 텍스트 렌더링

Valve의 Chris Green이 Team Fortress 2를 위해 개발한 2007년 SIGGRAPH 발표 "Improved Alpha-Tested Magnification for Vector Textures and Special Effects"가 signed distance field를 게임 개발에 들여왔다 (출처: Aras P. font rendering, https://aras-p.info/blog/2017/02/15/Font-Rendering-is-Getting-Interesting/). 텍셀마다 가장 가까운 윤곽까지의 거리를 저장하므로 GPU 쌍선형 필터와 임계값으로 어떤 배율에서도 선명한 윤곽을 복원하고, 임계값을 옮기면 외곽선, 글로우, 그림자가 거의 공짜다. Unity TextMeshPro가 이 방식이다. 단일 채널 SDF는 날카로운 모서리를 둥글리고, Viktor Chlumsky의 multi-channel distance field(MSDF)는 세 채널로 모서리를 보존한다 (출처: Red Blob Games distance field fonts, https://www.redblobgames.com/x/2403-distance-field-fonts/). 게임에서 중요한 이유는 임의 배경 위 HUD 텍스트의 표준 해법인 외곽선이 두 번째 지오메트리 드로우가 아니라 셰이더 분기가 되기 때문이다. Unity USS는 `-unity-text-outline-width`, `-unity-text-outline-color`를 제공한다 (출처: Unity USS 지원 속성, https://docs.unity3d.com/Manual/UIE-USS-SupportedProperties.html).

## 9. 색각 대응 팔레트

적록 색각 이상은 전 세계 남성 약 8 퍼센트, 여성 0.5 퍼센트다 (출처: Colour Blind Awareness, https://www.colourblindawareness.org/colour-blindness/types-of-colour-blindness/). Okabe-Ito 팔레트 8색은 protanopia, deuteranopia, tritanopia에서 구별이 유지되도록 고른 색이다 (출처: Okabe-Ito hex 정리, https://conceptviz.app/blog/okabe-ito-palette-hex-codes-complete-reference).

| 이름 | 값 | 게임 UI 용도 예 |
|-|-|-|
| orange | #E69F00 | 강조, 목표 |
| sky blue | #56B4E9 | 포커스, 아군 |
| bluish green | #009E73 | 회복, 성공 |
| yellow | #F0E442 | 경고, 보상 |
| blue | #0072B2 | 정보, 마나 |
| vermilion | #D55E00 | 위험, 적 |
| reddish purple | #CC79A7 | 희귀도, 특수 |
| black | #000000 | 외곽선, 판 |

규칙: 상태를 색상만으로 부호화하지 않고 형태, 아이콘, 위치, 패턴, 밝기, 움직임을 함께 쓴다. 팔레트만 돌리는 색각 "모드"는 전색맹이나 상황적 제약을 돕지 못하므로 중복 부호화보다 약하다. 자막 화자 색에 중간 빨강을 쓰지 않는다(색각 이상에게 짙은 갈색으로 보인다) (출처: Ian Hamilton subtitles, https://ian-hamilton.com/how-to-do-subtitles-well-basics-and-good-practices/). 요소별 재색칠(조준선, 적 강조, 미니맵 표식)이 전체 필터보다 낫다 (출처: rgblind, https://rgblind.com/blog/color-blind-gaming-guide). 접근성 전체는 references/accessibility.md 참조.

## 10. 모션 규칙

openai 모션 규칙 (출처: openai game-studio game-ui-frontend, https://github.com/openai/plugins):
- 끊임없는 마이크로 애니메이션보다 의미 있는 전환 몇 개를 우선한다.
- 강한 모션은 상태 변화, 보상, 위험, 온보딩에만 쓴다.
- 비필수 애니메이션은 감소 모션 설정을 존중한다.
- 3D HUD 모션이 카메라 모션과 경쟁하지 않게 한다.

Material Design 3 기준 (출처: Material 3 motion tokens, https://m3.material.io/styles/motion/easing-and-duration/tokens-specs):

| 범주 | 시간 | easing |
|-|-|-|
| 화면 간 전환 | 300~700 ms | emphasized |
| 화면 안 컴포넌트 | 100~300 ms | standard |
| 상태 레이어(호버, 누름, 포커스) | 50~150 ms | standard |

토큰 이름은 `short1`~`short4`, `medium1`~`medium4`, `long1`~`long4`, `extra-long1`~`extra-long4`이고 `short1` = 50 ms, `medium1` = 250 ms, `medium2` = 300 ms로 보고된다. `standard` easing은 `cubic-bezier(0.2, 0.0, 0, 1.0)`로 보고되며 emphasized 곡선은 출처마다 달라 확정하지 않는다 (출처: mdui design tokens, https://www.mdui.org/en/docs/2/styles/design-tokens).

게임 조정과 이 스킬의 채택값: 화면 안 전환은 150~300 ms와 standard easing, 일시정지 메뉴와 무기 휠처럼 플레이의 임계 경로에 있는 것은 150 ms 이하, 화면 전환은 M3 범위 안에서 300 ms에 가깝게 둔다. 플레이어가 기다리는 전환은 M3의 화면 전환 상한 700 ms까지 늘리지 않는다. 입력을 애니메이션으로 막지 않는다: 전환은 중단 가능하고 목표 상태는 즉시 입력을 받는다. `prefers-reduced-motion`이나 감소 모션 설정에서는 시간을 0으로 만들지 말고 이동을 크로스페이드로 바꾼다. 목록 항목 시차(stagger)는 항목당 20~40 ms, 약 8개까지만 주고 나머지는 한 덩어리로 움직인다. 이 문단의 수치는 M3 범위(출처: Material 3 motion overview, https://m3.material.io/styles/motion/overview/how-it-works)를 게임 임계 경로에 맞춰 좁힌 채택 규칙이다.

화면 흔들림은 trauma 값(0~1)을 제곱해 적용하고, 변위를 safe area 여백보다 충분히 작게 제한하며, 0 위치가 있는 강도 슬라이더를 반드시 제공한다. 모션 블러, 피사계 심도, 색수차, 카메라 bob 끄기와 FOV 슬라이더를 같은 설정 묶음에 둔다.

ui-audit 대응: NO_REDUCED_MOTION은 animation 또는 transition을 선언하고 `prefers-reduced-motion`을 한 번도 참조하지 않는 파일을 잡는다.

## 11. juice와 noise

효과가 정보를 실으면 juice(명중이 등록되었음을 확인하는 번쩍임, 피해량에 비례한 피해 숫자 크기, 충격에 비례한 흔들림), 장식만 하면 noise다. 모든 효과는 "플레이어가 전에 몰랐던 무엇을 이제 아는가"에 답해야 한다. Balatro는 Boss Blind나 Booster Pack에서 배경 색과 질감을 급격히 바꿔 팝업 없이 상호작용 모드나 위험 수준의 전환을 알리고, 즉시 툴팁이 튜토리얼을 대신한다 (출처: Balatro 디자인 분석, https://medium.com/@yyh19971004/balatro-design-analysis-visual-packaging-and-interactive-feedback-cc6fa6a65370). 타격감 레시피와 수치는 references/ux-and-game-feel.md 참조.

## 12. UI 아트 파이프라인

- 9-slice: 모서리는 고정하고 가장자리는 늘어나는 패널을 한 번 제작한다. Unity UI Toolkit은 `-unity-slice-left/top/right/bottom` (출처: Unity 9-slice, https://docs.unity3d.com/6000.3/Documentation/Manual/sprite/9-slice/9-slicing.html), Godot은 `StyleBoxTexture` 텍스처 여백, Phaser는 `NineSlice`다. Phaser 문서에 따르면 9-slice 객체는 스프라이트 9개와 같지만 정점이 함께 배치(batch)되어 추가 부담이 없다 (출처: Phaser NineSlice, https://docs.phaser.io/phaser/concepts/gameobjects/nine-slice). Godot `StyleBoxFlat`은 비트맵 없이 패널 배경을 만든다.
- 아틀라스: UI 스프라이트를 하나의 아틀라스에 넣으면 배치가 되고 개별 텍스처는 각각 드로우 콜을 만든다. Unity Sprite Atlas와 TexturePacker 같은 패커는 투명 픽셀을 그리지 않는 촘촘한 메시도 만든다 (출처: TexturePacker Unity, https://www.codeandweb.com/texturepacker/tutorials/using-spritesheets-with-unity).
- 벡터와 래스터: 벡터로 제작하고 런타임에는 래스터로 출시하며, 늘어나는 것은 9-slice로 한다. Unity 6은 SVG 임포트를 지원한다 (출처: vector vs raster, https://sunstrikestudios.com/en/blog/vector_vs_raster_in_game_art/).

## 13. 성능

Unity uGUI (출처: Unity UI optimization tips, https://unity.com/how-to/unity-ui-optimization-tips; Canvas rebuild 프로파일링, https://thegamedev.guru/unity-ui/profiling-canvas-rebuilds/):
- Canvas는 배치를 캐시하며 요소 하나가 바뀌면 Canvas 전체가 dirty가 되어 `Canvas.BuildBatch`가 모든 요소를 다시 분석한다. 문제 유형은 재빌드당 CPU 과다, 재빌드 빈도 과다, 정점 생성 과다(주로 텍스트), 프래그먼트 오버드로다.
- 갱신 빈도로 Canvas를 나눈다(정적과 매 프레임). 좋은 배치는 한 Canvas의 모든 UI 요소가 같은 Z, 재질, 텍스처를 가질 때 된다.
- 비상호작용 Canvas에서 `GraphicRaycaster`를 빼고 정적 Image와 Text의 Raycast Target을 끈다.
- 뜨거운 UI에서 레이아웃 그룹을 피하고 RectTransform 앵커를 쓴다. 목록 항목은 풀링한다.
- Animator는 값이 같아도 매 프레임 대상을 dirty로 만들므로 진짜 매 프레임 요소에만 쓰고 나머지는 코드 트윈으로 한다.
- 전체 화면 UI에서는 3D 카메라와 가려진 Canvas를 끄고 `Application.targetFrameRate`를 낮춘다.

Godot 4.7: Control은 CanvasItem으로 그려지고 텍스처와 재질이 바뀌면 배치가 끊기므로 UI 텍스처를 아틀라스로 묶고 개수가 많은 요소에 커스텀 셰이더를 쓰지 않는다. 컨테이너의 `visible = false`는 하위 트리를 건너뛴다.

웹: `backdrop-filter: blur()`는 큰 커널을 샘플링하므로 가장 비싼 흔한 HUD 효과다. 전체 뷰포트 유리 오버레이를 여러 겹 쌓으면 중급 Android에서 프레임이 떨어지고 blur 반경을 애니메이션하면 매 프레임 GPU 합성이 다시 일어난다. blur 면적을 작게, 반경을 고정으로 두고 `opacity`나 `transform`을 애니메이션하며, `will-change`는 곧 움직일 요소에만 쓴다 (출처: MDN backdrop-filter, https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter; backdrop-filter 비용, https://empire-ui.com/blog/backdrop-filter-css). 웹 HUD 성능 전체는 references/web-game-ui.md 참조.

## 14. ui-audit 대응 요약

| 코드 | 이 문서의 기준 | 실행 권장값 |
|-|-|-|
| FONT_TOO_SMALL | 3절 최소 크기 표 | Steam Deck `--min-font 12`, PC 1080p 기준 `18`, 콘솔 `26` |
| LOW_CONTRAST | 4절 WCAG 4.5:1과 3:1 | 반투명 판은 스크린숏으로 별도 측정 |
| NO_REDUCED_MOTION | 10절 감소 모션 | 파일마다 `prefers-reduced-motion` 분기 |

실행 예: `node scripts/ui-audit.mjs ui/ --min-font 18 --json`. 도구 전체 설명은 references/tools.md 참조.

## 체크리스트

- [ ] 장르와 판타지, 재질 언어, 타이포그래피, 팔레트, 모션 톤이 코드 작성 전에 문서로 정해져 있다.
- [ ] UI 색, 글꼴, 시간 값이 토큰(CSS custom property, Godot Theme, Unity .tss, Common UI style asset)으로 관리된다.
- [ ] 기본 글꼴 스택을 그대로 쓰지 않고, 스타일 서체에는 산세리프 대체가 있다.
- [ ] 대상 플랫폼 기준 최소 글꼴 크기를 지킨다 (해당 `--min-font`로 FONT_TOO_SMALL 0건).
- [ ] 글리프 버튼 안 글자도 최소 크기를 지킨다.
- [ ] 텍스트와 배경 대비가 4.5:1(큰 글자 3:1) 이상이다 (LOW_CONTRAST 0건, 반투명 판은 스크린숏 측정).
- [ ] 월드 위 텍스트에 판, 외곽선, 스크림 중 하나가 있다.
- [ ] 텍스트를 200 퍼센트까지 키워도 잘림이나 두 축 스크롤이 없다.
- [ ] 10자 이하 문자열에 100~200 퍼센트, 11~20자에 80~100 퍼센트, 70자 초과에 30 퍼센트 이상 확장 여유가 있다.
- [ ] 한국어 텍스트가 Noto Sans KR 등 11,172자 전체를 담은 글꼴 또는 폴백으로 두부 없이 표시된다.
- [ ] 한국어 본문 line-height가 약 1.6이고 CJK 줄 길이가 40자 이하다.
- [ ] CJK 글꼴이 동적 아틀라스 또는 서브셋이며 정적 전체 아틀라스가 아니다.
- [ ] 상태가 색만으로 부호화되지 않고, 핵심 색이 Okabe-Ito 등 색각 안전 팔레트에서 나온다.
- [ ] 화면 안 전환이 150~300 ms, 임계 경로 전환이 150 ms 이하이며 입력을 막지 않는다.
- [ ] 감소 모션 설정에서 이동이 크로스페이드로 바뀐다 (NO_REDUCED_MOTION 0건).
- [ ] HUD 모션이 카메라 모션과 경쟁하지 않고 강한 모션이 상태 변화, 보상, 위험, 온보딩에만 있다.
- [ ] 화면 흔들림 슬라이더에 0 위치가 있다.
- [ ] 늘어나는 패널이 9-slice이고 UI 스프라이트가 아틀라스로 묶여 있다.
- [ ] Unity Canvas가 갱신 빈도별로 나뉘고 비상호작용 요소의 Raycast Target이 꺼져 있다.
- [ ] 웹 HUD에 전체 뷰포트 `backdrop-filter`나 반경 애니메이션이 없다.

## 출처

- https://github.com/openai/plugins
- https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101
- https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/
- https://www.handoffpro.dev/blog/design-tokens-json
- https://dev.epicgames.com/documentation/en-us/unreal-engine/common-ui-plugin-for-advanced-user-interfaces-in-unreal-engine
- https://gameaccessibilityguidelines.com/use-an-easily-readable-default-font-size/
- https://developer.apple.com/design/human-interface-guidelines/typography
- https://partner.steamgames.com/doc/steamdeck/compat
- https://ian-hamilton.com/how-to-do-subtitles-well-basics-and-good-practices/
- https://clkoerner.com/2019/08/02/small-type-in-a-big-game/
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- https://www.w3.org/International/articles/article-text-size.en.html
- https://simplelocalize.io/blog/posts/text-expansion-ui-localization/
- https://notofonts.github.io/noto-docs/specimen/NotoSansCJKkr/
- https://fonts.google.com/noto/specimen/Noto+Sans+KR
- https://notofonts.github.io/noto-docs/specimen/NotoSansMonoCJKkr/
- https://www.az-loc.com/best-fonts-for-chinese-japanese-korean-websites/
- https://docs.unity3d.com/Packages/com.unity.ugui@2.0/manual/TextMeshPro/FontAssetsSDF.html
- https://aras-p.info/blog/2017/02/15/Font-Rendering-is-Getting-Interesting/
- https://www.redblobgames.com/x/2403-distance-field-fonts/
- https://docs.unity3d.com/Manual/UIE-USS-SupportedProperties.html
- https://www.colourblindawareness.org/colour-blindness/types-of-colour-blindness/
- https://conceptviz.app/blog/okabe-ito-palette-hex-codes-complete-reference
- https://rgblind.com/blog/color-blind-gaming-guide
- https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
- https://www.mdui.org/en/docs/2/styles/design-tokens
- https://m3.material.io/styles/motion/overview/how-it-works
- https://medium.com/@yyh19971004/balatro-design-analysis-visual-packaging-and-interactive-feedback-cc6fa6a65370
- https://docs.unity3d.com/6000.3/Documentation/Manual/sprite/9-slice/9-slicing.html
- https://docs.phaser.io/phaser/concepts/gameobjects/nine-slice
- https://www.codeandweb.com/texturepacker/tutorials/using-spritesheets-with-unity
- https://sunstrikestudios.com/en/blog/vector_vs_raster_in_game_art/
- https://unity.com/how-to/unity-ui-optimization-tips
- https://thegamedev.guru/unity-ui/profiling-canvas-rebuilds/
- https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter
- https://empire-ui.com/blog/backdrop-filter-css
