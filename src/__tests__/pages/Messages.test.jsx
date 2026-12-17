
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Messages from '../../pages/Messages';

const { searchMock, listMock, sendMock, pushMock } = vi.hoisted(() => ({
  searchMock: vi.fn(),
  listMock: vi.fn(),
  sendMock: vi.fn(),
  pushMock: vi.fn(),
}));

vi.mock('../../services/api', () => ({
  api: {
    isMock: true,
    users: { search: searchMock },
    messages: {
      list: listMock,
      send: sendMock,
    },
  },
}));

vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => ({
    user: { id: 1, fullName: 'John Student' },
  }),
}));

vi.mock('../../hooks/useToast', () => ({
  useToast: () => ({ push: pushMock }),
}));

describe('Messages Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    searchMock.mockResolvedValue([
      { id: 1, fullName: 'John Student', school: 'Moringa School' },
      { id: 2, fullName: 'Amina Hassan', school: 'Moringa School' },
    ]);

    listMock.mockResolvedValue([]);

    sendMock.mockResolvedValue({
      id: 10,
      senderId: 1,
      content: 'Hello Amina!',
    });
  });

  it('shows the page heading', () => {
    render(<Messages />);
    expect(screen.getByText('Messages')).toBeInTheDocument();
  });

  it('shows other students', async () => {
    render(<Messages />);

    expect(await screen.findByText('Amina Hassan')).toBeInTheDocument();
    expect(screen.queryByText('John Student')).not.toBeInTheDocument();
  });

  it('shows a message when there are no other students', async () => {
    searchMock.mockResolvedValueOnce([]);

    render(<Messages />);

    expect(
      await screen.findByText('No other students found.')
    ).toBeInTheDocument();
  });

  it('allows a student to select another student', async () => {
    const user = userEvent.setup();
    render(<Messages />);

    await user.click(
      await screen.findByRole('button', { name: /Amina Hassan/ })
    );

    expect(screen.getAllByText('Amina Hassan').length).toBe(2);
  });

  it('shows messages after selecting a student', async () => {
    const user = userEvent.setup();

    listMock.mockResolvedValue([
      { id: 5, senderId: 2, content: 'Hello John!' },
    ]);

    render(<Messages />);

    await user.click(
      await screen.findByRole('button', { name: /Amina Hassan/ })
    );

    expect(await screen.findByText('Hello John!')).toBeInTheDocument();
  });

  it('shows a message when the conversation is empty', async () => {
    const user = userEvent.setup();
    render(<Messages />);

    await user.click(
      await screen.findByRole('button', { name: /Amina Hassan/ })
    );

    expect(
      await screen.findByText('No messages yet. Start the conversation!')
    ).toBeInTheDocument();
  });

  it('allows a student to send a message', async () => {
    const user = userEvent.setup();

    listMock.mockResolvedValue([
      { id: 5, senderId: 2, content: 'Hello John!' },
    ]);

    render(<Messages />);

    await user.click(
      await screen.findByRole('button', { name: /Amina Hassan/ })
    );

    await screen.findByText('Hello John!');

    await user.type(
      screen.getByPlaceholderText('Write a message...'),
      'Hello Amina!'
    );

    await user.click(screen.getByRole('button', { name: 'Send' }));

    await waitFor(() => {
      expect(sendMock).toHaveBeenCalledWith({
        conversationId: '1_2',
        senderId: 1,
        receiverId: 2,
        content: 'Hello Amina!',
      });
    });
  });

  it('shows an error when sending a message fails', async () => {
    const user = userEvent.setup();

    sendMock.mockRejectedValueOnce(new Error('Message failed'));

    render(<Messages />);

    await user.click(
      await screen.findByRole('button', { name: /Amina Hassan/ })
    );

    await user.type(
      await screen.findByPlaceholderText('Write a message...'),
      'Hello!'
    );

    await user.click(screen.getByRole('button', { name: 'Send' }));

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith('Message failed', 'error');
    });
  });
});

describe('Messages page against the real server', () => {
  it('shows a coming soon notice', async () => {
    const { api } = await import('../../services/api');
    api.isMock = false;
    render(<Messages />);
    expect(screen.getByText(/coming soon/i)).toBeInTheDocument();
    api.isMock = true;
  });
});
