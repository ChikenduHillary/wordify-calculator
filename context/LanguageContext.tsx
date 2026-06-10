import React, { createContext, useContext, useState, ReactNode } from 'react';
import { LANGUAGES, DEFAULT_LANGUAGE, type AppLanguage } from '../constants/languages';

interface LanguageContextValue {
  language:    AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language:    DEFAULT_LANGUAGE,
  setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<AppLanguage>(DEFAULT_LANGUAGE);
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = (): LanguageContextValue => useContext(LanguageContext);
