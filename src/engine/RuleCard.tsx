import React from 'react';
import { AlertTriangle, CheckCircle2, Info, Scale, Sparkles, XCircle } from 'lucide-react';
import type { RuleCard as RuleCardType, RulingStatus } from '../types/types';
import { useI18n } from '../i18n/I18nContext';
import type { UIKey } from '../i18n/ui';

interface RuleCardProps {
  ruleCard?: RuleCardType;
  onSwitchToSchools?: () => void;
}

const STATUS_META: Record<
  RulingStatus,
  { labelKey: UIKey; bg: string; fg: string; Icon: React.FC<{ className?: string }> }
> = {
  permitted: {
    labelKey: 'statusPermitted',
    bg: 'bg-[var(--ok-soft)]',
    fg: 'text-[var(--ok)]',
    Icon: CheckCircle2,
  },
  prohibited: {
    labelKey: 'statusProhibited',
    bg: 'bg-[var(--rose-soft)]',
    fg: 'text-[var(--rose)]',
    Icon: XCircle,
  },
  disputed: {
    labelKey: 'statusDisputed',
    bg: 'bg-[var(--gold-soft)]',
    fg: 'text-[var(--gold)]',
    Icon: AlertTriangle,
  },
  obligatory: {
    labelKey: 'statusObligatory',
    bg: 'bg-[var(--accent-soft)]',
    fg: 'text-[var(--accent)]',
    Icon: Scale,
  },
  recommended: {
    labelKey: 'statusRecommended',
    bg: 'bg-[var(--ok-soft)]',
    fg: 'text-[var(--ok)]',
    Icon: Sparkles,
  },
  neutral: {
    labelKey: 'statusNeutral',
    bg: 'bg-[var(--surface-2)]',
    fg: 'text-[var(--ink-2)]',
    Icon: Info,
  },
};

export const RuleCard: React.FC<RuleCardProps> = ({ ruleCard, onSwitchToSchools }) => {
  const { t } = useI18n();

  if (!ruleCard) {
    return (
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-2)]/60 p-4 text-sm text-[var(--ink-2)]">
        {t('noRuleCard')}
      </div>
    );
  }

  const meta = STATUS_META[ruleCard.status] ?? STATUS_META.neutral;
  const StatusIcon = meta.Icon;

  const statusBadge = (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${meta.bg} ${meta.fg}`}
    >
      <StatusIcon className="w-3.5 h-3.5 shrink-0" />
      <span>{t(meta.labelKey)}</span>
    </span>
  );

  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-arabic text-2xl font-bold text-[var(--ink)]" dir="rtl" lang="ar">
            {ruleCard.arabic}
          </div>
          <div className="text-sm font-semibold text-[var(--ink)] mt-0.5">
            {ruleCard.transliteration}
          </div>
          <div className="text-xs text-[var(--ink-2)]">{ruleCard.gloss}</div>
        </div>

        {ruleCard.status === 'disputed' && onSwitchToSchools ? (
          <button
            type="button"
            onClick={onSwitchToSchools}
            className="cursor-pointer hover:opacity-85 transition-opacity shrink-0"
            title={t('whereScholarsDiffer')}
          >
            {statusBadge}
          </button>
        ) : (
          <div className="shrink-0">{statusBadge}</div>
        )}
      </div>

      <div className="pt-2.5 border-t border-[var(--line)] text-sm text-[var(--ink)] leading-relaxed">
        {ruleCard.ruling}
      </div>

      {ruleCard.status === 'disputed' && onSwitchToSchools && (
        <button
          type="button"
          onClick={onSwitchToSchools}
          className="self-start text-xs font-medium text-[var(--gold)] hover:underline cursor-pointer"
        >
          {t('seeSchoolsLink')}
        </button>
      )}
    </div>
  );
};
