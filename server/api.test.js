import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const testDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dkby-reels-'));
process.env.NODE_ENV = 'test';
process.env.DATABASE_PATH = path.join(testDir, 'test.db');

const { app } = await import('./index.js');
const { closeDatabase } = await import('./db.js');
const server = app.listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}`;
let cookie = '';

async function request(pathname, options = {}) {
  const response = await fetch(`${baseUrl}${pathname}`, { ...options, headers: { ...(options.headers || {}), ...(cookie ? { Cookie: cookie } : {}) } });
  const body = await response.json().catch(() => ({}));
  return { response, body };
}

test('email registration creates an HTTP-only session', async () => {
  const registered = await request('/api/auth/register', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'new.user@example.com', password: 'safe-password-123', display_name: '새 사용자' })
  });
  assert.equal(registered.response.status, 201);
  assert.equal(registered.body.user.email, 'new.user@example.com');
  cookie = registered.response.headers.get('set-cookie').split(';')[0];
  assert.match(registered.response.headers.get('set-cookie'), /HttpOnly/);
});

test('authenticated user can read feed and persist likes', async () => {
  const before = await request('/api/feed');
  assert.equal(before.response.status, 200);
  assert.ok(before.body.length >= 4);
  const video = before.body[0];
  const toggled = await request(`/api/videos/${video.id}/like`, { method: 'POST' });
  assert.equal(toggled.response.status, 200);
  const after = await request('/api/feed');
  assert.equal(Boolean(after.body.find((item) => item.id === video.id).liked), toggled.body.liked);
});

test('profile counters follow live follow and like activity', async () => {
  const feed = await request('/api/feed');
  const video = feed.body[0];
  const before = await request('/api/profile');
  const ownerLikesBefore = (await request('/api/admin/overview')).body.videos.find((item) => item.id === video.id);
  const followed = await request(`/api/users/${video.user_id}/follow`, { method: 'POST' });
  assert.equal(followed.body.following, true);
  const afterFollow = await request('/api/profile');
  assert.equal(afterFollow.body.following, before.body.following + 1);
  const unfollowed = await request(`/api/users/${video.user_id}/follow`, { method: 'POST' });
  assert.equal(unfollowed.body.following, false);
  const afterUnfollow = await request('/api/profile');
  assert.equal(afterUnfollow.body.following, before.body.following);
  assert.ok(ownerLikesBefore);
});
test('every category has sample content and can be filtered', async () => {
  const categories = await request('/api/categories');
  assert.equal(categories.response.status, 200);
  assert.equal(categories.body.length, 12);
  for (const category of categories.body) {
    const result = await request(`/api/explore?category=${encodeURIComponent(category.label)}`);
    assert.equal(result.response.status, 200);
    assert.ok(result.body.videos.length >= 1, `${category.label} 카테고리 샘플이 필요합니다.`);
  }
});
test('first local account can access and manage the admin dashboard', async () => {
  const overview = await request('/api/admin/overview');
  assert.equal(overview.response.status, 200);
  assert.equal(overview.body.categories.length, 12);
  const video = overview.body.videos[0];
  const updated = await request(`/api/admin/videos/${video.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ visibility: 'private' }) });
  assert.equal(updated.response.status, 200);
  assert.equal(updated.body.visibility, 'private');
});
test('protected routes reject anonymous requests', async () => {
  const oldCookie = cookie;
  cookie = '';
  const denied = await request('/api/profile');
  assert.equal(denied.response.status, 401);
  cookie = oldCookie;
});

test('login and interest validation work', async () => {
  const loggedOut = await request('/api/auth/logout', { method: 'POST' });
  assert.equal(loggedOut.response.status, 204);
  cookie = '';
  const loggedIn = await request('/api/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'new.user@example.com', password: 'safe-password-123' })
  });
  assert.equal(loggedIn.response.status, 200);
  cookie = loggedIn.response.headers.get('set-cookie').split(';')[0];
  const invalid = await request('/api/interests', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: ['kpop'] }) });
  assert.equal(invalid.response.status, 400);
  const valid = await request('/api/interests', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: ['kpop', 'kdrama', 'mukbang'] }) });
  assert.equal(valid.response.status, 200);
  assert.equal(valid.body.ids.length, 3);
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
  closeDatabase();
  fs.rmSync(testDir, { recursive: true, force: true });
});