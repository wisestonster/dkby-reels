# DKBY REELS

도깨비릴스 디자인 핸드오프를 실제 실행 가능한 React 애플리케이션으로 전환한 프로젝트입니다.

## 기술 구성

- React 19 + Vite
- Express 5 REST API
- SQLite (`better-sqlite3`)
- 로컬 영상 업로드 (`uploads/`)
- Node.js 기본 테스트 러너

## 시작하기

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev
```

- 웹: `http://127.0.0.1:3010`
- API: `http://127.0.0.1:8787`

프로덕션 빌드와 실행:

```bash
npm run build
npm start
```

빌드 후에는 Express 서버가 `dist/`의 React 앱도 함께 제공합니다.

## 데이터

첫 실행 시 `data/dkby.db`가 자동으로 생성되고 데모 사용자, 영상, 댓글, 알림, 관심사가 입력됩니다.
DB 경로는 환경변수로 변경할 수 있습니다.

```bash
DATABASE_PATH=./data/dkby.db
PORT=8787
```

업로드 영상은 `uploads/`에 저장되고, 메타데이터는 SQLite에 저장됩니다. 현재 최대 업로드 크기는 100MB입니다.

## 인증

- 이메일·비밀번호 회원가입 및 로그인
- 비밀번호는 Node.js `scrypt` 해시로만 저장
- HTTP-only, SameSite 세션 쿠키로 로그인 상태 유지
- 로그아웃 및 보호된 API 인증 검사
- Google, 카카오톡, Facebook, 네이버 로그인은 화면에 준비되어 있으나 현재 비활성화 상태
## 구현된 기능

- 세로 스크롤 피드와 영상 재생
- 좋아요 및 저장 상태 영속화
- 댓글 조회 및 작성
- 탐색, 해시태그, 영상 검색
- 알림 조회 및 모두 읽음
- 프로필 조회 및 편집
- 관심사 선택 및 저장
- 영상 파일 업로드와 게시물 생성
- 라이브 화면과 로컬 채팅 인터랙션
- 모바일/데스크톱 반응형 UI

## 테스트

```bash
npm test
```

API 테스트는 임시 SQLite DB를 사용하므로 실제 `data/dkby.db`를 변경하지 않습니다.

## 프로젝트 구조

```
├── index.html          Vite 진입점
├── src/                React 앱 (main.jsx → App.jsx, api.js, styles.css)
├── server/             Express API + SQLite 스키마·시드 + 테스트
├── design/             디자인 핸드오프 프로토타입 (빌드 대상 아님)
├── data/               SQLite 데이터베이스
│   └── backups/        수동 백업 스냅샷
├── uploads/            업로드된 영상 원본
└── dist/               `npm run build` 산출물
```

## 원본 디자인 자료

`design/` 폴더는 디자인 비교 및 핸드오프 참고 자료로 보존된 프로토타입입니다. 브라우저에서 `design/DKBY REELS.html`을 열면 10개 화면을 한 번에 볼 수 있으며, 세부 스펙은 `design/README.md`에 정리되어 있습니다. 이 파일들은 빌드에 포함되지 않고, 실제 애플리케이션 소스는 `src/`, 서버는 `server/`에 있습니다.
