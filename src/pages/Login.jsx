import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { validateEmail, validateRequired } from '../utils/validators';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import SocialAuthButtons from '../components/auth/SocialAuthButtons';

export default function Login() {
  const { login, socialLogin } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e = {};
    if (!validateEmail(form.email)) e.email = 'Enter a valid email address.';
    const pw = validateRequired(form.password, 'Password');
    if (pw) e.password = pw;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await login(form);
      push('Welcome back!', 'success');
      navigate('/feed');
    } catch (err) {
      push(err.message || 'Login failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocial = async (provider) => {
    setSubmitting(true);
    try {
      await socialLogin(provider);
      push(`Signed in with ${provider}`, 'success');
      navigate('/feed');
    } catch (err) {
      push(err.message || 'Social login failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-soft px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-semibold text-primary-800">Log in to CampusLink KE</h1>
        <p className="mt-1 text-sm text-ink-muted">Connect with verified Kenyan students.</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            error={errors.email}
            placeholder="you@university.ac.ke or personal email"
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
            autoComplete="current-password"
          />
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Logging in…' : 'Log in'}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-surface-border" />
          <span className="text-xs uppercase text-ink-muted">or</span>
          <span className="h-px flex-1 bg-surface-border" />
        </div>

        <SocialAuthButtons onSocial={handleSocial} disabled={submitting} />

        <p className="mt-6 text-sm text-center text-ink-muted">
          New here? <Link to="/register" className="font-medium">Create an account</Link>
        </p>
      </Card>
    </div>
  );
}