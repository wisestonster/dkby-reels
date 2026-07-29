# Handoff: DKBY REELS (도깨비릴스)

K-콘텐츠 특화 숏폼(세로 영상) 소셜 앱의 하이파이 프로토타입 핸드오프 문서.

---

## Overview

**DKBY REELS (도깨비릴스)** 는 K-POP, K-드라마, 먹방, 트로트 등 한국 콘텐츠에 특화된 TikTok 스타일 숏폼 비디오 앱입니다. 브랜드 모티브는 한국 민속의 "도깨비불" — 네온 핑크·일렉트릭 블루·골드 3색 팔레트로 표현했습니다.

주요 사용자 여정:
1. **온보딩** → 관심사 3개 이상 선택
2. **피드 시청** → For You / 팔로잉 / LIVE 탭 스와이프
3. **참여** → 좋아요 · 댓글 · 공유 · 저장 · 팔로우
4. **탐색 & 검색** → 실시간 트렌드 태그, 카테고리, 추천 그리드
5. **콘텐츠 생성** → 촬영 → 필터/이펙트/사운드 → 업로드
6. **라이브 스트림** → 실시간 채팅 + 도깨비별(가상 재화) 선물
7. **알림 & 프로필 관리**

---

## About the Design Files

이 번들의 HTML/JSX 파일들은 **디자인 레퍼런스 목적으로 만든 프로토타입**입니다. 프로덕션 코드가 아닙니다.

- HTML을 그대로 배포하지 마세요.
- 대상 코드베이스의 기존 프레임워크(React Native / Flutter / SwiftUI / Jetpack Compose 등)와 컴포넌트 라이브러리, 상태관리 패턴, 스타일 시스템에 맞춰 **재구현**해야 합니다.
- 새 프로젝트라면 iOS+Android 반응형이 요구이므로 **React Native**, **Flutter**, 또는 **Expo** 조합을 권장합니다.

**이 프로토타입은 iOS 프레임(390×844) 안에서 시연되지만, 실제 앱은 iOS + Android 양쪽 반응형 대응이 요구사항입니다.** 세이프 에어리어(상단 노치 + 하단 홈 인디케이터)와 안드로이드 시스템바를 각 플랫폼 API로 처리해야 합니다.

---

## Fidelity

**High-fidelity (하이파이)** — 최종 컬러, 타이포그래피, 간격, 인터랙션 상태가 모두 결정된 픽셀 완성도 목업입니다.

- 컬러 hex 값은 그대로 사용
- Pretendard(한글) + Space Grotesk(영문/숫자) 타이포 페어링 그대로 사용
- 컴포넌트 크기 / 간격 / border-radius 그대로 재현
- 인터랙션(오버레이 열림, 애니메이션, 상태 전환)은 명세대로 구현

---

## Screens / Views

총 10개 화면 + 2개 모달 오버레이.

### 01. Feed (메인 피드) — `screen_feed.jsx`

**Purpose**: 세로 스와이프로 숏폼 영상을 시청. 이 앱의 심장.

**Layout**:
- 풀스크린 세로 영상 (9:16 비율)
- 상단 오버레이 (`top: 54px`, 세이프 에어리어 아래):
  - 탭 스위처: `팔로잉 | 추천(active) | LIVE` — 가로 중앙 정렬, 밑줄 인디케이터(폭 14px, 높이 3px)
  - 우측 검색 아이콘 (24px)
- 우측 세로 액션 스택 (`right: 12px, bottom: 100px`):
  - 크리에이터 아바타(52px, 그라디언트 링) + 팔로우 `+` 버튼(22px, 아바타 하단 겹침)
  - 좋아요 · 댓글 · 저장 · 공유 (아이콘 32px + 숫자 12px, 세로 gap 20px)
  - 회전하는 음악 디스크(40px, `spin` 6s 무한 회전)
- 하단 좌측 텍스트 영역 (`left: 16px, right: 88px, bottom: 96px`):
  - 크리에이터 핸들(15px/800) + 검증 배지(14px 다이아몬드) + 시간
  - 캡션(14px/500, 1.4 line-height). 해시태그는 `#FFC93E` 골드
  - 사운드 티커 (pill: `rgba(0,0,0,0.35)` + `blur(10px)`, 좌측 음악 아이콘 14px)
