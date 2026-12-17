
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';

import AppShell from '../../components/layout/AppShell';
import Navbar from '../../components/layout/Navbar';
import Sidebar from '../../components/layout/Sidebar';
import MobileNav from '../../components/layout/MobileNav';

const { logoutMock, useAuthMock } = vi.hoisted(() => ({
  logoutMock: vi.fn(),
  useAuthMock: vi.fn(),
}));

vi.mock('../../hooks/useAuth', () => ({
  useAuth: useAuthMock,
}));

function CurrentPage() {
  const location = useLocation();
  return <p>Current page: {location.pathname}</p>;
}

describe('Layout components', () => {
  it('shows the Navbar links when logged out', () => {
    useAuthMock.mockReturnValue({
      user: null,
      logout: logoutMock,
    });

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText('CampusLink KE')).toBeInTheDocument();
    expect(screen.getByText('Log in')).toBeInTheDocument();
    expect(screen.getByText('Sign up')).toBeInTheDocument();
  });

  it('shows user details when logged in', () => {
    useAuthMock.mockReturnValue({
      user: { fullName: 'Amina Wanjiku' },
      logout: logoutMock,
    });

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText('Amina Wanjiku')).toBeInTheDocument();
    expect(screen.getByText('Log out')).toBeInTheDocument();
    expect(screen.queryByText('Sign up')).not.toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /Amina Wanjiku/ })
    ).toHaveAttribute('href', '/profile');

    expect(
      screen.getByLabelText('Amina Wanjiku')
    ).toBeInTheDocument();
  });

  it('logs out and navigates to login', () => {
    useAuthMock.mockReturnValue({
      user: { fullName: 'Amina Wanjiku' },
      logout: logoutMock,
    });

    logoutMock.mockClear();

    render(
      <MemoryRouter initialEntries={['/profile']}>
        <Navbar />
        <CurrentPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Log out' }));

    expect(logoutMock).toHaveBeenCalled();
    expect(screen.getByText('Current page: /login')).toBeInTheDocument();
  });

  it('shows all Sidebar links', () => {
    useAuthMock.mockReturnValue({
      user: null,
      logout: logoutMock,
    });

    render(
      <MemoryRouter initialEntries={['/feed']}>
        <Sidebar />
      </MemoryRouter>
    );

    expect(screen.getByText('Home Feed')).toBeInTheDocument();
    expect(screen.getByText('Discover')).toBeInTheDocument();
    expect(screen.getByText('Communities')).toBeInTheDocument();
    expect(screen.getByText('Opportunities')).toBeInTheDocument();
    expect(screen.getByText('Messages')).toBeInTheDocument();
    expect(screen.getByText('Profile')).toBeInTheDocument();
  });

  it('shows all MobileNav links', () => {
    useAuthMock.mockReturnValue({
      user: null,
      logout: logoutMock,
    });

    render(
      <MemoryRouter>
        <MobileNav />
      </MemoryRouter>
    );

    expect(screen.getByText('Feed')).toBeInTheDocument();
    expect(screen.getByText('Discover')).toBeInTheDocument();
    expect(screen.getByText('Opps')).toBeInTheDocument();
    expect(screen.getByText('DMs')).toBeInTheDocument();
    expect(screen.getByText('Me')).toBeInTheDocument();
  });

  it('shows the page inside AppShell', () => {
    useAuthMock.mockReturnValue({
      user: null,
      logout: logoutMock,
    });

    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<h1>Test page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Test page')).toBeInTheDocument();
    expect(screen.getByText('CampusLink KE')).toBeInTheDocument();
    expect(screen.getByText('Home Feed')).toBeInTheDocument();
    expect(screen.getByText('DMs')).toBeInTheDocument();
  });
});
