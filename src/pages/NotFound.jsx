import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-surface-soft px-4">
      <h1 className="text-4xl font-semibold text-primary-800">404</h1>
      <p className="text-ink-muted">We couldn’t find that page.</p>
      <Link to="/feed">
        <Button>Back to Feed</Button>
      </Link>
    </div>
  );
}