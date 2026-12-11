import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, FileText, Layers, Search, X } from 'lucide-react';
import type { GlossaryTerm, Lesson } from '../types/types';
import { searchPlatform } from '../lib/search';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';

interface SearchBoxProps {
  open: boolean;
  onClose: () => void;
  lessonsList: Lesson[];
  glossary: GlossaryTerm[];
  onSelectLesson: (lessonId: string, stepIndex?: number) => void;
  onSelectGlossary: (termId: string) => void;
}

export const SearchBox: React.FC<SearchBoxProps> = ({
  open,
  onClose,
  lessonsList,
  glossary,
  onSelectLesson,
  onSelectGlossary,
}) => {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(
    () => searchPlatform(query, lessonsList, glossary),
    [query, lessonsList, glossary]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label={t('searchBtn')}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-[14px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-drawer)] overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--line)]">
          <Search className="w-4 h-4 text-[var(--ink-2)] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-2)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t('closeMenu')}
            className="p-1 rounded-md text-[var(--ink-2)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query.trim() ? (
            <div className="p-6 text-center text-xs text-[var(--ink-2)]">
              {t('searchEmptyHint')}
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--ink-2)]">
              {formatUI(t('searchNoResults'), { query })}
            </div>
          ) : (
            <ul className="flex flex-col gap-1">
              {results.map((r) => (
                <li key={`${r.kind}-${r.id}`}>
                  <button
                    type="button"
                    onClick={() => {
                      if (r.kind === 'lesson') {
                        onSelectLesson(r.id, r.stepIndex ?? 0);
                      } else if (r.kind === 'step') {
                        onSelectLesson(r.lessonId, r.stepIndex);
                      } else {
                        onSelectGlossary(r.id);
                      }
                      onClose();
                    }}
                    className="w-full text-start px-3 py-2.5 rounded-xl hover:bg-[var(--surface-2)] transition-colors flex items-start gap-3 cursor-pointer"
                  >
                    <span className="mt-0.5 text-[var(--accent)] shrink-0">
                      {r.kind === 'lesson' && <Layers className="w-4 h-4" />}
                      {r.kind === 'step' && <FileText className="w-4 h-4" />}
                      {r.kind === 'glossary' && <BookOpen className="w-4 h-4" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[var(--ink)] truncate">
                          {r.title}
                        </span>
                        <span className="text-[11px] text-[var(--ink-2)] shrink-0">
                          {r.kind === 'lesson'
                            ? t('kindLesson')
                            : r.kind === 'step'
                            ? t('kindStep')
                            : t('kindGlossary')}
                        </span>
                      </div>
                      <div className="text-xs text-[var(--ink-2)] truncate mt-0.5">
                        {r.subtitle}
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
