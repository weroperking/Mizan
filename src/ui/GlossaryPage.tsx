import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { GlossaryTerm } from '../types/types';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';

interface GlossaryPageProps {
  glossary: GlossaryTerm[];
  activeTermId?: string;
  onSelectTerm: (termId: string) => void;
}

export const GlossaryPage: React.FC<GlossaryPageProps> = ({
  glossary,
  activeTermId,
  onSelectTerm,
}) => {
  const { t } = useI18n();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return glossary;
    return glossary.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.transliteration.toLowerCase().includes(q) ||
        g.gloss.toLowerCase().includes(q) ||
        g.arabic.includes(q)
    );
  }, [query, glossary]);

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif-heading text-3xl font-semibold text-[var(--ink)]">
            {t('glossaryPageTitle')}
          </h1>
          <p className="text-sm text-[var(--ink-2)] mt-1">
            {t('glossaryPageSubtitle')}
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 h-10 rounded-lg border border-[var(--line)] bg-[var(--surface)] w-full sm:w-72">
          <Search className="w-4 h-4 text-[var(--ink-2)] shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('filterPlaceholder')}
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-2)] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.map((item) => {
          const active = item.id === activeTermId;
          return (
            <div
              key={item.id}
              onClick={() => onSelectTerm(item.id)}
              className={`rounded-[14px] border p-4 transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]/30'
                  : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/60'
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-[var(--ink)]">{item.term}</h2>
                  <div className="text-xs text-[var(--ink-2)]">{item.transliteration}</div>
                </div>
                <div className="font-arabic text-xl font-bold text-[var(--ink)] shrink-0" dir="rtl" lang="ar">
                  {item.arabic}
                </div>
              </div>
              <p className="text-sm text-[var(--ink)] leading-relaxed mt-2">{item.gloss}</p>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-sm text-[var(--ink-2)] text-center py-8">
          {formatUI(t('noGlossaryMatch'), { query })}
        </div>
      )}
    </div>
  );
};