- 프로그레스 바 (`bottom: 84px`, height 2px, 그라디언트 `#FF3EA5→#FFC93E`, 글로우)
- 페이지 인디케이터 (하단 중앙, 활성 페이지는 폭 16px)
- 하단 탭바 (아래 참조)

**States**:
- 좋아요 토글: `IHeart` (아웃라인) ↔ `IHeartFill` + `#FF3EA5`, 숫자 증가
- 저장 토글: `IBookmark` ↔ `IBookmarkFill` + `#FFC93E`
- 뮤트 토글: 우측 상단 원형 버튼(36px), `IVolume` ↔ `IMute`

**Content 예시**: 3개의 페이크 영상 데이터가 `data.jsx`의 `FEED` 배열에 있음.

---

### 02. Explore (탐색/검색) — `screen_explore.jsx`

**Purpose**: 트렌드 탐색, 검색, 새 크리에이터 발견.

**Layout**:
- 상단 검색바: `surface` 배경, 12px radius, 좌측 검색 아이콘, 우측 "취소" 텍스트 버튼
- 카테고리 필터 (가로 스크롤 pill): `🔥 실시간 | K-POP | 먹방 | 댄스 | 여행` — 활성은 브랜드 그라디언트
- "지금 뜨는 태그" 리스트: 랭킹 번호 + `#태그` + `UP` 배지 + views + chevron
- "추천 영상" 그리드: 3열 9:16 비율 카드, gap 4px. 각 카드에 `PINNED` 배지(선택)와 `▶ views` 오버레이

---

### 03. Notifications (알림) — `screen_notifications.jsx`

**Purpose**: 활동 이력 확인.

**Layout**:
- 헤더: "알림" (22px/800) + 우측 "모두 읽음" 체크 아이콘
- 필터 pill: `전체 | 새 알림(3) | @ 언급(1)` — 활성은 흰 배경 + 검정 텍스트
- 섹션 헤더 "오늘" / "이전" (12px 대문자, `textDim`)
- 알림 로우: 좌측 프리즈 아바타 44px + 우측 하단 액션 배지(20px, 컬러 배경, 흰 아이콘 11px) → 이름(bold) + 텍스트(muted) → 시간 → 우측 썸네일(40×52) 또는 팔로우 버튼
- 새 알림 로우: 좌측 6px 핑크 점 + `rgba(255,62,165,0.04)` 배경

**타입별 아이콘 컬러 매핑**:
- like → `IHeartFill` / `#FF3EA5`
- follow → `IUser` / `#3E7BFF`
- comment → `IComment` / `#FFC93E`
- mention → `IChat` / `#B83EFF`
- live → `ILive` / `#FF3EA5`
- gift → `IGift` / `#FFC93E`

---

### 04. Profile (프로필) — `screen_profile.jsx`

**Purpose**: 내 프로필 관리 & 콘텐츠 조회.

**Layout**:
- 상단바: `🔒 @핸들 ▾` + 우측 `+`/`⋮`
- 아바타 96px (그라디언트 링 + 내부 96, `+` 배지 28px 우측 하단)
- 이름 + (있으면) 검증 배지
- 통계 3열: `팔로잉 | 팔로워 | 좋아요` (숫자 18px/800, 라벨 12px muted)
- CTA 3버튼: `프로필 편집 | 프로필 공유 | 유저 아이콘` (surface 배경, 10px radius)
- 바이오 (13px, 1.5 line-height, muted, `pre-line` whitespace)
- 하이라이트 링 (가로 스크롤, 56px 원형, 브랜드 그라디언트 padding 2px)
- 탭바 (sticky top): `▦ | 🔖 | ♡` — 활성 하단 2px 핑크 밑줄
- 영상 그리드: 3열, 9:16, gap 2px, 12개

---

### 05. Live Stream (라이브) — `screen_live.jsx`

