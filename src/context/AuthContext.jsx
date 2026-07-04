import { createContext, useContext } from 'react';
import { toast } from 'sonner';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export const AuthCtx = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('elite_user', null);

  const login = async (email, _pass) => {
    if (email === 'admin@elitedoor.uz') {
      setUser({ id: 'a1', email, name: 'Elite Admin', role: 'admin' });
      toast.success('Welcome, Admin');
      return true;
    }
    setUser({ id: 'u_' + Date.now(), email, name: email.split('@')[0], role: 'user' });
    toast.success('Logged in');
    return true;
  };

  const register = async (u) => {
    setUser({ id: 'u_' + Date.now(), email: u.email, name: u.first, role: 'user', phone: u.phone });
    toast.success('Account created');
    return true;
  };

  const logout = () => {
    setUser(null);
    toast('Logged out');
  };

  return (
    <AuthCtx.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
