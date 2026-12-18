import { describe, it, expect } from 'vitest';
import { fromServerUser, toServerUser } from '../../services/userMapper';

describe('user mapper', () => {
  it('converts a server user for the screens', () => {
    const u = fromServerUser({ id: 1, full_name: 'A B', year_of_study: 2, skills: 'React, SQL' });
    expect(u).toMatchObject({ fullName: 'A B', yearOfStudy: 'Year 2', skills: ['React', 'SQL'] });
  });

  it('converts a form for the server and keeps partial edits partial', () => {
    expect(toServerUser({ yearOfStudy: 'Postgraduate', skills: ['React', 'SQL'] }))
      .toEqual({ year_of_study: 6, skills: 'React,SQL' });
  });
});

import { fromServerPost, toServerPost, fromServerOpportunity, fromServerCommunity } from '../../services/dataMapper';

describe('data mapper', () => {
  it('maps posts both ways', () => {
    expect(fromServerPost({ id: 1, post_type: 'idea', title: 'T', content: 'Body text here', author_id: 4 }))
      .toMatchObject({ type: 'idea', body: 'Body text here', author: { id: 4, fullName: 'Student' } });
    expect(fromServerPost({ id: 2, post_type: 'idea', title: 'T', content: 'Body text here', author_id: 4, author_name: 'Amina W', author_school: 'JKUAT' }).author)
      .toMatchObject({ fullName: 'Amina W', school: 'JKUAT' });
    expect(toServerPost({ type: 'idea', title: 'Title', body: '' }))
      .toEqual({ post_type: 'idea', title: 'Title', content: 'Title' });
  });

  it('maps opportunities so the page never crashes', () => {
    const o = fromServerOpportunity({ id: 1, title: 'T', opportunity_type: 'hackathon', organization: 'O', location: 'L', application_url: 'https://a.b', deadline: '2027-01-01T00:00:00', is_verified: true });
    expect(o).toMatchObject({ type: 'hackathon', verified: true, applyUrl: 'https://a.b', deadline: '2027-01-01', tags: [] });
  });

  it('maps communities', () => {
    expect(fromServerCommunity({ id: 1, name: 'N', category: 'Tech', school: 'National' }))
      .toMatchObject({ joined: false, memberCount: null });
  });
});
