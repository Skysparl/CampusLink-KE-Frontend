
import { describe, it, expect, vi, afterEach } from 'vitest';

vi.mock('../../services/mock/mockApi', () => ({
  mockApi: {
    login: vi.fn(),
    register: vi.fn(),
    socialLogin: vi.fn(),
    getMe: vi.fn(),
    updateProfile: vi.fn(),
    searchUsers: vi.fn(),
    listPosts: vi.fn(),
    createPost: vi.fn(),
    listCommunities: vi.fn(),
    joinCommunity: vi.fn(),
    leaveCommunity: vi.fn(),
    listOpportunities: vi.fn(),
    listConnections: vi.fn(),
    listMessages: vi.fn(),
    sendMessage: vi.fn(),
  },
}));

import { api, tokenStore } from '../../services/api';
import { mockApi } from '../../services/mock/mockApi';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

async function loadRealApi() {
  vi.resetModules();

  vi.stubEnv('VITE_USE_MOCK', 'false');
  vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.test');

  const module = await import('../../services/api');

  return module;
}

describe('API service in mock mode', () => {
  it('uses mock mode', () => {
    expect(api.isMock).toBe(true);
  });

  it('stores, gets and clears the token', () => {
    tokenStore.set('test-token');
    expect(tokenStore.get()).toBe('test-token');

    tokenStore.clear();
    expect(tokenStore.get()).toBeNull();
  });

  it('calls mock login', async () => {
    mockApi.login.mockResolvedValue({ token: 'abc' });

    const result = await api.auth.login({ email: 'test@example.com' });

    expect(mockApi.login).toHaveBeenCalled();
    expect(result.token).toBe('abc');
  });

  it('calls mock register', async () => {
    mockApi.register.mockResolvedValue({ id: 1 });

    const result = await api.auth.register({ fullName: 'Test Student' });

    expect(mockApi.register).toHaveBeenCalled();
    expect(result.id).toBe(1);
  });

  it('calls mock social login', async () => {
    mockApi.socialLogin.mockResolvedValue({ token: 'social-token' });

    const result = await api.auth.socialLogin('google');

    expect(mockApi.socialLogin).toHaveBeenCalledWith('google');
    expect(result.token).toBe('social-token');
  });

  it('gets the current user', async () => {
    mockApi.getMe.mockResolvedValue({ id: 1 });

    const result = await api.auth.me();

    expect(result.id).toBe(1);
  });

  it('searches for users', async () => {
    mockApi.searchUsers.mockResolvedValue([{ id: 1 }]);

    const result = await api.users.search({ q: 'student' });

    expect(mockApi.searchUsers).toHaveBeenCalledWith({ q: 'student' });
    expect(result).toHaveLength(1);
  });

  it('updates a user profile', async () => {
    mockApi.updateProfile.mockResolvedValue({
      id: 1,
      fullName: 'Updated',
    });

    const result = await api.users.updateProfile(1, {
      fullName: 'Updated',
    });

    expect(mockApi.updateProfile).toHaveBeenCalledWith(1, {
      fullName: 'Updated',
    });
    expect(result.fullName).toBe('Updated');
  });

  it('lists and creates posts', async () => {
    mockApi.listPosts.mockResolvedValue([{ id: 1 }]);
    mockApi.createPost.mockResolvedValue({ id: 2 });

    expect(await api.posts.list()).toHaveLength(1);
    expect(await api.posts.create({ content: 'Hello' })).toEqual({ id: 2 });
  });

  it('lists and joins communities', async () => {
    mockApi.listCommunities.mockResolvedValue([{ id: 1 }]);
    mockApi.joinCommunity.mockResolvedValue({ success: true });

    expect(await api.communities.list()).toHaveLength(1);
    expect(await api.communities.join(1)).toEqual({ success: true });
  });

  it('leaves a community', async () => {
    mockApi.leaveCommunity.mockResolvedValue({ success: true });

    expect(await api.communities.leave(1)).toEqual({ success: true });
  });

  it('lists opportunities and connections', async () => {
    mockApi.listOpportunities.mockResolvedValue([{ id: 1 }]);
    mockApi.listConnections.mockResolvedValue([{ id: 2 }]);

    expect(await api.opportunities.list()).toHaveLength(1);
    expect(await api.connections.list()).toHaveLength(1);
  });

  it('lists and sends messages', async () => {
    mockApi.listMessages.mockResolvedValue([{ id: 1 }]);
    mockApi.sendMessage.mockResolvedValue({ id: 2 });

    expect(await api.messages.list('conversation-1')).toHaveLength(1);
    expect(await api.messages.send({ content: 'Hello' })).toEqual({ id: 2 });
  });
});

describe('API service in real request mode', () => {
  it('sends requests for all API features', async () => {
    const { api: realApi, tokenStore: realTokenStore } =
      await loadRealApi();

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: vi.fn().mockResolvedValue({ success: true }),
    });

    vi.stubGlobal('fetch', fetchMock);

    realTokenStore.set('test-token');

    await realApi.auth.login({ email: 'test@example.com', password: 'Campus2026' });
    await realApi.auth.register({ fullName: 'Test Student', email: 'test@example.com', password: 'Campus2026' });
    await realApi.auth.socialLogin('google');
    await realApi.auth.me();

    await realApi.users.updateProfile(1, { fullName: 'Updated' });
    await realApi.users.list({ q: 'student' });

    await realApi.posts.list();
    await realApi.posts.create({ content: 'Hello' });

    await realApi.communities.list();
    await realApi.communities.join(1);
    await realApi.communities.leave(1);

    await realApi.opportunities.list();
    await realApi.connections.list();

    await realApi.messages.list('conversation-1');
    await realApi.messages.send({ content: 'Hello' });

    expect(realApi.isMock).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(18);

    const loginCall = fetchMock.mock.calls[0];

    expect(loginCall[1].headers.Authorization).toBeUndefined();

    // login = 2 calls, register = 3, social = 1, so auth.me is the 7th
    const userCall = fetchMock.mock.calls[6];

    expect(userCall[1].headers.Authorization).toBe('Bearer test-token');
  });

  it('returns null for a successful 204 response', async () => {
    const { api: realApi } = await loadRealApi();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 204,
        json: vi.fn(),
      })
    );

    const result = await realApi.auth.me();

    expect(result).toBeNull();
  });

  it('shows the backend error message', async () => {
    const { api: realApi } = await loadRealApi();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        json: vi.fn().mockResolvedValue({
          detail: 'Invalid information',
        }),
      })
    );

    await expect(realApi.auth.me()).rejects.toThrow(
      'Invalid information'
    );
  });

  it('uses the status text when the error response has no JSON', async () => {
    const { api: realApi } = await loadRealApi();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        statusText: 'Server Error',
        json: vi.fn().mockRejectedValue(new Error('Invalid JSON')),
      })
    );

    await expect(realApi.auth.me()).rejects.toThrow('Server Error');
  });

  it('shows an error when the backend URL is missing', async () => {
    vi.resetModules();

    vi.stubEnv('VITE_USE_MOCK', 'false');
    vi.stubEnv('VITE_API_BASE_URL', '');

    const { api: realApi } = await import('../../services/api');

    await expect(realApi.auth.me()).rejects.toThrow(
      'Backend API URL is not configured.'
    );
  });
});
