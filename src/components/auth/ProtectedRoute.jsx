import { Navigate, useLocation } from "react-router-dom";
import { useAUth } from '../../hooks/useAuth';
import spinner from '../ui/spinner';

export default function ProtectedRouted({ children }) {
    const { user, loading } = useAuth();
    const Location = useLocation();

    if (loading) return <spinner label="checking session..."/>;
    if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace /
    >;
    return children;
}