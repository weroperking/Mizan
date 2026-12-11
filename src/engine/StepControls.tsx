import React from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';

interface StepControlsProps {
  stepIndex: number;
  totalSteps: number;
  playing: boolean;
  reducedMotion: boolean;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onSelectStep: (idx: number) => void;
  onReset?: () => void;
  hasQuiz?: boolean;
  onOpenQuiz?: () => void;
}

export const StepControls: React.FC<StepControlsProps> = ({
  stepIndex,
  totalSteps,
  playing,
  reducedMotion,
  onPrev,
  onNext,
  onTogglePlay,
  onSelectStep,
  onReset,
  hasQuiz,
  onOpenQuiz,
}) => {
  const { t } = useI18n();
  const isFirst = stepIndex <= 0;
  const isLast = stepIndex >= totalSteps - 1;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          aria-label={t('prevLabel')}
          className="inline-flex items-center justify-center h-9 px-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink)] text-sm font-medium disabled:opacity-40 hover:border-[var(--accent)] transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
          <span className="hidden sm:inline ms-1">{t('prevLabel')}</span>
        </button>

        {!reducedMotion && (
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={playing ? t('pauseLabel') : t('playLabel')}
            className="inline-flex items-center justify-center h-9 px-3 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 rtl:rotate-180" />}
            <span className="ms-1.5 text-xs font-semibold">
              {playing ? t('pauseLabel') : t('playLabel')}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          aria-label={t('nextLabel')}
          className="inline-flex items-center justify-center h-9 px-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink)] text-sm font-medium disabled:opacity-40 hover:border-[var(--accent)] transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          <span className="hidden sm:inline me-1">{t('nextLabel')}</span>
          <ChevronRight className="w-4 h-4 rtl:rotate-180" />
        </button>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            aria-label={t('restartLabel')}
            title={t('restartLabel')}
            className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-[var(--line)] text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Step scrubber */}
      <div className="flex items-center gap-2 overflow-x-auto max-w-full py-0.5" role="tablist" aria-label={t('stepOfShort')}>
        {Array.from({ length: totalSteps }).map((_, i) => {
          const active = i === stepIndex;
          const passed = i < stepIndex;
          return (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={formatUI(t('stepOfShort'), { current: i + 1, total: totalSteps })}
              onClick={() => onSelectStep(i)}
              className={`h-7 min-w-[28px] px-2 rounded-full text-xs font-mono-num font-medium transition-colors cursor-pointer shrink-0 ${
                active
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : passed
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'bg-[var(--surface-2)] text-[var(--ink-2)] hover:text-[var(--ink)]'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="text-xs text-[var(--ink-2)] font-mono-num whitespace-nowrap">
          {formatUI(t('stepOfShort'), { current: stepIndex + 1, total: totalSteps })}
        </span>
        {isLast && hasQuiz && onOpenQuiz && (
          <button
            type="button"
            onClick={onOpenQuiz}
            className="h-8 px-3 rounded-lg bg-[var(--gold)] text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            {t('takeQuizLabel')}
          </button>
        )}
      </div>
    </div>
  );
};
