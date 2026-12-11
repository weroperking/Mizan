import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { GlossaryTerm, Lesson, Module, SceneProps } from '../types/types';
import { navigate, parseHash, type Route } from '../lib/router';
import {
  getInitialTheme,
  loadProgress,
  saveProgress,
  saveTheme,
  type ProgressState,
  type ThemeMode,
} from '../lib/storage';
import { TopBar } from './TopBar';
import { LessonNav } from './LessonNav';
import { Home } from './Home';
import { PathMap } from './PathMap';
import { GlossaryPage } from './GlossaryPage';
import { GlossaryDrawer } from './GlossaryDrawer';
import { SearchBox } from './SearchBox';
import { Footer } from './Footer';
import { LessonPlayer } from '../engine/LessonPlayer';
import { useI18n } from '../i18n/I18nContext';
import { localizeGlossary, localizeLesson, localizeModules } from '../i18n/localize';

interface ShellProps {
  modules: Module[];
  lessons: Record<string, Lesson>;
  scenes: Record<string, React.FC<SceneProps>>;
  glossary: GlossaryTerm[];
}

export const Shell: React.FC<ShellProps> = ({
  modules,
  lessons,
  scenes,
  glossary,
}) => {
  const { lang, t } = useI18n();
  const [route, setRoute] = useState<Route>(() =>
    typeof window !== 'undefined' ? parseHash(window.location.hash) : { view: 'home' }
  );
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [glossaryDrawerOpen, setGlossaryDrawerOpen] = useState(false);
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<string | undefined>();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Sync theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Listen to hashchange
  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Global Cmd/Ctrl+K search shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const localizedModules = useMemo(
    () => localizeModules(modules, lang),
    [modules, lang]
  );

  const { localizedLessons, partialMap } = useMemo(() => {
    const out: Record<string, Lesson> = {};
    const partials: Record<string, boolean> = {};
    for (const [id, lesson] of Object.entries(lessons)) {
      const res = localizeLesson(lesson, lang);
      out[id] = res.lesson;
      partials[id] = res.isPartialTranslation;
    }
    return { localizedLessons: out, partialMap: partials };
  }, [lessons, lang]);

  const localizedGlossary = useMemo(
    () => localizeGlossary(glossary, lang),
    [glossary, lang]
  );

  const orderedLessonIds = useMemo(
    () => localizedModules.flatMap((m) => m.lessonIds).filter((id) => Boolean(localizedLessons[id])),
    [localizedModules, localizedLessons]
  );

  const lessonsList = useMemo(
    () => orderedLessonIds.map((id) => localizedLessons[id]),
    [orderedLessonIds, localizedLessons]
  );

  const glossaryMap = useMemo(() => {
    const map: Record<string, GlossaryTerm> = {};
    for (const g of localizedGlossary) {
      map[g.id.toLowerCase()] = g;
    }
    return map;
  }, [localizedGlossary]);

  const recommendedLessonId = useMemo(() => {
    return (
      orderedLessonIds.find((id) => !progress.completedLessons.includes(id)) ??
      orderedLessonIds[0] ??
      ''
    );
  }, [orderedLessonIds, progress.completedLessons]);

  const handleToggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }, []);

  const handleNavigate = useCallback((nextRoute: Route) => {
    navigate(nextRoute);
    setRoute(nextRoute);
  }, []);

  const handleOpenGlossaryDrawer = useCallback((termId?: string) => {
    setActiveGlossaryTerm(termId);
    setGlossaryDrawerOpen(true);
  }, []);

  const handleMarkComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      const next: ProgressState = {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const handleCompleteLesson = useCallback((lessonId: string, score: number, total: number) => {
    setProgress((prev) => {
      const completed = prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId];
      const next: ProgressState = {
        ...prev,
        completedLessons: completed,
        quizScores: {
          ...prev.quizScores,
          [lessonId]: { score, total },
        },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const activeLesson = route.view === 'lesson' ? localizedLessons[route.lessonId] : undefined;
  const activeScene = activeLesson ? scenes[activeLesson.id] : undefined;

  const activeOrderIdx = activeLesson ? orderedLessonIds.indexOf(activeLesson.id) : -1;
  const prevLessonId = activeOrderIdx > 0 ? orderedLessonIds[activeOrderIdx - 1] : undefined;
  const nextLessonId =
    activeOrderIdx >= 0 && activeOrderIdx < orderedLessonIds.length - 1
      ? orderedLessonIds[activeOrderIdx + 1]
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <TopBar
        route={route}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenGlossary={() => handleOpenGlossaryDrawer()}
        onToggleMobileNav={() => setMobileNavOpen((o) => !o)}
        showNavToggle={route.view === 'lesson'}
      />

      <main className="flex-1 flex flex-col">
        {route.view === 'home' && (
          <Home
            modules={localizedModules}
            lessons={localizedLessons}
            completedLessons={progress.completedLessons}
            recommendedLessonId={recommendedLessonId}
            onStartLesson={(id) => handleNavigate({ view: 'lesson', lessonId: id, stepIndex: 0 })}
            onOpenPath={() => handleNavigate({ view: 'path' })}
            onOpenGlossary={() => handleNavigate({ view: 'glossary' })}
          />
        )}

        {route.view === 'path' && (
          <PathMap
            modules={localizedModules}
            lessons={localizedLessons}
            completedLessons={progress.completedLessons}
            quizScores={progress.quizScores}
            recommendedLessonId={recommendedLessonId}
            onSelectLesson={(id) => handleNavigate({ view: 'lesson', lessonId: id, stepIndex: 0 })}
          />
        )}

        {route.view === 'glossary' && (
          <GlossaryPage
            glossary={localizedGlossary}
            activeTermId={route.termId}
            onSelectTerm={(id) => handleNavigate({ view: 'glossary', termId: id })}
          />
        )}

        {route.view === 'lesson' && activeLesson && activeScene && (
          <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
            <LessonNav
              modules={localizedModules}
              lessons={localizedLessons}
              activeLessonId={activeLesson.id}
              completedLessons={progress.completedLessons}
              recommendedLessonId={recommendedLessonId}
              mobileOpen={mobileNavOpen}
              onCloseMobile={() => setMobileNavOpen(false)}
              onSelectLesson={(id) => handleNavigate({ view: 'lesson', lessonId: id, stepIndex: 0 })}
            />
            <div className="flex-1 min-w-0 p-4 sm:p-6">
              <LessonPlayer
                lesson={activeLesson}
                SceneComponent={activeScene}
                initialStepIndex={route.stepIndex}
                glossaryMap={glossaryMap}
                allLessons={localizedLessons}
                isCompleted={progress.completedLessons.includes(activeLesson.id)}
                isPartialTranslation={Boolean(partialMap[activeLesson.id])}
                quizScore={progress.quizScores[activeLesson.id]}
                onStepChange={(idx) =>
                  handleNavigate({ view: 'lesson', lessonId: activeLesson.id, stepIndex: idx })
                }
                onOpenGlossary={handleOpenGlossaryDrawer}
                onCompleteLesson={handleCompleteLesson}
                onMarkComplete={handleMarkComplete}
                onNavigateLesson={(id, idx = 0) =>
                  handleNavigate({ view: 'lesson', lessonId: id, stepIndex: idx })
                }
                onPrevLesson={
                  prevLessonId
                    ? () => handleNavigate({ view: 'lesson', lessonId: prevLessonId, stepIndex: 0 })
                    : undefined
                }
                onNextLesson={
                  nextLessonId
                    ? () => handleNavigate({ view: 'lesson', lessonId: nextLessonId, stepIndex: 0 })
                    : undefined
                }
              />
            </div>
          </div>
        )}

        {route.view === 'lesson' && (!activeLesson || !activeScene) && (
          <div className="max-w-lg mx-auto py-16 px-4 text-center flex flex-col gap-4">
            <h1 className="font-serif-heading text-2xl font-semibold text-[var(--ink)]">
              {t('notFoundTitle')}
            </h1>
            <p className="text-sm text-[var(--ink-2)]">
              {t('notFoundBody')}
            </p>
            <div>
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'path' })}
                className="px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold cursor-pointer"
              >
                {t('openLearningPathBtn')}
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer
        onNavigateHome={() => handleNavigate({ view: 'home' })}
        onNavigatePath={() => handleNavigate({ view: 'path' })}
        onOpenGlossary={() => handleNavigate({ view: 'glossary' })}
      />

      <GlossaryDrawer
        open={glossaryDrawerOpen}
        activeTermId={activeGlossaryTerm}
        glossary={localizedGlossary}
        onClose={() => setGlossaryDrawerOpen(false)}
        onSelectTerm={(id) => setActiveGlossaryTerm(id)}
      />

      <SearchBox
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        lessonsList={lessonsList}
        glossary={localizedGlossary}
        onSelectLesson={(id, stepIndex = 0) =>
          handleNavigate({ view: 'lesson', lessonId: id, stepIndex })
        }
        onSelectGlossary={(termId) => handleOpenGlossaryDrawer(termId)}
      />
    </div>
  );
};
