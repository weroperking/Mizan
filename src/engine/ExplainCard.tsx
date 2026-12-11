import React from 'react';
import { Info } from 'lucide-react';
import type { GlossaryTerm, Step } from '../types/types';
import { GlossaryText } from './GlossaryText';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';

interface ExplainCardProps {
  step: Step;
  stepIndex: number;
  totalSteps: number;
  interaction: Record<string, any>;
  verifyItems: { key: string; claim: string }[];
  glossaryMap: Record<string, GlossaryTerm>;
  onOpenGlossary: (termId: string) => void;
}

export const ExplainCard: React.FC<ExplainCardProps> = ({
  step,
  stepIndex,
  totalSteps,
  interaction,
  verifyItems,
  glossaryMap,
  onOpenGlossary,
}) => {
  const { t } = useI18n();
  const dynamicText = step.dynamicNote ? step.dynamicNote(interaction) : '';
  const stepVerifies = (step.verifyKeys ?? [])
    .map((k) => verifyItems.find((v) => v.key === k))
    .filter((v): v is { key: string; claim: string } => Boolean(v));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-mono-num text-[var(--ink-2)]">
          {formatUI(t('stepOf'), { current: stepIndex + 1, total: totalSteps })}
        </span>
        {stepVerifies.length > 0 && (
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--gold-soft)] text-[var(--gold)]"
            title={t('flaggedReview')}
          >
            <Info className="w-3 h-3 shrink-0" />
            <span>{t('needsVerification')}</span>
          </span>
        )}
      </div>

      <h3 className="font-serif-heading text-lg font-semibold text-[var(--ink)] leading-snug">
        {step.title}
      </h3>

      <p className="text-[15px] leading-relaxed text-[var(--ink)]">
        <GlossaryText
          text={step.explain}
          glossaryMap={glossaryMap}
          onOpenGlossary={onOpenGlossary}
        />
      </p>

      {dynamicText && (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-3 text-sm text-[var(--ink)]">
          <span className="block text-[11px] font-semibold text-[var(--accent)] mb-1">
            {t('liveCalculation')}
          </span>
          <span className="leading-relaxed">
            <GlossaryText
              text={dynamicText}
              glossaryMap={glossaryMap}
              onOpenGlossary={onOpenGlossary}
            />
          </span>
        </div>
      )}

      {stepVerifies.length > 0 && (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--gold-soft)]/50 p-2.5 text-xs text-[var(--ink-2)]">
          <span className="font-semibold text-[var(--gold)] block mb-1">
            {t('flaggedReview')}
          </span>
          <ul className="list-disc ps-4 space-y-0.5">
            {stepVerifies.map((v) => (
              <li key={v.key}>{v.claim}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
