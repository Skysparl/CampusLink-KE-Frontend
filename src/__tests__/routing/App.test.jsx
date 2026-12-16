import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../../App';
import { AuthProvider } from '../../context/AuthContext';
import { ToastProvider } from '../../context/ToastContext';

vi.mock('../../services/api', () => {
  const fakeUser = {
    id: 'u_001',
    fullName: 'Amina Wanjiku',
    email: 'amina@uonbi.ac.ke',
    school: 'University of Nairobi',
    course: 'BSc Computer Science',
    fieldOfStudy: 'Engineering & Technology',
    yearOfStudy: 'Year 3',
    skills: ['React'],
    avatarUrl: null,
  };
  return {
    api: {
      isMock: true,
      auth: {
        me: vi.fn().mockResolvedValue(fakeUser),
        login: vi.fn(),
        register: vi.fn(),
        socialLogin: vi.fn(),
      },
      users: { updateProfile: vi.fn().mockResolvedValue(fakeUser) },
      posts: { list: vi.fn().mockResolvedValue([]), create: vi.fn() },
      communities: { list: vi.fn().mockResolvedValue([]), join: vi.fn(), leave: vi.fn() },
      opportunities: { list: vi.fn().mockResolvedValue([]) },
      connections: { list: vi.fn().mockResolvedValue([]) },
      messages: { list: vi.fn().mockResolvedValue([]), send: vi.fn() },
    },
    tokenStore: {
      get: vi.fn().mockReturnValue('fake-token'),
      set: vi.fn(),
      clear: vi.fn(),
    },
  };
});

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ToastProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>,
  );
}

describe('App routing', () => {
  it('redirects unauthenticated user from /feed to /login', async () => {
    const mod = await import('../../services/api');
    mod.tokenStore.get.mockReturnValue(null);
    renderAt('/feed');
    await waitFor(() => {
      expect(screen.getByText(/Log in to CampusLink KE/i)).toBeInTheDocument();
    });
  });

  it('shows login page at /login', async () => {
    const mod = await import('../../services/api');
    mod.tokenStore.get.mockReturnValue(null);
    renderAt('/login');
    await waitFor(() => {
      expect(screen.getByText(/Log in to CampusLink KE/i)).toBeInTheDocument();
    });
  });

  it('renders 404 for unknown route', async () => {
    const mod = await import('../../services/api');
    mod.tokenStore.get.mockReturnValue(null);
    renderAt('/does-not-exist');
    await waitFor(() => {
      expect(screen.getByText(/404/)).toBeInTheDocument();
    });
  });
});