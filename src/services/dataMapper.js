// Translates posts, communities and opportunities between the server's shape and the screens'.

export const fromServerPost = (p) => ({
  id: p.id,
  type: p.post_type,
  title: p.title,
  body: p.content,
  tags: p.roles_needed ? p.roles_needed.split(',').map((t) => t.trim()).filter(Boolean) : [],
  createdAt: p.created_at,
  likes: 0,
  commentCount: 0,
  // The server sends only the author's id, so a name is not available yet.
  author: { id: p.author_id, fullName: 'Student', school: '', avatarUrl: null },
});

export const toServerPost = ({ type, title, body }) => ({
  post_type: type,
  title,
  content: body || title,
});

export const fromServerCommunity = (c) => ({
  id: c.id,
  name: c.name,
  type: c.category,
  description: c.description || `${c.category} community · ${c.school}`,
  memberCount: c.member_count ?? null,
  joined: Boolean(c.joined),
});

export const fromServerOpportunity = (o) => ({
  id: o.id,
  title: o.title,
  type: o.opportunity_type,
  organization: o.organization,
  description: o.description || '',
  deadline: o.deadline ? String(o.deadline).slice(0, 10) : 'Not stated',
  location: o.location,
  verified: Boolean(o.is_verified),
  applyUrl: o.application_url,
  tags: [],
});
