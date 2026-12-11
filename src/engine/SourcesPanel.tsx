import React from 'react';
import { ArrowRight, BookOpen, Info } from 'lucide-react';
import type { Source } from '../types/types';
import { useI18n } from '../i18n/I18nContext';
import { formatUI, type UIKey } from '../i18n/ui';

interface SourcesPanelProps {
  sources: Source[];
  verify: { key: string; claim: string }[];
  related?: { id: string; title: string }[];
  onNavigateLesson?: (lessonId: string) => void;
}

const SOURCE_TYPE_KEYS: Record<Source['type'], UIKey> = {
  quran: 'sourceQuran',
  hadith: 'sourceHadith',
  classical: 'sourceClassical',
  modern: 'sourceModern',
  standard: 'sourceStandard',
  chronicle: 'sourceChronicle',
};

export const SourcesPanel: React.FC<SourcesPanelProps> = ({
  sources,
  verify,
  related,
  onNavigateLesson,
}) => {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-4">
      <section aria-label={t('sourcesHeading')} className="flex flex-col gap-2.5">
        <h3 className="font-serif-heading text-base font-semibold text-[var(--ink)]">
          {t('sourcesHeading')}
        </h3>
        <ul className="flex flex-col gap-2">
          {sources.map((src, idx) => (
            <li
              key={idx}
              className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)]/45 p-3 flex items-start gap-2.5"
            >
              <BookOpen className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--ink)]">{src.title}</div>
                <div className="text-[11px] text-[var(--ink-2)] mt-0.5">
                  {src.author ? `${src.author} · ` : ''}
                  {t(SOURCE_TYPE_KEYS[src.type])}
                </div>
                {src.note && (
                  <div className="text-[11px] text-[var(--ink-2)] mt-1">{src.note}</div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {verify.length > 0 && (
        <section
          aria-label={t('needsVerification')}
          className="rounded-xl border border-[var(--line)] bg-[var(--gold-soft)]/45 p-3 flex flex-col gap-2"
        >
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--gold)]">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>{formatUI(t('verifySectionTitle'), { count: verify.length })}</span>
          </div>
          <p className="text-[11px] text-[var(--ink-2)]">
            {t('verifySectionNote')}
          </p>
          <ul className="list-disc ps-4 space-y-1 text-xs text-[var(--ink)]">
            {verify.map((item) => (
              <li key={item.key}>{item.claim}</li>
            ))}
          </ul>
        </section>
      )}

      {related && related.length > 0 && onNavigateLesson && (
        <section aria-label={t('relatedLessonsHeading')} className="flex flex-col gap-1.5 pt-1 border-t border-[var(--line)]">
          <div className="text-xs font-semibold text-[var(--ink-2)]">{t('relatedLessonsHeading')}</div>
          <div className="flex flex-wrap gap-2">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onNavigateLesson(rel.id)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
              >
                <span>{rel.title}</span>
                <ArrowRight className="w-3 h-3 rtl:rotate-180" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