**Purpose**: 실시간 방송 시청 & 참여.

**Layout**:
- 배경: `room.gradient` (호스트 커스텀 그라디언트) + grain overlay + 중앙 상단 스팟라이트 방사 그라디언트
- 상단 페이드 그라디언트 오버레이
- 상단 헤더 (top 54):
  - 호스트 카드: 아바타 32 + 이름/팔로워 + `+ 팔로우` 버튼 (블러 pill)
  - `● LIVE` 배지 (핑크→퍼플 그라디언트, `#fff` 6px 도트 + 글로우)
  - `👁 12.4K` 뷰어 카운트
  - `X` 종료 버튼
- 참여자 아바타 스트림 (top 108, 좌측): 28px 아바타 4개 스택(margin-left -8px) + `+12.4K` 카운트
- 도깨비별 랭킹 배지 (top 108, 우측): `★ 2,847` (골드 보더 강조)
- 채팅 스트림 (좌측 하단, bottom 84): 채팅 버블 리스트, 최대 280px 높이
  - 20px 컬러 아바타 + `사용자명`(컬러 매치) + `MOD` 배지(옵션) + 텍스트
  - 선물 채팅은 핑크→골드 그라디언트 + 골드 보더 강조
- 우측 액션 (bottom 84): `♥` `🎁` `↗` `⋮` 4개 원형 버튼 44px
- 하단 채팅 입력 (bottom 34): pill 형태 "메시지 보내기..."
- 플로팅 하트 파티클 3개 (드롭 섀도우 글로우)

---

### 06. Upload / Capture (촬영) — `screen_upload.jsx`

**Purpose**: 신규 콘텐츠 촬영.

**Layout**:
- 카메라 프리뷰 (플레이스홀더 그라디언트) + rule-of-thirds 그리드 (opacity 0.15) + 얼굴 프레임 힌트 (dashed border)
- 상단바: X 종료 (36px 원형 블러) | 사운드 선택 pill (중앙) | 접기 아이콘
- 우측 툴 스택 (top 120): 전환/속도/뷰티/필터/타이머/플래시 (40px 라운드 스퀘어 + 10px 라벨)
- 좌측 이펙트 트레이 (bottom 220): 4개 이펙트 프리뷰(44px), 활성은 브랜드 그라디언트 + 골드 보더
- 하단 컨트롤:
  - 모드 스위처: `15s | 60s(active) | 3m | 템플릿` (활성 골드 + 하단 도트)
  - 촬영 버튼 84px 원형 흰색 5px 보더, 내부 원 68px 브랜드 그라디언트
  - 촬영 중 상태: 내부는 28px 흰 스퀘어(6px radius) + 외곽 배경 핑크 + 30px 글로우
  - 좌측 갤러리(46px 블루 그라디언트) / 우측 이펙트(46px 블러)

---

### 07. Onboarding (관심사 선택) — `screen_onboarding.jsx`

**Purpose**: 첫 실행 시 개인화 데이터 수집.

**Layout**:
- 배경: 상단 좌측 핑크 · 하단 우측 블루 방사 그라디언트
- 상단 우측 "건너뛰기" (14px muted)
- 진행 표시: 3단계, 2단계 완료(그라디언트) — 각각 flex-1, height 3, radius 2
- 로고 + H1 "좋아하는 것을\n알려주세요" (28px/800, letter-spacing -0.5)
- 서브 "3개 이상 선택하면..." (14px muted, 강조어 골드/700)
- 관심사 pill 그리드 (flex-wrap, gap 8): 15개 (K-POP, K-드라마, 먹방, 댄스, 뷰티, 여행, 게임, 반려동물, 패션, 트로트, 스포츠, 코미디, 교육, DIY, 민속/전통)
  - 각 pill: 이모지 + 라벨 + (활성 시) 체크
  - 활성: 카테고리 컬러 배경 + 컬러 글로우 섀도우
  - 비활성: `surface` 배경 + border
