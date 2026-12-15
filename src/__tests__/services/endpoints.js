export const  ENDPOINTS = {
    auth: {
        register: '/auth/register',
        login: '/auth/login',
        social: '/auth/social',
        me: '/auth/me',
    },
    user: {
        profile: (id) => `/users/${id}`,
        updateProfile: (id) => `/users/${id}`,
        search: '/users/search',
    },
    posts: {
        list: '/posts',
        create: '/posts',
        like: (id) => `/posts/${id}/like`,
    },
    connections: {
        list: '/communities',
        join: (id) => `/communities/${id}/join`,
        leave: (id) => `/communities/${id}/leave`,
    },
    messages: {
        conversations: '/messages/conversations',
        thread: (conversationId) => `/messages/conversations/${conversationId}`,
        send: '/messages'
    },
};