import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { content } from '../data/content';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('en');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const isRTL = lang === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const t = useCallback((key) => {
    const keys = key.split('.');
    let value = content[lang];
    for (const k of keys) {
      if (value == null) return key;
      value = value[k];
    }
    return value ?? key;
  }, [lang]);

  const toggleLang = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setLangState(prev => prev === 'en' ? 'ar' : 'en');
      setTimeout(() => setIsTransitioning(false), 50);
    }, 300);
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang: toggleLang, t, dir, isRTL, isTransitioning }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
