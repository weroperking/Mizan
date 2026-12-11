import React from 'react';
import { useI18n } from '../i18n/I18nContext';

interface FooterProps {
  onNavigateHome: () => void;
  onNavigatePath: () => void;
  onOpenGlossary: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigatePath,
  onOpenGlossary,
}) => {
  const { t } = useI18n();

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)]/70 py-5 px-4 sm:px-6 mt-auto">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--ink-2)]">
        <p>{t('footerDisclaimer')}</p>
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t('navOverview')}
          </button>
          <button
            type="button"
            onClick={onNavigatePath}
            className="hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t('navPath')}
          </button>
          <button
            type="button"
            onClick={onOpenGlossary}
            className="hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t('navGlossary')}
          </button>
        </div>
      </div>
    </footer>
  );
};
