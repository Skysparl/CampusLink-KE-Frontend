import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Register from '../../pages/Register';
import { AuthProvider } from '../../context/AuthContext';
import { ToastProvider } from '../../context/ToastContext';

vi.mock('../../services/api', () => ({
  api: {
    isMock: true,
    auth: {
      me: vi.fn().mockResolvedValue(null),
      login: vi.fn(),
      register: vi.fn().mockResolvedValue({
        token: 'tok_1',
        user: { id: 'u1', fullName: 'New Student', email: 'n@s.com' },
      }),
      socialLogin: vi.fn(),
    },
    users: { updateProfile: vi.fn() },
  },
  tokenStore: {
    get: vi.fn().mockReturnValue(null),
    set: vi.fn(),
    clear: vi.fn(),
  },
}));

function renderRegister() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <Register />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>,
  );
}

describe('Register page', () => {
  it('renders all main fields', () => {
    renderRegister();
    expect(screen.getByLabelText(/Full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Course/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/School/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Field of study/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Year of study/i)).toBeInTheDocument();
  });

  it('validates missing full name', async () => {
    renderRegister();
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'n@s.com' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText(/Course/i), { target: { value: 'BSc CS' } });
    fireEvent.click(screen.getByRole('button', { name: /Create account/i }));
    await waitFor(() => {
      expect(screen.getByText(/Full name is required/i)).toBeInTheDocument();
    });
  });

  it('submits valid registration', async () => {
    renderRegister();
    fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: 'Test User' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'n@s.com' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText(/Course/i), { target: { value: 'BSc CS' } });
    fireEvent.click(screen.getByRole('button', { name: /Create account/i }));
    const { api } = await import('../../services/api');
    await waitFor(() => {
      expect(api.auth.register).toHaveBeenCalled();
    });
  });

  it('has a link back to login', () => {
    renderRegister();
    expect(screen.getByRole('link', { name: /Log in/i })).toBeInTheDocument();
  });
});