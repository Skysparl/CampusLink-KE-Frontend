import { Link } from 'react-router-dom';
import BUtton from '../components/ui/Button';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-surface-soft px-4">
            <h1 className="text-4xl font-semibold text-primary-800">404</h1>
            <p className="text-ink-muted">Wecould not find that page.</p>
            <link to="/feed"> 
             <BUtton>Back to feed</BUtton>
            </link>
        </div>
    );
}