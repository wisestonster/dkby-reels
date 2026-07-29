import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

const databasePath = path.resolve(process.env.DATABASE_PATH || './data/dkby.db');
fs.mkdirSync(path.dirname(databasePath), { recursive: true });

export const db = new Database(databasePath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    handle TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL,
    avatar TEXT NOT NULL,
    bio TEXT NOT NULL DEFAULT '',
    verified INTEGER NOT NULL DEFAULT 0,
    followers INTEGER NOT NULL DEFAULT 0,
    following INTEGER NOT NULL DEFAULT 0,
    likes_received INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS videos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id),
    caption TEXT NOT NULL,
    sound TEXT NOT NULL DEFAULT '오리지널 사운드',
    media_url TEXT,
    background TEXT NOT NULL,
    views INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS video_engagement (
    user_id INTEGER NOT NULL REFERENCES users(id),
    video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    liked INTEGER NOT NULL DEFAULT 0,
    saved INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, video_id)
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id),
    body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 500),
    likes INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id),
    actor_id INTEGER NOT NULL REFERENCES users(id),
    type TEXT NOT NULL,
    message TEXT NOT NULL,
    video_id INTEGER REFERENCES videos(id) ON DELETE SET NULL,
    unread INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS interests (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    emoji TEXT NOT NULL,
    color TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS user_interests (
    user_id INTEGER NOT NULL REFERENCES users(id),
    interest_id TEXT NOT NULL REFERENCES interests(id),
    PRIMARY KEY (user_id, interest_id)
  );

  CREATE TABLE IF NOT EXISTS app_meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS challenges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    tag TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    base_posts INTEGER NOT NULL DEFAULT 0,
    direction TEXT NOT NULL DEFAULT 'UP',
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS dramas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    synopsis TEXT NOT NULL,
    category TEXT NOT NULL,
    poster_gradient TEXT NOT NULL,
    episodes INTEGER NOT NULL DEFAULT 1,
    featured INTEGER NOT NULL DEFAULT 0,
    rating REAL NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS follows (
    follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (follower_id, following_id),
    CHECK(follower_id <> following_id)
  );

  CREATE TABLE IF NOT EXISTS user_settings (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    push_notifications INTEGER NOT NULL DEFAULT 1,
    dark_mode INTEGER NOT NULL DEFAULT 1,
    language TEXT NOT NULL DEFAULT '한국어'
  );
  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );  CREATE TABLE IF NOT EXISTS auth_identities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider TEXT NOT NULL,
    provider_subject TEXT NOT NULL,
    provider_email TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(provider, provider_subject)
  );

  CREATE INDEX IF NOT EXISTS idx_comments_video ON comments(video_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, unread, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash);
`);

// 기존 디자인 데모 DB도 안전하게 인증 스키마로 확장한다.
const userColumns = new Set(db.prepare('PRAGMA table_info(users)').all().map((column) => column.name));
if (!userColumns.has('email')) db.exec('ALTER TABLE users ADD COLUMN email TEXT');
if (!userColumns.has('password_hash')) db.exec('ALTER TABLE users ADD COLUMN password_hash TEXT');
if (!userColumns.has('is_admin')) db.exec('ALTER TABLE users ADD COLUMN is_admin INTEGER NOT NULL DEFAULT 0');
if (!userColumns.has('is_suspended')) db.exec('ALTER TABLE users ADD COLUMN is_suspended INTEGER NOT NULL DEFAULT 0');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(email) WHERE email IS NOT NULL');
if (db.prepare('SELECT COUNT(*) count FROM users WHERE is_admin = 1').get().count === 0) {
  db.prepare('UPDATE users SET is_admin = 1 WHERE id = (SELECT id FROM users WHERE email IS NOT NULL ORDER BY id LIMIT 1)').run();
}
const videoColumns = new Set(db.prepare('PRAGMA table_info(videos)').all().map((column) => column.name));
if (!videoColumns.has('category_id')) db.exec('ALTER TABLE videos ADD COLUMN category_id TEXT REFERENCES interests(id)');
if (!videoColumns.has('visibility')) db.exec("ALTER TABLE videos ADD COLUMN visibility TEXT NOT NULL DEFAULT 'public'");
if (!videoColumns.has('allow_comments')) db.exec('ALTER TABLE videos ADD COLUMN allow_comments INTEGER NOT NULL DEFAULT 1');

const addChallenge = db.prepare(`
  INSERT OR IGNORE INTO challenges (slug, tag, title, description, base_posts, direction)
  VALUES (?, ?, ?, ?, ?, ?)
