
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Communities from '../../pages/Communities';

const { listMock, joinMock, pushMock } = vi.hoisted(() => ({
  listMock: vi.fn(),
  joinMock: vi.fn(),
  pushMock: vi.fn(),
}));

vi.mock('../../services/api', () => ({
  api: {
    communities: {
      list: listMock,
      join: joinMock,
    },
  },
}));

vi.mock('../../hooks/useToast', () => ({
  useToast: () => ({ push: pushMock }),
}));

describe('Communities Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    listMock.mockResolvedValue([]);
    joinMock.mockResolvedValue({});
  });

  it('shows the page heading', async () => {
    render(<Communities />);

    expect(
      await screen.findByText('Campus Communities')
    ).toBeInTheDocument();
  });

  it('shows communities', async () => {
    listMock.mockResolvedValueOnce([
      {
        id: 1,
        name: 'Coding Club',
        description: 'A place for students who love coding.',
        memberCount: 20,
      },
    ]);

    render(<Communities />);

    expect(await screen.findByText('Coding Club')).toBeInTheDocument();
    expect(
      screen.getByText('A place for students who love coding.')
    ).toBeInTheDocument();
    expect(screen.getByText('20 members')).toBeInTheDocument();
  });

  it('shows a loading message', () => {
    listMock.mockReturnValue(new Promise(() => {}));

    render(<Communities />);

    expect(screen.getByText('Loading communities...')).toBeInTheDocument();
  });

  it('shows a message when there are no communities', async () => {
    render(<Communities />);

    expect(
      await screen.findByText('No communities available yet.')
    ).toBeInTheDocument();
  });

  it('allows a student to join a community', async () => {
    const user = userEvent.setup();

    listMock
      .mockResolvedValueOnce([
        {
          id: 1,
          name: 'Coding Club',
          description: 'Learn coding together.',
          memberCount: 20,
        },
      ])
      .mockResolvedValueOnce([
        {
          id: 1,
          name: 'Coding Club',
          description: 'Learn coding together.',
          memberCount: 21,
        },
      ]);

    render(<Communities />);

    await user.click(await screen.findByRole('button', {
      name: 'Join Community',
    }));

    await waitFor(() => {
      expect(joinMock).toHaveBeenCalledWith(1);
    });

    expect(await screen.findByText('21 members')).toBeInTheDocument();
    expect(pushMock).toHaveBeenCalledWith(
      'Community updated successfully!',
      'success'
    );
  });

  it('shows an error when communities cannot load', async () => {
    listMock.mockRejectedValueOnce(new Error('Network error'));

    render(<Communities />);

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith('Network error', 'error');
    });
  });

  it('shows an error when joining fails', async () => {
    const user = userEvent.setup();

    listMock.mockResolvedValueOnce([
      {
        id: 1,
        name: 'Coding Club',
        description: 'Learn coding together.',
        memberCount: 20,
      },
    ]);

    joinMock.mockRejectedValueOnce(new Error('Could not join'));

    render(<Communities />);

    await user.click(await screen.findByRole('button', {
      name: 'Join Community',
    }));

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith('Could not join', 'error');
    });
  });
});