- 하단 CTA (fixed 하단):
  - "N개 선택함" 카운터 (12px, 골드 강조)
  - 버튼: 3개 미만 → surface + opacity 0.5, 3개 이상 → 브랜드 그라디언트 + 글로우
  - 텍스트: `3개 더 선택하세요` / `피드 만들기 →`

---

### 08. Settings (설정) — `screen_settings.jsx`

**Purpose**: 계정/앱 설정.

**Layout**:
- 헤더: `< 설정 및 개인정보` (18px/800)
- 섹션 그룹 (bgElev 배경, 14px radius, 16px 좌우 마진):
  - **계정**: 계정 관리 · 개인정보 보호 (공개) · 도깨비 프리미엄 (Pro 배지)
  - **콘텐츠 및 활동**: 푸시 알림 (토글 ON) · 다크 모드 (토글 ON) · 언어 (한국어) · 시청 기록
  - **크리에이터 도구**: 크리에이터 대시보드 · AI 편집 도구 (NEW) · 수익 창출
  - **지원**: 고객센터 · 문제 신고
- 각 로우: 28px 컬러 아이콘 박스(컬러22 배경, 7px radius) + 라벨 + (값 or 토글) + chevron
- 토글: 42×26 rail, 활성은 브랜드 그라디언트, 22px 흰 knob
- 로그아웃: transparent + border, `#FF3EA5` 텍스트
- 버전 텍스트: 11px monospace, `textDim`

---

### 09. Comments Overlay (댓글 시트) — `overlays.jsx` > `CommentsOverlay`

**Purpose**: 피드 위에서 댓글 확인/작성.

**Layout**:
- 반투명 백드롭 (`rgba(0,0,0,0.4)` + `blur(2px)`)
- 바텀 시트 (높이 75%, radius 20px top only, 상단 그림자)
- 상단 핸들바 (36×4px)
- 헤더: `댓글 3,421개` (15/800) + X 닫기 (하단에 border)
- 정렬 pill: `인기순(active) | 최신순`
- 댓글 리스트:
  - 아바타 36px + 크리에이터 핸들 + 검증 + 텍스트 + `시간 | 답글` + 우측 좋아요 세로 스택
  - 고정 댓글: `📌 크리에이터가 고정한 댓글` (10px 골드) + `rgba(255,201,62,0.05)` 배경
- 이모지 빠른 반응 바 (7개, 22px)
- 입력 바: 아바타 32 + 인풋 pill(surface) + `@` + 전송 원형 버튼 36px (브랜드 그라디언트)

---

### 10. Share Overlay (공유 시트) — `overlays.jsx` > `ShareOverlay`

**Purpose**: 공유 액션 시트.

**Layout**:
- 백드롭 (`rgba(0,0,0,0.5)` + `blur(3px)`)
- 바텀 시트 (auto 높이, radius 20px top only)
- 상단 핸들바 + "공유하기" 타이틀
- **친구 빠른 공유** (가로 스크롤, 6명): 아바타 52px + 이름
- 구분선
- **소셜 플랫폼** (가로 스크롤): 카카오톡 · 스토리 · DM · 라인 · X · WhatsApp (52px 원형, 각 브랜드 컬러)
- 구분선
- **액션** (가로 스크롤): 링크 복사 · 동영상 저장 · 컬렉션에 추가 · GIF 만들기 · 중복 사용자 · 신고 (52px 원형 surface + 컬러 아이콘)
- 취소 버튼 (전폭, surface)

---

### Bottom Tab Bar — `tabbar.jsx`

5개 탭: `홈 | 탐색 | ➕ | 알림(3) | 나`

- **컨테이너**: `bottom: 0`, `padding-bottom: 20px` (홈 인디케이터 공간), `padding-top: 8px`
- **배경**:
  - Feed/Live 스크린 위에서는 `linear-gradient(180deg, transparent, rgba(0,0,0,0.85))` (영상 위 페이드)
  - 다른 스크린에서는 `linear-gradient(180deg, transparent, THEME.bg)`
