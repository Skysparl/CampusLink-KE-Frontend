import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import {
  KENYAN_UNIVERSITIES, YEAR_OF_STUDY, FIELD_OF_STUDY,
} from '../utils/constants';
import { validateEmail, validatePassword } from '../utils/validators';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import SocialAuthButtons from '../components/auth/SocialAuthButtons';

export default function Register() {
  const { register, socialLogin } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    school: KENYAN_UNIVERSITIES[0],
    course: '',
    fieldOfStudy: FIELD_OF_STUDY[0],
    yearOfStudy: YEAR_OF_STUDY[0],
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
    if (!validateEmail(form.email)) e.email = 'Enter a valid email address.';
    const pw = validatePassword(form.password);
    if (pw) e.password = pw;
    if (!form.course.trim()) e.course = 'Course is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await register(form);
      push('Account created!', 'success');
      navigate('/profile');
    } catch (err) {
      push(err.message || 'Registration failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocial = async (provider) => {
    setSubmitting(true);
    try {
      await socialLogin(provider);
      push(`Signed up with ${provider}`, 'success');
      navigate('/profile');
    } catch (err) {
      push(err.message || 'Social sign up failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-soft px-4 py-8">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-semibold text-primary-800">Create your account</h1>
        <p className="mt-1 text-sm text-ink-muted">Join verified Kenyan students.</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
          <Input
            label="Full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            error={errors.fullName}
            autoComplete="name"
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
            autoComplete="email"
            placeholder="you@university.ac.ke or personal email"
          />
          <Input
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            autoComplete="new-password"
          />

          <div className="flex flex-col gap-1">
            <label htmlFor="school" className="text-sm font-medium text-ink-soft">School</label>
            <select
              id="school"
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
            error={errors.course}
            placeholder="e.g. BSc Software Engineering"
          />

          <div className="flex flex-col gap-1">
            <label htmlFor="field" className="text-sm font-medium text-ink-soft">Field of study</label>
            <select
              id="field"
              value={form.fieldOfStudy}
              onChange={(e) => setForm({ ...form, fieldOfStudy: e.target.value })}
              className="rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm"
            >
              {FIELD_OF_STUDY.map((f) => <option key={f}>{f}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="year" className="text-sm font-medium text-ink-soft">Year of study</label>
            <select
              id="year"
              value={form.yearOfStudy}
              onChange={(e) => setForm({ ...form, yearOfStudy: e.target.value })}
              className="rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm"
            >
              {YEAR_OF_STUDY.map((y) => <option key={y}>{y}</option>)}
            </select>
          </div>

          <Button type="submit" disabled={submitting}>
            {submitting ? 'Creating…' : 'Create account'}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-surface-border" />
          <span className="text-xs uppercase text-ink-muted">or</span>
          <span className="h-px flex-1 bg-surface-border" />
        </div>

        <SocialAuthButtons onSocial={handleSocial} disabled={submitting} />

        <p className="mt-6 text-sm text-center text-ink-muted">
          Already have an account? <Link to="/login" className="font-medium">Log in</Link>
        </p>
      </Card>
    </div>
  );
}