import { createContext, useContext } from 'react';
import { toast } from 'sonner';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export const AuthCtx = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('elite_user', null);
  const [users, setUsers] = useLocalStorage('elite_users', []);

  const normalizeEmail = (value = '') => value.trim().toLowerCase();

  const buildUser = (input, role = 'user', provider = 'email') => ({
    id: input.id || `u_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    email: normalizeEmail(input.email),
    name: input.name || [input.first, input.last].filter(Boolean).join(' ').trim() || normalizeEmail(input.email).split('@')[0],
    role,
    phone: input.phone || '',
    provider,
    password: input.password ?? '',
  });

  const login = async (email, pass) => {
    const normalizedEmail = normalizeEmail(email);

    if (normalizedEmail === 'admin@elitedoor.uz' && String(pass).trim() === 'elite123') {
      const adminUser = buildUser({ email: normalizedEmail, name: 'Elite Admin', password: 'elite123' }, 'admin', 'email');
      setUsers(prev => (prev.some(u => normalizeEmail(u.email) === normalizedEmail) ? prev : [adminUser, ...prev]));
      setUser({ ...adminUser, password: undefined });
      toast.success('Welcome, Admin');
      return { ok: true, user: { ...adminUser, password: undefined } };
    }

    const existing = users.find((u) => normalizeEmail(u.email) === normalizedEmail);
    if (!existing) {
      toast.error('No account found for this email. Please sign up first.');
      return { ok: false, user: null };
    }

    if (String(existing.password || '') !== String(pass).trim()) {
      toast.error('Incorrect password.');
      return { ok: false, user: null };
    }

    const safeUser = { ...existing, password: undefined };
    setUser(safeUser);
    toast.success(`Welcome back, ${safeUser.name}`);
    return { ok: true, user: safeUser };
  };

  const register = async (u) => {
    const email = normalizeEmail(u.email);
    const password = String(u.password || '').trim();

    if (!email || !password) {
      toast.error('Please enter your email and password.');
      return { ok: false, user: null };
    }

    if (users.some(item => normalizeEmail(item.email) === email)) {
      toast.error('This email is already registered.');
      return { ok: false, user: null };
    }

    const newUser = buildUser({ email, first: u.first, last: u.last, phone: u.phone, password }, 'user', 'email');
    setUsers(prev => [newUser, ...prev]);
    const safeUser = { ...newUser, password: undefined };
    setUser(safeUser);
    toast.success('Account created and logged in');
    return { ok: true, user: safeUser };
  };

  const socialLogin = async () => {
    const providerEmail = `google-${Date.now()}@elitedoor.uz`;
    const socialUser = buildUser({ email: providerEmail, name: 'Google User', password: '' }, 'user', 'google');
    setUsers(prev => (prev.some(u => normalizeEmail(u.email) === normalizeEmail(socialUser.email)) ? prev : [socialUser, ...prev]));
    const safeUser = { ...socialUser, password: undefined };
    setUser(safeUser);
    toast.success('Signed in with Google');
    return { ok: true, user: safeUser };
  };

  const logout = () => {
    setUser(null);
    toast('Logged out');
  };

  return (
    <AuthCtx.Provider value={{ user, users, login, register, logout, socialLogin }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
