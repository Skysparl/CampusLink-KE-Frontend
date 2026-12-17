
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Discover from '../../pages/Discover';

// Mock the API and toast
const { searchMock, pushMock } = vi.hoisted(() => ({
  searchMock: vi.fn(),
  pushMock: vi.fn(),
}));

vi.mock('../../services/api', () => ({
  api: {
    users: {
      search: searchMock,
    },
  },
}));

vi.mock('../../hooks/useToast', () => ({
  useToast: () => ({ push: pushMock }),
}));

describe('Discover Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    searchMock.mockResolvedValue([]);
  });

  it('shows the page heading', () => {
    render(<Discover />);

    expect(screen.getByText('Discover Students')).toBeInTheDocument();
  });

  it('shows students', async () => {
    searchMock.mockResolvedValueOnce([
      {
        id: 1,
        fullName: 'Amina Hassan',
        school: 'Moringa School',
        course: 'Software Engineering',
        yearOfStudy: 2,
        skills: ['React', 'Python'],
      },
    ]);

    render(<Discover />);

    expect(await screen.findByText('Amina Hassan')).toBeInTheDocument();
    expect(screen.getByText('Moringa School')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
  });

  it('shows a loading message', () => {
    searchMock.mockReturnValue(new Promise(() => {}));

    render(<Discover />);

    expect(screen.getByText('Loading students...')).toBeInTheDocument();
  });

  it('searches for students', async () => {
    const user = userEvent.setup();

    render(<Discover />);

    const searchInput = screen.getByPlaceholderText(
      'Search by name or skill...'
    );

    await user.type(searchInput, 'Python');

    await waitFor(() => {
      expect(searchMock).toHaveBeenLastCalledWith({
        q: 'Python',
      });
    });
  });

  it('shows a message when no students are found', async () => {
    render(<Discover />);

    expect(
      await screen.findByText('No students found. Try another search.')
    ).toBeInTheDocument();
  });

  it('shows an error when loading fails', async () => {
    searchMock.mockRejectedValueOnce(new Error('Network error'));

    render(<Discover />);

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith(
        'Network error',
        'error'
      );
    });
  });
});
