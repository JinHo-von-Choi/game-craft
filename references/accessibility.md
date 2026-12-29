# 게임 접근성

언제 읽는가: 설정 메뉴, 자막, 조작 리매핑, 난이도와 보조 모드, 광과민성, 멀미 옵션, 스크린 리더, 플랫폼 인증(Steam Deck, CVAA)을 설계하거나 출시 전 점검할 때.
연관 문서: references/ui-typography-and-theme.md, references/ui-layout-and-screens.md, references/ux-and-game-feel.md, references/platform-lenses.md.

## 목차

- [1. 기준 체계와 채택 규칙](#1-기준-체계와-채택-규칙)
- [2. Game Accessibility Guidelines](#2-game-accessibility-guidelines)
- [3. Xbox Accessibility Guidelines](#3-xbox-accessibility-guidelines)
- [4. AbleGamers APX와 PlayStation 태그](#4-ablegamers-apx와-playstation-태그)
- [5. CVAA](#5-cvaa)
- [6. 색각](#6-색각)
- [7. 자막과 캡션](#7-자막과-캡션)
- [8. 조작: 리매핑, 홀드 대 토글](#8-조작-리매핑-홀드-대-토글)
- [9. 난이도 옵션과 보조 모드](#9-난이도-옵션과-보조-모드)
- [10. 광과민성](#10-광과민성)
- [11. 멀미](#11-멀미)
- [12. 스크린 리더와 TTS](#12-스크린-리더와-tts)
- [13. 햅틱](#13-햅틱)
- [14. Steam Deck Verified 요건](#14-steam-deck-verified-요건)
- [15. 게임 UI로 옮겨 오는 WCAG 2.2 항목](#15-게임-ui로-옮겨-오는-wcag-22-항목)
- [16. 등급별 접근성 체크리스트와 ui-audit 코드 매핑](#16-등급별-접근성-체크리스트와-ui-audit-코드-매핑)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 기준 체계와 채택 규칙

GAG 3단계는 출시 등급(필수, 권장, 선택)의 뼈대, XAG는 수치 기준, APX는 난이도 조정의 어휘, 미국 CVAA는 미국에서 제공되는 게임에 채팅(ACS)이 있을 때의 법적 의무, WCAG 2.2는 대비, 대상 크기, 점멸 수치, Steam Deck Verified는 플랫폼 인증 요건으로 쓴다.

출처 간 우선순위: 법(미국에서 제공되는 게임의 CVAA 등 대상 관할의 법)과 플랫폼 인증은 협상 불가, 수치가 충돌하면 더 엄격한 값을 채택한다. 예: 콘솔 글꼴은 XAG 26 px와 Amazon 28 px(1080p)가 사실상 같은 권고이므로 28 px를 목표, 26 px를 하한으로 둔다 (출처: GAG font size, https://gameaccessibilityguidelines.com/use-an-easily-readable-default-font-size/). 타이포그래피 세부는 references/ui-typography-and-theme.md 참조.

설정 범주의 근거: 장애가 있는 플레이어 설문(응답 93건)에서 응답자들은 조작, 언어, 게임플레이, 시각, 청각, 보조 기기 설정을 주로 쓰며, 같은 종류의 설정이 더 많은 게임에 있기를 원했다. 저자들은 격차의 원인을 구현 방법을 모르는 것보다 주류 게임의 구현 의지 부족으로 해석했다. 표본이 작은 단일 설문이므로 설정 범주를 정하는 근거로 쓰고 우선순위의 정량 근거로는 쓰지 않는다 (출처: Baltzar, Turunen, Hassan, Mindtrek 2022, https://doi.org/10.1145/3569219.3569335). 설정은 만든 것으로 끝나지 않는다. 설정 화면 진입, 적용 즉시 반영, 재시작 뒤 유지, 기본값 복원을 실제로 확인한다.

## 2. Game Accessibility Guidelines

### 2.1 Basic 단계 전체 (원문 항목)

비용이 낮고 영향이 크며 거의 모든 게임에 적용되는 항목이다 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/).

운동(Motor):
- Allow controls to be remapped / reconfigured
- Ensure controls are as simple as possible, or provide a simpler alternative
- Ensure that all areas of the user interface can be accessed using the same input method as the gameplay
- Include an option to adjust the sensitivity of controls
- Ensure interactive elements / virtual controls are large and well spaced, particularly on small or touch screens
- Include an option to adjust the game speed
- Include toggle/slider for any haptics

인지(Cognitive):
- Include interactive tutorials
- Use simple clear language
- Allow players to progress through text prompts at their own pace
- Allow the game to be started without the need to navigate through multiple levels of menus
- Use simple clear text formatting
- Use an easily readable default font size
- Avoid flickering images and repetitive patterns

시각(Vision):
- Provide high contrast between text/UI and background
- Use an easily readable default font size
- Use simple clear text formatting
- Ensure no essential information is conveyed by a fixed colour alone
- Ensure interactive elements / virtual controls are large and well spaced, particularly on small or touch screens
- If the game uses field of view (3D engine only), set an appropriate default for the expected viewing environment
- Avoid VR simulation sickness triggers

청각(Hearing):
- Provide subtitles for all important speech
- If any subtitles / captions are used, present them in a clear, easy to read way
- Ensure no essential information is conveyed by sounds alone
- Provide separate volume controls or mutes for effects, speech and background / music

발화(Speech):
- Ensure that speech input is not required, and included only as a supplementary / alternative input method

일반(General):
- Offer a wide choice of difficulty levels
- Ensure that all settings are saved/remembered
- Provide details of accessibility features in-game
- Provide details of accessibility features on packaging and/or website
- Solicit accessibility feedback

### 2.2 Intermediate 단계 요약

버튼 연타와 반복 입력 요구 회피, 버튼 홀드 요구 회피 또는 토글 대안, 동시 입력 요구 회피, 상호작용 메뉴 요소 고정, 매크로 시스템, 인터페이스 크기 조정과 재배치, 복수 입력 장치 지원, 대비 조정 옵션, 3D 게임의 FOV 조정, 자막 표현 사용자 설정, 현재 화자 시각 표시, 중요한 배경음 캡션, 스테레오/모노 토글, 자동 저장과 수동 저장, 자동 조준 같은 보조 모드, 게임 중 난이도 변경, 장애가 있는 사람을 플레이테스트에 포함, 세이브 파일의 게임플레이 썸네일 (출처: GAG intermediate, https://gameaccessibilityguidelines.com/intermediate/).

### 2.3 Advanced 단계 요약

스위치와 시선 추적 장치 지원, 입력 사이 0.5초 쿨다운(post acceptance delay), 정밀 타이밍 의존 제거 또는 일시정지/건너뛰기, 비상호작용 시각 요소 숨기기, 모든 서사와 교수 콘텐츠 다시 보기, 갑작스러운 움직임이나 사건 회피, 유혈 표현 끄기, 메뉴와 설치 프로그램을 포함한 모든 텍스트 음성 낭독, 오디오 디스크립션 트랙, 바이노럴 오디오, 핑 방식 소나 오디오 매핑, 전체 스크린 리더 호환, 음성 GPS와 나침반 안내, 수어 통역, 연령에 맞는 자막 속도, 기호 기반 채팅, 음량 임계 기반 음성 입력, 다중 프로필 설정 저장, 장애 참가자의 비례적 플레이테스트 포함 (출처: GAG advanced, https://gameaccessibilityguidelines.com/advanced/).

## 3. Xbox Accessibility Guidelines

현행 3.2판(2023년 6월 8일, 2026-09 확인), 컴플라이언스 체크리스트가 아니다 (출처: Microsoft Learn, https://learn.microsoft.com/en-us/gaming/accessibility/guidelines; 버전 이력, https://learn.microsoft.com/en-us/gaming/accessibility/xag-version-history).

| 번호 | 제목 | 번호 | 제목 |
|-|-|-|-|
| 101 | Text display | 113 | UI focus handling |
| 102 | Contrast | 114 | UI context |
| 103 | Additional channels for visual and audio cues | 115 | Error messages and destructive actions |
| 104 | Subtitles and captions | 116 | Time limits |
| 105 | Audio accessibility | 117 | Visual distractions and motion settings |
| 106 | Screen narration | 118 | Photosensitivity |
| 107 | Input | 119 | STT / TTS |
| 108 | Game difficulty options | 120 | Communication experiences |
| 109 | Objective clarity | 121 | Accessible feature documentation |
| 110 | Haptic feedback | 122 | Accessible customer support |
| 111 | Audio descriptions | 123 | Mental health best practices |
| 112 | UI navigation | | |

XAG 101 수치 (본문 높이 = 디센더 + x-height + 어센더 기준): 콘솔 1080p 26 px, 4K 52 px; PC와 VR 1080p 18 px, 4K 36 px; 모바일과 Xbox Game Streaming 100 DPI 18 px, 200 DPI 36 px, 400 DPI 72 px. 최소값의 200 퍼센트까지 내용, 기능, 의미 손실 없이 확대 가능해야 하고, 버튼 글리프 안 글자도 최소값을 충족하며 함께 확대되어야 한다. 행 너비 80자 이하(한중일 40자), 행간 1.5 이상. 플랫폼 화면 확대 기능은 작은 글자의 대안이 아니다. 간격과 서체 규칙 전체는 references/ui-typography-and-theme.md 참조 (출처: XAG 101, https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101).

## 4. AbleGamers APX와 PlayStation 태그

APX(Accessible Player Experiences)는 연구 기반 21개 패턴이다 (출처: AbleGamers, https://ablegamers.org/apx/; https://accessible.games/accessible-player-experiences/design-patterns/).

- Access 패턴 11개: Flexible Controllers, Same Controls But Different, Improved Precision, Flexible Text Entry, Second Channel, Clear Channels, Distinguish This From That, Flexible Displays, Clear Text, Personal Interface, Leave It There.
- Challenge 패턴 10개: Moderation In All Things, Undo Redo, Play Alongside, House Rules, Helping Hand, Slow It Down, Bypass, Training Ground, Total Recall, Save Early Save Often.

PlayStation은 2023년 4월 PS5 스토어에 6개 범주 50개 이상의 접근성 태그를 도입했고 개발사가 자기 신고한다. 태그에는 "버튼 홀드, 빠른 연타, 모션 컨트롤 없이 플레이 가능"이 포함된다 (출처: PlayStation Blog, https://blog.playstation.com/2023/04/03/accessibility-tags-roll-out-this-week-on-playstation-store-on-the-ps5-console/).

## 5. CVAA

21세기 통신 및 영상 접근성법(2010)은 문자 메시지, 이메일, 인스턴트 메시징, 영상 통신 같은 고급 통신 서비스(ACS)의 접근성을 요구한다. 게임의 최종 유예는 2018년 12월 31일에 만료되었고 FCC는 추가 유예가 없다고 밝혔다. 2019년 1월 1일 이후 도입되거나 실질적으로 개선된 게임 내 ACS는 준수해야 한다 (출처: Game Developer, https://www.gamedeveloper.com/game-platforms/cvaa-accessibility-rules-come-into-effect-for-games-as-fcc-waiver-expires; Perkins Coie, https://perkinscoie.com/insights/update/new-accessibility-requirements-effect-video-game-software).

실무: 미국에서 제공되는 게임의 텍스트·음성 채팅은 CVAA의 ACS에 해당할 수 있고, 법은 특정 기술이 아니라 달성 가능한(achievable) 범위의 접근성을 요구한다. STT와 TTS가 흔한 구현이다(XAG 119, 120).

## 6. 색각

적록 색각 이상은 남성 약 8 퍼센트(북유럽계 기준), 여성 약 0.5 퍼센트다. 남성 8 퍼센트의 내역은 제2색맹 약 1, 제1색맹 약 1, 제1색약 약 1, 제2색약 약 5 퍼센트이며 스칸디나비아에서는 남성 10에서 11 퍼센트까지 오른다 (출처: Colour Blind Awareness, https://www.colourblindawareness.org/colour-blindness/types-of-colour-blindness/).

Okabe-Ito 팔레트는 제1, 제2, 제3색맹에서 구별되도록 고른 8색이다: `#E69F00` 주황, `#56B4E9` 하늘색, `#009E73` 청록, `#F0E442` 노랑, `#0072B2` 파랑, `#D55E00` 주홍, `#CC79A7` 적자색, `#000000` 검정 (출처: conceptviz, https://conceptviz.app/blog/okabe-ito-palette-hex-codes-complete-reference).

규칙:
- 상태를 색상만으로 부호화하지 않는다(GAG basic). 색에 형태, 아이콘, 위치, 패턴, 밝기, 움직임을 겹친다.
- 팔레트만 회전하는 "색맹 모드"는 중복 부호화보다 열등하다(전색맹과 상황적 제약에 무력). 전체 화면 필터보다 요소별 색 재지정이 낫다 (출처: RGBlind, https://rgblind.com/blog/color-blind-gaming-guide).
- 자막 화자 색으로 중간 톤 빨강을 쓰지 않는다. 색맹 시청자에게 짙은 갈색으로 보인다 (출처: Ian Hamilton, https://ian-hamilton.com/how-to-do-subtitles-well-basics-and-good-practices/).

## 7. 자막과 캡션

BBC 방송 기준: Teletext는 행당 37자 이하, 최대 2행(중요 화면 정보를 가리지 않을 때만 3행), 분당 160에서 180단어. 온라인 영상은 16:9 폭의 68 퍼센트로, 표준 크기에서 약 40에서 42자다 (출처: Clevercast BBC guidelines, https://www.clevercast.com/bbc-subtitling-guidelines/).

Ian Hamilton의 게임 자막 기준 (출처: https://ian-hamilton.com/how-to-do-subtitles-well-basics-and-good-practices/; Game Developer 재수록, https://www.gamedeveloper.com/audio/how-to-do-subtitles-well-basics-and-good-practices):

| 항목 | 기준 |
|-|-|
| 크기 | 1080p에서 최소 46 px (UK Channel 4 HD 요건, SD는 26 px). Amazon 10-foot 하한은 1080p 28 px |
| 행 길이 | 37에서 40자 최대, 국가별 차이 |
| 행 수 | 최대 2행, 예외적으로 3행. 줄바꿈 시 윗줄을 더 길게 |
| 대비 | 최소 뚜렷한 검은 외곽선. 더 나은 것은 외곽선과 반투명 배경 박스(Portal 2). 드롭 섀도만으로는 부족 |
| 화자 표시 | 구별되는 색 또는 이름 접두("John: Hello"). 어두운 외곽선 위 밝은 색 |
| 화면 밖 화자 | 방향 화살표 접두, 예: "< John: Hello" |
| 우선순위 | 혼잡한 순간 핵심 대사와 생명 위협 환경 경고를 우선 큐잉 |
| 표시 시간 | 한 단어 최소 1초, 긴 자막은 행당 2에서 2.5초, 13세 미만 3에서 3.5초, 7세 미만 4에서 4.5초 |
| 기본값 | 자막 기본 켜짐, 또는 오프닝 영상 전에 선택 제공 |
| 프리셋 | 원시 슬라이더만이 아니라 "unobtrusive", "clear", "custom" 프리셋 |

한국어 적용: 한국어 자막은 행당 16자 안팎을 기본으로 한다(Netflix 한국어 타임드 텍스트 스타일 가이드 행당 16자, https://partnerhelp.netflixstudios.com/hc/en-us/articles/216001127-Korean-Timed-Text-Style-Guide). XAG 101의 한중일 40자는 본문 단락 상한이다 (출처: XAG 101, https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101). 영어 기준 자막 박스는 한글 받침을 잘라내므로 세로 여유를 두고, 줄바꿈은 어절 경계에서 한다.

The Last of Us Part II는 크기와 색 조정, 대비용 어두운 배경, 화자 이름, 화면 밖 화자 방향 화살표, 잠입과 전투 중 적 시스템 대사 자막을 제공한다 (출처: Naughty Dog, https://www.naughtydog.com/blog/the_last_of_us_part_ii_accessibility_features_detailed).

## 8. 조작: 리매핑, 홀드 대 토글

- 조작 리매핑은 intermediate가 아니라 basic 요구다 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/).
- GAG intermediate는 버튼 홀드 요구를 피하거나 대안을 요구한다 (출처: GAG intermediate, https://gameaccessibilityguidelines.com/intermediate/). 따라서 홀드형 동사(달리기, 조준, 앉기, 상호작용)는 모두 토글 옵션을 함께 출시한다. agas(awesome-gamedev-agent-skills)의 근거: "지속 입력은 일부 플레이어에게 고통스럽거나 불가능하다".

agas input-systems 접근성 체크리스트 7개 (출처: agas, https://github.com/gamedev-skills/awesome-gamedev-agent-skills): 모든 장치의 모든 액션을 충돌 검사와 기본값 복원이 있는 전체 리매핑; 홀드가 기본인 액션의 토글 옵션; 핵심 액션에 동시 입력 요구 금지; 감도와 데드존 조정, 선택적 조준 보조; 가능한 곳의 타이밍 창 조정(버퍼와 코요테 연장, QTE 감속) 또는 "연타 대신 홀드"; X축과 Y축 독립 반전; 인위적 지연 없는 낮은 입력 지연.

Godot 4.7 GDScript, 충돌 검사가 있는 리매핑 (agas 원문 유지, 주석의 참조 경로만 이 스킬 문서로 바꿈):

```gdscript
# Capture the next physical input, reject duplicates, then persist.
func rebind(action: String, event: InputEvent) -> bool:
    for other in actions:                        # conflict check across actions
        if other != action and binding_of(other) == event:
            return false                         # already used -> let UI warn/swap
    set_binding(action, event)                   # engine: erase old + add new event
    save_bindings()                              # persist (see references/level-narrative-systems.md)
    return true
# Always provide "reset to defaults", and never let the player unbind a key they
# need to reach the menu without an alternative.
```

게임플레이는 원시 키가 아니라 이름 붙은 액션을 읽고, 바인딩은 게임플레이 첫 프레임 전에 불러온다.

## 9. 난이도 옵션과 보조 모드

Celeste Assist Mode: 게임 속도 50에서 100 퍼센트(입력 타이밍 창도 넓어짐), 무한 스태미나, 무적, 대시 횟수 조정, 챕터 건너뛰기. 어느 시점에나 켤 수 있고, 페널티, 업적 잠금, 스토리 변경이 없다. Maddy Thorson의 근거는 "모든 플레이어가 다르고 다양한 숙련도로 게임에 들어온다는 것을 받아들이기"다. 초기 문구의 "의도된" 경험 표현은 일부 플레이어에게 소외감을 주어 수정되었다 (출처: Celeste wiki, https://celeste.ink/wiki/Assist_Mode; Game Developer, https://www.gamedeveloper.com/design/check-out-i-celeste-s-i-remarkably-granular-assist-options; Vice, https://www.vice.com/en/article/celeste-assist-mode-change-and-accessibility/).

The Last of Us Part II: 60개 이상 접근성 설정, 권장 설정을 한 번에 구성하는 3개 프리셋(시각, 청각, 운동), 전체 조작 리매핑, 출시 시 5단계 도전 수준(Very Light, Light, Moderate, Hard, Survivor), 이후 업데이트로 Grounded 추가, 축별 난이도 조정, TTS, 고대비 모드, 내비게이션 보조, 적 능력 제한, 퍼즐 건너뛰기 (출처: Naughty Dog, https://www.naughtydog.com/blog/the_last_of_us_part_ii_accessibility_features_detailed; PlayStation, https://www.playstation.com/en-us/games/the-last-of-us-part-ii/accessibility/).

두 사례의 설계 규칙: 프리셋과 세분 토글을 함께 둔다. 프리셋은 한 번의 선택으로 플레이를 시작하게 하고, 세분 토글은 특정 장애에 맞춰 조정하게 한다. 보조 옵션 문구에 "정상", "의도된", "쉬움 모드" 같은 낙인 표현을 쓰지 않는다. 게임 중 난이도 변경을 허용한다(GAG intermediate).

## 10. 광과민성

WCAG 2.3.1(Level A) "Three Flashes or Below Threshold": 어떤 1초 구간에서도 3회를 초과해 점멸하지 않는다. 단, 일반 점멸 임계와 적색 점멸 임계 이하면 예외다. 채도 높은 빨강은 더 민감하므로 별도의 엄격한 기준이 있다. 점멸 면적 합이 일반 시청 거리에서 임의의 10도 시야 안 0.006 스테라디안(10도 시야의 약 25 퍼센트) 이하면 예외가 적용된다 (출처: W3C Understanding 2.3.1, https://w3c.github.io/wcag21/understanding/three-flashes-or-below-threshold.html).

도구: PEAT(Photosensitive Epilepsy Analysis Tool)로 자동 검사하고, Harding Test는 방송 업계 인증 서비스로 게임에서도 사용이 늘고 있다. basic 요구 "Avoid flickering images and repetitive patterns", XAG 118이 광과민성을 다룬다 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/; XAG 버전 이력, https://learn.microsoft.com/en-us/gaming/accessibility/xag-version-history).

실무: VFX 밀도가 가장 높은 전투와 전체 화면 전환의 캡처 영상을 PEAT에 돌리고, "플래시 감소"(흰색 플래시를 정적 틴트로 대체)와 셰이크 슬라이더를 출시한다. 셰이크와 플래시 튜닝은 references/ux-and-game-feel.md 참조.

## 11. 멀미

basic 요구: VR 시뮬레이션 멀미 유발 요소 회피, 3D 게임은 예상 시청 환경에 맞는 기본 FOV. intermediate: 3D 게임 FOV 조정 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/; GAG intermediate, https://gameaccessibilityguidelines.com/intermediate/).

평면 화면 멀미 토글 (XAG 117 visual distractions and motion settings 묶음): 숫자 표시가 있는 FOV 슬라이더, 카메라 흔들림(head bob) 끄기, 모션 블러 끄기, 피사계 심도 끄기, 색수차 끄기, 셰이크 슬라이더, 무기 흔들림 감소. 1인칭 FOV는 흔히 90에서 110도 사이다 (출처: Club386, https://www.club386.com/pc-game-graphics-settings-guide/).

VR은 Meta 가이드: 텔레포트와 스냅 턴 기본, 부드러운 이동은 선택, 재시작 없이 변경, 짧고 드문 가속, 이동 중 주변부 비네트, 일정한 프레임레이트 (출처: Meta locomotion, https://developers.meta.com/horizon/design/locomotion-best-practices/). Meta는 스냅 턴 각도나 비네트 비율 수치를 공개하지 않는다. 30도 또는 45도 스냅 턴은 커뮤니티 관례로만 표기한다.

## 12. 스크린 리더와 TTS

Forza Motorsport는 상세도(목록 위치, 내비게이션 키워드, 버튼 힌트), 음량, 속도, 음높이, 음성 선택을 설정하는 Screen Narrator와 blind driving 오디오 큐를 제공한다 (출처: Forza support, https://support.forza.net/hc/en-us/articles/46524239843859-Screen-Reader-Narrator; Xbox Wire, https://news.xbox.com/en-us/2023/04/27/forza-motorsport-accessibility-features-blind-driving/).

XAG 106(screen narration), 112(UI navigation), 113(UI focus handling), 114(UI context)가 게임 UI가 노출해야 할 것을 정의한다: 결정적인 포커스 순서, 에셋 이름이 아니라 용도를 전달하는 그래픽 대체 텍스트, 메뉴 안 현재 위치를 말해 주는 맥락. 구현 규칙:

- 모든 화면은 초기 포커스를 받고, 포커스 스타일은 hover와 구분되며 색만으로 표시하지 않는다.
- 낭독 문자열은 "버튼, 새 게임, 3개 중 1번째"처럼 역할, 이름, 위치를 담는다.
- 웹 게임의 메뉴는 캔버스가 아니라 포커스 가능한 DOM으로 유지한다. 엔진별 포커스 API는 references/ui-engine-cookbook.md 참조.

## 13. 햅틱

XAG 110이 전용 지침이다. GAG basic 단계는 모든 햅틱에 토글 또는 슬라이더를 요구한다. 햅틱은 일부 플레이어에게 고통스럽거나 사용 불가하고, 다른 플레이어에게는 유일한 피드백 채널이기 때문이다. 설계 규칙: 햅틱은 중복된 세 번째 채널이며 정보의 유일한 전달 수단이 되어서는 안 된다 (출처: GAG basic, https://gameaccessibilityguidelines.com/basic/).

## 14. Steam Deck Verified 요건

네 범주 (출처: Steamworks, https://partner.steamgames.com/doc/steamhardware/compat; https://partner.steamgames.com/doc/steamdeck/compat; https://www.steamdeck.com/en/verified):

- 입력: Deck 물리 조작으로 전체 컨트롤러 지원. 기본 컨트롤러 구성으로 모든 콘텐츠 접근 가능하며, 컨트롤러 지원을 켜려고 게임 내 설정을 바꿀 필요가 없어야 한다. 화면 글리프가 활성 입력 장치와 일치하고, 활성 입력이 아닐 때 마우스와 키보드 글리프를 표시하지 않는다. 텍스트 입력은 Steamworks 화상 키보드를 호출하거나 사용자 언어로 컨트롤러 입력을 제공한다.
- 표시: 1280x800(선호) 또는 1280x720 지원. 30 cm 거리에서 읽을 수 있어야 하며 가장 작은 글자 높이 9 px 이상, 권장 12 px (1280x800 기준).
- 매끄러움: 미지원 경고 금지.
- 시스템 지원과 성능: 기본 그래픽 구성으로 800p 30 fps. 비네이티브 타이틀은 Proton으로 실행되며 차단 버그는 Unsupported 판정.

실제 제출 실패의 흔한 원인: 키보드 우선 메뉴, 1280x800에서 읽을 수 없는 UI, 데스크톱에서는 괜찮지만 컨트롤러로 조작할 수 없는 서드파티 런처(런처도 전체 요건 대상), 데스크톱 기준 기본 그래픽 설정 (출처: Steamworks, https://partner.steamgames.com/doc/steamdeck/compat). 플랫폼별 추가 제약은 references/platform-lenses.md 참조.

## 15. 게임 UI로 옮겨 오는 WCAG 2.2 항목

| WCAG 2.2 SC | 기준 | 게임 UI 적용 | 근거 출처 |
|-|-|-|-|
| 1.4.3 Contrast (Minimum), AA | 일반 텍스트 4.5:1, 큰 텍스트 3:1 (큰 텍스트는 약 24 px 또는 굵게 약 18.66 px). 반올림 금지, 4.499:1은 불합격 | 메뉴와 HUD 패널. 월드 위 텍스트는 판이나 외곽선으로 해결 | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html |
| 1.4.6 Contrast (Enhanced), AAA | 7:1 | 고대비 모드의 목표값 | 같은 출처 |
| 1.4.1 Use of Color, A | 색만으로 정보 전달 금지 | GAG basic의 fixed colour alone 항목과 동일 | https://gameaccessibilityguidelines.com/basic/ |
| 1.4.4 Resize Text, AA | 200 퍼센트 확대 | XAG 101의 200 퍼센트 확대 요건과 동일 | https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101 |
| 2.1.1 Keyboard, A | 모든 기능을 키보드로 | GAG basic의 "게임플레이와 같은 입력 방식으로 UI 전체 접근" | https://gameaccessibilityguidelines.com/basic/ |
| 2.4.7 Focus Visible, AA | 포커스 표시 | XAG 112, 113의 게임패드 포커스 가시성 | https://learn.microsoft.com/en-us/gaming/accessibility/guidelines |
| 2.2.1 Timing Adjustable, A | 시간 제한 조정 | XAG 116 time limits, GAG basic 게임 속도 조정 | https://learn.microsoft.com/en-us/gaming/accessibility/guidelines |
| 2.3.1 Three Flashes or Below Threshold, A | 초당 3회 이하 | 광과민성 검사 기준 | https://w3c.github.io/wcag21/understanding/three-flashes-or-below-threshold.html |
| 2.3.3 Animation from Interactions, AAA | 상호작용 유발 모션 끄기 | `prefers-reduced-motion` 또는 모션 감소 설정. 셰이크, 패럴랙스, 카메라 흔들림이 정확히 이 부류. XAG 117과 대응 | https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html |
| 2.5.8 Target Size (Minimum), AA | 24x24 CSS px 이상 또는 충분한 간격 | 터치 UI의 절대 하한. 게임 권장값은 Apple 44x44 pt, Material 48x48 dp | https://testparty.ai/blog/wcag-target-size-guide |

게임 화면은 매 프레임 배경이 바뀌므로 정적 대비 계산이 그대로 적용되지 않는다. 대비 수치는 UI 판 위 텍스트에 적용하고, 월드 위 텍스트는 판이나 외곽선으로 판정 가능한 상태를 만든다. 웹 게임 세부는 references/web-game-ui.md 참조.

## 16. 등급별 접근성 체크리스트와 ui-audit 코드 매핑

### 16.1 Must ship (필수)

GAG basic 전체(2.1), 미국에서 제공되고 채팅이 있으면 CVAA, 광과민성, 대상 플랫폼 인증 요건. basic에 더해 이 스킬이 수치로 고정하는 항목:

- 기본 글꼴: 콘솔 1080p 26 px 이상(목표 28), PC 18 px 이상, Steam Deck 1280x800 9 px 이상(권장 12)
- 텍스트 대비 4.5:1(큰 텍스트 3:1) 이상
- 터치 대상 24x24 CSS px 절대 하한, 44 px 권장
- 자막은 외곽선 이상의 배경 처리
- 초당 3회 초과 점멸 없음, 셰이크 슬라이더(0 포함)와 플래시 감소 옵션
- 모든 화면에 초기 포커스와 보이는 포커스 스타일

### 16.2 Should ship (권장)

GAG intermediate와 주요 XAG.

- 홀드 동작의 토글 대안, 연타와 동시 입력 요구 제거, 모노 오디오
- FOV 슬라이더, 모션 블러, 카메라 흔들림, 피사계 심도, 색수차 끄기
- 자막 크기, 배경 불투명도, 화자 이름, 화면 밖 화자 방향, 배경음 캡션, 프리셋
- UI 크기 100에서 200 퍼센트 슬라이더, 고대비 모드
- 게임 중 난이도 변경, 보조 모드, 프리셋과 세분 토글 병행
- 자동 저장과 수동 저장, 세이브 썸네일, 조작과 목표 알림
- 장애 참가자 포함 플레이테스트, 요소별 색 재지정

### 16.3 Could ship (선택)

GAG advanced.

- 메뉴 전체 스크린 리더와 TTS(Forza 수준의 상세도, 속도, 음높이 설정)
- 오디오 디스크립션, 소나 방식 오디오 매핑, 음성 내비게이션
- 스위치와 시선 추적 장치 지원, 입력 쿨다운 0.5초 옵션
- 비상호작용 시각 요소 숨기기, 유혈 표현 끄기
- 모든 서사와 교수 콘텐츠 다시 보기
- 다중 프로필 설정 저장
- 수어 통역, 연령별 자막 속도

### 16.4 scripts/ui-audit.mjs 코드와 등급 매핑

scripts/ui-audit.mjs는 정적 분석이라 그라디언트, 배경 이미지, 런타임 스타일을 해석하지 못한다. 결과는 판정이 아니라 스크린샷으로 확인할 대상의 선별이다 (출처: postcss-wcag-contrast, https://github.com/jonathantneal/postcss-wcag-contrast). 런타임 확인은 DOM 오버레이에 axe-core를 돌린다 (출처: axe-core, https://github.com/dequelabs/axe-core).

| 코드 | 감지 조건 | 대응 기준 | 등급 |
|-|-|-|-|
| LOW_CONTRAST | 한 규칙에 불투명 `color`와 `background-color`가 함께 선언되고 대비가 4.5:1 미만(24 px 이상 또는 굵게 18.66 px 이상이면 3:1 미만) | WCAG 1.4.3, GAG basic 고대비 | Must |
| FONT_TOO_SMALL | CSS `font-size` 또는 Godot `font_size`가 `--min-font` 미만(기본 12 px) | XAG 101, Steam Deck 글자 높이. PC 1080p는 `--min-font 18`, 콘솔 1080p는 `--min-font 26`으로 실행 | Must |
| NO_FOCUS_STYLE | 상호작용 마크업(button, role=button, href 앵커, tabindex)이 있는데 `:focus`, `:focus-visible` 선택자가 없음, 또는 Godot Button의 `focus_mode = 0` | WCAG 2.4.7, XAG 112, 113, GAG basic 동일 입력 방식 접근 | Must |
| NO_REDUCED_MOTION | `animation`, `transition`이 있는데 파일에 `prefers-reduced-motion`이 없음 | WCAG 2.3.3, XAG 117, 셰이크와 플래시 감소 | Must(웹 빌드), 네이티브는 게임 내 모션 감소 설정으로 대체 |
| TOUCH_TARGET_SMALL | 터치 맥락(`width=device-width` 뷰포트 메타 또는 `pointer: coarse`)에서 버튼류 선택자의 width, height, min-width, min-height가 44 px 미만 | GAG basic 크고 간격 넓은 대상. WCAG 2.5.8의 24 px는 절대 하한, 스크립트는 44 px 권장값으로 판정 | Must(24 px 미만), Should(24에서 44 px) |

UNVERIFIED_CONTROL(동작을 확인할 수 없는 단추)과 IMG_UNCONSTRAINED(표시 크기 제약이 없는 이미지)는 접근성 기준에 직접 대응하지 않는 기능·배치 검사라 이 표에 넣지 않는다. 다만 누르면 아무 일도 없는 단추는 모든 입력 방식에서 막힘이므로 게임패드와 키보드 왕복 점검 때 함께 확인한다.

## 체크리스트

- [ ] 16.1 Must ship 항목이 모두 구현되었거나 해당 없음 사유가 기록되었는가
- [ ] 각 설정의 진입, 즉시 반영, 재시작 뒤 유지, 기본값 복원을 실제로 확인했는가
- [ ] 게임패드만으로 전체 메뉴를 탐색할 수 있고 모든 화면이 초기 포커스를 갖는가
- [ ] 기본 글꼴이 플랫폼 하한을 넘고 200 퍼센트까지 확대되는가
- [ ] 소리만으로 전달되는 정보(발소리 방향, 경고음)에 시각 대체가 있는가
- [ ] 고VFX 구간과 전체 화면 전환이 PEAT 또는 Harding 검사를 통과했는가
- [ ] 보조 옵션 문구에 낙인 표현이 없고 난이도를 게임 중 변경할 수 있는가
- [ ] 채팅 기능이 있고 미국에서 제공된다면 달성 가능한 범위의 채팅 접근성(흔한 구현은 STT와 TTS)을 갖췄는가
- [ ] Steam Deck 대상이면 글리프가 활성 장치와 일치하고 기본 설정으로 800p 30 fps가 나오는가
- [ ] scripts/ui-audit.mjs 결과에 16.4의 다섯 코드가 없거나 각 항목의 스크린샷 확인 결과가 기록되었는가

## 출처

- https://gameaccessibilityguidelines.com/basic/
- https://gameaccessibilityguidelines.com/intermediate/
- https://gameaccessibilityguidelines.com/advanced/
- https://gameaccessibilityguidelines.com/use-an-easily-readable-default-font-size/
- https://learn.microsoft.com/en-us/gaming/accessibility/guidelines
- https://learn.microsoft.com/en-us/gaming/accessibility/xag-version-history
- https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101
- https://ablegamers.org/apx/
- https://accessible.games/accessible-player-experiences/design-patterns/
- https://blog.playstation.com/2023/04/03/accessibility-tags-roll-out-this-week-on-playstation-store-on-the-ps5-console/
- https://www.gamedeveloper.com/game-platforms/cvaa-accessibility-rules-come-into-effect-for-games-as-fcc-waiver-expires
- https://perkinscoie.com/insights/update/new-accessibility-requirements-effect-video-game-software
- https://www.colourblindawareness.org/colour-blindness/types-of-colour-blindness/
- https://conceptviz.app/blog/okabe-ito-palette-hex-codes-complete-reference
- https://rgblind.com/blog/color-blind-gaming-guide
- https://www.clevercast.com/bbc-subtitling-guidelines/
- https://ian-hamilton.com/how-to-do-subtitles-well-basics-and-good-practices/
- https://partnerhelp.netflixstudios.com/hc/en-us/articles/216001127-Korean-Timed-Text-Style-Guide
- https://www.gamedeveloper.com/audio/how-to-do-subtitles-well-basics-and-good-practices
- https://www.naughtydog.com/blog/the_last_of_us_part_ii_accessibility_features_detailed
- https://www.playstation.com/en-us/games/the-last-of-us-part-ii/accessibility/
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://celeste.ink/wiki/Assist_Mode
- https://www.gamedeveloper.com/design/check-out-i-celeste-s-i-remarkably-granular-assist-options
- https://www.vice.com/en/article/celeste-assist-mode-change-and-accessibility/
- https://w3c.github.io/wcag21/understanding/three-flashes-or-below-threshold.html
- https://www.club386.com/pc-game-graphics-settings-guide/
- https://developers.meta.com/horizon/design/locomotion-best-practices/
- https://support.forza.net/hc/en-us/articles/46524239843859-Screen-Reader-Narrator
- https://news.xbox.com/en-us/2023/04/27/forza-motorsport-accessibility-features-blind-driving/
- https://partner.steamgames.com/doc/steamhardware/compat
- https://partner.steamgames.com/doc/steamdeck/compat
- https://www.steamdeck.com/en/verified
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- https://testparty.ai/blog/wcag-target-size-guide
- https://github.com/jonathantneal/postcss-wcag-contrast
- https://github.com/dequelabs/axe-core
- https://doi.org/10.1145/3569219.3569335
