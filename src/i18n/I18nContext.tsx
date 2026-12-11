import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getInitialLang, saveLang } from '../lib/storage';
import { isRtl, type LangCode } from './languages';
import { formatUI, UI_STRINGS, type UIKey } from './ui';

interface I18nContextValue {
  lang: LangCode;
  dir: 'ltr' | 'rtl';
  setLang: (lang: LangCode) => void;
  t: (key: UIKey, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LangCode>(() => getInitialLang());

  const dir: 'ltr' | 'rtl' = isRtl(lang) ? 'rtl' : 'ltr';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = dir;
    }
    saveLang(lang);
  }, [lang, dir]);

  const setLang = useCallback((next: LangCode) => {
    setLangState(next);
  }, []);

  const t = useCallback(
    (key: UIKey, vars?: Record<string, string | number>) => {
      const dict = UI_STRINGS[lang] ?? UI_STRINGS.en;
      const raw = dict[key] ?? UI_STRINGS.en[key] ?? key;
      return formatUI(raw, vars);
    },
    [lang]
  );

  const value = useMemo<I18nContextValue>(
    () => ({ lang, dir, setLang, t }),
    [lang, dir, setLang, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
