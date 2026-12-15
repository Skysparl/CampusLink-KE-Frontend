import { useContext } from 'react';
import { AuthContext } from '../context/Authcontext';

export function useAuth() {
    const ctx = useContext (AuthContext);
    if (!ctx) throw new Error('useAuth must be used within Authprovider');
    return ctx;
}
