import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import multer from 'multer';
import { db } from './db.js';

const app = express();
const port = Number(process.env.PORT || 8787);
const uploadDir = path.resolve('./uploads');
const sessionDays = Number(process.env.AUTH_SESSION_DAYS || 7);
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/[^\w.-]+/g, '-').slice(-80) || 'video.mp4'}`)
});
const upload = multer({ storage, limits: { fileSize: 100 * 1024 * 1024 }, fileFilter: (_req, file, cb) => cb(null, file.mimetype.startsWith('video/')) });

app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(uploadDir));

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');
const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  return `scrypt$${salt}$${crypto.scryptSync(password, salt, 64).toString('hex')}`;
};
const verifyPassword = (password, stored) => {
  const [, salt, digest] = String(stored || '').split('$');
  if (!salt || !digest) return false;
  const candidate = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(candidate, 'hex'), Buffer.from(digest, 'hex'));
};
const parseCookies = (header = '') => Object.fromEntries(header.split(';').map((item) => item.trim().split('=').map(decodeURIComponent)).filter(([key]) => key));
const publicUser = (user) => ({ id: user.id, email: user.email, handle: user.handle, display_name: user.display_name, avatar: user.avatar, bio: user.bio, verified: user.verified, followers: user.followers, following: user.following, likes_received: user.likes_received, is_admin: Boolean(user.is_admin), is_suspended: Boolean(user.is_suspended) });
const escapeLike = (value) => value.replace(/[^a-z0-9]/gi, '').toLowerCase().slice(0, 20) || 'dkby';

function createSession(res, userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + sessionDays * 86400_000).toISOString();
  db.prepare('DELETE FROM sessions WHERE expires_at <= CURRENT_TIMESTAMP').run();
  db.prepare('INSERT INTO sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)').run(userId, hashToken(token), expiresAt);
  res.cookie('dkby_session', token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: sessionDays * 86400_000 });
}

function readSession(req, _res, next) {
  const token = parseCookies(req.headers.cookie).dkby_session;
  if (!token) return next();
  const user = db.prepare(`SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > CURRENT_TIMESTAMP`).get(hashToken(token));
  if (user) req.user = publicUser(user);
  next();
}
function requireUser(req, res, next) {
  if (!req.user) return res.status(401).json({ error: '로그인이 필요합니다.' });
  next();
}
function requireAdmin(req, res, next) {
  if (!req.user?.is_admin) return res.status(403).json({ error: '관리자 권한이 필요합니다.' });
  next();
}

app.use(readSession);
app.get('/api/health', (_req, res) => res.json({ ok: true, database: 'sqlite' }));
app.get('/api/auth/me', (req, res) => req.user ? res.json({ user: req.user }) : res.status(401).json({ error: '로그인되어 있지 않습니다.' }));

app.post('/api/auth/register', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: '올바른 이메일 주소를 입력해 주세요.' });
  if (password.length < 8) return res.status(400).json({ error: '비밀번호는 8자 이상이어야 합니다.' });
  if (db.prepare('SELECT id FROM users WHERE email = ?').get(email)) return res.status(409).json({ error: '이미 가입된 이메일입니다.' });
  const stem = escapeLike(email.split('@')[0]);
  let handle = `@${stem}`;
  let suffix = 1;
  while (db.prepare('SELECT id FROM users WHERE handle = ?').get(handle)) handle = `@${stem}${suffix++}`;
  const displayName = String(req.body.display_name || email.split('@')[0]).trim().slice(0, 30) || '새 도깨비';
  const firstAdmin = db.prepare('SELECT COUNT(*) count FROM users WHERE is_admin = 1').get().count === 0 ? 1 : 0;
  const result = db.prepare(`INSERT INTO users (handle, display_name, avatar, bio, email, password_hash, is_admin) VALUES (?, ?, '✨', '도깨비릴스에 새로 합류했어요.', ?, ?, ?)`).run(handle, displayName, email, hashPassword(password), firstAdmin);
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
  createSession(res, user.id);
  res.status(201).json({ user: publicUser(user), created: true });
});

app.post('/api/auth/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !verifyPassword(password, user.password_hash)) return res.status(401).json({ error: '이메일 또는 비밀번호가 올바르지 않습니다.' });
  createSession(res, user.id);
  res.json({ user: publicUser(user), created: false });
});

app.post('/api/auth/logout', (req, res) => {
  const token = parseCookies(req.headers.cookie).dkby_session;
  if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(token));
  res.clearCookie('dkby_session', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' });
  res.status(204).end();
});

app.use('/api', (req, res, next) => {
  const publicRead = req.method === 'GET' && (
    ['/feed', '/explore', '/categories', '/dramas'].includes(req.path) || /^\/videos\/\d+\/comments$/.test(req.path)
  );
  if (publicRead) return next();
  return requireUser(req, res, next);
});

app.get('/api/feed', (req, res) => {
  const userId = req.user?.id ?? 0;
  const following = req.query.mode === 'following';
  const videos = db.prepare(`
    SELECT v.*, u.handle, u.display_name, u.avatar, u.verified,
      COALESCE((SELECT SUM(liked) FROM video_engagement e WHERE e.video_id = v.id), 0) + CAST(v.views * 0.11 AS INTEGER) likes,
      (SELECT COUNT(*) FROM comments c WHERE c.video_id = v.id) comments,
      COALESCE((SELECT SUM(saved) FROM video_engagement e WHERE e.video_id = v.id), 0) + CAST(v.views * 0.018 AS INTEGER) saves,
      COALESCE((SELECT liked FROM video_engagement e WHERE e.video_id = v.id AND e.user_id = ?), 0) liked,
      COALESCE((SELECT saved FROM video_engagement e WHERE e.video_id = v.id AND e.user_id = ?), 0) saved
    FROM videos v JOIN users u ON u.id = v.user_id
    WHERE v.visibility = 'public' AND (? = 0 OR EXISTS (SELECT 1 FROM follows f WHERE f.follower_id = ? AND f.following_id = v.user_id))
    ORDER BY v.created_at DESC
  `).all(userId, userId, following ? 1 : 0, userId);
  res.json(videos);
});

const toggleEngagement = (field) => (req, res) => {
  const videoId = Number(req.params.id);
  const video = db.prepare('SELECT id, user_id FROM videos WHERE id = ?').get(videoId);
  if (!video) return res.status(404).json({ error: '영상을 찾을 수 없습니다.' });
  const toggle = db.transaction(() => {
    db.prepare('INSERT OR IGNORE INTO video_engagement (user_id, video_id) VALUES (?, ?)').run(req.user.id, videoId);
    const before = db.prepare(`SELECT ${field} value FROM video_engagement WHERE user_id = ? AND video_id = ?`).get(req.user.id, videoId);
    const next = before.value ? 0 : 1;
    db.prepare(`UPDATE video_engagement SET ${field} = ? WHERE user_id = ? AND video_id = ?`).run(next, req.user.id, videoId);
    if (field === 'liked') db.prepare('UPDATE users SET likes_received = MAX(0, likes_received + ?) WHERE id = ?').run(next ? 1 : -1, video.user_id);
    return Boolean(next);
  });
  res.json({ [field]: toggle() });
};
app.post('/api/videos/:id/like', toggleEngagement('liked'));
app.post('/api/videos/:id/save', toggleEngagement('saved'));

app.get('/api/videos/:id/comments', (req, res) => res.json(db.prepare(`SELECT c.*, u.handle, u.display_name, u.avatar, u.verified FROM comments c JOIN users u ON u.id = c.user_id WHERE c.video_id = ? ORDER BY c.created_at DESC`).all(Number(req.params.id))));
app.post('/api/videos/:id/comments', (req, res) => {
  const body = String(req.body.body || '').trim();
  if (!body || body.length > 500) return res.status(400).json({ error: '댓글은 1~500자로 입력해 주세요.' });
  const result = db.prepare('INSERT INTO comments (video_id, user_id, body) VALUES (?, ?, ?)').run(Number(req.params.id), req.user.id, body);
  res.status(201).json(db.prepare(`SELECT c.*, u.handle, u.display_name, u.avatar, u.verified FROM comments c JOIN users u ON u.id = c.user_id WHERE c.id = ?`).get(result.lastInsertRowid));
});

app.post('/api/videos', upload.single('video'), (req, res) => {
  const caption = String(req.body.caption || '').trim();
  const categoryId = String(req.body.category_id || 'kpop');
  if (!caption) { if (req.file) fs.unlinkSync(req.file.path); return res.status(400).json({ error: '캡션을 입력해 주세요.' }); }
  if (!db.prepare('SELECT id FROM interests WHERE id = ?').get(categoryId)) return res.status(400).json({ error: '카테고리를 선택해 주세요.' });
  const backgrounds = ['linear-gradient(160deg,#43152c,#c34532 45%,#130713)', 'linear-gradient(150deg,#15104b,#6938d1 48%,#e13c98)', 'linear-gradient(160deg,#082e3d,#176b72 48%,#09131d)'];
  const result = db.prepare('INSERT INTO videos (user_id, caption, sound, media_url, background, category_id, visibility, allow_comments) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(req.user.id, caption, String(req.body.sound || '오리지널 사운드'), req.file ? `/uploads/${req.file.filename}` : null, backgrounds[Math.floor(Math.random() * backgrounds.length)], categoryId, req.body.visibility === 'private' ? 'private' : 'public', req.body.allow_comments === 'false' ? 0 : 1);
  res.status(201).json({ id: Number(result.lastInsertRowid), media_url: req.file ? `/uploads/${req.file.filename}` : null });
});

app.get('/api/explore', (req, res) => {
  const category = String(req.query.category || '실시간');
  const query = String(req.query.q || '').trim();
  const trending = db.prepare(`
    SELECT c.slug, c.tag, c.title, c.description, c.direction,
      c.base_posts + COUNT(v.id) AS posts
    FROM challenges c
    LEFT JOIN videos v ON v.visibility = 'public' AND v.caption LIKE '%' || c.tag || '%'
    WHERE c.active = 1
    GROUP BY c.id
    ORDER BY posts DESC, c.id
    LIMIT 10
  `).all();
  const filters = ["v.visibility = 'public'"];
  const values = [];
  if (category !== '실시간') { filters.push('i.label = ?'); values.push(category); }
  if (query) { filters.push('(v.caption LIKE ? OR u.handle LIKE ? OR i.label LIKE ?)'); values.push(`%${query}%`, `%${query}%`, `%${query}%`); }
  const videos = db.prepare(`SELECT v.id, v.caption, v.background, v.media_url, v.views, v.category_id, u.avatar, i.label category_label FROM videos v JOIN users u ON u.id = v.user_id LEFT JOIN interests i ON i.id = v.category_id WHERE ${filters.join(' AND ')} ORDER BY v.views DESC LIMIT 36`).all(...values);
  const categories = db.prepare('SELECT id, label, emoji, color FROM interests ORDER BY rowid').all();
  res.json({ trending, videos, categories });
});

app.get('/api/dramas', (_req, res) => {
  const dramas = db.prepare('SELECT * FROM dramas ORDER BY featured DESC, rating DESC, id').all();
  const categories = [...new Set(dramas.map((drama) => drama.category))];
  res.json({ featured: dramas.find((drama) => drama.featured) || null, categories, dramas });
});
app.get('/api/notifications', (req, res) => {
  const unreadOnly = req.query.filter === 'unread';
  res.json(db.prepare(`SELECT n.*, u.handle actor_handle, u.display_name actor_name, u.avatar actor_avatar FROM notifications n JOIN users u ON u.id = n.actor_id WHERE n.user_id = ? ${unreadOnly ? 'AND n.unread = 1' : ''} ORDER BY n.created_at DESC`).all(req.user.id));
});
app.patch('/api/notifications/read-all', (req, res) => res.json({ updated: db.prepare('UPDATE notifications SET unread = 0 WHERE user_id = ?').run(req.user.id).changes }));

app.get('/api/profile', (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  const videos = db.prepare('SELECT v.*, (SELECT COUNT(*) FROM video_engagement e WHERE e.video_id = v.id AND e.liked = 1) likes FROM videos v WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
  res.json({ ...publicUser(user), videos });
});
app.patch('/api/profile', (req, res) => {
  const displayName = String(req.body.display_name || '').trim();
  const bio = String(req.body.bio || '').trim();
  if (!displayName) return res.status(400).json({ error: '이름을 입력해 주세요.' });
  db.prepare('UPDATE users SET display_name = ?, bio = ? WHERE id = ?').run(displayName.slice(0, 30), bio.slice(0, 160), req.user.id);
  res.json(publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id)));
});

app.get('/api/interests', (req, res) => res.json(db.prepare('SELECT i.*, CASE WHEN ui.user_id IS NULL THEN 0 ELSE 1 END selected FROM interests i LEFT JOIN user_interests ui ON ui.interest_id = i.id AND ui.user_id = ? ORDER BY i.rowid').all(req.user.id)));
app.put('/api/interests', (req, res) => {
  const ids = Array.isArray(req.body.ids) ? [...new Set(req.body.ids.map(String))] : [];
  if (ids.length < 3) return res.status(400).json({ error: '관심사를 3개 이상 선택해 주세요.' });
  const valid = db.prepare(`SELECT id FROM interests WHERE id IN (${ids.map(() => '?').join(',')})`).all(...ids);
  const save = db.transaction(() => { db.prepare('DELETE FROM user_interests WHERE user_id = ?').run(req.user.id); const insert = db.prepare('INSERT INTO user_interests (user_id, interest_id) VALUES (?, ?)'); valid.forEach(({ id }) => insert.run(req.user.id, id)); });
  save(); res.json({ ids: valid.map(({ id }) => id) });
});

app.get('/api/categories', (_req, res) => res.json(db.prepare('SELECT id, label, emoji, color FROM interests ORDER BY rowid').all()));
app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const count = (sql) => db.prepare(sql).get().count;
  res.json({
    totals: { users: count('SELECT COUNT(*) count FROM users'), videos: count('SELECT COUNT(*) count FROM videos'), comments: count('SELECT COUNT(*) count FROM comments'), hidden: count("SELECT COUNT(*) count FROM videos WHERE visibility = 'private'") },
    categories: db.prepare('SELECT i.id, i.label, i.emoji, COUNT(v.id) count FROM interests i LEFT JOIN videos v ON v.category_id = i.id GROUP BY i.id ORDER BY count DESC').all(),
    users: db.prepare('SELECT id, email, handle, display_name, avatar, is_admin, is_suspended FROM users ORDER BY id DESC LIMIT 20').all(),
    videos: db.prepare('SELECT v.id, v.caption, v.visibility, v.created_at, u.handle FROM videos v JOIN users u ON u.id = v.user_id ORDER BY v.created_at DESC LIMIT 20').all()
  });
});
app.patch('/api/admin/videos/:id', requireAdmin, (req, res) => {
  const visibility = req.body.visibility === 'private' ? 'private' : 'public';
  db.prepare('UPDATE videos SET visibility = ? WHERE id = ?').run(visibility, Number(req.params.id));
  res.json({ visibility });
});
app.patch('/api/admin/users/:id', requireAdmin, (req, res) => {
  const suspended = Number(Boolean(req.body.is_suspended));
  db.prepare('UPDATE users SET is_suspended = ? WHERE id = ?').run(suspended, Number(req.params.id));
  res.json({ is_suspended: Boolean(suspended) });
});

app.post('/api/users/:id/follow', (req, res) => {
  const followingId = Number(req.params.id);
  if (!followingId || followingId === req.user.id || !db.prepare('SELECT id FROM users WHERE id = ?').get(followingId)) return res.status(400).json({ error: '팔로우할 수 없는 사용자입니다.' });
  const follow = db.transaction(() => {
    const existing = db.prepare('SELECT 1 FROM follows WHERE follower_id = ? AND following_id = ?').get(req.user.id, followingId);
    if (existing) {
      db.prepare('DELETE FROM follows WHERE follower_id = ? AND following_id = ?').run(req.user.id, followingId);
      db.prepare('UPDATE users SET followers = MAX(0, followers - 1) WHERE id = ?').run(followingId);
      db.prepare('UPDATE users SET following = MAX(0, following - 1) WHERE id = ?').run(req.user.id);
      return false;
    }
    db.prepare('INSERT INTO follows (follower_id, following_id) VALUES (?, ?)').run(req.user.id, followingId);
    db.prepare('UPDATE users SET followers = followers + 1 WHERE id = ?').run(followingId);
    db.prepare('UPDATE users SET following = following + 1 WHERE id = ?').run(req.user.id);
    return true;
  });
  res.json({ following: follow() });
});
app.get('/api/profile/videos', (req, res) => {
  const tab = String(req.query.tab || 'videos');
  let videos;
  if (tab === 'saved') videos = db.prepare(`SELECT v.*, (SELECT COUNT(*) FROM video_engagement e WHERE e.video_id = v.id AND e.liked = 1) likes FROM video_engagement mine JOIN videos v ON v.id = mine.video_id WHERE mine.user_id = ? AND mine.saved = 1 ORDER BY v.created_at DESC`).all(req.user.id);
  else if (tab === 'liked') videos = db.prepare(`SELECT v.*, (SELECT COUNT(*) FROM video_engagement e WHERE e.video_id = v.id AND e.liked = 1) likes FROM video_engagement mine JOIN videos v ON v.id = mine.video_id WHERE mine.user_id = ? AND mine.liked = 1 ORDER BY v.created_at DESC`).all(req.user.id);
  else videos = db.prepare('SELECT v.*, (SELECT COUNT(*) FROM video_engagement e WHERE e.video_id = v.id AND e.liked = 1) likes FROM videos v WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
  res.json(videos);
});

app.get('/api/settings', (req, res) => {
  db.prepare('INSERT OR IGNORE INTO user_settings (user_id) VALUES (?)').run(req.user.id);
  res.json(db.prepare('SELECT * FROM user_settings WHERE user_id = ?').get(req.user.id));
});
app.patch('/api/settings', (req, res) => {
  db.prepare('INSERT OR IGNORE INTO user_settings (user_id) VALUES (?)').run(req.user.id);
  const current = db.prepare('SELECT * FROM user_settings WHERE user_id = ?').get(req.user.id);
  const next = { push_notifications: req.body.push_notifications ?? current.push_notifications, dark_mode: req.body.dark_mode ?? current.dark_mode, language: req.body.language ?? current.language };
  db.prepare('UPDATE user_settings SET push_notifications = ?, dark_mode = ?, language = ? WHERE user_id = ?').run(Number(Boolean(next.push_notifications)), Number(Boolean(next.dark_mode)), String(next.language).slice(0, 30), req.user.id);
  res.json(db.prepare('SELECT * FROM user_settings WHERE user_id = ?').get(req.user.id));
});
if (fs.existsSync(path.resolve('./dist'))) { app.use(express.static(path.resolve('./dist'))); app.get(/.*/, (_req, res) => res.sendFile(path.resolve('./dist/index.html'))); }
app.use((error, _req, res, _next) => { console.error(error); if (error instanceof multer.MulterError) return res.status(400).json({ error: error.code === 'LIMIT_FILE_SIZE' ? '영상은 100MB 이하여야 합니다.' : error.message }); res.status(500).json({ error: '서버에서 문제가 발생했습니다.' }); });
// 기본은 루프백만 열고, 외부(LAN·도메인)에서 접속하려면 HOST=0.0.0.0으로 띄운다.
const host = process.env.HOST || '127.0.0.1';
if (process.env.NODE_ENV !== 'test') app.listen(port, host, () => console.log(`DKBY API running at http://${host}:${port}`));
export { app };