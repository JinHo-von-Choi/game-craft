# NOTICE

game-craft는 아래 세 공개 저장소의 텍스트와 구조를 참고하고 일부를 변형하여 만든 파생 저작물이다. 각 원저작물의 라이선스 조건에 따라 저작권 고지와 허가 문구를 여기에 그대로 싣는다. 세 저장소 유래 서술은 이 스킬에 맞게 수정되었고, awesome-gamedev-agent-skills 유래 코드 예시 일부는 원문 그대로 실었다(3항 변경 고지 참조).

## 1. openai/plugins, plugins/game-studio (MIT)

- 출처: https://github.com/openai/plugins (plugins/game-studio, commit d416fd5a43426019986b1e489506db3db66dee3d)
- 라이선스: MIT (plugins/game-studio/.codex-plugin/plugin.json 의 license 필드)
- 저작권자: OpenAI (plugins/game-studio/.codex-plugin/plugin.json 의 author 필드, 저장소에 별도 저작권 문구 없음)
- 참고 범위: game-ui-frontend, web-game-foundations, game-studio, game-playtest, phaser-2d-game, react-three-fiber-game, three-webgl-game, sprite-pipeline, web-3d-asset-pipeline 스킬과 references 디렉터리의 HUD 레이아웃 패턴, 프론트엔드 프롬프트, 플레이테스트 체크리스트.
- OpenAI는 이 스킬을 유지하거나 보증하지 않는다.

## 2. kalelooz/game-x (MIT)

- 출처: https://github.com/kalelooz/game-x (commit e610e40589c87a2a38d3a1e625952ad62544b984)
- 라이선스: MIT
- 저작권: Copyright (c) 2026 kalelooz
- 참고 범위: game-x-design, game-x-build, game-x-audit 스킬, references 디렉터리의 보고 계약(report contracts), 증거 검색, 프로젝트 프로필 라우팅, 플레이테스트와 시각 QA, 장르와 플랫폼 렌즈, 게임 시스템 검사, 온라인 서비스 보안, 퍼블리싱과 릴리스, scripts/inventory_game.py 와 adaptive_routing.py 의 설계.

MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

위 MIT 허가 문구는 1항의 openai/plugins game-studio 에도 동일하게 적용된다.

## 3. gamedev-skills/awesome-gamedev-agent-skills (Apache License 2.0)

- 출처: https://github.com/gamedev-skills/awesome-gamedev-agent-skills (commit b105e1cf617adf0b68ed98790a716bbb60993179)
- 라이선스: Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0)
- 저작권: Copyright 2026 Abhishek Barali and the awesome-gamedev-agent-skills contributors
- 참고 범위: router, disciplines/game-ui-ux 와 references/layout-and-flow.md, game-feel, input-systems, level-design, audio-design, camera-systems, dialogue-systems, save-systems, genres 9종, workflows 4종, web-engines 6종.
- 변경 고지: 위 저장소 유래 서술은 수정되었고, 코드 예시 일부(references/ux-and-game-feel.md, references/accessibility.md)는 원문 그대로 실었다.

원저작물의 NOTICE 파일 전문:

```
awesome-gamedev-agent-skills
Copyright 2026 Abhishek Barali and the awesome-gamedev-agent-skills contributors

This product is licensed under the Apache License, Version 2.0 (see LICENSE).

All skills in this repository are original works. They were authored from primary
documentation (engine and framework docs, language references, and platform
specifications). Third-party sources and other skill collections were studied for
general patterns only; no text or code was copied from them.

Game engine, framework, and platform names referenced in this repository
(including but not limited to Godot, Unity, Unreal Engine, Phaser, PixiJS,
three.js, Babylon.js, Bevy, GameMaker, LÖVE, and MonoGame) are trademarks of
their respective owners and are used for identification and descriptive purposes
only. Their use does not imply any affiliation with or endorsement by those owners.
```

## 4. 이 스킬의 라이선스

game-craft 고유 부분(SKILL.md, references 디렉터리의 서술, scripts 디렉터리의 도구와 테스트)의 저작권은 최진호에게 있으며 MIT 라이선스로 배포한다. 재배포 시 이 NOTICE.md 를 함께 포함한다.

Copyright (c) 2026 Choi Jinho