- **아이콘**: 22px, 활성 stroke 2.5, 비활성 stroke 2
- **라벨**: 10px, 활성 800 / 비활성 600
- **뱃지**: 우상단 오프셋, 16px 원형, `#FF3EA5`, 흰 텍스트, 배경색과 매치되는 1.5px 보더
- **업로드 (+) 버튼** (TikTok 시그니처):
  - 48×34 라운드 사각형
  - 좌측 오프셋 `#FFC93E` (골드) + 우측 오프셋 `#00E5FF` (시안) 3-color 효과
  - 중앙 흰색 카드에 검정 `+` 22px (stroke 3)

---

## Interactions & Behavior

### 피드 인터랙션 (최우선)
- **세로 스와이프** → 이전/다음 영상 (스냅 스크롤, iOS `scroll-snap-type: y mandatory`)
- **탭 앤 홀드** → 재생/일시정지 (긴 프레스는 옵션)
- **더블 탭** → 좋아요 토글 + 하트 애니메이션 (핑크 하트가 탭 위치에서 스케일 인 → 페이드 아웃)
- **우측 아바타 탭** → 크리에이터 프로필 이동
- **아바타 `+` 탭** → 팔로우 (버튼 스핀 → 체크로 변환)
- **좋아요/저장** → 낙관적 UI 업데이트 (즉시 상태 변경 후 API 콜)
- **댓글 아이콘** → 댓글 시트 슬라이드업 (250ms `ease-out`)
- **공유 아이콘** → 공유 시트 슬라이드업 + 백드롭 페이드
- **좌측 스와이프** → 프로필 이동 (옵션)
- **뮤트 버튼** → 전역 토글 (앱 세션 동안 유지)

### 시트 인터랙션
- **핸들바 아래로 드래그** → 시트 닫힘 (Velocity threshold ≥ 500px/s)
- **백드롭 탭** → 시트 닫힘
- **애니메이션**: 250ms `cubic-bezier(0.32, 0.72, 0, 1)` (iOS 스프링)

### 알림 화면
- **알림 탭** → 관련 콘텐츠로 이동 (like → 영상, comment → 댓글 스레드, follow → 프로필)
- **팔로우백 버튼** → 인라인 토글 (버튼이 "팔로잉"으로 변환)

### 업로드
- **촬영 버튼**:
  - 탭 → 짧은 클립 캡처 (release 시 완료)
  - 홀드 → 홀드 동안 연속 녹화, release 시 중지 (최대 모드 설정 시간)
  - 녹화 중 → 원형 버튼 스핀 + 진행 링 애니메이션
- **좌우 스와이프** → 필터 프리셋 순환
- **모드 스위처** → 최대 녹화 시간 변경

### 온보딩
- **관심사 탭** → 즉시 토글 (활성 상태 애니메이션 200ms scale spring)
- **3개 이상** → CTA 활성 상태로 페이드 (opacity 0.5 → 1)
- **CTA 탭** → 피드로 이동

### 라이브
- **하트 버튼** → 하트 파티클 방출 (화면 하단→상단으로 랜덤 좌우 흔들림)
- **선물 버튼** → 도깨비별 선택 시트 오픈
- **새 채팅** → 리스트 하단에 슬라이드인 후 위로 밀림, 최대 5개 표시

### 애니메이션 상세
- **음악 디스크 회전**: `spin` 6s linear infinite
- **좋아요 아이콘**: 탭 시 scale 1 → 1.3 → 1, 200ms spring
- **라이브 배지 도트**: 1s 펄스 (opacity 0.6 ↔ 1)
- **페이지 인디케이터 폭 변경**: 300ms `ease-out`

### 반응형
- 모바일 우선 (iOS 390×844, Android 360-412×640-915)
- 태블릿(769px+): 피드 세로 영상 좌우 여백에 사이드 패널(추천 / 댓글) 추가 고려 (현재 스코프 아님)
- 세이프 에어리어: iOS `env(safe-area-inset-top/bottom)`, Android `WindowInsets`

---

## State Management

