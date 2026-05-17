import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import enCommon from '@/locales/en/common.json';
import viCommon from '@/locales/vi/common.json';

export const defaultNS = 'common';

export const resources = {
  en: { common: enCommon },
  vi: { common: viCommon },
} as const;

export const supportedLanguages = ['en', 'vi'] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: supportedLanguages,
    defaultNS,
    ns: [defaultNS],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
      lookupLocalStorage: 'react-ecc-starter:lang',
    },
  });

export default i18n;
