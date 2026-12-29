# GOAT 확정 사례에서 옮길 설계 결정

언제 읽는가: 검증된 완성작에서 우리 프로젝트로 옮길 설계 결정을 뽑을 때, 팀 규모나 목표를 사례와 비교할 때, 기획서에 근거를 붙일 때. 루프와 진행의 일반 개념은 references/loops-progression-economy.md, 지식 진행과 퍼즐 설계는 references/level-narrative-systems.md 참조.

## 목차

- [1. Blue Prince — 확률을 실패가 아니라 배치 선택으로](#1-blue-prince-확률을-실패가-아니라-배치-선택으로)
- [2. PEAK — 재미가 굳은 뒤에 마케팅](#2-peak-재미가-굳은-뒤에-마케팅)
- [3. Clair Obscur: Expedition 33 — 33명 팀과 블루프린트 95%](#3-clair-obscur-expedition-33-33명-팀과-블루프린트-95)
- [4. Outer Wilds — 진행을 아이템이 아니라 지식으로](#4-outer-wilds-진행을-아이템이-아니라-지식으로)
- [5. Hades — 죽음을 진행으로 만드는 대사량](#5-hades-죽음을-진행으로-만드는-대사량)
- [6. Tunic — 진행 안내서를 수집품으로](#6-tunic-진행-안내서를-수집품으로)
- [7. Return of the Obra Dinn — 추론을 독려하는 검증 규칙](#7-return-of-the-obra-dinn-추론을-독려하는-검증-규칙)
- [케이스를 자기 프로젝트로 옮기는 절차](#케이스를-자기-프로젝트로-옮기는-절차)
- [출처](#출처)

## 1. Blue Prince — 확률을 실패가 아니라 배치 선택으로

배경: Dogubomb이 개발하고 Raw Fury가 배급한 방 프롬프트 퍼즐 게임. 2025년 출시 후 각종 게임상 후보에 오른 인디 대작 (출처: Slant Magazine, https://www.slantmagazine.com/games/blue-prince-review).

핵심 설계 결정:
- 매번 새로 등장하는 방 카드를 뽑아 하우스 지도에 원하는 자리에 배치한다. 확률이 주는 것은 "실패"가 아니라 "어디에 놓을지 고르는 문제"다.
- 방이 늘어날수록 배치 제약이 쌓이고, 그 제약 자체가 새 퍼즐이 된다. 무작위와 보장 확정을 섞어 나쁜 운이 진행 전체를 지우지 않게 한다.

일반 원리:
- 확률을 진행에 넣을 때, 결과를 "좋다/나쁘다"가 아니라 "이건 어디에 쓸까"의 선택으로 바꾼다.
- 플레이어가 오래 모은 진행을 한 번의 무작위로 잃으면, 기억에 기댄 진행의 복구 비용이 너무 크다. 보호 장치를 함께 둔다.

재사용 조건: 덱빌딩·방 배치·카드 드래프트가 핵심인 작업, 세션이 긴데 무작위가 진행 실패로 이어지는 작업.

## 2. PEAK — 재미가 굳은 뒤에 마케팅

배경: Landfall과 Aggro Crab이 만든 협동 등반 게임. 2025년 7월 출시 후 스팀에서 1,100만 부가 팔렸다 (출처: Landfall 공식 페이지, https://landfall.se/peak; GamesRadar 인터뷰, https://www.gamesradar.com/games/co-op/after-a-few-months-of-work-led-to-11-million-copies-sold-on-steam-peak-devs-embrace-what-many-companies-refuse-to-learn-were-not-going-to-continually-have-a-graph-go-up).

핵심 설계 결정:
- 출시 전까지 "이 게임이 재미있는가"만 묻고, 재미가 확인된 뒤에 마케팅을 시작했다. "그래프가 계속 올라가야 한다"는 서비스 압박을 거부하고, 계획한 콘텐츠를 끝낸 뒤 다음 게임으로 넘어갔다.
- 협동이라는 하나의 축을 완성도 높게 다지고 나머지는 덜어냈다.

일반 원리:
- 작은 팀은 콘텐츠 양이 아니라 한 가지 정체성을 완성된 상태로 내놓아 이긴다.
- 서비스형 로드맵을 기본값으로 두지 않는다. 끝나는 게임을 만드는 쪽이 팀 지속성과 이어진다.

재사용 조건: 협동·파티 게임, 규모 2~10명, 출시 순서(재미 확정 → 마케팅)를 정해야 하는 프로젝트.

## 3. Clair Obscur: Expedition 33 — 33명 팀과 블루프린트 95%

배경: Sandfall Interactive의 첫 RPG. 개발 인원 33명이었고, 게임 본체의 95%를 Unreal Blueprints로 구현했다 (출처: Game Developer, https://www.gamedeveloper.com/programming/clair-obscur-expedition-33-was-built-95-percent-with-unreal-blueprints; Unreal Engine 개발자 인터뷰, https://www.unrealengine.com/developer-interviews/clair-obscur-expedition-33-autonomy-creativity-and-community-key-to-sandfall-interactives-success).

핵심 설계 결정:
- 도구 선택을 "우리가 무엇을 빨리 만들 수 있는가"로 결정했다. 블루프린트로 끝나는 범위 안에서 콘텐츠를 설계해서, 제작이 프로그래머 병목에 묶이지 않았다.
- 창작자 개인의 비전을 중앙에 두되, 비평과 커뮤니티 피드백을 직접 읽고 반영하는 자율성을 팀 문화로 유지했다.

일반 원리: 도구 선택은 이론상 최고가 아니라 팀의 속도 기준이다. 한 도구로 갈 수 있는 범위를 먼저 정하고 그 안에서 게임을 설계하면, 소규모 팀도 복잡한 연출을 만든다.

재사용 조건: 언리얼 기반, 30명 안팎, RPG처럼 연출 비중이 큰 프로젝트.

## 4. Outer Wilds — 진행을 아이템이 아니라 지식으로

배경: Mobius Digital의 우주 탐험 퍼즐 게임. 플레이어는 22분 시간 루프 안에서 태양계를 탐험하며, 진행의 유일한 단위는 알게 된 사실이다 (출처: Martin Beachum GDC 2021 발표 자료, https://media.gdcvault.com/GDC+2021/beachum_gdc_2021%281%29.pdf; Game Developer 사후 분석, https://www.gamedeveloper.com/business/explaining-the-value-of-show-don-t-tell-storytelling-in-i-outer-wilds-i-).

핵심 설계 결정:
- 능력 잠금 해제가 없다. 이미 아는 단서가 있으면 어떤 문제든 즉시 풀 수 있고, 모르면 계속 탐험한다. 막힌 곳의 답을 안내문이 아니라 다른 곳의 물리적 증거로 준다.
- 22분 루프는 제약이 아니라 서사 장치다. 매 순환은 기억을 쌓는 과정이 되고, 사망은 진행 손실이 아니라 다음 실험의 시작점이다.

일반 원리: 지식 게이트는 힌트를 늘려서가 아니라 "알고 있는가 아닌가"가 명확히 갈리도록 증거를 배치해 설계한다. 설명문 대신 발견 가능한 장면과 기록을 쓴다.

재사용 조건: 탐험·미스터리·시간 루프 장르, 진행을 아이템이 아니라 플레이어 기억으로 두려는 프로젝트.

## 5. Hades — 죽음을 진행으로 만드는 대사량

배경: Supergiant Games의 로그라이트 액션. 20인 미만 팀이 Early Access 수년 동안 플레이어 피드백으로 튜닝했고, 22,000개가 넘는 대사가 반복 루프에 이야기를 넣었다 (출처: GDC 발표 "Breathing Life into Greek Mythology", https://gdcvault.com/play/1027149/Breathing-Life-into-Greek-Myth; PC Gamer, https://www.pcgamer.com/a-journey-through-early-access-helped-make-hades-a-masterpiece/).

핵심 설계 결정:
- 죽을 때마다 고향의 인물들이 새 대사로 반응한다. 반복이 지루함이 아니라 관계가 깊어지는 경로가 된다.
- 22,000줄은 긴 한 편의 이야기가 아니라, 상황(누가, 언제, 몇 번째 사망)에 맞게 조합되는 대사 라인들의 모음이다. 총량이 아니라 조합으로 버틴다.

일반 원리: 반복 루프는 대사를 상황별로 충분히 쌓았을 때만 이야기가 된다. Early Access나 베타를 튜닝 기간으로 쓰되, "죽음에 따른 반응"처럼 루프 접점부터 채운다.

재사용 조건: 반복 도전 구조(로그라이트, 도전형 액션), NPC 관계가 있는 프로젝트.

## 6. Tunic — 진행 안내서를 수집품으로

배경: Andrew Shouldice가 혼자 개발한 액션 어드벤처. 주인공 여우가 찾는 "매뉴얼" 페이지가 곧 게임의 진행 설명서다. 가상 문자로 쓰여 있어 페이지를 모을수록 게임 시스템을 스스로 발견하게 된다 (출처: Puzzle by Rinth, https://puzzlebyrinth.com/en/articles/in-game-notebook-design).

핵심 설계 결정:
- 튜토리얼과 설명서가 게임 바깥이 아니라 게임 안의 수집품이다. 플레이어는 페이지를 모으면서 조작법, 숨겨진 길, 전투 기술을 한꺼번에 배운다.
- 페이지는 진행에 따라 알아서 채워지는 책의 형태다. 초반엔 흩어진 조각만 보이고, 후반에야 전체 구조가 보인다.

일반 원리: 설명이 필요하면 그 설명 자체를 게임 안에 넣는다. "모으는 재미"와 "아는 재미"가 하나의 아이템에서 겹치면 안내가 수집이 된다.

재사용 조건: 시스템을 스스로 발견하게 만들고 싶은 작업, 숨겨진 조작법이나 지형 지식이 진행인 프로젝트.

## 7. Return of the Obra Dinn — 추론을 독려하는 검증 규칙

배경: Lucas Pope이 개발한 1-bit 화면의 추리 게임. 60명 승무원의 신원과 사인을 로그북에 기록하는 것이 진행 전부다. 정답은 개별 단위가 아니라 3건씩 묶여서 확정된다 (출처: KokuTech 디자인 분석, https://www.kokutech.com/blog/gamedev/design-patterns/unique-mechanics/return-of-the-obra-dinn).

핵심 설계 결정:
- 정답 인정을 3건씩 묶어서만 들어온다. 남은 운명 중 3건을 확신으로 채운 뒤에야 확정되므로, 모르는 건 모른다고 두고 돌아와야 한다.
- 얼굴이 흐릿한 초상이 단서 부족 상태를 그대로 보여준다. 확정되면 초상이 선명해져 진행이 시각적으로 남는다.

일반 원리: 추론 게임은 정답 검증 주기를 설계로 관리한다. 주기(여기서는 3건)를 조절하면 찍어맞히기와 정직한 추론의 경계를 만들 수 있다.

재사용 조건: 추론·기록·도감형 게임, 정답을 한 번에 확인하면 망치는 구조의 퍼즐.

## 케이스를 자기 프로젝트로 옮기는 절차

- [ ] 사례에서 뽑을 결정을 한 줄로 쓴다. 무엇을, 어떤 조건에서 했는지.
- [ ] 우리 팀 규모·기간·도구와 충돌하는지 확인한다.
- [ ] 충돌하면 원래 결정의 목적은 지키되 형태를 바꾼다.
- [ ] 한 번에 한 결정만 적용하고, 플레이테스트로 확인한 뒤 다음 결정을 적용한다.

## 출처

- gamedeveloper.com (Clair Obscur 블루프린트 95%): https://www.gamedeveloper.com/programming/clair-obscur-expedition-33-was-built-95-percent-with-unreal-blueprints
- gamedeveloper.com (Outer Wilds show don't tell): https://www.gamedeveloper.com/business/explaining-the-value-of-show-don-t-tell-storytelling-in-i-outer-wilds-i-
- gdcvault.com (Breathing Life into Greek Myth): https://gdcvault.com/play/1027149/Breathing-Life-into-Greek-Myth
- gamesradar.com (PEAK 인터뷰): https://www.gamesradar.com/games/co-op/after-a-few-months-of-work-led-to-11-million-copies-sold-on-steam-peak-devs-embrace-what-many-companies-refuse-to-learn-were-not-going-to-continually-have-a-graph-go-up
- kokutech.com (Obra Dinn): https://www.kokutech.com/blog/gamedev/design-patterns/unique-mechanics/return-of-the-obra-dinn
- landfall.se (PEAK): https://landfall.se/peak
- media.gdcvault.com (Outer Wilds GDC 2021): https://media.gdcvault.com/GDC+2021/beachum_gdc_2021%281%29.pdf
- pcgamer.com (Hades): https://www.pcgamer.com/a-journey-through-early-access-helped-make-hades-a-masterpiece/
- puzzlebyrinth.com (Tunic): https://puzzlebyrinth.com/en/articles/in-game-notebook-design
- slantmagazine.com (Blue Prince): https://www.slantmagazine.com/games/blue-prince-review
- unrealengine.com (Sandfall 인터뷰): https://www.unrealengine.com/developer-interviews/clair-obscur-expedition-33-autonomy-creativity-and-community-key-to-sandfall-interactives-success