### 전역 상태 (Redux / Zustand / Riverpod 등)
- `session.user` — 현재 유저 (핸들, 아바타, 팔로잉 목록)
- `session.muted` — 뮤트 상태 (앱 전역)
- `feed.videos[]` — 페이지네이션된 영상 리스트
- `feed.currentIndex` — 현재 시청 중인 영상 인덱스
- `notifications.unreadCount` — 탭바 뱃지 카운트
- `interests[]` — 온보딩에서 선택한 관심사 (개인화 API 호출용)

### 로컬 UI 상태 (컴포넌트)
- `liked`, `saved` (낙관적 업데이트)
- `commentsOpen`, `shareOpen` (시트 열림 상태)
- `activeTab` (탐색/알림 하위 탭)
- `recording` (촬영 중 여부)
- `selected` (온보딩 관심사 Set)

### 데이터 페칭
- **피드**: 무한 스크롤, prefetch 다음 3개 영상 (썸네일 + 첫 프레임 preload)
- **댓글**: 시트 오픈 시 첫 20개 로드, 스크롤 시 페이지네이션
- **알림**: 진입 시 최신 50개, "새 알림"은 WebSocket으로 실시간 푸시
- **라이브 채팅**: WebSocket 구독
- **탐색 트렌드**: 5분마다 리프레시, 스와이프 다운으로 강제 리프레시

### 서버 요구 API (개략)
```
GET  /api/feed?cursor=&interests=
POST /api/videos/:id/like
POST /api/videos/:id/save
POST /api/videos/:id/comments
GET  /api/videos/:id/comments?cursor=&sort=popular|recent
POST /api/users/:id/follow
GET  /api/notifications?filter=all|unread|mentions&cursor=
GET  /api/explore/trending
GET  /api/explore/search?q=
GET  /api/live/rooms
WS   /ws/live/:roomId
POST /api/videos (multipart upload)
GET  /api/users/:id/profile
PATCH /api/users/me/interests
```

---

## Design Tokens

### Colors (`theme.jsx` > `THEME`)

**Base**
| Token | Value | Usage |
|-------|-------|-------|
| `bg` | `#0A0612` | 앱 배경 (다크) |
| `bgElev` | `#141024` | 카드, 시트 배경 |
| `surface` | `#1E1932` | 인풋 필드, 버튼 |
| `border` | `rgba(255,255,255,0.08)` | 구분선 |

**Text**
| Token | Value | Usage |
|-------|-------|-------|
| `text` | `#FFFFFF` | 기본 텍스트 |
| `textMuted` | `rgba(255,255,255,0.68)` | 서브 텍스트 |
| `textDim` | `rgba(255,255,255,0.44)` | 캡션, 힌트 |

**Brand (도깨비불 팔레트)**
| Token | Value | Usage |
|-------|-------|-------|
| `pink` | `#FF3EA5` | 좋아요, LIVE, CTA |
| `blue` | `#3E7BFF` | 링크, 팔로우 알림, 검증 배지 |
| `cyan` | `#00E5FF` | 라이브 액센트, 탭바 (+) |
| `gold` | `#FFC93E` | 저장, 트렌드, 해시태그, 도깨비별 |
| `purple` | `#B83EFF` | 그라디언트 미드, 멘션 |
| `green` | `#3EFF9A` | 팔로우 성공, 성공 상태 |

**Gradients**
| Token | Value |
|-------|-------|
| `gradBrand` | `linear-gradient(135deg, #FF3EA5 0%, #B83EFF 50%, #3E7BFF 100%)` |
| `gradLive` | `linear-gradient(135deg, #FF3EA5 0%, #FFC93E 100%)` |
| `gradGold` | `linear-gradient(135deg, #FFC93E 0%, #FF3EA5 100%)` |
| `gradGlow` | 방사 배경 글로우 (온보딩, 피드 배경) |

### Typography

**Font Families**
- **한글**: `Pretendard` (variable), CDN: `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css`
- **영문/숫자/카운터**: `Space Grotesk` (400, 500, 600, 700, 800)
- **모노스페이스** (버전/기술 표시): `JetBrains Mono`

**Fallback 체인**
```
fontKR:  "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, sans-serif
fontEN:  "Space Grotesk", "Pretendard", system-ui, sans-serif
fontMono: "JetBrains Mono", ui-monospace, monospace
```

