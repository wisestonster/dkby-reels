# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트

DKBY REELS(도깨비릴스) — K-콘텐츠 특화 숏폼 소셜 앱. 디자인 핸드오프 프로토타입을 실제 동작하는 React + Express + SQLite 앱으로 구현한 프로젝트. UI 문구와 주석은 모두 한국어이며, 새 코드도 한국어를 유지한다.

## 명령어

```bash
npm run dev        # API(8787) + Vite(3010) 동시 실행, 둘 다 --watch/HMR
npm run dev:api    # 서버만
npm run dev:web    # 프론트만
npm run build      # vite build → dist/
npm start          # 프로덕션: Express가 API + dist/ 정적 파일 동시 서빙
npm test           # node --test server/*.test.js
```

단일 테스트 실행:

```bash
node --test --test-name-pattern="protected routes" server/api.test.js
```

린터/포매터/타입체커는 설정되어 있지 않다. Node.js 20 이상 필요.

## 아키텍처

세 개의 레이어로 구성되며, 각각 사실상 단일 파일이다.

**`server/db.js`** — better-sqlite3 연결 + 스키마 + 시드를 모듈 로드 시점에 전부 실행한다. `import` 하는 것만으로 DB 파일이 생성·마이그레이션·시딩된다. 별도의 마이그레이션 도구가 없으므로 스키마 변경은 두 곳에 해야 한다.
1. `CREATE TABLE IF NOT EXISTS` 블록 (새 DB용)
2. 그 아래 `PRAGMA table_info` 기반 `ALTER TABLE` 가드 (기존 DB용) — `users.email`, `videos.category_id` 등이 이 방식으로 추가되었다.

시드는 `app_meta.initial_seed_complete` 플래그로 1회만 돌지만, challenges/dramas/카테고리 영상은 `INSERT OR IGNORE` 또는 존재 확인 후 삽입이라 매 부팅마다 보충된다. 테스트가 `interests` 12개와 카테고리별 샘플 영상 1개 이상을 단언하므로, 카테고리를 추가하면 `categoryVideos` 샘플도 함께 추가해야 한다.

