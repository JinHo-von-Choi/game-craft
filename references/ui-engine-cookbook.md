# 엔진별 UI 구현 쿡북

언제 읽는가: 특정 엔진에서 HUD, 메뉴, 오버레이를 구현하거나 기존 UI 코드를 리뷰할 때. 프로젝트의 엔진과 버전을 먼저 확정하고 해당 절만 읽는다.
배치 원칙은 references/ui-hud-principles.md, 화면 스택과 설정 메뉴는 references/ui-layout-and-screens.md, 글꼴과 테마 토큰은 references/ui-typography-and-theme.md, 브라우저 세부는 references/web-game-ui.md 참조.

## 목차

- [1. 버전 기준과 공통 규칙](#1-버전-기준과-공통-규칙)
- [2. Unity 6.3 LTS](#2-unity-63-lts)
- [3. Godot 4.7](#3-godot-47)
- [4. Unreal Engine 5.8](#4-unreal-engine-58)
- [5. 웹 DOM 오버레이 (프레임워크 공통)](#5-웹-dom-오버레이-프레임워크-공통)
- [6. React Three Fiber v9 + drei v10](#6-react-three-fiber-v9-drei-v10)
- [7. three.js r184 (vanilla)](#7-threejs-r184-vanilla)
- [8. Phaser 4.1 + rexUI](#8-phaser-41-rexui)
- [9. PixiJS 8 + @pixi/ui](#9-pixijs-8-pixiui)
- [10. Bevy 0.18~0.19](#10-bevy-018019)
- [11. LÖVE 11.5](#11-löve-115)
- [12. Roblox](#12-roblox)
- [13. Defold, GameMaker](#13-defold-gamemaker)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 버전 기준과 공통 규칙

| 스택 | 기준 버전 (2026-09) | 비고 |
|-|-|-|
| Unity | 6.3 LTS (6000.3), 2025-12 출시, 2027-12까지 지원 | UI Toolkit이 전진 경로, uGUI는 유지보수 모드지만 폐기 아님 |
| Godot | 4.7 (2026-06-18), 최신 4.7.2 (2026-08-18) | 4.7에서 Control offset transform, 내장 VirtualJoystick 추가 |
| Unreal Engine | 5.8 (2026-06-17), UE5의 마지막 계획 마이너 릴리스 | UMG 위에 Common UI |
| Phaser | 4.1.0 (2026-04-30) | agas 기준선은 4.2 |
| PixiJS | 8.x (8.19 계열) | @pixi/ui가 공식 위젯 |
| three.js | r184 (2026-04) | |
| React Three Fiber, drei | v9.0.0, v10.0.0 | React 19 호환 릴리스 |
| Bevy | 0.18 (bevy_feathers는 0.17 실험 도입) | agas 기준선은 0.19 |
| LÖVE | 11.5 | 자체 UI 없음 |
| Roblox | 롤링 API | |

(출처: Unity 6.3 LTS, https://unity.com/blog/unity-6-3-lts-is-now-available; Godot 4.7, https://github.com/godotengine/godot/releases/tag/4.7-stable; endoflife.date, https://endoflife.date/godot; UE 5.8, https://www.unrealengine.com/news/unreal-engine-5-8-is-now-available; Phaser 4, https://phaser.io/news/2026/04/phaser-4-renderer-faster-cleaner-and-built-for-modern-games; R3F, https://github.com/pmndrs/react-three-fiber; agas, https://github.com/gamedev-skills/awesome-gamedev-agent-skills)

출처 불일치: Phaser는 릴리스 뉴스 기준 4.1.0, agas 버전표는 4.2. Bevy는 0.18과 0.19로 갈린다. 채택 규칙: 프로젝트의 lockfile과 `ProjectSettings/ProjectVersion.txt`, `project.godot`, `*.uproject`, `Cargo.lock`이 판정한다. 아래 코드 라벨은 원 출처가 대상으로 삼은 버전이다.

버전 규칙 (출처: agas VERSION-SUPPORT, https://github.com/gamedev-skills/awesome-gamedev-agent-skills): API 제안 전에 프로젝트 버전을 읽고, 설치 버전과 lock을 보존하며, 엔진 메이저(Bevy는 마이너)가 다른 스니펫을 섞지 않고, 마이그레이션은 기능 작업과 분리하며, 프로젝트와 같은 빌드로 실제 출력을 확인한다.

공통 구현 규칙 일곱 (출처: agas game-ui-ux, 같은 저장소):
1. 앵커와 컨테이너로 배치한다. "Absolute (x, y) positions break at the first new resolution."
2. 참조 해상도 하나와 남는 공간 정책(letterbox, expand, HUD 모서리 앵커)을 정한다.
3. 핵심 UI를 safe area 안에 넣는다.
4. 화면마다 초기 포커스, 포커스 이웃, 호버와 구별되는 포커스 표시. 마우스와 포커스가 공존한다.
5. 화면은 스택(push, pop)이고 최상단 화면이 입력을 받는다.
6. HUD는 `health_changed` 같은 이벤트를 구독하고 폴링하지 않는다.
7. 창 크기, 화면비, 게임패드 단독 조작으로 검증하고 관찰한 해상도를 보고한다.

safe area 계산, 엔진 중립:

```text
# Normalized anchors from a pixel safe rect (engine-neutral):
anchorMin = (safe.x / screenW,                 safe.y / screenH)
anchorMax = ((safe.x + safe.w) / screenW,       (safe.y + safe.h) / screenH)
# Re-apply on resolution change / orientation change, not once at startup.
```

## 2. Unity 6.3 LTS

### UI Toolkit
- 레이아웃: `UIDocument`가 UXML 트리를 띄우고 USS(CSS 부분집합)로 꾸미며 Yoga flexbox로 배치한다. UI Builder가 시각 편집기다. `display`는 `flex`, `none`만 받는다(grid, inline 없음). `flex-*`, `position` absolute/relative, `aspect-ratio`, `transition-*`, `-unity-text-outline-width`, `-unity-slice-*`를 지원한다 (출처: Unity USS, https://docs.unity3d.com/Manual/UIE-USS-SupportedProperties.html).
- 스케일: `PanelSettings`가 Canvas Scaler에 해당한다. Scale Mode는 Constant Pixel Size(기본), Constant Physical Size, Scale With Screen Size. 기본값이 "4K에서 UI가 작다"의 흔한 원인이므로 Scale With Screen Size, Reference Resolution 1920x1080, Screen Match Mode(Match Width Or Height, Shrink, Expand), Match 0~1로 바꾼다. 테마는 `.tss` Theme Style Sheet (출처: Unity PanelSettings, https://docs.unity3d.com/Manual/UIE-Runtime-Panel-Settings.html).
- safe area: 전용 요소가 없다. `Screen.safeArea`(픽셀 `Rect`)를 루트 요소 여백으로 반영하고, `Screen.width/height` 또는 `Screen.orientation`이 바뀔 때만 다시 계산하며 마지막 적용 rect를 캐시한다.
- 포커스, 게임패드: 상호작용 요소에 UXML `focusable="true"`, 코드에서 `focusController`.
- 이벤트: HUD 요소는 게임 이벤트를 구독해 값이 바뀔 때만 갱신한다(1절 규칙 6).

### uGUI
- 레이아웃: Canvas(Screen Space Overlay, Screen Space Camera, World Space)와 RectTransform 앵커·피벗. layout group과 ContentSizeFitter는 자동 흐름을 주지만 CPU 비용이 실재한다.
- 스케일: CanvasScaler `UI Scale Mode = Scale With Screen Size`, `Reference Resolution = 1920x1080`, `Screen Match Mode = Match Width Or Height`, `Match = 0.5`(세로가 잘리면 안 되면 1.0, 가로면 0.0), 스프라이트 UI는 `Reference Pixels Per Unit = 100` (출처: Unity uGUI 다중 해상도, https://docs.unity3d.com/Packages/com.unity.ugui@1.0/manual/HOWTO-UIMultiResolution.html).
- safe area: `Screen.safeArea`를 1절 공식으로 패널 `anchorMin/anchorMax`에 넣는다.
- 포커스, 게임패드: `EventSystem`은 선택 객체 하나를 추적한다. 인스펙터 `firstSelectedGameObject`, 런타임 `EventSystem.current.SetSelectedGameObject(target)`. `Selectable` Navigation 모드는 None, Horizontal, Vertical, Automatic(기본, 기하 기반), Explicit. Automatic은 균일 격자에서만 쓴다 (출처: Unity EventSystem, https://docs.unity3d.com/Packages/com.unity.ugui@1.0/api/UnityEngine.EventSystems.EventSystem.html).
- 이벤트와 성능: 요소 하나의 변경이 Canvas 전체 `Canvas.BuildBatch`를 유발하므로 갱신 빈도별로 Canvas를 나눈다. 비상호작용 Canvas의 `GraphicRaycaster`를 제거하고, Animator는 값이 그대로여도 매 프레임 dirty를 만드므로 코드 트윈을 쓴다 (출처: Unity UI 최적화, https://unity.com/how-to/unity-ui-optimization-tips).

### 선택과 함정
uGUI는 애니메이션 중심 화면, 요소별 저작, 월드 스페이스, 요소별 셰이더에 강하고 UI Toolkit은 데이터 주도, 리스트가 많은 화면에 강하다. TextMeshPro는 uGUI 전용이고 UI Toolkit은 자체 텍스트 렌더링을 쓴다 (출처: Unity UI 비교, https://docs.unity3d.com/6000.3/Documentation/Manual/UI-system-compare.html; TMP 논의, https://discussions.unity.com/t/is-textmesh-pro-supported-in-ui-toolkit-in-unity-6-3/1689521).

함정 3:
1. UI Toolkit 문서에서 `TMP_Text` 참조. 작동하지 않는다.
2. PanelSettings를 기본 Constant Pixel Size로 방치.
3. 화면을 열 때 `SetSelectedGameObject` 누락. 선택이 null이면 게임패드가 아무것도 못 한다.

## 3. Godot 4.7

- 레이아웃: `Control`은 사각형, 부모 사각형 대비 비율 앵커 4개, 앵커 기준 오프셋으로 이뤄진다. 컨테이너(`HBoxContainer`, `VBoxContainer`, `GridContainer`, `MarginContainer`, `CenterContainer`, `PanelContainer`, `ScrollContainer`, `TabContainer`, `AspectRatioContainer`)가 자식 배치를 덮어쓴다. 남는 공간은 Size Flags(Fill, Expand, Shrink Center, Shrink End)와 Stretch Ratio로 나눈다.
- 스케일: `stretch/mode`는 `disabled`(기본), `canvas_items`, `viewport`. `stretch/aspect`는 `ignore`, `keep`, `keep_width`, `keep_height`, `expand`. 임의 화면비를 견딜 HUD는 `canvas_items` + `expand`, 기준 1920x1080에 HUD를 네 모서리로 앵커한다. 픽셀 아트는 `viewport`, 기준 640x360, `stretch/scale_mode = integer`. 모바일 기준은 1280x720(가로), 720x1280(세로) (출처: Godot 다중 해상도, https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html).
- 테마: `Theme` 리소스가 colors, constants, fonts, font_sizes, icons, styles를 노드 타입과 theme type variation별로 담는다. 9-slice 패널은 `StyleBoxTexture`. 노드마다 `theme_override_*`가 퍼져 있으면 테마 우회다 (출처: Godot 테마 편집기, https://docs.godotengine.org/en/stable/tutorials/ui/gui_using_theme_editor.html).
- HUD 레이어: 화면마다 `CanvasLayer` 하나. 일시정지는 `get_tree().paused = true`, 오버레이는 `process_mode = Node.PROCESS_MODE_ALWAYS`. 게임 뷰포트를 덮는 전체 화면 Control을 `mouse_filter = 0`(Stop)으로 두면 게임이 입력을 못 받는다.
- 4.7 신규: Control offset transform(UI 애니메이션용), 내장 `VirtualJoystick` (출처: 80.lv, https://80.lv/articles/godot-4-7-has-been-released).

앵커와 컨테이너 (Godot 4.7 GDScript):

```gdscript
# Godot 4.7. Anchor a HUD label to the TOP-LEFT; let a container flow a row of hearts.
func _ready() -> void:
    $Score.set_anchors_preset(Control.PRESET_TOP_LEFT)   # sticks to the corner at any size
    # An HBoxContainer auto-lays-out children left-to-right; never position hearts by hand.
    for i in lives:
        $Hearts.add_child(make_heart())                   # HBoxContainer spaces them for you
```

uGUI 대응: 모서리 앵커와 HorizontalLayoutGroup. `rect.anchoredPosition = new Vector2(640, 360)`은 720p 전용이다.

safe area (Godot 4.7 GDScript). `DisplayServer.get_display_safe_area()`는 픽셀 `Rect2i`를 반환하며 `size_changed`마다 다시 적용한다:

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
```

포커스와 게임패드: `focus_mode`는 All, Click, None이며 `Label` 기본 None, `Button` 기본 All. 방향 이동은 `ui_up/down/left/right`와 공간 탐색, `focus_neighbor_*`, `focus_next`, `focus_previous`가 명시 재정의다. 문서 규칙: "any node must be focused by using code when the scene starts", 관용구는 `_ready()`의 `$StartButton.grab_focus.call_deferred()`. `ui_*` 액션은 게임플레이 코드에 쓰지 않는다. `get_focus_neighbor`는 수동 지정 이웃만 보고한다 (출처: Godot GUI 내비게이션, https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html; 이슈, https://github.com/godotengine/godot/issues/77729).

```gdscript
# Godot 4.7. Give each screen a default focus and wire neighbors so a stick/d-pad walks it.
func _on_screen_shown() -> void:
    $PlayButton.grab_focus()                               # always focus SOMETHING on open
    $PlayButton.focus_neighbor_bottom = $SettingsButton.get_path()
    $SettingsButton.focus_neighbor_top = $PlayButton.get_path()
```

모달 포커스 가두기와 화면 스택 코드는 references/ui-layout-and-screens.md 참조.

이벤트 연결 (Godot 4.7 GDScript, signal):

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

함정 3:
1. `anchors_preset = 0`에 오프셋만 준 Control. 좌상단에 고정되어 해상도가 바뀌면 어긋난다.
2. 장면 시작 시 `grab_focus()` 누락. 키보드와 컨트롤러가 먹통이 된다.
3. `_process`에서 HUD 값 폴링(ui-audit는 `.gd`를 검사하지 않으므로 코드 리뷰로 찾는다).

## 4. Unreal Engine 5.8

- 레이아웃: UMG Widget Blueprint가 Slate 위에 있다. 패널: Canvas Panel(앵커와 alignment), Horizontal Box, Vertical Box, Grid Panel, Uniform Grid Panel, Overlay, Size Box, Scale Box.
- 스케일: Project Settings > User Interface의 DPI Curve. 짧은 변, 긴 변, 가로, 세로, 커스텀 규칙 중 하나로 평가한다. 모든 위젯을 한 목표 해상도(예: 1920x1080)로 저작하고 섞지 않는다 (출처: Epic UMG best practices, https://www.unrealengine.com/en-US/tech-blog/umg-best-practices).
- safe area: `SafeZone` 위젯이 플랫폼 safe area 인셋을 자동 적용한다. 콘솔 title-safe의 정답이다.
- 포커스, 게임패드: Common UI. activatable widget만 입력 트리 노드가 되고, 최상단에 그려진 트리가 입력을 받는다. `UCommonActivatableWidget::GetDesiredInputConfig`가 활성화 시 입력 설정을 준다. `ECommonInputMode`는 Menu(UI만), Game(게임만), All(둘 다). `FUIInputConfig`는 입력 모드, 마우스 캡처, 커서 표시, move/look 무시 플래그를 담고 `ApplyInputConfig`가 `SetIgnoreMoveInput`, `SetMouseCaptureMode`를 호출한다. `FNavigationConfig` 위젯별 규칙은 Escape, Explicit, Wrap, Stop, Custom, CustomBoundary. 플랫폼별 컨트롤러 아이콘과 스타일 데이터 에셋도 제공한다 (출처: Common UI 입력 기초, https://dev.epicgames.com/documentation/unreal-engine/input-fundamentals-for-commonui-in-unreal-engine; Common UI 개요, https://dev.epicgames.com/documentation/en-us/unreal-engine/common-ui-plugin-for-advanced-user-interfaces-in-unreal-engine).
- 이벤트: "Avoid using On Tick or On Paint to run logic in UI". Event Dispatcher와 Delegate를 쓰고 정적 패널은 Invalidation Box로 캐시한다 (출처: Epic UMG 최적화, https://dev.epicgames.com/documentation/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine).
- Slate 직접 사용은 에디터 확장, 커스텀 렌더러, UMG 미노출 기능에 한정한다. Widget Blueprint는 바이너리 `.uasset`이라 정적 검사 대신 C++에서 Tick, OnPaint 사용을 grep한다.

함정 3:
1. activatable이 아니거나 트리가 최상단에 그려지지 않아 위젯이 입력을 못 받는다(가장 흔한 결함) (출처: bugnet, https://bugnet.io/blog/fix-unreal-common-ui-widget-not-receiving-input).
2. 위젯 가시성을 수동으로 토글하며 activatable 스택을 두지 않는다.
3. UI 로직을 Tick, OnPaint에 둔다.

## 5. 웹 DOM 오버레이 (프레임워크 공통)

- 레이아웃: CSS Grid, Flexbox, container query(`cqw`, `cqi` 등)로 패널이 자기 슬롯 폭에 반응 (출처: caniuse, https://caniuse.com/css-container-query-units).
- 스케일: `rem`과 `clamp()`, 전체 화면 캔버스는 `100vh` 뒤 `100dvh`. `devicePixelRatio`는 캔버스 백킹 스토어에만 적용한다.
- safe area: `env(safe-area-inset-*)`와 viewport meta `viewport-fit=cover`가 모두 있어야 동작한다 (출처: MDN env(), https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env).
- 포커스, 게임패드: 네이티브 포커스 순서와 `:focus-visible`. 게임패드는 프레임 루프에서 `navigator.getGamepads()` 폴링, 버튼을 한 번 눌러야 나타나고 인덱스가 기기마다 달라 재매핑 화면이 필수다.
- 이벤트: 상태 변경 이벤트에서만 DOM을 쓰고 같은 패스에서 레이아웃을 읽지 않는다.
- 함정 3: 오버레이 컨테이너에 `pointer-events: none` 누락, 모바일 `100vh` 넘침, Escape 뒤 타이머로 pointer lock 재요청. 상세와 감사 통과 골격은 references/web-game-ui.md.

## 6. React Three Fiber v9 + drei v10

- 스택: `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`. 접근성은 Canvas 밖 DOM 레이어로 확보한다. HUD, 설정, 메뉴는 일반 React 트리의 DOM (출처: openai game-studio, https://github.com/openai/plugins/tree/main/plugins/game-studio).
- 레이아웃: 화면 공간 HUD에는 `<Html>`을 쓰지 않는다. `<Canvas>` 밖 형제 DOM 레이어에 두어 프레임마다의 행렬 갱신을 피한다. `<Html>`은 월드 고정 주석에, `transform`(matrix3d)은 게임 세계 안 화면에만 쓴다. 가림 처리는 `occlude`, 거리 배율은 `distanceFactor`. 별도 카메라로 위에 그리는 두 번째 장면은 drei `<Hud>` (출처: drei Html, https://drei.docs.pmnd.rs/misc/html).
- 스케일, safe area, 포커스: DOM 레이어 규칙(5절)을 그대로 따른다.
- 이벤트: 시뮬레이션 상태는 렌더 컴포넌트 밖에 두고 고빈도 갱신이 React 재렌더를 끌고 가지 않게 한다.

스타터, HUD 예산을 그대로 보여준다(목표 칩 하나와 알약형 힌트 하나) (R3F v9, TSX):

```tsx
import { Canvas } from "@react-three/fiber";

function Spinner() {
  return (
    <mesh rotation={[0.4, 0.6, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#3dd9b8" />
    </mesh>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Canvas camera={{ position: [0, 1.5, 4], fov: 60 }}>
        <color attach="background" args={["#101418"]} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 3]} intensity={1.2} />
        <Spinner />
      </Canvas>
      <div className="hud">
        <div className="objective-chip">Reach the lantern bridge.</div>
        <div className="hint-pill">WASD to move. Hold mouse to look.</div>
      </div>
    </div>
  );
}
```

함정 3: React 컴포넌트를 게임 상태 저장소로 사용, 프레임별 변이를 넓은 앱 상태로 흘림, HUD나 인벤토리를 기본으로 3D 장면 안에 만들고 "Do not surround the `Canvas` with equally weighted glass cards"를 어김.

## 7. three.js r184 (vanilla)

- 레이아웃: `ui/` 모듈의 DOM 오버레이. 초기 스캐폴드는 가장자리 목표 칩 하나, 일시적 조작 힌트 하나, 선택적 소형 상태 스트립 하나. "Journal, quest log, codex, map, and settings surfaces should open on demand, not occupy the viewport by default." (출처: openai three-webgl-game, https://github.com/openai/plugins/tree/main/plugins/game-studio)
- 스케일과 루프 (three.js r184): `renderer.setAnimationLoop(fn)`이 WebXR, WebGPU에 안전한 경로다. `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`, `resize`에서 `camera.aspect` 변경 뒤 `updateProjectionMatrix()`와 `renderer.setSize`, WebGL 컨텍스트 손실을 전제한다. r147 이후 `'three'`, `'three/addons/'`는 import map이나 번들러로 매핑한다.
- safe area, 포커스, 이벤트: 5절 DOM 규칙.

함정 3: UI를 WebGL 안에 그림, 수제 `requestAnimationFrame` 루프, 블룸과 색 효과가 게임플레이 가독성을 가림("Bloom and color effects should not hide gameplay readability").

## 8. Phaser 4.1 + rexUI

- 레이아웃: 기본은 캔버스 위 DOM HUD다. 캔버스 안 UI가 필요하면 rexUI(sizer, grid sizer, dialog, tabs, number bar, toast 등). Phaser 4용 import 경로는 `phaser4-rex-plugins/templates/ui/ui-plugin.js`. 픽셀 아트는 PixUI(`npm install phaser-pixui`), 늘어나는 패널은 내장 `NineSlice` (출처: rexUI, https://rexrainbow.github.io/phaser3-rex-notes/docs/site/ui-overview/; PixUI, https://phaser.io/news/2026/02/phaser-pixel-art-ui-library).
- 스케일 (Phaser 4.1 설정):

```js
const config = {
  type: Phaser.AUTO,            // WebGL if available, else Canvas
  width: 800,
  height: 600,
  backgroundColor: '#1d1d28',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [BootScene, PlayScene] // BootScene starts first
};

new Phaser.Game(config);
```

- safe area, 포커스: DOM 메뉴 레이어에서 처리한다(5절). 캔버스 안에서 방향키 내비게이션을 재구현하지 않는다.
- 이벤트: HUD 오버레이 장면은 `this.scene.launch`로 병렬 실행한다. `this.registry`는 전역 DataManager로 `changedata-<key>` 이벤트를 낸다. 실행별 상태는 생성자가 아니라 `init()`에서 초기화한다(장면 인스턴스가 재사용됨).
- Phaser 4는 WebGL2 재작성이며 WebGPU 엔진이 아니다. FX와 Mask는 Filter로 통합 (출처: Phaser 3 vs 4, https://phaser.io/news/2026/05/phaser-3-vs-phaser-4).

함정 3: 편하다는 이유로 HUD 텍스트를 게임 캔버스에 렌더링, Phaser 3 커스텀 파이프라인 이식(Phaser 4에서 실패), 생성자에 둔 필드가 재시작 때 낡은 값을 유지.

## 9. PixiJS 8 + @pixi/ui

- 레이아웃: `@pixi/ui`의 Button, FancyButton, CheckBox, Input, List, ProgressBar, ScrollBox, Select, Slider 등, `import { Button } from '@pixi/ui'` (출처: @pixi/ui, https://pixijs.io/ui/). 그리기 순서는 v8.7 Render Layers, 정적 대형 서브트리는 `new Container({ isRenderGroup: true })`.
- v8 API (PixiJS 8.19): `const app = new Application(); await app.init({...})`, `app.canvas`(구 `app.view`), `eventMode = 'static'`(구 `interactive = true`), `Assets.load`, 픽셀 아트는 `texture.source.scaleMode = 'nearest'`.
- safe area, 포커스: 캔버스 UI는 캐럿, IME, 스크린 리더, 포커스 링을 직접 구현해야 하므로 메뉴와 설정은 DOM에 둔다.
- 이벤트: 값 변경 시에만 텍스트 객체를 갱신한다.

함정 3: v7 API 혼용, `removeChild`만 하고 `destroy()`와 `Assets.unload(url)`을 안 해 GPU 메모리 누수, render group에 자식을 계속 넣고 빼 캐시 이득을 없앰.

## 10. Bevy 0.18~0.19

- 레이아웃: UI 엔티티는 `Node` 컴포넌트가 필요하고 Taffy가 Flexbox와 CSS Grid를 계산한다. `flex_grow` 기본 0, `flex_shrink` 기본 1, 주축에서 `flex_basis`가 `width`/`height`를 덮는다 (출처: Bevy UI, https://docs.rs/bevy/latest/bevy/ui/index.html; Node, https://docs.rs/bevy/latest/bevy/ui/struct.Node.html).
- 위젯: 0.17부터 실험 기능 bevy_feathers(에디터, 인스펙터용 테마 위젯). 내장 텍스트 입력, 상태 관리, 장면 지원은 여전히 약하다 (출처: Bevy 토론, https://github.com/bevyengine/bevy/discussions/9037).
- 스케일, safe area, 포커스, 이벤트: 검증된 전용 API 미기재. `Cargo.lock`의 Bevy 버전 문서로 확인하고 1절 규칙을 적용한다.

함정 3: 마이너 버전이 다른 스니펫 혼용, `flex_grow`가 1이라고 가정, 내장 텍스트 입력이 있다고 가정.

## 11. LÖVE 11.5

엔진 자체 UI가 없고 커뮤니티 즉시 모드(immediate-mode) 라이브러리 SUIT, Slab을 쓴다. 나머지 API는 채택한 라이브러리 문서로 확인하고 1절 규칙을 구현한다. 함정 3: 설계 해상도 픽셀 좌표 하드코딩, 게임패드 초기 포커스 부재, 매 프레임 HUD 문자열 재생성.

## 12. Roblox

- 레이아웃: HUD와 메뉴는 `ScreenGui`, 파트 위 UI는 `SurfaceGui`, 카메라를 향한 라벨은 `BillboardGui`. 정렬은 `UIListLayout`(FillDirection, Padding, SortOrder)과 `UIGridLayout`, 비율 유지는 `UIAspectRatioConstraint`, 전환은 `TweenService` (출처: GuiObject, https://create.roblox.com/docs/reference/engine/classes/GuiObject).
- 스케일: `UDim2.new(xScale, xOffset, yScale, yOffset)`, 축별 픽셀값 = `parentSize * Scale + Offset`. 적응형 요소는 Scale, 고정 디테일만 Offset. `UDim2.fromScale(0.5, 0.5)`는 어느 해상도에서나 중앙이다 (출처: UDim2 해설, https://generalistprogrammer.com/tutorials/roblox-udim2-explained-scale-vs-offset).
- safe area: `ScreenGui.IgnoreGuiInset = true`는 상단 바 인셋(현행 58 px, 구형 36 px, `GuiService:GetGuiInset()`으로 읽는다)을 없앤다. 모바일은 `ScreenGui.ScreenInsets`를 `CoreUISafeInsets`로 두고 좌하단(썸스틱), 우하단(점프) 영역을 비운다 (출처: kitsblox, https://kitsblox.com/blog/fix-roblox-ui-scaling-mobile).
- 포커스, 게임패드: 검증된 API 미기재. 공식 creator docs로 확인한다.

함정 3: `UDim2.new(0, x, 0, y)` 오프셋 전용 크기, 레이아웃 객체 없는 `ScreenGui` 자식, 전체 화면 프레임의 `IgnoreGuiInset` 미처리.

## 13. Defold, GameMaker

Defold GUI와 GameMaker는 자체 레이어·앵커 UI 편집기를 제공한다. 판별은 Defold `game.project`, GameMaker `*.yyp`. 공개 참고 자료가 적으므로 1절 일곱 규칙을 체크리스트로 삼고 API는 공식 문서로 확인한다 (출처: agas, https://github.com/gamedev-skills/awesome-gamedev-agent-skills). 함정 3: 절대 좌표 배치, 초기 포커스 부재, 매 프레임 폴링.

## 체크리스트
- [ ] 프로젝트 버전을 lockfile 또는 엔진 버전 파일에서 읽었고 스니펫이 같은 메이저인가
- [ ] HUD가 절대 픽셀이 아니라 앵커, 컨테이너, Scale 값으로 배치되는가
- [ ] 스케일 설정이 명시되었는가 (Scale With Screen Size, canvas_items + expand, DPI Curve)
- [ ] safe area를 엔진 API로 처리하고 해상도·방향 변경 때 다시 적용하는가
- [ ] 모든 화면에 초기 포커스가 코드로 지정되는가
- [ ] 모달이 포커스를 가두고 닫을 때 이전 포커스를 복원하는가
- [ ] HUD 갱신이 signal, delegate, 이벤트 기반이고 _process, Update, Tick 폴링이 없는가
- [ ] Unity UI Toolkit 문서가 TMP_Text를 참조하지 않고, Unreal UI 로직이 On Tick, On Paint에 없는가
- [ ] 웹, R3F, three.js HUD가 캔버스 밖 형제 DOM이고 컨테이너가 pointer-events: none인가
- [ ] Phaser 4에 Phaser 3 커스텀 파이프라인이 없고, PixiJS 8 코드가 app.init, eventMode, destroy를 쓰는가
- [ ] `node scripts/ui-audit.mjs <UI 경로>`가 html, css, uss, uxml, tscn에서 발견 0건인가

## 출처
- https://github.com/openai/plugins/tree/main/plugins/game-studio
- https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- https://unity.com/blog/unity-6-3-lts-is-now-available
- https://docs.unity3d.com/Manual/UIE-USS-SupportedProperties.html
- https://docs.unity3d.com/Manual/UIE-Runtime-Panel-Settings.html
- https://docs.unity3d.com/Packages/com.unity.ugui@1.0/manual/HOWTO-UIMultiResolution.html
- https://docs.unity3d.com/Packages/com.unity.ugui@1.0/api/UnityEngine.EventSystems.EventSystem.html
- https://unity.com/how-to/unity-ui-optimization-tips
- https://docs.unity3d.com/6000.3/Documentation/Manual/UI-system-compare.html
- https://discussions.unity.com/t/is-textmesh-pro-supported-in-ui-toolkit-in-unity-6-3/1689521
- https://github.com/godotengine/godot/releases/tag/4.7-stable
- https://endoflife.date/godot
- https://80.lv/articles/godot-4-7-has-been-released
- https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html
- https://docs.godotengine.org/en/stable/tutorials/ui/gui_using_theme_editor.html
- https://docs.godotengine.org/en/stable/tutorials/ui/gui_navigation.html
- https://github.com/godotengine/godot/issues/77729
- https://www.unrealengine.com/news/unreal-engine-5-8-is-now-available
- https://www.unrealengine.com/en-US/tech-blog/umg-best-practices
- https://dev.epicgames.com/documentation/unreal-engine/input-fundamentals-for-commonui-in-unreal-engine
- https://dev.epicgames.com/documentation/en-us/unreal-engine/common-ui-plugin-for-advanced-user-interfaces-in-unreal-engine
- https://dev.epicgames.com/documentation/unreal-engine/optimization-guidelines-for-umg-in-unreal-engine
- https://bugnet.io/blog/fix-unreal-common-ui-widget-not-receiving-input
- https://caniuse.com/css-container-query-units
- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env
- https://github.com/pmndrs/react-three-fiber
- https://drei.docs.pmnd.rs/misc/html
- https://phaser.io/news/2026/04/phaser-4-renderer-faster-cleaner-and-built-for-modern-games
- https://phaser.io/news/2026/05/phaser-3-vs-phaser-4
- https://rexrainbow.github.io/phaser3-rex-notes/docs/site/ui-overview/
- https://phaser.io/news/2026/02/phaser-pixel-art-ui-library
- https://pixijs.io/ui/
- https://docs.rs/bevy/latest/bevy/ui/index.html
- https://docs.rs/bevy/latest/bevy/ui/struct.Node.html
- https://github.com/bevyengine/bevy/discussions/9037
- https://create.roblox.com/docs/reference/engine/classes/GuiObject
- https://generalistprogrammer.com/tutorials/roblox-udim2-explained-scale-vs-offset
- https://kitsblox.com/blog/fix-roblox-ui-scaling-mobile
