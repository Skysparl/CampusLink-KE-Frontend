import {
  mockUsers, mockPosts, mockCommunities,
  mockOpportunities, mockConnections, mockMessages,
} from './mockData';

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));
const uid = (prefix) => `${prefix}_${Math.random().toString(36).slice(2, 9)}`;

let users = [...mockUsers];
let posts = [...mockPosts];
let communities = [...mockCommunities];
let opportunities = [...mockOpportunities];
let connections = [...mockConnections];
let messages = [...mockMessages];

export const mockApi = {
  async login({ email, password }) {
    await delay();
    if (!email || !password) throw new Error('Email and password are required.');

    const existing = users.find((u) => u.email === email);
    if (existing) {
      return { token: `mock-token-${existing.id}`, user: existing };
    }

    const newUser = {
      id: uid('u'),
      fullName: email.split('@')[0],
      email,
      school: 'University of Nairobi',
      course: 'Undeclared',
      fieldOfStudy: 'Other',
      yearOfStudy: 'Year 1',
      skills: [],
      avatarUrl: null,
      bio: '',
      verified: true,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    return { token: `mock-token-${newUser.id}`, user: newUser };
  },

  async register(payload) {
    await delay();
    if (!payload.email) throw new Error('Email is required.');
    const user = {
      id: uid('u'),
      fullName: payload.fullName || 'New Student',
      email: payload.email,
      school: payload.school || 'University of Nairobi',
      course: payload.course || 'Undeclared',
      fieldOfStudy: payload.fieldOfStudy || 'Other',
      yearOfStudy: payload.yearOfStudy || 'Year 1',
      skills: [],
      avatarUrl: null,
      bio: '',
      verified: true,
      createdAt: new Date().toISOString(),
    };
    users.push(user);
    return { token: `mock-token-${user.id}`, user };
  },

  async socialLogin(provider) {
    await delay();
    const user = { ...mockUsers[0], id: uid('u'), fullName: `${provider} User` };
    return { token: `mock-token-${user.id}`, user };
  },

  async getMe() {
    await delay(100);
    return users[0];
  },

  async updateProfile(id, patch) {
    await delay();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) throw new Error('User not found');
    users[idx] = { ...users[idx], ...patch };
    return users[idx];
  },

  async listPosts() {
    await delay();
    return [...posts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  async createPost(payload) {
    await delay();
    const post = {
      id: uid('p'),
      author: {
        id: payload.authorId,
        fullName: payload.authorName,
        school: payload.authorSchool,
        avatarUrl: null,
      },
      type: payload.type,
      title: payload.title,
      body: payload.body,
      tags: payload.tags || [],
      createdAt: new Date().toISOString(),
      likes: 0,
      commentCount: 0,
    };
    posts = [post, ...posts];
    return post;
  },

  async listCommunities() {
    await delay();
    return [...communities];
  },

  async joinCommunity(id) {
    await delay();
    communities = communities.map((c) =>
      c.id === id ? { ...c, joined: true, memberCount: c.memberCount + 1 } : c,
    );
    return communities.find((c) => c.id === id);
  },

  async leaveCommunity(id) {
    await delay();
    communities = communities.map((c) =>
      c.id === id && c.joined ? { ...c, joined: false, memberCount: c.memberCount - 1 } : c,
    );
    return communities.find((c) => c.id === id);
  },

  async listOpportunities() {
    await delay();
    return [...opportunities];
  },

  async listConnections() {
    await delay();
    return [...connections];
  },

  async searchUsers({ q = '', school = '', fieldOfStudy = '' } = {}) {
    await delay();
    const ql = q.toLowerCase();
    return users.filter((u) => {
      const matchQ = !ql
        || u.fullName.toLowerCase().includes(ql)
        || u.skills.some((s) => s.toLowerCase().includes(ql));
      const matchSchool = !school || u.school === school;
      const matchField = !fieldOfStudy || u.fieldOfStudy === fieldOfStudy;
      return matchQ && matchSchool && matchField;
    });
  },

  async listMessages(conversationId) {
    await delay();
    return messages.filter((m) => m.conversationId === conversationId);
  },

  async sendMessage(payload) {
    await delay();
    const m = { id: uid('m'), ...payload, createdAt: new Date().toISOString(), read: false };
    messages = [...messages, m];
    return m;
  },
};