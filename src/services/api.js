
import { ENDPOINTS } from './endpoints';
import { mockApi } from './mock/mockApi';
import { fromServerUser, toServerUser } from './userMapper';
import {
  fromServerPost, toServerPost, fromServerCommunity, fromServerOpportunity,
} from './dataMapper';

const mapList = (fn) => (data) => (Array.isArray(data) ? data.map(fn) : []);

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const TOKEN_KEY = 'campuslink_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

async function request(path, { method = 'GET', body, auth = true, token } = {}) {
  if (!BASE_URL) {
    throw new Error(
      'Backend API URL is not configured. Enable mock mode or configure the deployed backend URL.'
    );
  }

  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const bearer = token || tokenStore.get();
    if (bearer) headers.Authorization = `Bearer ${bearer}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const detail = await res.json().catch(() => ({ detail: res.statusText }));
    // Validation errors arrive as a list, one entry per bad field.
    const message = Array.isArray(detail.detail)
      ? detail.detail.map((d) => `${d.loc?.at(-1)}: ${d.msg}`).join('. ')
      : detail.detail;
    throw new Error(message || `Request failed (${res.status})`);
  }

  return res.status === 204 ? null : res.json();
}

const fetchMe = async (token) =>
  fromServerUser(await request(ENDPOINTS.auth.me, { token }));

// The server returns only a token at login, so fetch the profile with it.
async function serverLogin({ email, password }) {
  const data = await request(ENDPOINTS.auth.login, {
    method: 'POST',
    body: { email, password },
    auth: false,
  });
  const token = data.access_token;
  return { token, user: await fetchMe(token) };
}

async function serverRegister(payload) {
  await request(ENDPOINTS.auth.register, {
    method: 'POST',
    body: toServerUser(payload),
    auth: false,
  });
  return serverLogin(payload);
}

export const api = {
  isMock: USE_MOCK,

  auth: {
    login: (creds) =>
      USE_MOCK ? mockApi.login(creds) : serverLogin(creds),

    register: (payload) =>
      USE_MOCK ? mockApi.register(payload) : serverRegister(payload),

    socialLogin: (provider) =>
      USE_MOCK
        ? mockApi.socialLogin(provider)
        : request(ENDPOINTS.auth.social, {
            method: 'POST',
            body: { provider },
            auth: false,
          }),

    me: () => (USE_MOCK ? mockApi.getMe() : fetchMe()),
  },

  users: {
    updateProfile: async (id, patch) =>
      USE_MOCK
        ? mockApi.updateProfile(id, patch)
        : fromServerUser(
            await request(ENDPOINTS.users.updateProfile, {
              method: 'PATCH',
              body: toServerUser(patch),
            })
          ),

    list: async (params = {}) => {
      if (USE_MOCK) return mockApi.searchUsers(params);

      // Send only the filters in use: the server rejects empty values.
      const query = new URLSearchParams({ limit: '50' });
      const filters = { ...params, search: params.search || params.q };
      for (const key of ['search', 'school', 'course', 'year_of_study', 'looking_for']) {
        if (filters[key]) query.set(key, filters[key]);
      }
      const data = await request(`${ENDPOINTS.users.list}?${query}`);
      return (data?.items || []).map(fromServerUser);
    },

    search(params = {}) {
      return this.list(params);
    },
  },

  posts: {
    list: () =>
      USE_MOCK
        ? mockApi.listPosts()
        : request(`${ENDPOINTS.posts.list}/`).then(mapList(fromServerPost)),

    create: (payload) =>
      USE_MOCK
        ? mockApi.createPost(payload)
        : request(`${ENDPOINTS.posts.create}/`, {
            method: 'POST',
            body: toServerPost(payload),
          }).then((p) => ({
            ...fromServerPost(p),
            author: {
              id: payload.authorId,
              fullName: payload.authorName,
              school: payload.authorSchool,
              avatarUrl: null,
            },
          })),
  },

  communities: {
    list: () =>
      USE_MOCK
        ? mockApi.listCommunities()
        : request(`${ENDPOINTS.communities.list}/`).then(mapList(fromServerCommunity)),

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
        : request(`${ENDPOINTS.opportunities.list}/`).then(mapList(fromServerOpportunity)),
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
