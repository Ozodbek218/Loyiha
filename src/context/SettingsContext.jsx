import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const SettingsCtx = createContext();

const DEFAULTS = {
  logo: 'ELITE DOOR',
  subtitle: 'Tashkent • Since 2009',
  phone: '+998 94 398-25-55',
  phone2: '+998 20 016-08-52',
  email: 'hello@elitedoor.uz',
  address: 'Tashkent, Chilanzar',
  telegram: '@elitedoor',
  whatsapp: '+998 20 016-08-52',
  instagram: 'hojiakbar__255',
  tagline: 'Premium eshiklar va mebel — 2009 dan beri.',
  color: '#8B5E3C',
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useLocalStorage('elite_settings', DEFAULTS);

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <SettingsCtx.Provider value={{ settings, updateSetting, updateSettings }}>
      {children}
    </SettingsCtx.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsCtx);
}