`);
[
  ['dokkaebi-challenge', '도깨비챌린지', '도깨비 챌린지', '나만의 신비로운 순간을 15초 영상으로 공유해 보세요.', 28400, 'UP'],
  ['seoul-night-market', '서울야시장', '서울 야시장', '오늘 밤 발견한 서울의 맛과 분위기를 담아 보세요.', 17200, 'UP'],
  ['kpop-dance', 'KPOP댄스', 'K-POP 댄스', '좋아하는 K-POP 안무에 도전해 보세요.', 15600, 'NEW'],
  ['hanok-stay', '한옥스테이', '한옥 스테이', '한옥에서 만난 특별한 하루를 기록해 보세요.', 9300, 'UP']
].forEach((row) => addChallenge.run(...row));

const addDrama = db.prepare(`INSERT OR IGNORE INTO dramas (slug, title, synopsis, category, poster_gradient, episodes, featured, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
[
  ['midnight-contract', '자정의 계약', '차가운 재벌 후계자와 시작된 비밀 계약 로맨스', '로맨스', 'linear-gradient(155deg,#160b35,#873b9e 52%,#f47b9f)', 72, 1, 9.6],
  ['revenge-bloom', '복수의 꽃', '모든 것을 빼앗긴 그녀가 다시 피어나는 순간', '복수', 'linear-gradient(155deg,#250c18,#9c193e 55%,#f4a261)', 68, 0, 9.3],
  ['ceo-next-door', '옆집 CEO', '평범한 인턴과 완벽주의 CEO의 아슬아슬한 동거', '로맨스', 'linear-gradient(155deg,#062c4d,#1f6fa5 52%,#f8c967)', 60, 0, 9.1],
  ['hidden-heir', '숨겨진 상속자', '가짜 신분으로 돌아온 상속자의 진짜 게임', '미스터리', 'linear-gradient(155deg,#141414,#3e4659 56%,#ad8d5d)', 80, 0, 9.4],
  ['campus-secret', '캠퍼스 비밀노트', '첫사랑과 비밀 사이, 설레는 청춘의 기록', '청춘', 'linear-gradient(155deg,#183d67,#4d82b8 54%,#ffb8ca)', 54, 0, 8.9],
  ['fake-marriage', '가짜 결혼의 조건', '서류 한 장으로 시작된 두 사람의 진심', '로맨스', 'linear-gradient(155deg,#4a1225,#ba416c 53%,#ffd166)', 76, 0, 9.2],
  ['shadow-witness', '그림자 목격자', '사라진 기억 속 단 하나의 목격자를 찾아서', '스릴러', 'linear-gradient(155deg,#071421,#1e455e 55%,#57c4d4)', 64, 0, 9.0],
  ['queen-maker', '퀸 메이커', '평범한 비서가 재벌가의 판을 뒤집는다', '복수', 'linear-gradient(155deg,#36100e,#9c3329 55%,#f0bb57)', 70, 0, 9.5]
].forEach((row) => addDrama.run(...row));

const seed = db.transaction(() => {
  if (db.prepare("SELECT 1 FROM app_meta WHERE key = 'initial_seed_complete'").get()) return;
  const addUser = db.prepare(`
    INSERT OR IGNORE INTO users
      (id, handle, display_name, avatar, bio, verified, followers, following, likes_received)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  [
    [1, '@dkby_jerry', '제리', '🧑🏻‍💻', '도깨비불처럼 반짝이는 K-콘텐츠 ✨\\n서울에서 만드는 짧고 재미있는 이야기', 1, 128400, 382, 2800000],
    [2, '@seoulbites', '서울바이츠', '🍜', '서울 곳곳의 진짜 맛을 찾습니다.', 1, 892000, 120, 6400000],
    [3, '@dance.mirae', '미래', '💃', 'K-POP dancer · Seoul', 1, 423000, 95, 3100000],
    [4, '@hanok.day', '한옥의 하루', '🏯', '오늘의 한국, 오래된 아름다움', 0, 91000, 212, 780000],
    [5, '@minji.zip', '민지', '🦊', '일상 수집가', 0, 24600, 540, 118000]
  ].forEach((row) => addUser.run(...row));

  const videoCount = db.prepare('SELECT COUNT(*) count FROM videos').get().count;
  if (!videoCount) {
    const addVideo = db.prepare(`
      INSERT INTO videos (user_id, caption, sound, background, views, created_at)
      VALUES (?, ?, ?, ?, ?, datetime('now', ?))
    `);
    [
      [2, '서울에서 꼭 먹어봐야 할 야시장 떡볶이 🌶️ #서울맛집 #먹방', '서울의 밤 · seoulbites', 'linear-gradient(160deg,#43152c 0%,#c34532 42%,#130713 100%)', 1820000, '-2 hours'],
      [3, '신곡 포인트 안무 15초 만에 배우기 ✨ #KPOP #댄스챌린지', '도깨비 Dance Challenge', 'linear-gradient(150deg,#15104b 0%,#6938d1 48%,#e13c98 100%)', 954000, '-5 hours'],
      [4, '비 오는 날 한옥 처마 아래에서 듣는 소리 #한국여행 #힐링', '빗소리와 가야금', 'linear-gradient(160deg,#082e3d 0%,#176b72 48%,#09131d 100%)', 641000, '-1 day'],
      [5, '퇴근 후 한강에서 만난 완벽한 노을 🌇 #서울일상', '오늘도 서울', 'linear-gradient(160deg,#25123e 0%,#bd416c 45%,#f2a442 100%)', 328000, '-2 days']
    ].forEach((row) => addVideo.run(...row));
  }

  const commentCount = db.prepare('SELECT COUNT(*) count FROM comments').get().count;
  const seedVideos = db.prepare('SELECT id FROM videos ORDER BY id LIMIT 2').all();
  if (!commentCount && seedVideos.length === 2) {
    const addComment = db.prepare('INSERT INTO comments (video_id, user_id, body, likes, created_at) VALUES (?, ?, ?, ?, datetime(\'now\', ?))');
    [
      [seedVideos[0].id, 3, '첫 영상이 정말 좋아요!', 284, '-80 minutes'],
      [seedVideos[0].id, 4, '영상 분위기가 멋져요.', 112, '-45 minutes'],
      [seedVideos[0].id, 5, '다음 콘텐츠도 기대할게요.', 76, '-20 minutes'],
      [seedVideos[1].id, 2, '안무 설명이 정말 깔끔해요.', 195, '-2 hours']
    ].forEach((row) => addComment.run(...row));
  }
  const interests = [
    ['kpop', 'K-POP', '🎤', '#ff3ea5'], ['kdrama', 'K-드라마', '🎬', '#b83eff'],
    ['mukbang', '먹방', '🍜', '#ff7a3e'], ['beauty', '뷰티', '💄', '#f84c91'],
    ['travel', '여행', '✈️', '#3e7bff'], ['traditional', '전통문화', '🏯', '#ffc93e'],
    ['dance', '댄스', '💃', '#b83eff'], ['gaming', '게임', '🎮', '#00b8d9'],
    ['pets', '반려동물', '🐾', '#3eff9a'], ['fashion', '패션', '🧥', '#ff3ea5'],
    ['sports', '스포츠', '⚽', '#3e7bff'], ['comedy', '코미디', '😂', '#ffc93e']
  ];
  const addInterest = db.prepare('INSERT OR IGNORE INTO interests (id, label, emoji, color) VALUES (?, ?, ?, ?)');
  interests.forEach((row) => addInterest.run(...row));

  const categoryVideos = [
    ['kpop', 3, '오늘의 K-POP 신곡 10초 하이라이트 🎤 #KPOP #신곡', 'NEON STAGE', 'linear-gradient(150deg,#1b0d45,#b83eff 55%,#ff3ea5)', 782000],
    ['kdrama', 4, '드라마 속 그 장면, 서울에서 직접 찾아봤어요 🎬 #K드라마', 'OST Piano', 'linear-gradient(160deg,#30224b,#9a5f9a 48%,#f1a655)', 614000],
    ['mukbang', 2, '바삭한 시장 튀김 ASMR 한 입 🥢 #먹방', '시장 소리 ASMR', 'linear-gradient(150deg,#4b1b12,#d8672e 55%,#ffc93e)', 542000],
    ['beauty', 5, '여름에도 무너지지 않는 글로우 베이스 💄 #뷰티', 'Glow up', 'linear-gradient(150deg,#4d193e,#ed77b9 50%,#f6c5d8)', 421000],
    ['travel', 4, '24시간 안에 즐기는 부산 바다 여행 ✈️ #여행', 'Ocean Drive', 'linear-gradient(150deg,#063b59,#00a6c7 55%,#90e7f2)', 675000],
    ['traditional', 4, '한옥 마당에서 만난 가장 고요한 아침 🏯 #전통문화', '가야금 산책', 'linear-gradient(150deg,#18382d,#527557 52%,#d9b575)', 367000],
    ['dance', 3, '이번 주말 같이 추자! 포인트 안무 💃 #댄스', 'DKBY Dance', 'linear-gradient(150deg,#201240,#6042d6 50%,#ff5baf)', 935000],
    ['gaming', 5, '친구랑 하면 더 재밌는 협동 게임 3개 🎮 #게임', 'Level Up', 'linear-gradient(150deg,#0d2545,#157ea2 55%,#00e5ff)', 488000],
    ['pets', 5, '강아지가 산책 전 꼭 하는 귀여운 루틴 🐾 #반려동물', 'Puppy Steps', 'linear-gradient(150deg,#42311d,#b98742 55%,#f5dd91)', 723000],
    ['fashion', 5, '비 오는 날에도 예쁜 출근 룩 3가지 🧥 #패션', 'Closet Mood', 'linear-gradient(150deg,#291c3e,#76568b 55%,#d4b4e8)', 394000],
    ['sports', 3, '퇴근 후 15분 홈트 루틴 ⚽ #스포츠', 'Energy Run', 'linear-gradient(150deg,#123d36,#1a9b72 55%,#8fe4a9)', 556000],
    ['comedy', 2, '한국인이라면 공감할 퇴근 5분 전 😂 #코미디', 'Laugh Track', 'linear-gradient(150deg,#4c2714,#d9781d 55%,#ffc93e)', 840000]
  ];
  const addCategoryVideo = db.prepare(`INSERT INTO videos (user_id, caption, sound, background, views, category_id, created_at) VALUES (?, ?, ?, ?, ?, ?, datetime('now', ?))`);
  categoryVideos.forEach(([categoryId, userId, caption, sound, background, views], index) => {
    if (!db.prepare('SELECT id FROM videos WHERE category_id = ? LIMIT 1').get(categoryId)) {
      addCategoryVideo.run(userId, caption, sound, background, views, categoryId, `-${index + 3} hours`);
    }
  });

  const selectedCount = db.prepare('SELECT COUNT(*) count FROM user_interests WHERE user_id = 1').get().count;
  if (!selectedCount) {
    const selectInterest = db.prepare('INSERT INTO user_interests (user_id, interest_id) VALUES (1, ?)');
    ['kpop', 'mukbang', 'kdrama'].forEach((id) => selectInterest.run(id));
  }

  const notificationCount = db.prepare('SELECT COUNT(*) count FROM notifications').get().count;
  if (!notificationCount) {
    const addNotification = db.prepare(`
      INSERT INTO notifications (user_id, actor_id, type, message, video_id, unread, created_at)
      VALUES (1, ?, ?, ?, ?, ?, datetime('now', ?))
    `);
    [
      [3, 'like', '회원님의 영상을 좋아합니다.', 1, 1, '-8 minutes'],
      [2, 'follow', '회원님을 팔로우하기 시작했습니다.', null, 1, '-32 minutes'],
      [5, 'comment', '댓글을 남겼습니다: “분위기 최고예요!”', 2, 1, '-1 hour'],
      [4, 'mention', '댓글에서 회원님을 언급했습니다.', 3, 0, '-1 day']
    ].forEach((row) => addNotification.run(...row));
  }
  db.prepare("INSERT OR IGNORE INTO app_meta (key, value) VALUES ('initial_seed_complete', '1')").run();
});

seed();

export function closeDatabase() {
  db.close();
}
