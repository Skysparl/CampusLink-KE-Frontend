import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Profile from '../../pages/Profile';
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
    skills: ['React', 'Python'],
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
      users: { updateProfile: vi.fn().mockResolvedValue({ ...fakeUser, skills: ['React'] }) },
    },
    tokenStore: {
      get: vi.fn().mockReturnValue('tok_1'),
      set: vi.fn(),
      clear: vi.fn(),
    },
  };
});

function renderProfile() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <Profile />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>,
  );
}

describe('Profile page', () => {
  it('displays user details after load', async () => {
    renderProfile();
    await waitFor(() => {
      expect(screen.getByText('Amina Wanjiku')).toBeInTheDocument();
    });
    expect(screen.getByText('BSc Computer Science')).toBeInTheDocument();
    expect(screen.getByText('University of Nairobi')).toBeInTheDocument();
  });

  it('shows Edit profile button', async () => {
    renderProfile();
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Edit profile/i })).toBeInTheDocument();
    });
  });

  it('enters edit mode and shows form fields', async () => {
    renderProfile();
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Edit profile/i })).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /Edit profile/i }));
    expect(screen.getByLabelText(/Course/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Skills/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Save changes/i })).toBeInTheDocument();
  });

  it('can cancel editing', async () => {
    renderProfile();
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Edit profile/i })).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /Edit profile/i }));
    fireEvent.click(screen.getByRole('button', { name: /Cancel/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Edit profile/i })).toBeInTheDocument();
    });
  });
});