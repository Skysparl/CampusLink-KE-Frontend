
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Profile from '../../pages/Profile';
import { AuthProvider } from '../../context/AuthContext';
import { ToastProvider } from '../../context/ToastContext';
import { api } from '../../services/api';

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
      users: {
        updateProfile: vi.fn(),
      },
    },
    tokenStore: {
      get: vi.fn().mockReturnValue('tok_1'),
      set: vi.fn(),
      clear: vi.fn(),
    },
  };
});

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
  beforeEach(() => {
    vi.clearAllMocks();
    api.auth.me.mockResolvedValue(fakeUser);
    api.users.updateProfile.mockResolvedValue(fakeUser);
  });

  it('displays user details after load', async () => {
    renderProfile();

    expect(await screen.findByText('Amina Wanjiku')).toBeInTheDocument();
    expect(screen.getByText('BSc Computer Science')).toBeInTheDocument();
    expect(screen.getByText('University of Nairobi')).toBeInTheDocument();
  });

  it('shows Edit profile button', async () => {
    renderProfile();

    expect(
      await screen.findByRole('button', { name: /Edit profile/i }),
    ).toBeInTheDocument();
  });

  it('enters edit mode and shows form fields', async () => {
    renderProfile();

    fireEvent.click(
      await screen.findByRole('button', { name: /Edit profile/i }),
    );

    expect(screen.getByLabelText(/Course/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Skills/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Save changes/i }),
    ).toBeInTheDocument();
  });

  it('can cancel editing', async () => {
    renderProfile();

    fireEvent.click(
      await screen.findByRole('button', { name: /Edit profile/i }),
    );

    fireEvent.click(screen.getByRole('button', { name: /Cancel/i }));

    expect(
      await screen.findByRole('button', { name: /Edit profile/i }),
    ).toBeInTheDocument();
  });

  it('adds a new skill', async () => {
    renderProfile();

    fireEvent.click(
      await screen.findByRole('button', { name: /Edit profile/i }),
    );

    fireEvent.change(screen.getByLabelText(/Skills/i), {
      target: { value: 'JavaScript' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(screen.getByText('JavaScript')).toBeInTheDocument();
  });

  it('does not add an empty skill', async () => {
    renderProfile();

    fireEvent.click(
      await screen.findByRole('button', { name: /Edit profile/i }),
    );

    fireEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(screen.getAllByText('React')).toHaveLength(1);
  });

  it('does not add a duplicate skill', async () => {
    renderProfile();

    fireEvent.click(
      await screen.findByRole('button', { name: /Edit profile/i }),
    );

    fireEvent.change(screen.getByLabelText(/Skills/i), {
      target: { value: 'React' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(screen.getAllByText('React')).toHaveLength(1);
  });

  it('removes a skill', async () => {
    renderProfile();

    fireEvent.click(
      await screen.findByRole('button', { name: /Edit profile/i }),
    );

    fireEvent.click(screen.getByRole('button', { name: 'Remove Python' }));

    expect(screen.queryByText('Python')).not.toBeInTheDocument();
  });

  it('saves profile changes', async () => {
    api.users.updateProfile.mockResolvedValue({
      ...fakeUser,
      course: 'BSc Software Engineering',
    });

    renderProfile();

    fireEvent.click(
      await screen.findByRole('button', { name: /Edit profile/i }),
    );

    fireEvent.change(screen.getByLabelText(/Course/i), {
      target: { value: 'BSc Software Engineering' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Save changes/i }));

    await waitFor(() => {
      expect(api.users.updateProfile).toHaveBeenCalledWith(
        'u_001',
        expect.objectContaining({
          course: 'BSc Software Engineering',
        }),
      );
    });

    expect(
      await screen.findByText('BSc Software Engineering'),
    ).toBeInTheDocument();
  });

  it('shows an error when saving fails', async () => {
    api.users.updateProfile.mockRejectedValue(
      new Error('Update failed'),
    );

    renderProfile();

    fireEvent.click(
      await screen.findByRole('button', { name: /Edit profile/i }),
    );

    fireEvent.click(screen.getByRole('button', { name: /Save changes/i }));

    expect(await screen.findByText('Update failed')).toBeInTheDocument();
  });

  it('shows the saving state while saving', async () => {
    let finishSaving;

    api.users.updateProfile.mockReturnValue(
      new Promise((resolve) => {
        finishSaving = resolve;
      }),
    );

    renderProfile();

    fireEvent.click(
      await screen.findByRole('button', { name: /Edit profile/i }),
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Save changes/i }),
    );

    expect(
      screen.getByRole('button', { name: /Saving…/i }),
    ).toBeDisabled();

    finishSaving(fakeUser);

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /Edit profile/i }),
      ).toBeInTheDocument();
    });
  });
});
