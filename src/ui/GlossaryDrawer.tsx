import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { GlossaryTerm } from '../types/types';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';

interface GlossaryDrawerProps {
  open: boolean;
  activeTermId?: string;
  glossary: GlossaryTerm[];
  onClose: () => void;
  onSelectTerm: (termId: string) => void;
}

export const GlossaryDrawer: React.FC<GlossaryDrawerProps> = ({
  open,
  activeTermId,
  glossary,
  onClose,
  onSelectTerm,
}) => {
  const { t } = useI18n();
  const [filter, setFilter] = useState('');
  const activeRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (open && activeTermId) {
      setFilter('');
      window.setTimeout(() => {
        activeRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 60);
    }
  }, [open, activeTermId]);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return glossary;
    return glossary.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.transliteration.toLowerCase().includes(q) ||
        g.gloss.toLowerCase().includes(q) ||
        g.arabic.includes(q)
    );
  }, [filter, glossary]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-label={t('glossaryTitle')}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-[var(--surface)] border-s border-[var(--line)] shadow-[var(--shadow-drawer)] flex flex-col">
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-[var(--line)]">
          <div>
            <h2 className="font-serif-heading text-lg font-semibold text-[var(--ink)]">
              {t('glossaryTitle')}
            </h2>
            <p className="text-xs text-[var(--ink-2)]">
              {formatUI(t('glossaryDrawerSubtitle'), { count: glossary.length })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('closeMenu')}
            className="p-2 rounded-lg text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-2.5 border-b border-[var(--line)] bg-[var(--surface-2)]/50">
          <div className="flex items-center gap-2 px-3 h-9 rounded-lg border border-[var(--line)] bg-[var(--surface)]">
            <Search className="w-3.5 h-3.5 text-[var(--ink-2)] shrink-0" />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={t('filterPlaceholder')}
              className="w-full bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--ink-2)] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {filtered.map((item) => {
            const isActive = item.id === activeTermId;
            return (
              <div
                key={item.id}
                ref={isActive ? activeRef : undefined}
                onClick={() => onSelectTerm(item.id)}
                className={`rounded-xl border p-3.5 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/35'
                    : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/50'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-[var(--ink)]">{item.term}</div>
                    <div className="text-[11px] text-[var(--ink-2)]">{item.transliteration}</div>
                  </div>
                  <div className="font-arabic text-lg font-bold text-[var(--ink)] shrink-0" dir="rtl" lang="ar">
                    {item.arabic}
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink)] mt-2">{item.gloss}</p>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-xs text-[var(--ink-2)] text-center py-8">
              {formatUI(t('noGlossaryMatch'), { query: filter })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
