# 수익화 윤리와 규제

언제 읽는가: 상점, 재화, 확률형 아이템, 일일 보상, 초대 보상, 연령 등급을 설계하거나 검토할 때. 특정 시장 출시 전 규제 점검을 할 때.
산출물: 다크 패턴 판정과 대안, 관할별 확률형 아이템 의무, 출시 전 규제 체크리스트.

## 목차

- [1. 판정 기준](#1-판정-기준)
- [2. 다크 패턴 분류](#2-다크-패턴-분류)
- [3. 강박 루프의 경계](#3-강박-루프의-경계)
- [4. 확률형 아이템과 루트박스 규제](#4-확률형-아이템과-루트박스-규제)
- [5. 윤리적 수익화 원칙](#5-윤리적-수익화-원칙)
- [6. 연령 적합 설계](#6-연령-적합-설계)
- [7. 출시 전 규제 체크리스트 (시장별)](#7-출시-전-규제-체크리스트-시장별)
- [체크리스트](#체크리스트)
- [출처](#출처)

## 1. 판정 기준

같은 메커닉이라도 투명성과 가역성에 따라 윤리적일 수도, 다크 패턴일 수도 있다. 일일 보상 자체는 다크 패턴이 아니다. 연속 출석 보상이 하루만 빠져도 0으로 초기화되고 복구할 수 없다면 부재를 손실로 바꾸므로 다크 패턴이다 (출처: darkpattern.games, https://www.darkpattern.games/).

판정 질문 세 가지:
1. 플레이어가 결정 시점에 실제 비용(돈, 시간, 확률)을 알 수 있는가.
2. 결정을 되돌리거나 손실 없이 이탈할 수 있는가.
3. 구매가 즐거움을 더하는가, 아니면 게임이 일부러 만든 마찰을 제거하는 값을 받는가.
셋 중 하나라도 "아니오"면 아래 분류에서 해당 패턴을 찾고 대안으로 바꾼다.

## 2. 다크 패턴 분류

darkpattern.games 분류는 네 범주다. 앞의 셋은 Zagal, Björk, Lewis(2013)에서 왔고, 네 범주 체계는 모바일 게임 1,496개를 분석한 Niknejad 외(MUM 2024)도 쓴다 (출처: DiGRA, https://dl.digra.org/index.php/dl/article/download/2765/2749; arXiv, https://arxiv.org/pdf/2412.05039). 개별 패턴 명칭은 위 논문의 목록을 따른다.

| 범주 | 정의 |
|-|-|
| Temporal(시간) | 의도한 것보다 많은 시간을 쓰게 한다 |
| Monetary(금전) | 의도한 것보다 많은 돈을 쓰게 한다 |
| Social(사회) | 친구와 가족 관계를 게임의 이익에 동원한다 |
| Psychological(심리) | 인지 편향을 이용해 나쁜 결정을 유도한다 |

### 시간(Temporal)

| 패턴 | 예 | 윤리적 대안 |
|-|-|-|
| Grinding(반복 노동) | 같은 사냥을 수십 번 반복해야 다음 콘텐츠가 열림 | 반복 횟수에 상한을 두고 대체 경로(퀘스트, 선택 도전)를 준다 |
| Daily rewards with streak reset | 하루 빠지면 연속 보상이 0으로 | 누적형 출석(빠진 날은 멈춤, 초기화 없음) 또는 유예일 제공 |
| Energy systems | 행동력이 바닥나면 기다리거나 결제 | 행동력 소진이 하루 목표 분량과 일치하게 설계하고, 오프라인 누적에 상한을 공개한다 |
| Playing by appointment | 정해진 시각에 접속하지 않으면 보상 소멸 | 시간대 창을 넓게 두고 놓친 보상을 나중에 수령 가능하게 한다 |
| Can't pause | 온라인 요소 때문에 멈출 수 없음 | 싱글 콘텐츠는 일시정지를 보장하고, 멀티는 이탈 페널티의 조건을 사전 고지한다 |

### 금전(Monetary)

| 패턴 | 예 | 윤리적 대안 |
|-|-|-|
| Premium currency obscuring cost | 보석 가격만 표시해 실제 금액이 흐려짐 | 구매 지점에서 실제 통화 가격을 함께 표시한다 |
| Residual currency by design | 묶음 크기가 아이템 가격과 맞지 않아 잔돈이 남음 | 판매 가격을 묶음 크기의 약수로 맞추거나 정확한 금액 구매를 허용한다 |
| Anchoring | 가짜 정가 옆에 할인가 | 실제 판매된 적 있는 가격만 비교가로 쓴다 |
| Pay to skip | 게임이 만든 대기와 마찰을 돈으로 제거 | 마찰은 설계 목적이 있을 때만 두고, 제거 상품을 팔기 위한 마찰은 만들지 않는다 |
| Pay to win | 대칭 경쟁 모드에서 유료 능력치 | 경쟁 모드에서는 외형, 편의, 동급 사이드그레이드만 판다 |
| Anti-social pressure to avoid paying | 결제하지 않으면 동료에게 피해를 주는 구조 | 비결제자의 참여가 파티 성과를 깎지 않게 한다 |

### 사회(Social)

| 패턴 | 예 | 윤리적 대안 |
|-|-|-|
| Social pyramid scheme | 친구를 데려와야 진행 가능 | 외부 모집 없이 진행이 가능해야 한다. 초대는 선택 보상만 |
| Friend spam | 연락처와 SNS에 자동 게시 | 초대는 매번 명시적 동작으로만, 대상 선택은 플레이어가 |
| Guilt-based recruitment, social obligation | "친구가 당신의 도움을 기다립니다" 알림 반복 | 알림 빈도 상한과 끄기 옵션, 도움 요청은 수락 여부와 무관하게 보상 손실 없음 |

### 심리(Psychological)

| 패턴 | 예 | 윤리적 대안 |
|-|-|-|
| Variable-ratio reinforcement | 확률 뽑기로 핵심 성장 | 확률 사전 공개, 천장(pity) 공개, 기대 지출 상한 계산 게시 |
| Illusion of control | 뽑기 연출에 "타이밍" 조작을 넣음 | 결과에 영향이 없는 연출은 영향이 없다고 표시 |
| Near-miss design | 최고 등급 바로 옆에서 멈추는 연출 | 결과 연출을 실제 확률 분포와 독립으로 만든다 |
| Artificial scarcity, countdown | 반복 판매 상품에 가짜 마감 시계 | 거짓 카운트다운 금지. 재판매 예정이면 그렇게 적는다 |
| Sunk cost framing | "지금까지 쓴 금액이 사라집니다" | 이탈과 환불 경로를 상점만큼 찾기 쉽게 둔다 |

## 3. 강박 루프의 경계

Skinner의 결과에서 변동비율 강화(예측할 수 없는 횟수 뒤 보상)는 반응률이 가장 높고 소거에 가장 강하다. 전리품, 가챠, 무작위 보상이 붙잡는 힘의 원천이다 (출처: Medium, https://medium.com/design-bootcamp/variable-ratio-reinforcement-beyond-the-skinner-box-191d3e86d86f). 강박 루프는 "사용자가 반복하도록 강박을 느낄 수 있는 습관적 활동 사슬"이며 기대, 행동, 보상의 세 단계로 이루어지고 도파민 신호가 보상 자체보다 기대 단계에서 두드러진다는 설명이 흔히 인용된다 (출처: Wikipedia, https://en.wikipedia.org/wiki/Compulsion_loop). 대부분의 게임에는 핵심 루프가 있다. 강박 루프는 잠재 보상에 대한 기대로 플레이어를 이끌도록 특별히 설계된 것이다.

경계 규칙:
- 확률은 구매 전에 공개한다. 구매 후 공개는 공개가 아니다.
- 기대 지출에 hard pity(확정 천장)로 상한을 두고 그 상한을 공개한다. Genshin Impact는 캐릭터 배너 90회, 무기 배너 80회에서 5성을 보장한다 (출처: Game8, https://game8.co/games/Genshin-Impact/archives/305937). 커뮤니티 측정으로는 기본 5성 확률 0.6%가 약 74회부터 급상승하는 soft pity가 있으나 개발사가 공식 확인하지 않았으므로 설계 근거로 인용할 때 커뮤니티 수치임을 밝힌다.
- 획득한 진행을 파괴해 구매를 강제하는 손실 회피 장치(연속 기록 파괴, 유료 보호가 붙은 등급 하락)를 쓰지 않는다.
- 미성년자 대상 등급 제품에 변동비율 수익화를 적용하지 않는다.
천장, 재화 흐름, 기대 지출 계산은 references/loops-progression-economy.md와 scripts/curve-sim.mjs로 검증한다.

## 4. 확률형 아이템과 루트박스 규제

| 관할 | 핵심 규정 | 설계 귀결 |
|-|-|-|
| 한국 | 게임산업진흥법 제33조 제2항(2023-03-21 공포)과 시행령 제19조의2, 2024-03-22 시행. 확률형 아이템 확률 표시 의무 | 게임 내, 공식 웹사이트, 광고에 아이템별 확률 표시 |
| 한국 | 게임산업진흥법 일부 개정, 2025-08-01 시행. 제33조의2 | 고의 위반 3배 배상, 입증 책임 전환 |
| 일본 | 소비자청, 2012년 5월 컴프가챠(complete gacha)를 경품표시법 위반으로 판단, 2012년 7월 운용 기준 | 따로 뽑은 아이템 세트를 모아야 주는 경품 금지 |
| 벨기에 | 게임위원회 2018년 판단: 조사한 4개 게임 중 3개가 도박법 위반 | 도박 면허 없는 유료 루트박스 형사 소추 위험 |
| 네덜란드 | 도박청(Kansspelautoriteit) 2018년 4월 기준: 양도 불가 내용물은 합법, 양도 가능 내용물은 불법 도박 | 루트박스 내용물을 거래, 현금화 불가로 설계(2022 판결 이후 보수적 기본값) |
| 호주 | 2024-09-22부터 유료 루트박스가 있으면 최소 M, 모의 도박이 있으면 R 18+ 분류 (https://www.classification.gov.au/sites/default/files/documents/factsheet-new-mandatory-classifications-for-gambling-like-content-in-video-games.pdf) | 유료 루트박스를 넣으면 목표 등급이 M 이상으로 오르는 것을 전제로 등급 계획 |
| 브라질 | Lei 15.211/2025(2025-09-17) 제20조: 아동·청소년 대상이거나 이용 가능성이 높은 게임의 루트박스 금지, 2026-03-17 시행 (https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm) | 미성년자가 이용할 수 있는 브라질 출시 빌드에서 유료 루트박스 제거 |
| EU | CPC 네트워크 게임 내 가상 화폐 핵심 원칙 7개, 2025-03-21 발표 (아래 유럽연합 절). Digital Fairness Act는 2026년 10월 현재 제안 전 | 가상 화폐 옆 실제 화폐 가격, 단일 화폐와 환전 최소화, 판매 가격과 맞는 묶음, 철회권, 아동 지출 기본 차단 |
| 미국 | FTC 대 Epic Games, 총 5억 2천만 달러 | 구매 확인 분리, 아동 결제 통제, 환불 경로 |
| 등급 표시 | ESRB, PEGI 2020-04-13 무작위 유료 아이템 라벨 도입 | 스토어 등급 신청 시 무작위 유료 아이템 신고 |

### 한국: 확률 표시 의무 (2024-03-22)

2024년 1월 2일 국무회의를 통과한 게임산업진흥법 시행령 개정이 3월 22일 시행되었다. 모법 근거는 2023년 3월 21일 공포된 개정법의 제33조 제2항이다 (출처: 법무법인 대륙아주, https://www.draju.com/ko/sub/newsletters.html?type=view&bsNo=3840). 제19조의2와 별표 3의2를 신설해 대상 아이템 유형, 표시 내용, 대상 게임, 표시 방법을 정했다 (출처: 지디넷코리아, https://zdnet.co.kr/view/?no=20240102151926). 확률형 아이템을 제공하는 모든 게임이 대상이며, 청소년게임제공업과 일반게임제공업(아케이드 영업장) 게임, 교육과 종교 목적 게임, 최근 3년 평균 매출 1억 원 미만 중소기업이 예외다. 유형은 캡슐형, 강화형, 합성형이며 컴프가챠와 천장 시스템도 규정 대상이다. 문화체육관광부는 새 메커닉이 등장하면 고시로 유형을 추가할 수 있다. 확률은 이해하기 쉬운 백분율로, 정해진 소수점 자리에서 반올림해 게임 화면, 웹사이트, 광고물에 검색 가능하게 표시하고, 확률 변경 전 사전 공지해야 한다. 문체부는 24명 규모 모니터링단을 두고 자율등급 플랫폼과 연계하며 해외 게임사에 국내 대리인 지정을 추진했다 (출처: 게임메카, https://www.gamemeca.com/view.php?gid=1744726). 문체부는 2024년 3월 15일 영문 가이드라인을 배포했다. 매출 상위 100개 아이폰 게임 중 90개가 유료 확률형 아이템을 포함했고 그중 84.4%가 확률을 공개했다 (출처: Kim & Chang, https://www.kimchang.com/en/insights/detail.kc?sch_section=4&idx=29487 ; ScienceDirect, https://www.sciencedirect.com/science/article/pii/S0001691825008030).

### 한국: 민사 책임 강화 (2025-08-01 시행)

2024년 12월 31일 국회를 통과하고 국무회의를 거쳐 2025년 1월 31일 공포된 개정법이 2025년 8월 1일 시행되었다 (출처: 법률신문, https://www.lawtimes.co.kr/news/articleView.html?idxno=210245). 제33조의2 내용 (출처: 법무법인 화우, https://yoonyang.com/eng/insights/newsletter/2547):
- 확률 표시 의무를 고의로 위반하면 손해액의 3배 이내 징벌적 배상.
- 입증 책임 전환: 게임사가 고의나 과실이 없음을 입증해야 한다.
- 정확한 손해 산정이 어려우면 법원이 변론 전체 취지와 증거로 손해를 인정할 수 있다.
- 문체부가 확률형 아이템 분쟁 조정 기구를 둔다.
매출의 최대 3%, 상한 10억 원의 과징금을 부과하는 별도 법안은 Inven Global 보도 시점에 발의 단계였다 (출처: Inven Global, https://www.invenglobal.com/articles/20011/korea-moves-to-fine-game-companies-up-to-krw-1-billion-for-false-probability-based-item-disclosures). 출시 전 국회 의안정보시스템에서 현재 단계를 확인한다.

설계 귀결: 한국에서 확률표는 법적 무게를 가진 출하 산출물이다. 클라이언트와 서버가 같은 단일 원천 데이터에서 확률을 읽고, 버전을 붙이고, 변경마다 diff를 남기고, 변경 전 공지한다. 공개 확률과 관측 확률의 차이는 커뮤니티 데이터마이닝과 드롭 로그 집계로 며칠 안에 드러난다(references/platform-lenses.md의 한국 절 참조).

### 일본: 컴프가챠

소비자청은 2012년 5월 complete gacha(개별 추첨 아이템을 전부 모아야 주는 경품)를 부당경품류 및 부당표시방지법 위반으로 판단했고 2012년 7월부터 운용 기준을 적용했다 (출처: Game Developer, https://www.gamedeveloper.com/business/why-quot-kompu-gacha-quot-was-banned ; Monolith Law, https://monolith.law/en/general-corporate/game-random-complete-illegal). 세트 수집형 보상은 개별 구매 가능 아이템이나 비유료 경로로 채울 수 있게 설계한다.

### 유럽: 벨기에, 네덜란드, 반대 판례

벨기에 게임위원회는 2018년 Star Wars Battlefront 2, Overwatch, FIFA 18, CS:GO 가운데 3개의 루트박스가 도박법에 저촉된다고 판단하고 면허 없는 유료 루트박스에 형사 소추를 경고했다. 네덜란드 도박청은 2018년 4월 양도 가능성을 기준으로 삼았고 2020년 FIFA Ultimate Team으로 EA에 1,000만 유로를 부과했다 (출처: PC Gamer, https://www.pcgamer.com/belgiums-gambling-commission-rules-against-loot-boxes-in-overwatch-fifa-18-and-csgo/). 벨기에 금지의 실효성을 문제 삼은 연구도 있다 (출처: Collabra, https://online.ucpress.edu/collabra/article/9/1/57641/195100/Breaking-Ban-Belgium-s-Ineffective-Gambling-Law). 네덜란드 EA 처분은 2022년 3월 9일 최고행정법원(Raad van State)이 FIFA 22 팩은 독립된 사행 게임이 아니라고 판단해 취소했으므로 (출처: Raad van State, https://www.raadvanstate.nl/@130206/dwangsom-onterecht-opgelegd-loot-boxes/; Kansspelautoriteit, https://kansspelautoriteit.nl/nieuws/2022/maart/uitspraak-raad-state-fifa-zaak-dwangsom/), 네덜란드는 "양도 가능성"이라는 판단 축만 고정하고 현행 판례는 출시 시점 1차 자료로 확인한다. 오스트리아에서는 2023년 2월 헤르마고르 지방법원이 FIFA 팩을 무허가 도박으로 보고 Sony에 환급을 명했으나 (출처: heise, https://www.heise.de/news/Lootboxen-in-FIFA-Sony-soll-in-Oesterreich-Zahlungen-zurueckerstatten-7536591.html), 대법원(OGH)은 2025년 12월 18일(6 Ob 228/24h) 게임 전체로 볼 때 도박법상 도박이 아니라고 판단했다 (출처: OGH, https://www.ogh.gv.at/entscheidungen/entscheidungen-ogh/handelt-es-sich-bei-lootboxen-in-videospielen-um-gluecksspiel/). 유럽의 입장은 통일되어 있지 않고, 관할별 차이는 영구적이라고 가정한다.

### 유럽연합: CPC 가상 화폐 원칙과 Digital Fairness Act

EU 소비자보호협력(CPC) 네트워크는 2025년 3월 21일 게임 내 가상 화폐 핵심 원칙 7개를 냈다. 법적 구속력은 없지만 불공정 상거래 지침(UCPD), 소비자 권리 지침(CRD), 불공정 약관 지침(UCTD)의 해석으로 제시됐다 (출처: CPC Network, https://commission.europa.eu/document/download/8af13e88-6540-436c-b137-9853e7fe866a_en).
1. 가상 화폐와 그것으로 사는 콘텐츠의 실제 화폐 가격을 분명하고 눈에 띄게 표시한다. 가격은 수량 할인이나 프로모션을 적용하지 않은 전액 기준이다.
2. 여러 가상 화폐를 섞어 팔거나 구매 전에 화폐를 여러 번 환전하게 만들어 비용을 흐리지 않는다.
3. 필요한 콘텐츠 가격과 맞지 않는 묶음만 팔아 원치 않는 잔여 화폐를 사게 만들지 않는다. 구매 수량을 고를 수 있게 한다.
4. 구매 전에 주요 특성, 판매자 정보, 실제 화폐 가격, 철회권, 결제와 전달 방법을 알린다.
5. 철회권을 존중한다. 미사용 가상 화폐는 14일 안에 철회할 수 있다. 디지털 콘텐츠의 철회권 포기는 구매 클릭과 분리된 명시적 동의가 있어야 한다.
6. 약관은 쉬운 말로 쓰고, 구매한 콘텐츠나 화폐 가치를 일방적으로 바꾸거나 이의 제기 없이 계정을 막는 조항을 두지 않는다.
7. 성인 전용이 아닌 게임은 상당수 이용자가 18세 미만이라고 가정한다. 아동에게 직접 구매를 권하지 않고, 보호자 통제와 실제 화폐 지출 기본 차단 같은 기본값을 둔다. 고액 지출자(whale)를 겨냥한 사업 모델은 더 엄격한 기준으로 평가된다.

설계 귀결: 상점 화면의 모든 가상 화폐 가격 옆에 실제 화폐 환산가를 두고, 화폐 종류와 환전 단계를 줄이고, 묶음 단위를 판매 가격과 맞춘다.

Digital Fairness Act(DFA)는 다크 패턴, 중독성 설계, 게임 내 가상 화폐, 미성년자 대상 루트박스를 다룰 것으로 보도된 EU 입법 제안이다. 2026년 10월 현재 집행위원회 제안 전이며 2026년 4분기 발표가 예정돼 있다. 구체 의무(가상 화폐의 실가 표시 의무화, 아동 게임에서 특정 기능의 기본 비활성 또는 금지)는 검토 중이라는 보도이고 법적 형태도 확정되지 않았다 (출처: Freshfields, https://technologyquotient.freshfields.com/post/102ltio/the-eus-proposed-digital-fairness-act-a-game-developers-guide-to-potential-imp; WKO AIG Newsletter 2026-10, https://www.wko.at/information-consulting/werbung-marktkommunikation/aig-newsletter-5-october-2026). 제안이 나오면 원문으로 이 절을 갱신하고, 그 전에는 CPC 원칙을 EU 출시의 기준선으로 쓴다.

### 미국: FTC 대 Epic Games

총 5억 2천만 달러로, COPPA 위반 2억 7,500만 달러와 다크 패턴 및 원치 않는 결제 환불 2억 4,500만 달러다. 2억 4,500만 달러 명령은 2023년 3월 14일 확정되었고 FTC 역사상 최대 행정 합의다. FTC가 지적한 인터페이스 문제는 "직관에 반하고, 일관성 없고, 혼란스러운 버튼 배치"로 버튼 한 번에 원치 않는 결제가 발생하고 아동이 부모 동의 없이 결제를 쌓기 쉬웠다는 점이다. 2024년 12월 한 차례에 7,200만 달러 이상의 환불이 지급되었다 (출처: FTC 2022, https://www.ftc.gov/news-events/news/press-releases/2022/12/fortnite-video-game-maker-epic-games-pay-more-half-billion-dollars-over-ftc-allegations ; FTC 2023, https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-finalizes-order-requiring-fortnite-maker-epic-games-pay-245-million-tricking-users-making ; FTC 2024, https://www.ftc.gov/news-events/news/press-releases/2024/12/ftc-sends-refund-payments-consumers-impacted-epic-games-unlawful-billing-practices).

UI 규칙으로 옮기면:
- 구매 확인은 명시적이고, 별도이며, 인접하지 않은 동작이다.
- 같은 버튼이 한 화면에서는 "미리보기", 다른 화면에서는 "구매"가 되지 않는다.
- 취소와 환불 경로는 구매 경로만큼 찾기 쉽다.

### 등급 표시: ESRB, PEGI, GRAC

2020년 4월 13일 ESRB는 "In-Game Purchases (Includes Random Items)", PEGI는 "Includes Paid Random Items" 라벨을 도입했다. 루트박스, 가챠, 아이템 팩, 보물 상자처럼 사기 전에 무엇을 사는지 모르는 모든 구매가 대상이다. ESRB는 부모 대부분이 "loot box"라는 용어를 몰라 이 표현을 피했다 (출처: Reed Smith, https://www.reedsmith.com/en/perspectives/2020/04/esrb-and-pegi-introduce-loot-box-warnings ; Fieldfisher, https://www.fieldfisher.com/en/services/technology-and-data/technology-law-blog/european-ratings-board-introduces-paid-random-item). 독립 연구는 이 자율 라벨의 준수가 불만족스럽다고 보고했다 (출처: Royal Society Open Science, https://royalsocietypublishing.org/rsos/article/10/3/230270/91968/Beneath-the-label-unsatisfactory-compliance-with).

게임물관리위원회(GRAC)는 전체이용가, 12세이용가, 15세이용가, 청소년이용불가의 4단계로 등급을 매기며 선정성, 폭력성, 범죄와 약물, 부적절한 언어, 사행성의 5개 요소로 판단한다. 문체부 장관이 지정한 자체등급분류사업자(Google, Apple 포함 약 10개)가 분류 대상의 약 99.9%를 처리하지만 청소년이용불가는 자체 분류할 수 없고 GRAC를 직접 거쳐야 한다. 청소년이용불가 자체등급분류 허용 개정안의 통과일과 시행일을 병기하고, 시행 전에는 GRAC 직접 분류를 전제로 설계한다 (출처: GRAC, https://www.grac.or.kr/board/Inform.aspx?type=view&bno=796).

## 5. 윤리적 수익화 원칙

| 원칙 | 구체 규칙 |
|-|-|
| 공정한 가치 | 구매 지점에 실제 통화 가격 병기. 잔여 재화가 남지 않는 묶음. 구매는 즐거움을 더하고, 인위적 마찰 제거를 팔지 않는다 |
| 경쟁 모드의 무결성 | 대칭 경쟁 모드에 유료 우위 없음. 매칭은 결제 여부가 아니라 실력 기준 |
| 지출 한도 | 계정별 누적 지출 표시, 지출 한도와 냉각 기간 설정 기능 |
| 투명성 | 모든 무작위 아이템의 아이템별 확률을 게임 안 구매 지점에 공개. 천장 공개. 확률 변경 사전 공지 |
| 시간 압박의 정직성 | 거짓 카운트다운 금지. 반복 판매면 반복된다고 표시 |
| 사회적 강제 금지 | 외부 인원 모집에 진행이 묶이지 않음 |
| 보호자 통제 | 보호자 기능과 환불 경로가 상점만큼 찾기 쉬움 |

(출처: Game Developer, https://www.gamedeveloper.com/blogs/defining-free-to-play-ethics ; IJC, https://ijcjournal.org/InternationalJournalOfComputer/article/view/2463)

라이브 수익화 A/B는 개인화 가격 고지를 요구하는 관할(예: EU 소비자권리지침 제6조 제1항 (ea)호, 2022-05-28 적용, https://eur-lex.europa.eu/eli/dir/2019/2161/oj/eng)에서 공정성과 법적 문제를 낳는다. 가격과 확률은 A/B 대상에서 빼고, UI 배치와 문구만 실험한다(references/playtesting-and-telemetry.md 참조).

## 6. 연령 적합 설계

- 미국 COPPA(13세 미만): FTC 2025년 개정은 생체 식별자와 정부 발급 식별자를 개인정보에 추가하고(영구 식별자와 위치는 2013년부터 포함), 표적 광고 목적 제3자 공개에 별도 동의와 서면 보존 정책을 요구한다. 2025년 6월 23일 시행, 준수 기한 2026년 4월 22일 (출처: FTC, https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-finalizes-changes-childrens-privacy-rule-limiting-companies-ability-monetize-kids-data; Cookie-Script, https://cookie-script.com/guides/kid-safe-online-a-practical-guide-to-coppa-gdpr-k-age-verification-and-parental-consent-management-with-your-cmp). Epic 합의 가운데 2억 7,500만 달러가 COPPA 몫이었다.
- EU GDPR-K: 디지털 동의 연령이 회원국별 13~16세다. 동의 흐름을 지역별로 분기하고, 수동적 연령 확인에 기대지 않는다 (출처: Pandectes, https://pandectes.io/blog/childrens-online-privacy-rules-around-coppa-gdpr-k-age-verification/).
- 한국: 2011년부터 16세 미만의 자정부터 오전 6시까지 온라인 게임을 막던 셧다운제는 청소년보호법 개정으로 2022년 1월 1일 폐지되었고(2021년 8월 25일 폐지 방침 발표), 보호자가 허용 시간대를 정하는 게임시간 선택제로 일원화되었다 (출처: 대한민국 정책브리핑, https://www.korea.kr/news/pressReleaseView.do?newsId=156467771; Wikipedia, https://en.wikipedia.org/wiki/Shutdown_law; Korea Herald, https://www.koreaherald.com/article/2677962). 보호자가 설정할 수 있는 시간 제한 기능을 계정 단위로 제공한다.
- 공통: 미성년자 계정에는 무작위 유료 아이템을 판매하지 않거나 보호자 승인 뒤에만 판매한다. 결제에는 매번 명시적 확인을 두고, 결제 수단 저장 시 재인증을 요구한다. 광고 SDK는 동의 뒤 초기화한다. 채팅과 친구 기능은 미성년자 기본값을 제한으로 둔다.
- 등급과 수익화를 맞춘다. 12세이용가나 전체이용가를 목표로 하면서 사행성 요소를 넣으면 등급 판정에서 충돌한다.

## 7. 출시 전 규제 체크리스트 (시장별)

| 시장 | 점검 항목 | 근거 |
|-|-|-|
| 한국 | 아이템별 확률을 게임 내, 공식 웹사이트, 광고에 백분율로 표시하는가 | 게임산업진흥법 제33조 제2항(2023-03-21 공포)과 시행령 제19조의2, 2024-03-22 시행 |
| 한국 | 강화, 합성, 천장, 컴프가챠 확률도 표시하는가 | 별표 3의2 유형 |
| 한국 | 확률 변경 전 사전 공지 절차와 변경 이력이 있는가 | 동 시행령 |
| 한국 | 해외 게임사라면 국내 대리인을 지정했는가 | 문체부 집행 방침 |
| 한국 | 고의 위반 3배 배상과 입증 책임 전환에 대비해 확률 원천 데이터와 서버 추첨 로그를 보존하는가 | 제33조의2, 2025-08-01 시행 |
| 한국 | GRAC 또는 자체등급분류사업자 등급을 받았고, 청소년이용불가라면 GRAC 직접 분류인가 | GRAC |
| 한국 | 개인정보 동의가 목적별로 분리되어 있는가 | PIPA 시행령 제17조 제1항, 2024-09-15 |
| 일본 | 세트 완성형 추첨 보상(컴프가챠)이 없는가 | 경품표시법, 2012 |
| 벨기에 | 유료 루트박스를 판매하지 않거나 해당 시장에서 비활성화했는가 | 벨기에 게임위원회 2018 |
| 네덜란드 | 루트박스 내용물이 양도, 거래, 현금화 불가능한가 | Kansspelautoriteit 2018 기준(2022-03-09 Raad van State 판결로 약화, 보수적 기본값) |
| 미국 | 13세 미만 대상 가능성이 있으면 COPPA 동의, 보존 기한, 삭제 증명이 있는가 | COPPA 2025 개정 |
| 미국 | 구매 확인이 분리되어 있고 환불 경로가 구매만큼 쉬운가 | FTC 대 Epic |
| 북미, 유럽 | ESRB, PEGI 신청 시 무작위 유료 아이템을 신고했는가 | ESRB, PEGI 2020 라벨 |
| EU | 분석과 광고 동의가 분리되고, 연령 동의 흐름이 회원국별인가 | GDPR, GDPR-K |
| EU | 가상 화폐 가격 옆에 실제 화폐 환산가가 있고, 환전 단계와 잔여 화폐 묶음이 없으며, 미사용 화폐 14일 철회가 가능한가 | CPC 가상 화폐 원칙 2025 |

시장이 둘 이상이면 가장 엄격한 규칙을 전 지역 기본값으로 삼고, 완화는 지역별 예외로 둔다. 법률 해석이 필요한 결정은 이 표로 끝내지 않고 해당 관할 자문을 받는다.

## 체크리스트

- 모든 유료 상품에 실제 통화 가격이 구매 지점에 표시되는가.
- 재화 묶음 크기와 아이템 가격이 잔여 재화를 남기지 않게 맞춰졌는가.
- 모든 무작위 아이템의 아이템별 확률이 구매 전에 게임 안에 표시되는가.
- 확률 데이터가 클라이언트와 서버 공용 단일 원천에서 오고, 버전과 변경 이력이 있는가.
- hard pity가 있고 그 값이 공개되어 있는가.
- 대칭 경쟁 모드에 유료 능력치 우위가 없는가.
- 연속 출석 보상이 하루 결석으로 0이 되지 않는가.
- 카운트다운이 붙은 상품이 실제로 그 시각에 판매 종료되는가.
- 진행이 외부 인원 모집에 묶여 있지 않은가.
- 구매 확인 버튼이 미리보기 버튼과 위치, 모양, 문구로 구별되는가.
- 환불과 취소 경로가 상점 진입 경로와 같은 깊이 이내에 있는가.
- 계정별 누적 지출 표시와 지출 한도 설정이 있는가.
- 미성년자 계정에서 무작위 유료 아이템 판매가 차단되거나 보호자 승인을 거치는가.
- 루트박스 내용물이 거래, 현금화되지 않는가.
- 세트 완성형 추첨 보상이 없는가.
- 목표 시장별 등급 신청에 무작위 유료 아이템이 신고되었는가.
- 가격과 확률이 A/B 실험 대상에서 제외되어 있는가.
- EU 출시 시 가상 화폐가 한 종류로 단순하고 구매 전 환전을 여러 번 요구하지 않는가.

## 출처

- https://www.raadvanstate.nl/@130206/dwangsom-onterecht-opgelegd-loot-boxes/
- https://kansspelautoriteit.nl/nieuws/2022/maart/uitspraak-raad-state-fifa-zaak-dwangsom/
- https://www.darkpattern.games/
- https://dl.digra.org/index.php/dl/article/download/2765/2749
- https://arxiv.org/pdf/2412.05039
- https://medium.com/design-bootcamp/variable-ratio-reinforcement-beyond-the-skinner-box-191d3e86d86f
- https://en.wikipedia.org/wiki/Compulsion_loop
- https://game8.co/games/Genshin-Impact/archives/305937
- https://zdnet.co.kr/view/?no=20240102151926
- https://www.gamemeca.com/view.php?gid=1744726
- https://www.kimchang.com/en/insights/detail.kc?sch_section=4&idx=29487
- https://www.sciencedirect.com/science/article/pii/S0001691825008030
- https://yoonyang.com/eng/insights/newsletter/2547
- https://www.lawtimes.co.kr/news/articleView.html?idxno=210245
- https://www.draju.com/ko/sub/newsletters.html?type=view&bsNo=3840
- https://www.invenglobal.com/articles/20011/korea-moves-to-fine-game-companies-up-to-krw-1-billion-for-false-probability-based-item-disclosures
- https://www.gamedeveloper.com/business/why-quot-kompu-gacha-quot-was-banned
- https://monolith.law/en/general-corporate/game-random-complete-illegal
- https://www.pcgamer.com/belgiums-gambling-commission-rules-against-loot-boxes-in-overwatch-fifa-18-and-csgo/
- https://online.ucpress.edu/collabra/article/9/1/57641/195100/Breaking-Ban-Belgium-s-Ineffective-Gambling-Law
- https://www.heise.de/news/Lootboxen-in-FIFA-Sony-soll-in-Oesterreich-Zahlungen-zurueckerstatten-7536591.html
- https://www.ogh.gv.at/entscheidungen/entscheidungen-ogh/handelt-es-sich-bei-lootboxen-in-videospielen-um-gluecksspiel/
- https://www.classification.gov.au/sites/default/files/documents/factsheet-new-mandatory-classifications-for-gambling-like-content-in-video-games.pdf
- https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm
- https://commission.europa.eu/topics/consumers/consumer-rights-and-complaints/enforcement-consumer-protection/coordinated-actions/social-media-online-games-and-search-engines_en
- https://eur-lex.europa.eu/eli/dir/2019/2161/oj/eng
- https://www.ftc.gov/news-events/news/press-releases/2022/12/fortnite-video-game-maker-epic-games-pay-more-half-billion-dollars-over-ftc-allegations
- https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-finalizes-order-requiring-fortnite-maker-epic-games-pay-245-million-tricking-users-making
- https://www.ftc.gov/news-events/news/press-releases/2024/12/ftc-sends-refund-payments-consumers-impacted-epic-games-unlawful-billing-practices
- https://www.reedsmith.com/en/perspectives/2020/04/esrb-and-pegi-introduce-loot-box-warnings
- https://www.fieldfisher.com/en/services/technology-and-data/technology-law-blog/european-ratings-board-introduces-paid-random-item
- https://royalsocietypublishing.org/rsos/article/10/3/230270/91968/Beneath-the-label-unsatisfactory-compliance-with
- https://www.grac.or.kr/board/Inform.aspx?type=view&bno=796
- https://www.gamedeveloper.com/blogs/defining-free-to-play-ethics
- https://ijcjournal.org/InternationalJournalOfComputer/article/view/2463
- https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-finalizes-changes-childrens-privacy-rule-limiting-companies-ability-monetize-kids-data
- https://cookie-script.com/guides/kid-safe-online-a-practical-guide-to-coppa-gdpr-k-age-verification-and-parental-consent-management-with-your-cmp
- https://pandectes.io/blog/childrens-online-privacy-rules-around-coppa-gdpr-k-age-verification/
- https://www.korea.kr/news/pressReleaseView.do?newsId=156467771
- https://en.wikipedia.org/wiki/Shutdown_law
- https://www.koreaherald.com/article/2677962
- https://commission.europa.eu/document/download/8af13e88-6540-436c-b137-9853e7fe866a_en
- https://technologyquotient.freshfields.com/post/102ltio/the-eus-proposed-digital-fairness-act-a-game-developers-guide-to-potential-imp
- https://www.wko.at/information-consulting/werbung-marktkommunikation/aig-newsletter-5-october-2026
