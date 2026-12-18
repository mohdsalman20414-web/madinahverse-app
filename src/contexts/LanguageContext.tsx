import React, { createContext, useContext } from 'react';
import {
  type LanguageCode,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
  type TranslationDict,
} from '../i18n/translations';

interface LanguageContextValue {
  language: LanguageCode;
  dir: 'ltr' | 'rtl';
  isRtl: boolean;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  dir: 'ltr',
  isRtl: false,
  setLanguage: () => {},
  t: TRANSLATIONS.en,
});

interface LanguageProviderProps {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  language,
  setLanguage,
  children,
}) => {
  const meta = SUPPORTED_LANGUAGES.find((l) => l.code === language) ?? SUPPORTED_LANGUAGES[0];
  const value: LanguageContextValue = {
    language: meta.code,
    dir: meta.dir,
    isRtl: meta.dir === 'rtl',
    setLanguage,
    t: TRANSLATIONS[meta.code],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
