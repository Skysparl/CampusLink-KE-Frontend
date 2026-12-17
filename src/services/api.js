
import { ENDPOINTS } from './endpoints';
import { mockApi } from './mock/mockApi';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const TOKEN_KEY = 'campuslink_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

async function request(path, { method = 'GET', body, auth = true } = {}) {
  if (!BASE_URL) {
    throw new Error(
      'Backend API URL is not configured. Enable mock mode or configure the deployed backend URL.'
    );
  }

  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = tokenStore.get();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const detail = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(detail.detail || `Request failed (${res.status})`);
  }

  return res.status === 204 ? null : res.json();
}

export const api = {
  isMock: USE_MOCK,

  auth: {
    login: (creds) =>
      USE_MOCK
        ? mockApi.login(creds)
        : request(ENDPOINTS.auth.login, {
            method: 'POST',
            body: creds,
            auth: false,
          }),

    register: (payload) =>
      USE_MOCK
        ? mockApi.register(payload)
        : request(ENDPOINTS.auth.register, {
            method: 'POST',
            body: payload,
            auth: false,
          }),

    socialLogin: (provider) =>
      USE_MOCK
        ? mockApi.socialLogin(provider)
        : request(ENDPOINTS.auth.social, {
            method: 'POST',
            body: { provider },
            auth: false,
          }),

    me: () =>
      USE_MOCK ? mockApi.getMe() : request(ENDPOINTS.auth.me),
  },

  users: {
    updateProfile: (id, patch) =>
      USE_MOCK
        ? mockApi.updateProfile(id, patch)
        : request(ENDPOINTS.users.updateProfile(id), {
            method: 'PATCH',
            body: patch,
          }),

    list: (params = {}) =>
      USE_MOCK
        ? mockApi.searchUsers(params)
        : request(
            `${ENDPOINTS.users.list}` +
              `?search=${encodeURIComponent(params.search || params.q || '')}` +
              `&school=${encodeURIComponent(params.school || '')}` +
              `&course=${encodeURIComponent(params.course || '')}` +
              `&year_of_study=${encodeURIComponent(params.year_of_study || '')}` +
              `&looking_for=${encodeURIComponent(params.looking_for || '')}`
          ),

    search(params = {}) {
      return this.list(params);
    },
  },

  posts: {
    list: () =>
      USE_MOCK ? mockApi.listPosts() : request(ENDPOINTS.posts.list),

    create: (payload) =>
      USE_MOCK
        ? mockApi.createPost(payload)
        : request(ENDPOINTS.posts.create, {
            method: 'POST',
            body: payload,
          }),
  },

  communities: {
    list: () =>
      USE_MOCK
        ? mockApi.listCommunities()
        : request(ENDPOINTS.communities.list),

    join: (id) =>
      USE_MOCK
        ? mockApi.joinCommunity(id)
        : request(ENDPOINTS.communities.join(id), {
            method: 'POST',
          }),

    leave: (id) =>
      USE_MOCK
        ? mockApi.leaveCommunity(id)
        : request(ENDPOINTS.communities.leave(id), {
            method: 'POST',
          }),
  },

  opportunities: {
    list: () =>
      USE_MOCK
        ? mockApi.listOpportunities()
        : request(ENDPOINTS.opportunities.list),
  },

  connections: {
    list: () =>
      USE_MOCK
        ? mockApi.listConnections()
        : request(ENDPOINTS.connections.list),
  },

  messages: {
    list: (conversationId) =>
      USE_MOCK
        ? mockApi.listMessages(conversationId)
        : request(ENDPOINTS.messages.thread(conversationId)),

    send: (payload) =>
      USE_MOCK
        ? mockApi.sendMessage(payload)
        : request(ENDPOINTS.messages.send, {
            method: 'POST',
            body: payload,
          }),
  },
};
