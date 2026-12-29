# UI 레이아웃과 화면 구조: 앵커, 스케일링, safe area, 포커스, 화면 스택

언제 읽는가: 엔진과 무관하게 UI 골격을 세우거나, 해상도와 종횡비가 바뀔 때 UI가 깨지거나, 게임패드로 메뉴가 조작되지 않거나, 설정 메뉴와 확인 대화상자를 설계할 때.
무엇을 어디에 둘지는 references/ui-hud-principles.md, 엔진별 세부 구현은 references/ui-engine-cookbook.md, 웹 전용 사항은 references/web-game-ui.md 참조.

## 목차

- [1. 7단계 작업 순서](#1-7단계-작업-순서)
- [2. 앵커와 컨테이너](#2-앵커와-컨테이너)
- [3. 기준 해상도와 종횡비 정책](#3-기준-해상도와-종횡비-정책)
- [4. safe area inset 계산](#4-safe-area-inset-계산)
- [5. 키보드와 게임패드 포커스](#5-키보드와-게임패드-포커스)
- [6. 화면 스택: push와 pop, 입력과 표시 권한](#6-화면-스택-push와-pop-입력과-표시-권한)
- [7. 이벤트 기반 HUD](#7-이벤트-기반-hud)
- [8. 입력 장치 전환과 프롬프트 글리프](#8-입력-장치-전환과-프롬프트-글리프)
- [9. 현지화 대응 레이아웃과 텍스트 크기 옵션](#9-현지화-대응-레이아웃과-텍스트-크기-옵션)
- [10. 출시하는 설정 메뉴 구성](#10-출시하는-설정-메뉴-구성)
- [11. 확인 대화상자 규칙](#11-확인-대화상자-규칙)
- [12. 엔진 대응표](#12-엔진-대응표)
- [13. 검증 프로토콜](#13-검증-프로토콜)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 7단계 작업 순서

agas game-ui-ux의 작업 순서를 그대로 따른다 (출처: agas game-ui-ux, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

1. 레이아웃 모델을 고른다: 앵커와 컨테이너를 쓰고 절대 픽셀은 절대 쓰지 않는다. 원문: "Absolute `(x, y)` positions break at the first new resolution."
2. UI 전체의 스케일링 전략을 고른다: 맞춰 늘어나는 기준 해상도 하나와, 다른 종횡비에서 남는 폭과 높이를 처리하는 정책(letterbox, expand, HUD 모서리를 바깥으로 고정).
3. safe area를 존중한다: 노치, 둥근 모서리, TV 오버스캔이 핵심 UI를 자르지 않도록 가장자리에서 들여 쓴다.
4. 모든 화면을 키보드와 게임패드로 조작 가능하게 한다: 화면마다 초기 포커스, 포커스 순서와 이웃, 분명한 포커스 강조. 마우스와 포커스가 공존해야 한다.
5. 화면을 스택으로 모델링한다: push(게임 위 일시정지), pop(재개), 입력과 표시 권한은 맨 위 화면이 갖는다.
6. HUD는 폴링이 아니라 이벤트로 구동한다: `health_changed`, `score_changed`를 구독하고 발생할 때만 갱신한다.
7. 화면과 기기에 걸쳐 검증한다: 창 크기를 바꾸고, 종횡비를 바꾸고, 마우스를 뽑고 게임패드로만 조작하며, 포커스와 스케일과 safe inset을 확인한다. 원문: "Report what you actually observed at which resolutions."

엔진 기준 버전은 Godot 4.7, Unity 6.3 LTS(6000.3), Unreal Engine 5.8(2026년 6월 17일 출시)이다. 프로젝트의 실제 버전을 먼저 읽고 서로 다른 메이저 버전의 스니펫을 섞지 않는다 (출처: Unreal Engine 5.8 발표, https://www.unrealengine.com/news/unreal-engine-5-8-is-now-available).

## 2. 앵커와 컨테이너

Godot 4.7 GDScript (Unity 6.3 LTS uGUI 대응은 주석):

```gdscript
# Godot 4.7. Anchor a HUD label to the TOP-LEFT; let a container flow a row of hearts.
func _ready() -> void:
    $Score.set_anchors_preset(Control.PRESET_TOP_LEFT)   # sticks to the corner at any size
    # An HBoxContainer auto-lays-out children left-to-right; never position hearts by hand.
    for i in lives:
        $Hearts.add_child(make_heart())                   # HBoxContainer spaces them for you
# Unity 6.3 LTS uGUI: set RectTransform anchors to the corner; use a HorizontalLayoutGroup.
# RIGHT: anchors + layout groups. WRONG: rect.anchoredPosition = new Vector2(640, 360) (720p-only).
```

Godot 컨테이너(`HBoxContainer`, `VBoxContainer`, `GridContainer`, `MarginContainer` 등)는 자식 배치를 넘겨받아 손으로 편집한 앵커와 offset을 덮어쓰고, Size Flags와 Stretch Ratio가 남는 공간을 나눈다 (출처: Godot 컨테이너 정리, https://uhiyama-lab.com/en/notes/godot/control-layout-containers/). Unity uGUI는 RectTransform 앵커와 피벗으로 반응하고, 레이아웃 그룹과 ContentSizeFitter는 CPU 비용을 치르고 자동 흐름을 만든다 (출처: Unity multi-resolution, https://docs.unity3d.com/Packages/com.unity.ugui@1.0/manual/HOWTO-UIMultiResolution.html). Unity UI Toolkit의 USS `display`는 `flex`와 `none`만 받는다 (출처: Unity USS 지원 속성, https://docs.unity3d.com/Manual/UIE-USS-SupportedProperties.html). Unreal UMG는 Canvas Panel, Box, Grid, Overlay, Size Box, Scale Box, Safe Zone 패널로 배치한다.

ui-audit 대응: ABS_DESIGN_PX. 웹은 absolute 또는 fixed 요소의 200px 이상 좌표, Godot .tscn은 기본 앵커 Control의 `offset_left` 또는 `offset_top` 200 이상.

## 3. 기준 해상도와 종횡비 정책

양 엔진의 정확한 값 (출처: agas game-ui-ux, https://github.com/gamedev-skills/awesome-gamedev-agent-skills):

```text
# Godot 4.7, Project Settings > Display > Window > Stretch:
#   Mode = "canvas_items", Aspect = "expand", reference size e.g. 1920x1080.
#   UI scales to the window; "expand" reveals extra space you anchor HUD corners into.
# Unity 6.3 LTS, Canvas > CanvasScaler:
#   UI Scale Mode = "Scale With Screen Size", Reference Resolution = 1920x1080,
#   Match = 0.5 (blend width/height); pick 1.0 if your HUD is height-critical.
```

Unity 6.3 LTS CanvasScaler 세부: `Screen Match Mode = Match Width Or Height`, `Match = 0.5`(세로 배치가 절대 잘리면 안 되면 `1.0`, 가로가 잘리면 안 되면 `0.0`), 스프라이트 기반 UI는 `Reference Pixels Per Unit = 100` (출처: agas layout-and-flow, https://github.com/gamedev-skills/awesome-gamedev-agent-skills). UI Toolkit의 `PanelSettings` 기본 Scale Mode는 Constant Pixel Size이고 이것이 "4K에서 UI가 작다"의 흔한 원인이므로, 대부분의 게임은 1920x1080 기준의 Scale With Screen Size로 바꾼다 (출처: Unity discussions, https://discussions.unity.com/t/how-to-setup-resolution-scaling-with-ui-toolkit/877709).

Godot `stretch/mode` 기본값 `disabled`는 늘리지 않고, `canvas_items`는 기준 크기를 화면 전체로 매끄럽게 늘리며, `viewport`는 기준 크기로 렌더링한 뒤 업스케일한다. `stretch/aspect`의 `keep`은 검은 띠를 두고 `expand`는 기준 폭도 높이도 고정하지 않는다. 권장 기준 해상도: 비픽셀아트 데스크톱 1920x1080, 픽셀아트 640x360(1280x720, 1920x1080, 2560x1440, 3840x2160으로 정수 배율), 모바일 가로 1280x720, 모바일 세로 720x1280 (출처: Godot multiple resolutions, https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html).

정책 선택 규칙: 임의 종횡비를 견뎌야 하는 HUD는 `canvas_items` + `expand`로 두고 HUD 클러스터를 네 모서리에 고정해 남는 공간이 가운데에 생기게 한다. 화면 구성이 고정되어야 하는 게임은 `keep`으로 letterbox한다. Unreal에서는 Project Settings의 User Interface 아래 `DPI Curve`가 짧은 변, 긴 변, 가로, 세로 또는 사용자 규칙 기준으로 평가되며 Canvas Scaler에 해당한다. 웹의 `dvh`와 container query 정책은 references/web-game-ui.md 참조.

## 4. safe area inset 계산

Godot 4.7 GDScript (Unity 6.3 LTS 대응은 주석):

```gdscript
# Godot 4.7. Inset a margin container to the OS-reported safe rect (phones, TVs).
func _apply_safe_area() -> void:
    var safe: Rect2i = DisplayServer.get_display_safe_area()
    var win := DisplayServer.window_get_size()
    var s := get_viewport().get_final_transform().get_scale().x
    $Margin.add_theme_constant_override("margin_left", int(safe.position.x / s))
    $Margin.add_theme_constant_override("margin_top",  int(safe.position.y / s))
    $Margin.add_theme_constant_override("margin_right", int((win.x - safe.end.x) / s))
    $Margin.add_theme_constant_override("margin_bottom", int((win.y - safe.end.y) / s))
# Unity 6.3 LTS: read Screen.safeArea (Rect in pixels) and set a panel's anchorMin/anchorMax to
# safeArea.position / (position+size) normalized by Screen.width/height.
```

엔진 중립 계산식:

```text
# Normalized anchors from a pixel safe rect (engine-neutral):
anchorMin = (safe.x / screenW,                 safe.y / screenH)
anchorMax = ((safe.x + safe.w) / screenW,       (safe.y + safe.h) / screenH)
# Re-apply on resolution change / orientation change, not once at startup.
```

재적용 시점: Godot은 `size_changed`, Unity는 `Screen.width`, `Screen.height`, `Screen.orientation` 변경 시이며, 마지막 적용 사각형을 캐시해 매 프레임 계산하지 않는다 (출처: agas layout-and-flow, https://github.com/gamedev-skills/awesome-gamedev-agent-skills). Unreal은 `SafeZone` 위젯이 플랫폼 safe inset을 자동 적용하며 콘솔 title safe에 대한 정답이다.

웹 대응. `env()`의 inset은 페이지가 `viewport-fit=cover`로 옵트인하지 않으면 `0px`로 풀린다. 둘 다 필요하다 (출처: MDN env(), https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env; safe area inset 정리, https://mohammadshehadeh.com/css/safe-area-insets).

Web (HTML과 CSS, Baseline 브라우저):

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

```css
.hud-root {
  position:       fixed;
  inset:          0;
  height:         100vh;
  height:         100dvh;
  padding-top:    env(safe-area-inset-top, 0px);
  padding-right:  env(safe-area-inset-right, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
  padding-left:   env(safe-area-inset-left, 0px);
  pointer-events: none;
}
.hud-root button,
.hud-root [role="button"] {
  pointer-events: auto;
}
.hud-root :focus-visible {
  outline: 3px solid #56b4e9;
}
```

ui-audit 대응: NO_SAFE_AREA, NO_FOCUS_STYLE. 수치는 references/ui-hud-principles.md 4절 참조.

## 5. 키보드와 게임패드 포커스

다섯 가지 요건 (출처: agas layout-and-flow, https://github.com/gamedev-skills/awesome-gamedev-agent-skills):

1. 화면이 열릴 때마다 초기 포커스를 준다.
2. 이웃을 명시한다.
3. 호버와 구별되는 보이는 포커스 스타일을 둔다. 색만으로 구분하지 않는다.
4. 목록 끝에서 의도적으로 감싸거나(wrap) 멈추고, 모달 대화상자 안에 포커스를 가둔다.
5. 장치 공존: 마우스 이동은 선택을 갱신할 수 있고 게임패드는 포커스된 컨트롤에 작용하며, 마우스 이동으로 포커스를 지우지 않는다.

Godot 4.7 GDScript (Unity 6.3 LTS 대응은 주석):

```gdscript
# Godot 4.7. Give each screen a default focus and wire neighbors so a stick/d-pad walks it.
func _on_screen_shown() -> void:
    $PlayButton.grab_focus()                               # always focus SOMETHING on open
    $PlayButton.focus_neighbor_bottom = $SettingsButton.get_path()
    $SettingsButton.focus_neighbor_top = $PlayButton.get_path()
# Unity 6.3 LTS: EventSystem.SetSelectedGameObject(playButton) on enable; set each Selectable's
# Navigation (Explicit or Automatic). RIGHT: a control is focused on open. WRONG: nothing
# selected → the gamepad does nothing and the player is stuck.
```

모달 포커스 가두기, Godot 4.7 GDScript:

```gdscript
var _prev_focus: Control
# Godot 4.7: move focus into the modal and restore it on close; wire the modal buttons' focus_neighbor_*/focus_next/focus_previous to each other.
func open_modal() -> void:
    _prev_focus = get_viewport().gui_get_focus_owner()
    $Modal.show(); $Modal/OK.grab_focus()
func close_modal() -> void:
    $Modal.hide()
    if is_instance_valid(_prev_focus): _prev_focus.grab_focus()
```

엔진별 세부:
- Godot: `Label`의 `focus_mode` 기본값은 None, `Button`은 All이다. 문서의 핵심 규칙은 "any node must be focused by using code when the scene starts"이고 관용구는 `_ready()`의 `$StartButton.grab_focus.call_deferred()`다. `ui_*` 액션은 게임플레이 코드에 쓰지 않는다 (출처: Godot GUI navigation, https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html).
- Unity uGUI: `firstSelectedGameObject` 또는 `EventSystem.current.SetSelectedGameObject(target)`로 지정한다. Navigation Automatic(기본)은 균일 그리드에만 맞고 불규칙 배치는 Explicit으로 둔다 (출처: Unity EventSystem, https://docs.unity3d.com/Packages/com.unity.ugui@1.0/api/UnityEngine.EventSystems.EventSystem.html).
- Unreal 5.8 Common UI: 활성화 가능한 위젯(activatable widget)만 입력 트리의 노드가 된다. `FNavigationConfig`가 키를 Left, Right, Up, Down, Next, Previous에 대응시키고 위젯별 규칙은 Escape, Explicit, Wrap, Stop, Custom, CustomBoundary다. Slate 포커스를 받지 못한 위젯은 Common UI 입력도 받지 못한다 (출처: Common UI input fundamentals, https://dev.epicgames.com/documentation/unreal-engine/input-fundamentals-for-commonui-in-unreal-engine).
- Web: 기본 포커스 순서와 `:focus-visible`을 쓰고 `tabindex`는 아껴 쓴다. canvas 게임도 메뉴는 포커스 가능한 DOM 레이어로 둔다.

ui-audit 대응: NO_FOCUS_STYLE(웹의 `:focus`/`:focus-visible` 부재, Godot의 `focus_mode = 0` Button). 초기 포커스 동작 자체는 정적 감사로 잡히지 않으므로 9절 검증 절차로 확인한다.

## 6. 화면 스택: push와 pop, 입력과 표시 권한

Godot 4.7 GDScript:

```gdscript
# Godot 4.7 sketch (a Control root per screen; pausing the tree under an overlay):
var _stack: Array[Control] = []
func _focus_first(screen: Control) -> void:
    var first := screen.find_next_valid_focus()
    if first: first.grab_focus()   # a screen with no focusable control leaves focus unchanged
func push(screen: Control) -> void:
    if _stack.size() > 0: _stack.back().process_mode = Node.PROCESS_MODE_DISABLED
    _stack.append(screen); add_child(screen); _focus_first(screen)
func pop() -> void:
    var top: Control = _stack.pop_back(); top.queue_free()
    if _stack.size() > 0:
        _stack.back().process_mode = Node.PROCESS_MODE_INHERIT; _focus_first(_stack.back())
# Pause overlay: get_tree().paused = true and set the overlay's process_mode = Node.PROCESS_MODE_ALWAYS.
```

구조는 스택을 소유하는 UI 관리자, 이벤트 버스, 화면 간 이동을 데이터로 선언하는 상태 기계 셋이다. 버그를 막는 규칙 (출처: 게임 UI 프로그래밍 가이드, https://generalistprogrammer.com/tutorials/game-ui-programming-complete-interface-development-guide-2025):
- 포커스된 화면은 하나. push 때 포커스를 저장하고 pop 때 복원한다. 뒤로, B, Circle은 항상 pop이다.
- 전체 화면(이전 화면 숨김), 모달(이전 화면 어둡게), 토스트(입력 차단 없음)를 구분하고 앞의 둘만 스택에 넣는다.
- 일시정지는 스택의 속성(깊이가 0보다 큼)으로 둔다.
- 각 화면은 진입할 때 자기 입력 설정을 선언하고 전역 상태를 직접 바꾸지 않는다.

Unreal 5.8 Common UI가 마지막 규칙을 공식화한다. `UCommonActivatableWidget::GetDesiredInputConfig`가 활성화 시 입력 설정을 공급하고, `ECommonInputMode`는 Menu(UI만), Game(게임만), All(둘 다)이다. `FUIInputConfig`는 입력 모드, 마우스 캡처 모드, 커서 표시, 이동과 시점 무시 플래그를 담는다 (출처: UCommonActivatableWidget API, https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Plugins/CommonUI/UCommonActivatableWidget). 웹 3D 게임에서는 모달이 열리면 `document.exitPointerLock()`을 호출하고 카메라 입력을 멈춘다(ui-audit: POINTER_LOCK_UNGATED, 복귀 방식은 references/web-game-ui.md 참조).

## 7. 이벤트 기반 HUD

Godot 4.7 GDScript:

```gdscript
# RIGHT: HUD reacts to a signal; it updates only when health actually changes.
func _ready() -> void:
    player.health_changed.connect(_on_health_changed)     # emitted by gameplay
func _on_health_changed(current: int, max: int) -> void:
    $HealthBar.max_value = max
    $HealthBar.value = current
# WRONG: func _process(dt): $HealthBar.value = player.hp / player.max_hp  # polls every frame,
# couples UI to the player's internals, and runs work even when nothing changed.
```

Web 대응 (JavaScript, 브라우저 표준 EventTarget):

```js
/**
 * 게임 이벤트 버스에서 체력 변경을 구독하고 값이 바뀔 때만 HUD 텍스트를 쓴다.
 */
function bindHealthHud(bus, labelEl) {
  let lastText = '';
  bus.addEventListener('health-changed', (event) => {
    const { current, max } = event.detail;
    const nextText         = `${current} / ${max}`;
    if (nextText === lastText) return;
    lastText            = nextText;
    labelEl.textContent = nextText;
  });
}
```

값이 바뀔 때만 텍스트 노드를 갱신한다. 프레임마다 `textContent`를 쓰면 값이 같아도 카운터마다 매 프레임 레이아웃 무효화가 생긴다. ui-audit 대응: HUD_POLLING.

## 8. 입력 장치 전환과 프롬프트 글리프

Valve의 Steam Deck 요건: 화면의 버튼 표시는 활성 입력 장치와 일치해야 하고 "Mouse and keyboard glyphs should not be shown if they are not the active input" (출처: Steam Deck compatibility, https://partner.steamgames.com/doc/steamdeck/compat). Valve는 실제 장치에 맞는 글리프를 돌려주는 Steam Input API를 권장한다.

구현 규칙: 장치 유형으로 글리프 세트(Xbox, PlayStation, Switch, 범용)를 고르고, 마지막 사용 장치를 추적해 세션 중 전환 시 프롬프트를 다시 그리며, 식별 불가 패드에는 중립 글리프를 보이고, 글리프를 물리 키가 아니라 액션에 묶어 리바인딩이 프롬프트를 갱신하게 한다. 글리프 안 글자도 최소 글꼴 크기를 지키고 200 퍼센트까지 함께 커져야 한다 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101).

자산과 도구: Xelu's Free Controller and Key Prompts는 500개 이상 버튼, CC0다 (출처: Xelu prompts, https://thoseawesomeguys.com/prompts). Unity는 https://github.com/simonoliver/InputSystemActionPrompts, Unreal 5.8은 Common UI의 플랫폼별 컨트롤러 아이콘을 쓴다 (출처: Common UI 개요, https://dev.epicgames.com/documentation/en-us/unreal-engine/common-ui-plugin-for-advanced-user-interfaces-in-unreal-engine). Xbox XR-022는 공식 용어 목록 밖의 부품 이름을 금지한다 (출처: Xbox certification requirements, https://learn.microsoft.com/en-us/gaming/gdk/docs/store/policies/console/certification-requirements?view=gdk-2510).

## 9. 현지화 대응 레이아웃과 텍스트 크기 옵션

agas 규칙: 문자열을 외부화하고(Godot `tr()`와 CSV 또는 PO, Unity Localization 패키지), 컨테이너가 내용에 맞춰 커지게 하며("German is ~30% longer"), 영어에 맞춘 고정 폭 버튼을 피하고, RTL 반전과 숫자, 날짜 형식의 여지를 두며, 아이콘을 텍스트와 분리한다 (출처: agas layout-and-flow, https://github.com/gamedev-skills/awesome-gamedev-agent-skills). 여유는 10자 이하 100~200 퍼센트, 11~20자 80~100 퍼센트, 70자 초과 30 퍼센트 이상이다 (출처: W3C text size, https://www.w3.org/International/articles/article-text-size.en.html). 번역 전에 pseudo-localization을 돌린다 (출처: Globalization Partners, https://www.globalizationpartners.com/2026/08/26/pseudo-localization-before-translation/). 언어별 확장 표와 한글 조판은 references/ui-typography-and-theme.md 참조.

텍스트 크기 옵션의 최소 구성은 글꼴, 글리프, 컨테이너를 함께 키우는 100~200 퍼센트 슬라이더 하나이고, 200 퍼센트에서 잘림, 넘침, 원래 크기에 머무는 글리프, 두 축 스크롤이 없어야 한다. 자막 크기와 HUD 크기 슬라이더는 분리한다 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101).

## 10. 출시하는 설정 메뉴 구성

표준 기구는 없다. 아래는 현재 출시 관행과 특정 항목을 필수로 만드는 접근성 지침의 합집합이다.

- 비디오: 해상도, 표시 모드(전용 전체 화면, 테두리 없음, 창), 주사율, VSync, 프레임 제한, 품질 프리셋, 밝기 또는 감마 보정, HDR, FOV 슬라이더, 모션 블러, 피사계 심도, 색수차, 화면 흔들림 슬라이더 또는 토글, 카메라 bob. 1인칭 FOV는 흔히 90~110도다 (출처: Club386 설정 가이드, https://www.club386.com/pc-game-graphics-settings-guide/). 카메라 모션 블러는 성능 영향은 작지만 선호가 갈리므로 끄기 옵션을 둔다 (출처: Digital Trends, https://www.digitaltrends.com/computing/graphics-settings-change-every-pc-game-performance-frame-rate/).
- 오디오: 마스터, 음악, 효과음, 대사, 환경음, UI 개별 슬라이더, 출력 장치, 모노 다운믹스, 다이내믹 레인지 또는 야간 모드.
- 조작: 키보드, 마우스, 게임패드 전체 리바인딩과 충돌 표시, X와 Y 감도 분리, 비조준과 조준 감도 분리, 반전, 조준 보조 강도, 데드존, 진동 토글과 강도, 자동 달리기. 누르고 있어야 하는 모든 동작(달리기, 조준, 앉기, 상호작용)에 누르기와 토글 선택을 둔다 (출처: Game Accessibility Guidelines intermediate, https://gameaccessibilityguidelines.com/intermediate/).
- 접근성과 UI: 텍스트 또는 UI 배율, 자막 켜기, 크기, 배경 불투명도, 화자 이름, 색각 모드(protanopia, deuteranopia, tritanopia) 또는 요소별 재색칠, 고대비, HUD 불투명도와 요소별 토글, 미니맵 회전 토글, QTE 보조, 게임 속도, 난이도와 피해 배율. 자막은 기본으로 켜거나 오프닝 컷신 전에 묻는다 (출처: Ian Hamilton subtitles, https://ian-hamilton.com/how-to-do-subtitles-well-basics-and-good-practices/).

Basic 등급 지침 중 리바인딩, 감도, 게임 속도, 햅틱 토글, 난이도 선택, 자막, 색만으로 정보를 전달하지 않기가 설정 항목으로 바로 이어진다 (출처: Game Accessibility Guidelines, https://gameaccessibilityguidelines.com/full-list/).

출시 관행에서 반복되는 구조 규칙. 표준이 아니라 관행이므로 출시작 사례와 대조한다 (출처: Game UI Database 설정 화면 색인, https://www.gameuidatabase.com/index.php?scrn=21):
- 타이틀 화면과 일시정지 메뉴에서 똑같이 설정에 접근한다.
- 모든 변경은 즉시 효과를 보이거나 재시작 후 적용됨을 분명히 적는다.
- 화면마다 Reset to Default를 둔다.
- 해상도와 표시 모드 변경에는 15초 제한 시간 뒤 되돌리는 확인을 붙인다.
- 항목이 약 40개를 넘으면 검색이나 평면 목록을 둔다.
- 메뉴로 돌아가는 데 필요한 키를 대안 없이 해제하지 못하게 한다 (출처: agas input-systems, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

접근성 옵션 전체는 references/accessibility.md 참조.

## 11. 확인 대화상자 규칙

- 되돌릴 수 없거나 비용이 큰 동작에만 쓴다.
- 결과를 말한다. "This will permanently delete your save"가 "Are you sure?"보다 낫다.
- 버튼은 Yes/No가 아니라 동사("Delete", "Cancel")로 쓰고 기본 포커스는 안전한 선택지에 둔다.
- 파괴적 동작은 별도의 두 번째 입력을 요구해 같은 버튼이 열고 확정하지 못하게 한다.
- 포커스를 가두고 닫을 때 이전 포커스로 돌아간다(5절 스니펫).

Xbox는 Grounded의 사례 "This action permanently destroys the save file. Continue with deletion? A - Yes B - No"를 문서화했다. 결과를 말하는 점은 좋지만 Yes/No 라벨은 동사 라벨보다 약하다. 이 스킬은 결과 문장과 동사 라벨을 함께 쓰는 쪽을 채택한다 (출처: Xbox XAG 101, https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101).

## 12. 엔진 대응표

| 역할 | Godot 4.7 | Unity 6.3 LTS | Unreal 5.8 | Web |
|-|-|-|-|-|
| 스케일 | `canvas_items` + `expand` | CanvasScaler 또는 PanelSettings Scale With Screen Size | `DPI Curve` | 상대 단위, container query |
| safe area | `DisplayServer.get_display_safe_area()` | `Screen.safeArea` | `SafeZone` 위젯 | `env(safe-area-inset-*)` + `viewport-fit=cover` |
| 초기 포커스 | `grab_focus.call_deferred()` | `SetSelectedGameObject` | 활성화 가능한 위젯 + Slate 포커스 | `element.focus()`, `:focus-visible` |
| 이웃 | `focus_neighbor_*` | Selectable Navigation Explicit | `FNavigationConfig`, 위젯별 규칙 | DOM 순서 |
| 입력 권한 | `process_mode`, `mouse_filter`, `get_tree().paused` | EventSystem, Input System 액션 맵 | `GetDesiredInputConfig`, `ECommonInputMode` | 모달 시 `exitPointerLock()` |
| 테마 | `Theme` 리소스 | `.tss` Theme Style Sheet | Common UI style data asset | CSS custom property |

(출처: Common UI 개요, https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-advanced-multiplatform-user-interfaces-with-common-ui-for-unreal-engine; Unity PanelSettings, https://docs.unity3d.com/Manual/UIE-Runtime-Panel-Settings.html)

## 13. 검증 프로토콜

정적 감사로 시작한다: `node scripts/ui-audit.mjs <UI 디렉터리> --json`. 그다음 실제 실행으로 아래를 확인한다.

| 해상도 | 종횡비 | 목적 |
|-|-|-|
| 1920x1080 | 16:9 | 기준 해상도 |
| 1280x720 | 16:9 | 저해상도에서 글꼴 하한 |
| 3840x2160 | 16:9 | Constant Pixel Size로 인한 축소 여부 |
| 2560x1080 | 21:9 | 울트라와이드 확장 정책 |
| 1280x800 | 16:10 | Steam Deck 기준 |
| 720x1280 | 9:16 | 모바일 세로, 노치와 홈 인디케이터 |

Steam Deck은 1280x800을 선호, 1280x720을 허용한다 (출처: Steam Deck compatibility, https://partner.steamgames.com/doc/steamdeck/compat).

절차:
1. 창 크기를 연속으로 바꾸며 앵커가 모서리를 따라가는지 본다.
2. 표의 종횡비로 바꾸며 잘림, 겹침, letterbox를 본다.
3. 마우스를 끄고 게임패드만으로 타이틀, 설정, 일시정지, 모달, 게임 복귀까지 막힘 없이 가는지 본다(Xbox XR-003, XR-130).
4. 화면이 열리는 순간의 포커스 대상을 기록하고, 게임패드와 키보드를 번갈아 눌러 글리프 전환을 본다.
5. 텍스트 배율 200 퍼센트, pseudo-localization, 모바일 방향 전환(inset 재적용)으로 다시 본다.

보고 양식: 해상도, 종횡비, 입력 장치, 화면, 관찰 결과(정상, 잘림, 겹침, 포커스 없음, 글리프 불일치), 스크린숏 경로. 관찰하지 않은 조합은 "미확인"으로 적는다 (출처: agas game-ui-ux, https://github.com/gamedev-skills/awesome-gamedev-agent-skills).

## 체크리스트

- [ ] HUD와 메뉴에 설계 해상도 기준 절대 좌표가 없다 (ABS_DESIGN_PX 0건).
- [ ] 기준 해상도와 종횡비 정책이 프로젝트 설정에 명시되어 있고, Unity PanelSettings가 Constant Pixel Size 기본값이 아니다.
- [ ] safe area를 해상도와 방향 변경 때 다시 적용한다 (NO_SAFE_AREA 0건).
- [ ] 모든 화면이 열릴 때 코드로 초기 포커스를 주고, 불규칙 배치의 포커스 이웃이 명시되어 있다.
- [ ] 포커스 스타일이 호버와 구별되고 색 외 단서가 있다 (NO_FOCUS_STYLE 0건).
- [ ] 모달이 포커스를 가두고 닫을 때 이전 포커스를 복원한다.
- [ ] 메뉴 흐름이 불리언 플래그가 아니라 화면 스택이며 일시정지가 스택 깊이로 결정된다.
- [ ] 모달이 열리면 카메라와 이동 입력이 차단된다 (POINTER_LOCK_UNGATED 0건).
- [ ] HUD가 이벤트로만 갱신된다 (HUD_POLLING 0건).
- [ ] 프롬프트 글리프가 마지막 사용 장치를 따라 즉시 바뀐다.
- [ ] 문자열이 외부화되어 있고 10자 이하 문자열에 100~200 퍼센트, 11~20자에 80~100 퍼센트, 70자 초과에 30 퍼센트 이상 여유가 있다.
- [ ] 텍스트 배율 200 퍼센트에서 잘림이나 두 축 스크롤이 없다.
- [ ] 설정 메뉴가 10절 목록의 리바인딩, 감도, 자막과 크기, 색각, 화면 흔들림, 모션 블러, 누르기와 토글 선택을 포함한다.
- [ ] 해상도 변경에 15초 되돌림 확인이 있고 화면마다 Reset to Default가 있다.
- [ ] 파괴적 확인 대화상자가 결과를 말하고 동사 라벨을 쓰며 안전한 선택지에 기본 포커스가 있다.
- [ ] 13절 해상도 표의 관찰 결과가 보고서에 기록되어 있다.

## 출처

- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://www.unrealengine.com/news/unreal-engine-5-8-is-now-available
- https://uhiyama-lab.com/en/notes/godot/control-layout-containers/
- https://docs.unity3d.com/Packages/com.unity.ugui@1.0/manual/HOWTO-UIMultiResolution.html
- https://docs.unity3d.com/Manual/UIE-USS-SupportedProperties.html
- https://discussions.unity.com/t/how-to-setup-resolution-scaling-with-ui-toolkit/877709
- https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env
- https://mohammadshehadeh.com/css/safe-area-insets
- https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html
- https://docs.unity3d.com/Packages/com.unity.ugui@1.0/api/UnityEngine.EventSystems.EventSystem.html
- https://dev.epicgames.com/documentation/unreal-engine/input-fundamentals-for-commonui-in-unreal-engine
- https://generalistprogrammer.com/tutorials/game-ui-programming-complete-interface-development-guide-2025
- https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Plugins/CommonUI/UCommonActivatableWidget
- https://partner.steamgames.com/doc/steamdeck/compat
- https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101
- https://thoseawesomeguys.com/prompts
- https://github.com/simonoliver/InputSystemActionPrompts
- https://dev.epicgames.com/documentation/en-us/unreal-engine/common-ui-plugin-for-advanced-user-interfaces-in-unreal-engine
- https://learn.microsoft.com/en-us/gaming/gdk/docs/store/policies/console/certification-requirements?view=gdk-2510
- https://www.w3.org/International/articles/article-text-size.en.html
- https://www.globalizationpartners.com/2026/08/26/pseudo-localization-before-translation/
- https://www.club386.com/pc-game-graphics-settings-guide/
- https://www.digitaltrends.com/computing/graphics-settings-change-every-pc-game-performance-frame-rate/
- https://gameaccessibilityguidelines.com/intermediate/
- https://ian-hamilton.com/how-to-do-subtitles-well-basics-and-good-practices/
- https://gameaccessibilityguidelines.com/full-list/
- https://www.gameuidatabase.com/index.php?scrn=21
- https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-advanced-multiplatform-user-interfaces-with-common-ui-for-unreal-engine
- https://docs.unity3d.com/Manual/UIE-Runtime-Panel-Settings.html