**Scale**
| Role | Size | Weight | Line-height | Letter-spacing |
|------|------|--------|-------------|----------------|
| Display (온보딩 H1) | 28px | 800 | 1.2 | -0.5 |
| Page title | 22px | 800 | 1.2 | -0.3 |
| Section title | 15-18px | 800 | 1.3 | -0.3 |
| Body | 14px | 500 | 1.4 | 0 |
| Small / meta | 12-13px | 600 | 1.4 | 0 |
| Caption / muted | 11-12px | 600 | 1.3 | 0 |
| Overline / label | 10-11px | 700 | 1.3 | 0.5 (uppercase) |
| Counter (숫자) | 12px (액션) / 18px (통계) | 700-800 | 1 | 0 | (fontEN) |

### Spacing Scale

Base unit = 4px.

- `xs` 4 · `sm` 8 · `md` 12 · `base` 16 · `lg` 20 · `xl` 24 · `2xl` 32 · `3xl` 44

주요 패딩:
- 스크린 좌우 여백: 16px
- 카드/시트 내부 패딩: 12-16px
- 액션 스택 세로 gap: 20px (피드), 14px (라이브)
- 리스트 로우 세로 패딩: 12px

### Border Radius

- 완전 원형 (아바타, pill 버튼): `50%` / `999px`
- 카드/시트/큰 컨테이너: `20px` (시트 top-only), `14px` (설정 그룹)
- 표준 컨테이너: `12px` (검색바, CTA)
- 버튼/작은 카드: `10px`
- 뱃지/작은 요소: `4-8px`

### Shadows / Glows

```
CTA 그라디언트 버튼: 0 8px 24px rgba(255,62,165,0.35)
활성 관심사 pill:   0 4px 16px {카테고리컬러}55
시트 상단:         0 -12px 40px rgba(0,0,0,0.4)
아이콘 (피드 오버레이): drop-shadow(0 2px 6px rgba(0,0,0,0.5))
텍스트 (피드 오버레이): text-shadow: 0 1px 4px rgba(0,0,0,0.6)
음악 티커/블러 pill:  backdrop-filter: blur(10px) + rgba(0,0,0,0.32) 배경
```

### Effects

- **Grain overlay**: 도깨비 분위기용 SVG 프랙탈 노이즈 (`opacity: 0.06-0.10`, `mix-blend-mode: overlay`) — `shared.jsx` > `GrainOverlay`
- **도깨비불 파티클** (피드 배경): 6/4/3px 원, `box-shadow` 다중 글로우 (`0 0 20px 4px {color}`)
- **회전 애니메이션**: `@keyframes spin` — 음악 디스크 6s linear infinite

---

## Assets

### Icons

**모두 인라인 SVG** (`icons.jsx`). 외부 아이콘 라이브러리 의존성 없음. 24×24 뷰박스, stroke 2px, `currentColor`.

프로덕션에서는 다음 옵션 권장:
- **React Native**: `react-native-svg` + 이 파일의 SVG 경로 재사용
- **Flutter**: `flutter_svg` 또는 커스텀 아이콘 폰트
- **iOS**: SF Symbols 매핑 or SVG → PDF asset
- **Android**: Vector Drawable

**아이콘 인벤토리** (48개): 하단 참조.

### Images / Video (플레이스홀더)

이 프로토타입은 **실제 영상/사진을 사용하지 않고 CSS 그라디언트로 대체**했습니다. 프로덕션 구현 시:

- **비디오**: HLS 스트리밍 (`.m3u8`) 또는 MP4 프로그레시브. 세로 9:16, H.264/H.265
- **썸네일**: 첫 프레임 자동 추출 (서버측), WebP 우선
- **아바타**: 원형 크롭 저장, 다양한 크기 (32/44/52/96) 제공
- 현재 아바타는 이모지 (`🔮`, `🌃` 등)로 대체 — 프로덕션은 이미지 URL

### Fonts

로컬 번들 또는 시스템 폰트 fallback 사용. Pretendard는 오픈소스 (SIL Open Font License).

