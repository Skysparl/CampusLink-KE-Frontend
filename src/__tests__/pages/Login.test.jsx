import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../../pages/Login';
import { AuthProvider } from '../../context/AuthContext';
import { ToastProvider } from '../../context/ToastContext';

vi.mock('../../services/api', () => ({
  api: {
    isMock: true,
    auth: {
      me: vi.fn().mockResolvedValue(null),
      login: vi.fn().mockResolvedValue({
        token: 'tok_1',
        user: { id: 'u1', fullName: 'Test User', email: 'a@b.com' },
      }),
      register: vi.fn(),
      socialLogin: vi.fn().mockResolvedValue({
        token: 'tok_2',
        user: { id: 'u2', fullName: 'Google User', email: 'g@b.com' },
      }),
    },
    users: { updateProfile: vi.fn() },
  },
  tokenStore: {
    get: vi.fn().mockReturnValue(null),
    set: vi.fn(),
    clear: vi.fn(),
  },
}));

function renderLogin() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>,
  );
}

describe('Login page', () => {
  it('renders heading and form', () => {
    renderLogin();
    expect(screen.getByText(/Log in to CampusLink KE/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Log in$/i })).toBeInTheDocument();
  });

  it('shows validation errors for invalid email', async () => {
    renderLogin();
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'bad' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'pass1234' } });
    fireEvent.click(screen.getByRole('button', { name: /^Log in$/i }));
    await waitFor(() => {
      expect(screen.getByText(/Enter a valid email address/i)).toBeInTheDocument();
    });
  });

  it('submits valid credentials', async () => {
    renderLogin();
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'a@b.com' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /^Log in$/i }));
    const { api } = await import('../../services/api');
    await waitFor(() => {
      expect(api.auth.login).toHaveBeenCalledWith({ email: 'a@b.com', password: 'password123' });
    });
  });

  it('shows Google and GitHub social buttons', () => {
    renderLogin();
    expect(screen.getByRole('button', { name: /Continue with Google/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Continue with GitHub/i })).toBeInTheDocument();
  });

  it('triggers social login when Google is clicked', async () => {
    renderLogin();
    fireEvent.click(screen.getByRole('button', { name: /Continue with Google/i }));
    const { api } = await import('../../services/api');
    await waitFor(() => {
      expect(api.auth.socialLogin).toHaveBeenCalledWith('Google');
    });
  });

  it('has a link to register', () => {
    renderLogin();
    expect(screen.getByRole('link', { name: /Create an account/i })).toBeInTheDocument();
  });
});