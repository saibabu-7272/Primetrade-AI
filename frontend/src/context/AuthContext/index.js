import { createContext, useEffect, useMemo, useState } from 'react';
import api from '../../services/api';

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const u = localStorage.getItem('user');
    if (token && u) setUser(JSON.parse(u));
    setLoading(false);
  }, []);

  const value = useMemo(() => ({
    user,
    login: async (email, password) => {
      const { data } = await api.post('/api/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
    },
    register: async (name, email, password) => {
      const { data } = await api.post('/api/auth/register', { name, email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
    },
    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
    }
  }), [user]);

  if (loading) return null;
  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
