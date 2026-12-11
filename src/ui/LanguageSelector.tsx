import React from 'react';
import { Globe } from 'lucide-react';
import { LANGUAGES, type LangCode } from '../i18n/languages';
import { useI18n } from '../i18n/I18nContext';

export const LanguageSelector: React.FC = () => {
  const { lang, setLang, t } = useI18n();

  return (
    <div className="relative inline-flex items-center h-9 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors shrink-0">
      <Globe className="w-3.5 h-3.5 text-[var(--ink-2)] pointer-events-none ms-2.5 shrink-0" />
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as LangCode)}
        aria-label={t('langLabel')}
        title={t('langLabel')}
        className="h-full bg-transparent text-xs font-medium text-[var(--ink)] ps-1.5 pe-2.5 focus:outline-none cursor-pointer max-w-[104px] sm:max-w-[138px] truncate"
      >
        {LANGUAGES.map((item) => (
          <option
            key={item.code}
            value={item.code}
            className="bg-[var(--surface)] text-[var(--ink)]"
          >
            {item.nativeName}
          </option>
        ))}
      </select>
    </div>
  );
};