---

## Files

핸드오프에 포함된 파일들 (모두 이 폴더 내):

### 프로토타입 진입점
- `DKBY REELS.html` — 메인 HTML, 10개 화면을 그리드로 시연

### 디자인 시스템
- `theme.jsx` — 컬러/타이포/그라디언트 토큰
- `icons.jsx` — 48개 SVG 아이콘 (인라인)
- `shared.jsx` — 공용 컴포넌트 (`DKBYLogo`, `Avatar`, `VerifiedBadge`, `FollowButton`, `fmt`, `GrainOverlay`)
- `data.jsx` — 페이크 콘텐츠 (크리에이터, 피드, 댓글, 알림, 트렌드, 라이브 방)

### 화면 컴포넌트
- `screen_feed.jsx` — 메인 피드
- `screen_explore.jsx` — 탐색/검색
- `screen_notifications.jsx` — 알림
- `screen_profile.jsx` — 프로필
- `screen_upload.jsx` — 촬영
- `screen_live.jsx` — 라이브
- `screen_onboarding.jsx` — 온보딩
- `screen_settings.jsx` — 설정

### 오버레이 & 네비게이션
- `overlays.jsx` — 댓글 시트, 공유 시트
- `tabbar.jsx` — 하단 탭바
- `app.jsx` — 화면 라우팅 + 오버레이 통합

### 프레임 (참조용, 프로덕션 미사용)
- `ios_frame.jsx` — 시연용 iOS 26 디바이스 프레임

---

## Icon Inventory

`icons.jsx`에 정의된 아이콘 (모두 24×24, stroke 2, `currentColor`):

**Navigation**: `IHome`, `IHomeFill`, `ISearch`, `IPlus`, `IBell`, `IUser`
**Actions**: `IHeart`, `IHeartFill`, `IComment`, `IShare`, `IBookmark`, `IBookmarkFill`, `IMore`, `IMoreV`
**Media**: `IMusic`, `ILive`, `IPlay`, `IPause`, `IVolume`, `IMute`
**Chrome**: `IChevronLeft`, `IChevronRight`, `IChevronDown`, `IX`, `ICheck`, `ISend`
**Camera**: `IFlash`, `ICamera`, `IFlip`, `ITimer`, `ISpeed`, `IEffects`, `IGrid`, `IFilm`
**K-brand**: `IFire`, `IStar`, `IGift`, `ICrown`, `IGlobe`, `ILock`, `ISparkle`, `IMoon`
**Utility**: `IEye`, `IDownload`, `ILink`, `IFlag`, `IChat`

---

## Implementation Priorities

1. **P0 (MVP)**: 피드 + 탭바 + 프로필 + 온보딩 + 좋아요/저장/댓글 기본
2. **P1**: 탐색/검색 + 알림 + 공유 + 업로드
3. **P2**: 라이브 스트림 + 도깨비별(가상 재화) 시스템 + 크리에이터 대시보드

---

## Notes for the Developer

- **다크 모드만 지원** — 라이트 모드는 이번 스코프 밖. 브랜드 정체성이 도깨비불(어둠 속 빛)이므로 다크가 기본.
- **한글 우선**, 영문은 fallback. 숫자는 항상 `Space Grotesk` (한글 폰트의 tabular figure 이슈 회피).
- **오프라인/저성능 대응**: 피드 영상은 저해상도 프리뷰 → 고해상도 스왑 전략 권장.
- **성능 크리티컬**: 피드 스크롤 60fps 유지 필수. 오프스크린 영상 언마운트, 인접 영상 3개만 프리로드.
- **접근성**: 피드 자동재생은 뮤트 기본, 모든 액션 버튼에 `aria-label`, VoiceOver/TalkBack 라벨.
- **컬러 접근성**: 골드(`#FFC93E`)는 다크 배경 위에서 WCAG AA 통과. 핑크는 큰 텍스트만 안전.

---

이 문서만으로 대화 맥락 없이 구현 가능해야 합니다. 추가 질문이나 명확화가 필요한 부분이 있으면 디자이너에게 문의하세요.
