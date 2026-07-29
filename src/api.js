async function request(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...options.headers
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || '요청을 처리하지 못했습니다.');
  return data;
}

export const api = {
  me: () => request('/api/auth/me'),
  register: (payload) => request('/api/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  feed: (mode = 'recommended') => request(`/api/feed?mode=${encodeURIComponent(mode)}`),
  toggleLike: (id) => request(`/api/videos/${id}/like`, { method: 'POST' }),
  toggleSave: (id) => request(`/api/videos/${id}/save`, { method: 'POST' }),
  comments: (id) => request(`/api/videos/${id}/comments`),
  addComment: (id, body) => request(`/api/videos/${id}/comments`, { method: 'POST', body: JSON.stringify({ body }) }),
  explore: (category = '실시간', query = '') => request(`/api/explore?category=${encodeURIComponent(category)}&q=${encodeURIComponent(query)}`),
  dramas: () => request('/api/dramas'),
  categories: () => request('/api/categories'),
  adminOverview: () => request('/api/admin/overview'),
  adminVideo: (id, visibility) => request(`/api/admin/videos/${id}`, { method: 'PATCH', body: JSON.stringify({ visibility }) }),
  adminUser: (id, is_suspended) => request(`/api/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify({ is_suspended }) }),
  follow: (id) => request(`/api/users/${id}/follow`, { method: 'POST' }),
  notifications: (filter = 'all') => request(`/api/notifications?filter=${filter}`),
  readNotifications: () => request('/api/notifications/read-all', { method: 'PATCH' }),
  profile: () => request('/api/profile'),
  profileVideos: (tab) => request(`/api/profile/videos?tab=${encodeURIComponent(tab)}`),
  updateProfile: (payload) => request('/api/profile', { method: 'PATCH', body: JSON.stringify(payload) }),
  settings: () => request('/api/settings'),
  updateSettings: (payload) => request('/api/settings', { method: 'PATCH', body: JSON.stringify(payload) }),
  interests: () => request('/api/interests'),
  saveInterests: (ids) => request('/api/interests', { method: 'PUT', body: JSON.stringify({ ids }) }),
  upload: (formData) => request('/api/videos', { method: 'POST', body: formData })
};