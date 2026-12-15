import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { KENYAN_UNIVERSITIES, YEAR_OF_STUDY, FIELD_OF_STUDY } from '../utils/constants';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Avatar from '../components/ui/Avatar';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { push } = useToast();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    school: '', course: '', fieldOfStudy: '', yearOfStudy: '', skills: [], skillInput: '',
  });

  useEffect(() => {
    if (user) {
      setForm({
        school: user.school || '',
        course: user.course || '',
        fieldOfStudy: user.fieldOfStudy || FIELD_OF_STUDY[0],
        yearOfStudy: user.yearOfStudy || YEAR_OF_STUDY[0],
        skills: user.skills || [],
        skillInput: '',
      });
    }
  }, [user]);

  if (!user) return null;

  const addSkill = () => {
    const s = form.skillInput.trim();
    if (!s || form.skills.includes(s)) return;
    setForm({ ...form, skills: [...form.skills, s], skillInput: '' });
  };

  const removeSkill = (s) =>
    setForm({ ...form, skills: form.skills.filter((x) => x !== s) });

  const save = async () => {
    setSaving(true);
    try {
      await updateProfile({
        school: form.school,
        course: form.course,
        fieldOfStudy: form.fieldOfStudy,
        yearOfStudy: form.yearOfStudy,
        skills: form.skills,
      });
      push('Profile updated', 'success');
      setEditing(false);
    } catch (err) {
      push(err.message || 'Update failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl flex flex-col gap-4">
      <Card>
        <div className="flex items-start gap-4">
          <Avatar name={user.fullName} size="lg" src={user.avatarUrl} />
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-primary-800">{user.fullName}</h1>
            <p className="text-sm text-ink-muted">{user.email}</p>
          </div>
          {!editing && (
            <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
              Edit profile
            </Button>
          )}
        </div>
      </Card>

      <Card>
        <h2 className="mb-4 text-lg font-semibold text-primary-800">Academic info</h2>
        {editing ? (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="p-school" className="text-sm font-medium text-ink-soft">School</label>
              <select
                id="p-school"
                value={form.school}
                onChange={(e) => setForm({ ...form, school: e.target.value })}
                className="rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm"
              >
                {KENYAN_UNIVERSITIES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            <Input
              label="Course"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
            />

            <div className="flex flex-col gap-1">
              <label htmlFor="p-field" className="text-sm font-medium text-ink-soft">Field of study</label>
              <select
                id="p-field"
                value={form.fieldOfStudy}
                onChange={(e) => setForm({ ...form, fieldOfStudy: e.target.value })}
                className="rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm"
              >
                {FIELD_OF_STUDY.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="p-year" className="text-sm font-medium text-ink-soft">Year of study</label>
              <select
                id="p-year"
                value={form.yearOfStudy}
                onChange={(e) => setForm({ ...form, yearOfStudy: e.target.value })}
                className="rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm"
              >
                {YEAR_OF_STUDY.map((y) => <option key={y}>{y}</option>)}
              </select>
            </div>

            <div>
              <label htmlFor="p-skill" className="text-sm font-medium text-ink-soft">Skills</label>
              <div className="mt-1 flex gap-2">
                <input
                  id="p-skill"
                  value={form.skillInput}
                  onChange={(e) => setForm({ ...form, skillInput: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder="e.g. React, Accounting, Teaching"
                  className="flex-1 rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm"
                />
                <Button size="sm" onClick={addSkill}>Add</Button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {form.skills.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700"
                  >
                    {s}
                    <button
                      type="button"
                      aria-label={`Remove ${s}`}
                      onClick={() => removeSkill(s)}
                      className="text-primary-500 hover:text-danger"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={save} disabled={saving}>
                {saving ? 'Saving…' : 'Save changes'}
              </Button>
              <Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </div>
        ) : (
          <dl className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase text-ink-muted">School</dt>
              <dd className="font-medium">{user.school || '—'}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-ink-muted">Course</dt>
              <dd className="font-medium">{user.course || '—'}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-ink-muted">Field</dt>
              <dd className="font-medium">{user.fieldOfStudy || '—'}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-ink-muted">Year</dt>
              <dd className="font-medium">{user.yearOfStudy || '—'}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase text-ink-muted">Skills</dt>
              <dd className="mt-1 flex flex-wrap gap-2">
                {(user.skills || []).length === 0
                  ? <span className="text-ink-muted">No skills added yet.</span>
                  : user.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700"
                    >
                      {s}
                    </span>
                  ))}
              </dd>
            </div>
          </dl>
        )}
      </Card>
    </div>
  );
}