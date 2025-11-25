import { createContext, useContext, useState, ReactNode } from 'react';

interface LanguageContextValue {
  locale: string;
  setLocale: (lang: string) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'zh',
  setLocale: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState('zh');

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
