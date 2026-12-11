import React from 'react';
import { Menu, Search } from 'lucide-react';
import type { Route } from '../lib/router';
import type { ThemeMode } from '../lib/storage';
import { useI18n } from '../i18n/I18nContext';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSelector } from './LanguageSelector';

interface TopBarProps {
  route: Route;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (route: Route) => void;
  onOpenSearch: () => void;
  onOpenGlossary: () => void;
  onToggleMobileNav?: () => void;
  showNavToggle?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  route,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenSearch,
  onOpenGlossary,
  onToggleMobileNav,
  showNavToggle,
}) => {
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur-xs px-3 sm:px-6">
      <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Brand wordmark (+ mobile menu trigger when inside lesson) */}
        <div className="flex items-center gap-2 shrink-0">
          {showNavToggle && onToggleMobileNav && (
            <button
              type="button"
              onClick={onToggleMobileNav}
              aria-label={t('openMenu')}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink)] cursor-pointer shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
          )}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'home' });
            }}
            className="font-serif-heading text-lg sm:text-xl font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0"
          >
            {t('brandName')}
          </a>
        </div>

        {/* Zone 2: Clean single-line text nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'home' });
            }}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[var(--ink)] ${
              route.view === 'home'
                ? 'text-[var(--accent)] underline underline-offset-8 decoration-2'
                : 'text-[var(--ink-2)]'
            }`}
          >
            {t('navOverview')}
          </a>
          <a
            href="#/path"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'path' });
            }}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[var(--ink)] ${
              route.view === 'path'
                ? 'text-[var(--accent)] underline underline-offset-8 decoration-2'
                : 'text-[var(--ink-2)]'
            }`}
          >
            {t('navPath')}
          </a>
          <a
            href="#/lesson/m2-1-loan-vs-murabaha-vs-mudarabah/0"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'lesson', lessonId: 'm2-1-loan-vs-murabaha-vs-mudarabah', stepIndex: 0 });
            }}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[var(--ink)] ${
              route.view === 'lesson'
                ? 'text-[var(--accent)] underline underline-offset-8 decoration-2'
                : 'text-[var(--ink-2)]'
            }`}
          >
            {t('navLessons')}
          </a>
          <button
            type="button"
            onClick={onOpenGlossary}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[var(--ink)] cursor-pointer ${
              route.view === 'glossary'
                ? 'text-[var(--accent)] underline underline-offset-8 decoration-2'
                : 'text-[var(--ink-2)]'
            }`}
          >
            {t('navGlossary')}
          </button>
        </nav>

        {/* Zone 3: Language + Search + Theme Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageSelector />
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t('searchBtn')}
            className="inline-flex items-center justify-center gap-2 h-9 w-9 sm:w-auto sm:px-3 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-xs font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{t('searchBtn')}</span>
            <kbd className="hidden lg:inline font-mono-num text-[10px] opacity-70">⌘K</kbd>
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
};
