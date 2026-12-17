export const ENDPOINTS = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    social: '/auth/social',
    me: '/auth/me',
  },

  users: {
    profile: (id) => `/users/${id}`,
    updateProfile: (id) => `/users/${id}`,
    list: '/users',
  },

  posts: {
    list: '/posts',
    create: '/posts',
    like: (id) => `/posts/${id}/like`,
  },

  communities: {
    list: '/communities',
    join: (id) => `/communities/${id}/join`,
    leave: (id) => `/communities/${id}/leave`,
  },

  opportunities: {
    list: '/opportunities',
  },

  connections: {
    list: '/connections',
  },

  messages: {
    conversations: '/messages/conversations',
    thread: (conversationId) =>
      `/messages/conversations/${conversationId}`,
    send: '/messages',
  },
};