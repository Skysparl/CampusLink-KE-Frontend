// Translates between the server's user shape and the one the screens use.
const yearLabel = (n) => (n ? (n >= 6 ? 'Postgraduate' : `Year ${n}`) : '');

const yearNumber = (label) => {
  if (label === 'Postgraduate') return 6;
  const match = /^Year (\d)$/.exec(label || '');
  return match ? Number(match[1]) : null;
};

export function fromServerUser(u) {
  if (!u) return u;
  return {
    id: u.id,
    email: u.email,
    role: u.role,
    fullName: u.full_name,
    school: u.school || '',
    course: u.course || '',
    fieldOfStudy: u.field_of_study || '',
    yearOfStudy: yearLabel(u.year_of_study),
    skills: (u.skills || '').split(',').map((s) => s.trim()).filter(Boolean),
    avatarUrl: null,
  };
}

// Only fields present in the input are sent, so a partial edit stays partial.
export function toServerUser(data) {
  const out = {};
  if (data.email !== undefined) out.email = data.email;
  if (data.password !== undefined) out.password = data.password;
  if (data.fullName !== undefined) out.full_name = data.fullName;
  if (data.school !== undefined) out.school = data.school;
  if (data.course !== undefined) out.course = data.course;
  if (data.fieldOfStudy !== undefined) out.field_of_study = data.fieldOfStudy;
  if (data.yearOfStudy !== undefined) out.year_of_study = yearNumber(data.yearOfStudy);
  if (data.skills !== undefined) {
    out.skills = data.skills.map((s) => s.replaceAll(',', ' ').trim()).join(',');
  }
  return out;
}
