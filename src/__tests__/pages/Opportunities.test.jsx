
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Opportunities from '../../pages/Opportunities';

const { listMock, pushMock } = vi.hoisted(() => ({
  listMock: vi.fn(),
  pushMock: vi.fn(),
}));

vi.mock('../../services/api', () => ({
  api: {
    opportunities: {
      list: listMock,
    },
  },
}));

vi.mock('../../hooks/useToast', () => ({
  useToast: () => ({ push: pushMock }),
}));

const sampleOpportunities = [
  {
    id: 1,
    title: 'Software Internship',
    organization: 'ABC Company',
    type: 'internship',
    description: 'Learn software development.',
    location: 'Nairobi',
    deadline: '2027-01-30',
    tags: ['React', 'JavaScript'],
    verified: true,
    applyUrl: 'https://example.com/apply',
  },
  {
    id: 2,
    title: 'Student Scholarship',
    organization: 'XYZ Foundation',
    type: 'scholarship',
    description: 'Scholarship for students.',
    location: 'Kenya',
    deadline: '2027-02-20',
    tags: ['Education'],
    verified: false,
    applyUrl: 'https://example.com/scholarship',
  },
];

describe('Opportunities Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    listMock.mockResolvedValue(sampleOpportunities);
  });

  it('shows the page heading', () => {
    render(<Opportunities />);

    expect(screen.getByText('Opportunities')).toBeInTheDocument();
  });

  it('shows opportunities', async () => {
    render(<Opportunities />);

    expect(await screen.findByText('Software Internship')).toBeInTheDocument();
    expect(screen.getByText('ABC Company')).toBeInTheDocument();
    expect(screen.getByText('Nairobi')).toBeInTheDocument();
  });

  it('shows a loading message', () => {
    listMock.mockReturnValue(new Promise(() => {}));

    render(<Opportunities />);

    expect(screen.getByText('Loading opportunities...')).toBeInTheDocument();
  });

  it('shows verified opportunities', async () => {
    render(<Opportunities />);

    expect(await screen.findByText('✓ Verified')).toBeInTheDocument();
  });

  it('searches for opportunities', async () => {
    const user = userEvent.setup();

    render(<Opportunities />);

    const searchInput = screen.getByPlaceholderText(
      'Search opportunities...'
    );

    await user.type(searchInput, 'Scholarship');

    expect(screen.getByText('Student Scholarship')).toBeInTheDocument();
    expect(screen.queryByText('Software Internship')).not.toBeInTheDocument();
  });

  it('filters opportunities by type', async () => {
    const user = userEvent.setup();

    render(<Opportunities />);

    const filter = screen.getByRole('combobox');

    await user.selectOptions(filter, 'internship');

    expect(screen.getByText('Software Internship')).toBeInTheDocument();
    expect(screen.queryByText('Student Scholarship')).not.toBeInTheDocument();
  });

  it('shows a message when no opportunities are found', async () => {
    listMock.mockResolvedValueOnce([]);

    render(<Opportunities />);

    expect(
      await screen.findByText(
        'No opportunities found. Try another search or filter.'
      )
    ).toBeInTheDocument();
  });

  it('shows an error when opportunities cannot load', async () => {
    listMock.mockRejectedValueOnce(new Error('Network error'));

    render(<Opportunities />);

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith(
        'Network error',
        'error'
      );
    });
  });
});
