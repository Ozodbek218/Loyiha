import { createContext, useContext } from 'react';
import { toast } from 'sonner';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { auth, googleProvider } from '../config/firebase.js';
import { signInWithPopup } from 'firebase/auth';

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
    avatar: input.avatar || '',
    provider,
    password: input.password ?? '',
  });

  const login = async (email, pass) => {
    const normalizedEmail = normalizeEmail(email);

    if (normalizedEmail === 'admin@elitedoor.uz' && String(pass).trim() === 'elite123') {
      const adminUser = buildUser({ email: normalizedEmail, name: 'Elite Admin', password: 'elite123' }, 'admin', 'email');
      setUsers(prev => (prev.some(u => normalizeEmail(u.email) === normalizedEmail) ? prev : [adminUser, ...prev]));
      setUser({ ...adminUser, password: undefined });
      toast.success('Siz adminsiz');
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
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      const googleUser = buildUser({
        email: firebaseUser.email,
        name: firebaseUser.displayName || 'Google User',
        phone: firebaseUser.phoneNumber || '',
        password: '',
      }, 'user', 'google');
      setUsers(prev => (prev.some(u => normalizeEmail(u.email) === normalizeEmail(googleUser.email)) ? prev : [googleUser, ...prev]));
      const safeUser = { ...googleUser, password: undefined };
      setUser(safeUser);
      toast.success('Signed in with Google');
      return { ok: true, user: safeUser };
    } catch (err) {
      if (err.code === 'auth/popup-closed-by-user') {
        toast.error('Google oynasi yopildi');
      } else {
        toast.error('Google bilan kirishda xatolik');
      }
      return { ok: false, user: null };
    }
  };

  const logout = () => {
    setUser(null);
    toast('Logged out');
  };

  const updateUser = (fields) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...fields };
      setUsers(prevUsers => prevUsers.map(u => u.id === updated.id ? { ...u, ...fields } : u));
      toast.success('Profil yangilandi');
      return updated;
    });
  };

  return (
    <AuthCtx.Provider value={{ user, users, login, register, logout, socialLogin, updateUser }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
