import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import it from './it.json';
import en from './en.json';

const isBrowser = typeof window !== 'undefined';
// Impostato 'en' come default se non c'è nulla salvato
const savedLanguage = isBrowser ? window.localStorage.getItem('language') || 'en' : 'en';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      it: { translation: it },
      en: { translation: en },
    },
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });
}

export default i18n;  