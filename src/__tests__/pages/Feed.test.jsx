import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Feed from '../../pages/Feed';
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
  const fakePosts = [
    {
      id: 'p_1',
      author: { id: 'u_001', fullName: 'Amina Wanjiku', school: 'University of Nairobi', avatarUrl: null },
      type: 'idea',
      title: 'Campus shuttle tracker',
      body: 'A tracker for shuttles',
      tags: ['react'],
      createdAt: '2026-12-10T09:00:00Z',
      likes: 3,
      commentCount: 1,
    },
  ];
  return {
    api: {
      isMock: true,
      auth: {
        me: vi.fn().mockResolvedValue(fakeUser),
        login: vi.fn(),
        register: vi.fn(),
        socialLogin: vi.fn(),
      },
      users: { updateProfile: vi.fn() },
      posts: {
        list: vi.fn().mockResolvedValue(fakePosts),
        create: vi.fn().mockResolvedValue({
          id: 'p_new',
          author: { id: 'u_001', fullName: 'Amina Wanjiku', school: 'University of Nairobi', avatarUrl: null },
          type: 'idea',
          title: 'New post',
          body: '',
          tags: [],
          createdAt: '2026-12-16T09:00:00Z',
          likes: 0,
          commentCount: 0,
        }),
      },
    },
    tokenStore: {
      get: vi.fn().mockReturnValue('tok_1'),
      set: vi.fn(),
      clear: vi.fn(),
    },
  };
});

function renderFeed() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <Feed />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>,
  );
}

describe('Feed page', () => {
  it('renders heading', () => {
    renderFeed();
    expect(screen.getByText(/Home Feed/i)).toBeInTheDocument();
  });

  it('loads and shows posts from the API', async () => {
    renderFeed();
    await waitFor(() => {
      expect(screen.getByText('Campus shuttle tracker')).toBeInTheDocument();
    });
    expect(screen.getByText('Amina Wanjiku')).toBeInTheDocument();
  });

  it('shows post composer form', () => {
    renderFeed();
    expect(screen.getByLabelText(/Title/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Post$/i })).toBeInTheDocument();
  });

  it('creates a new post and prepends it', async () => {
    renderFeed();
    await waitFor(() => {
      expect(screen.getByText('Campus shuttle tracker')).toBeInTheDocument();
    });
    fireEvent.change(screen.getByLabelText(/Title/i), { target: { value: 'New post' } });
    fireEvent.click(screen.getByRole('button', { name: /^Post$/i }));
    await waitFor(() => {
      expect(screen.getByText('New post')).toBeInTheDocument();
    });
  });

  it('shows all four post types as composer tabs', () => {
    renderFeed();
    expect(screen.getByRole('tab', { name: /Idea/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Project/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Question/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Study \/ Exchange/i })).toBeInTheDocument();
  });
});