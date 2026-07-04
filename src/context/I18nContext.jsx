import { createContext, useContext } from 'react';
import { translations } from '../data/translations.js';

export const I18nCtx = createContext({
  lang: 'uz',
  setLang: () => {},
  t: translations.uz,
});

export const useI18n = () => useContext(I18nCtx);
