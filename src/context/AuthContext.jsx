import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, tokenStore } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const token = tokenStore.get();
    if (!token) {
      setLoading(false);
      return;
    }
    api.auth.me()
      .then((u) => mounted && setUser(u))
      .catch(() => tokenStore.clear())
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  const login = async (creds) => {
    const { token, user: u } = await api.auth.login(creds);
    tokenStore.set(token);
    setUser(u);
    return u;
  };

  const register = async (payload) => {
    const { token, user: u } = await api.auth.register(payload);
    tokenStore.set(token);
    setUser(u);
    return u;
  };

  const socialLogin = async (provider) => {
    const { token, user: u } = await api.auth.socialLogin(provider);
    tokenStore.set(token);
    setUser(u);
    return u;
  };

  const logout = () => {
    tokenStore.clear();
    setUser(null);
  };

  const updateProfile = async (patch) => {
    if (!user) return null;
    const updated = await api.users.updateProfile(user.id, patch);
    setUser(updated);
    return updated;
  };

  const value = useMemo(
    () => ({ user, loading, login, register, socialLogin, logout, updateProfile }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };