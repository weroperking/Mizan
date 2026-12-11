import React from 'react';
import type { GlossaryTerm, SchoolsDiffer } from '../types/types';
import { GlossaryText } from './GlossaryText';
import { useI18n } from '../i18n/I18nContext';

interface SchoolsPanelProps {
  schoolsDiffer: SchoolsDiffer[];
  classicalVsModern: string;
  glossaryMap: Record<string, GlossaryTerm>;
  onOpenGlossary: (termId: string) => void;
}

export const SchoolsPanel: React.FC<SchoolsPanelProps> = ({
  schoolsDiffer,
  classicalVsModern,
  glossaryMap,
  onOpenGlossary,
}) => {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-4">
      <section aria-label={t('whereScholarsDiffer')} className="flex flex-col gap-3">
        <h3 className="font-serif-heading text-base font-semibold text-[var(--ink)]">
          {t('whereScholarsDiffer')}
        </h3>
        {schoolsDiffer.map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)]/50 p-3 flex flex-col gap-2"
          >
            <div className="text-xs font-semibold text-[var(--ink)]">{item.topic}</div>
            <div className="flex flex-col gap-2">
              {item.positions.map((pos, pIdx) => (
                <div key={pIdx} className="text-xs leading-relaxed text-[var(--ink-2)]">
                  <span className="font-semibold text-[var(--ink)]">{pos.school}: </span>
                  <GlossaryText
                    text={pos.view}
                    glossaryMap={glossaryMap}
                    onOpenGlossary={onOpenGlossary}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section
        aria-label={t('classicalVsModernHeading')}
        className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5 flex flex-col gap-1.5"
      >
        <h4 className="text-xs font-semibold text-[var(--accent)]">
          {t('classicalVsModernHeading')}
        </h4>
        <p className="text-xs leading-relaxed text-[var(--ink)]">
          <GlossaryText
            text={classicalVsModern}
            glossaryMap={glossaryMap}
            onOpenGlossary={onOpenGlossary}
          />
        </p>
      </section>
    </div>
  );
};