**`server/index.js`** — 단일 파일 Express 5 앱. 순서가 동작을 결정한다.
- `readSession`이 모든 요청에서 `dkby_session` 쿠키 → `sessions.token_hash`(sha256) 조회 → `req.user` 주입
- 그 뒤 `app.use('/api', ...)` 게이트가 **화이트리스트 방식**으로 인증을 강제한다. GET `/feed`, `/explore`, `/categories`, `/dramas`, `/videos/:id/comments`만 비로그인 허용이고 나머지 `/api/*`는 전부 401. 새 공개 엔드포인트를 만들면 이 목록에 추가해야 한다.
- 관리자 라우트는 추가로 `requireAdmin`. 관리자 권한은 **최초 가입 계정에 자동 부여**된다(`is_admin`).
- 비밀번호는 `scrypt$salt$digest` 포맷으로 직접 해싱, 세션 쿠키는 HTTP-only/SameSite=lax
- 업로드는 multer 디스크 저장(`uploads/`, 100MB, video/* 만), DB에는 `/uploads/<filename>` 경로만 저장
- 파일 끝에서 `dist/`가 존재하면 정적 서빙 + SPA fallback(`app.get(/.*/)`). 개발 중에는 Vite 프록시가 `/api`와 `/uploads`를 8787로 넘긴다.
- `NODE_ENV=test`면 `listen()` 하지 않고 `app`만 export — 테스트가 임의 포트로 직접 띄운다.

**`src/App.jsx`** — 762줄 단일 파일에 모든 화면 컴포넌트가 들어 있다. 라우터 없이 `screen` state + `screenHistory` 배열로 네비게이션하고, 하단의 `content` 객체가 화면 id → 엘리먼트 매핑이다. 화면을 추가하려면 그 객체와 (탭에 노출할 경우) 파일 상단 `tabs` 배열을 함께 수정한다.
- `/admin` 경로만 예외적으로 `window.location.pathname`을 보고 `AdminPortal`을 렌더한다(SPA 라우팅 아님, `window.location.assign`으로 이동).
- 인증은 강제되지 않는다. 비로그인 상태로 피드를 보다가 좋아요·댓글·업로드 등을 시도하면 `requireAuth()`가 `AuthScreen`을 띄우는 지연 로그인 방식이다.
- 좋아요/저장은 낙관적 업데이트 후 실패 시 롤백(`FeedScreen.toggle`).
- 모든 API 호출은 `src/api.js`의 얇은 래퍼를 거친다. `credentials: 'include'` 필수이고, FormData면 Content-Type을 자동으로 뺀다. 에러는 서버의 `{ error }` 문자열을 그대로 throw 하므로 화면에서는 `toast(error.message)`로 표시한다.

**`src/styles.css`** — CSS 변수 기반 디자인 토큰(`--pink`, `--gold`, `--brand` 그라디언트 등). 다크 모드 전용이며 라이트 모드는 스코프 밖. 앱 셸은 `min(100%, 540px)` 폭으로 모바일 형태를 유지한다.

## 디렉터리 구조

```
index.html   src/   server/   design/   data/   uploads/   dist/
```

`src/`(React)와 `server/`(Express)만 실행 코드다. 그 외는 각각 디자인 참고 자료, 로컬 데이터, 업로드 미디어, 빌드 산출물이다.

## 디자인 레퍼런스

`design/`은 **빌드에 포함되지 않는 디자인 프로토타입**이다(`screen_feed.jsx`, `theme.jsx`, `icons.jsx` 등 + `DKBY REELS.html`). Babel standalone으로 브라우저에서 직접 도는 UMD 방식이라 `src/`의 모듈 시스템과 무관하며, Vite 진입점은 `index.html` → `src/main.jsx` 뿐이다. 이 파일들은 수정하지 말고, UI 스펙(컬러 토큰, 간격, 인터랙션 명세)이 필요할 때 `design/README.md`를 참조한다. 실제 앱은 프로토타입의 인라인 SVG 대신 `lucide-react`를 쓴다.

## 알아둘 점

- `NotificationsScreen`은 `content` 맵과 `tabs` 배열 어디에도 연결되어 있지 않아 현재 렌더되지 않는다. 내부에 `ProfileScreen`에서 복사된 `videoTab` 참조 버그(`src/App.jsx:393`)가 남아 있으므로, 알림 화면을 살릴 때 그 줄을 먼저 제거해야 한다.
- 테스트는 `os.tmpdir()`에 임시 DB를 만들고 `DATABASE_PATH`를 덮어쓴 뒤 `server/index.js`를 동적 import 한다. 쿠키를 모듈 스코프 변수에 담아 순차 공유하므로 테스트 간 실행 순서에 의존한다.
- `data/`(백업 포함)와 `uploads/*`는 gitignore 대상이며, 미디어 파일은 `.gitattributes`에서 Git LFS로 처리된다. `data/backups/`의 `.before-*.db`는 수동 스냅샷이라 앱이 참조하지 않는다.
- `better-sqlite3`와 `rollup`은 네이티브 바이너리를 쓰므로 `node_modules/`가 OS에 종속된다. 현재는 Linux(x64)용으로 설치되어 있다. 같은 폴더를 다른 OS에서 열면 `invalid ELF header` 같은 오류가 나는데, 그때는 그 OS에서 `npm ci`로 다시 설치한다.
- 의존성 재설치는 `npm install`보다 **`npm ci`**를 쓴다. 이 환경의 npm은 9.2.0이라 최신 npm이 기록한 `libc` 필드를 인식하지 못해, `npm install`을 돌리면 `package-lock.json`에서 해당 메타데이터 39줄이 조용히 삭제된다.
- 환경변수: `PORT`, `HOST`, `DATABASE_PATH`, `AUTH_SESSION_DAYS` (`.env.example` 참조, 서버가 `.env`를 자동 로드하지는 않는다). `HOST`는 기본값이 `127.0.0.1`이라 외부에서 접속하려면 `0.0.0.0`을 넘겨야 한다 — Vite 개발 서버는 `host: true`로 이미 모든 인터페이스에 열려 있어 이 차이가 프로덕션 전환 시 드러난다.
