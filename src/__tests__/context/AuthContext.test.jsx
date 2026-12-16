import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act, waitFor } from '@testing-library/react';
import { AuthProvider } from '../../context/AuthContext';
import { useAuth } from '../../hooks/useAuth';

vi.mock('../../services/api', () => ({
  api: {
    auth: {
      me: vi.fn(),
      login: vi.fn(),
      register: vi.fn(),
      socialLogin: vi.fn(),
    },
    users: { updateProfile: vi.fn() },
  },
  tokenStore: {
    get: vi.fn(),
    set: vi.fn(),
    clear: vi.fn(),
  },
}));

import { api, tokenStore } from '../../services/api';

function TestConsumer() {
  const { user, login, logout, loading } = useAuth();
  return (
    <div>
      <span data-testid="loading">{String(loading)}</span>
      <span data-testid="user">{user ? user.fullName : 'none'}</span>
      <button onClick={() => login({ email: 'a@b.com', password: 'pass1234' })}>login</button>
      <button onClick={logout}>logout</button>
    </div>
  );
}

describe('AuthContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('starts with no user when no token', async () => {
    tokenStore.get.mockReturnValue(null);
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });
    expect(screen.getByTestId('user')).toHaveTextContent('none');
  });

  it('restores session from token on mount', async () => {
    tokenStore.get.mockReturnValue('tok_123');
    api.auth.me.mockResolvedValue({ id: 'u1', fullName: 'Amina Wanjiku' });
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('Amina Wanjiku');
    });
  });

  it('login sets user and token', async () => {
    tokenStore.get.mockReturnValue(null);
    api.auth.login.mockResolvedValue({
      token: 'tok_abc',
      user: { id: 'u2', fullName: 'Brian Otieno' },
    });
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });
    await act(async () => {
      screen.getByText('login').click();
    });
    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('Brian Otieno');
    });
    expect(tokenStore.set).toHaveBeenCalledWith('tok_abc');
  });

  it('logout clears user and token', async () => {
    tokenStore.get.mockReturnValue('tok_123');
    api.auth.me.mockResolvedValue({ id: 'u1', fullName: 'Amina Wanjiku' });
    render(<AuthProvider><TestConsumer /></AuthProvider>);
    await waitFor(() => {
      expect(screen.getByTestId('user')).toHaveTextContent('Amina Wanjiku');
    });
    await act(async () => {
      screen.getByText('logout').click();
    });
    expect(screen.getByTestId('user')).toHaveTextContent('none');
    expect(tokenStore.clear).toHaveBeenCalled();
  });
});