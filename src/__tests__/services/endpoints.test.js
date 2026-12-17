import { describe, it, expect } from 'vitest';
import { ENDPOINTS } from '../../services/endpoints';

describe('API endpoints', () => {
  it('has authentication endpoints', () => {
    expect(ENDPOINTS.auth.login).toBe('/auth/login');
    expect(ENDPOINTS.auth.register).toBe('/auth/register');
    expect(ENDPOINTS.auth.social).toBe('/auth/social');
    expect(ENDPOINTS.auth.me).toBe('/auth/me');
  });

  it('has user endpoints', () => {
    expect(ENDPOINTS.users.list).toBe('/users');
    expect(ENDPOINTS.users.profile(1)).toBe('/users/1');
    expect(ENDPOINTS.users.updateProfile(2)).toBe('/users/2');
  });

  it('has post endpoints', () => {
    expect(ENDPOINTS.posts.list).toBe('/posts');
    expect(ENDPOINTS.posts.create).toBe('/posts');
    expect(ENDPOINTS.posts.like(3)).toBe('/posts/3/like');
  });

  it('has community endpoints', () => {
    expect(ENDPOINTS.communities.list).toBe('/communities');
    expect(ENDPOINTS.communities.join(1)).toBe('/communities/1/join');
    expect(ENDPOINTS.communities.leave(2)).toBe('/communities/2/leave');
  });

  it('has opportunity endpoints', () => {
    expect(ENDPOINTS.opportunities.list).toBe('/opportunities');
  });

  it('has connection endpoints', () => {
    expect(ENDPOINTS.connections.list).toBe('/connections');
  });

  it('has message endpoints', () => {
    expect(ENDPOINTS.messages.conversations).toBe('/messages/conversations');
    expect(ENDPOINTS.messages.thread('abc')).toBe(
      '/messages/conversations/abc'
    );
    expect(ENDPOINTS.messages.send).toBe('/messages');
  });
});