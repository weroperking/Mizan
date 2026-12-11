import React from 'react';
import { ArrowRight, BookOpen, Compass, Layers } from 'lucide-react';
import type { Lesson, Module } from '../types/types';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';

interface HomeProps {
  modules: Module[];
  lessons: Record<string, Lesson>;
  completedLessons: string[];
  recommendedLessonId: string;
  onStartLesson: (lessonId: string) => void;
  onOpenPath: () => void;
  onOpenGlossary: () => void;
}

const ProgressRing: React.FC<{ done: number; total: number }> = ({ done, total }) => {
  const size = 40;
  const stroke = 3.5;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = total > 0 ? done / total : 0;
  const offset = c * (1 - pct);

  return (
    <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--line)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={done === total && total > 0 ? 'var(--ok)' : 'var(--accent)'}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-[10px] font-mono-num font-semibold text-[var(--ink)]">
        {done}/{total}
      </span>
    </div>
  );
};

export const Home: React.FC<HomeProps> = ({
  modules,
  lessons,
  completedLessons,
  recommendedLessonId,
  onStartLesson,
  onOpenPath,
  onOpenGlossary,
}) => {
  const { t } = useI18n();
  const totalLessons = Object.keys(lessons).length;
  const completedCount = completedLessons.length;
  const recommendedLesson = lessons[recommendedLessonId] ?? Object.values(lessons)[0];
  const flagshipLesson = lessons['m2-1-loan-vs-murabaha-vs-mudarabah'];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-12">
      {/* Hero section */}
      <section className="relative overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-10 shadow-[var(--shadow-card)]">
        {/* Subtle low-contrast geometric texture */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute end-0 top-0 h-full w-1/2 opacity-[0.045] text-[var(--accent)]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <defs>
            <pattern id="hero-geo" width="80" height="80" patternUnits="userSpaceOnUse">
              <polygon points="40,4 76,40 40,76 4,40" stroke="currentColor" strokeWidth="1.2" />
              <rect x="18" y="18" width="44" height="44" stroke="currentColor" strokeWidth="1" />
              <circle cx="40" cy="40" r="10" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#hero-geo)" />
        </svg>

        <div className="relative z-10 max-w-2xl flex flex-col gap-4">
          <div className="text-xs font-medium text-[var(--ink-2)] flex flex-wrap items-center gap-2">
            <span>
              {formatUI(t('heroMeta'), { modules: modules.length, lessons: totalLessons })}
            </span>
          </div>

          <h1 className="font-serif-heading text-3xl sm:text-5xl font-semibold text-[var(--ink)] tracking-tight leading-[1.12]">
            {t('heroTitle')}
          </h1>

          <p className="text-base text-[var(--ink-2)] leading-relaxed max-w-xl">
            {t('heroSubtitle')}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {recommendedLesson && (
              <button
                type="button"
                onClick={() => onStartLesson(recommendedLesson.id)}
                className="inline-flex items-center gap-2 max-w-full px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span className="truncate">
                  {completedCount > 0
                    ? formatUI(t('continueLesson'), { title: recommendedLesson.title })
                    : t('startLearning')}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" />
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPath}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-4 h-4 text-[var(--accent)]" />
              <span>{t('viewLearningPath')}</span>
            </button>

            <button
              type="button"
              onClick={onOpenGlossary}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>{t('glossaryTitle')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Flagship lesson spotlight + Method note */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {flagshipLesson && (
          <div className="md:col-span-2 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-[var(--accent)]">
                {t('featuredLabel')}
              </span>
              <h2 className="font-serif-heading text-2xl font-semibold text-[var(--ink)]">
                {flagshipLesson.title}
              </h2>
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                {flagshipLesson.oneLine}
              </p>
              <p className="text-xs text-[var(--ink-2)] mt-1">
                {t('featuredDesc')}
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onStartLesson(flagshipLesson.id)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline cursor-pointer"
              >
                <span>{t('openInteractiveSim')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}

        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface-2)]/65 p-6 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
            <Layers className="w-4 h-4 text-[var(--accent)] shrink-0" />
            <span>{t('methodTitle')}</span>
          </div>
          <p className="text-xs text-[var(--ink-2)] leading-relaxed">
            {t('methodP1')}
          </p>
          <p className="text-xs text-[var(--ink-2)] leading-relaxed">
            {t('methodP2')}
          </p>
        </div>
      </section>

      {/* Curriculum modules with progress rings */}
      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h2 className="font-serif-heading text-2xl font-semibold text-[var(--ink)]">
              {t('curriculumTitle')}
            </h2>
            <p className="text-sm text-[var(--ink-2)]">
              {t('curriculumSubtitle')}
            </p>
          </div>
          <span className="text-xs font-mono-num text-[var(--ink-2)] shrink-0">
            {formatUI(t('completedOf'), { done: completedCount, total: totalLessons })}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod) => {
            const modLessons = mod.lessonIds.map((id) => lessons[id]).filter(Boolean);
            const done = mod.lessonIds.filter((id) => completedLessons.includes(id)).length;
            const nextInMod =
              modLessons.find((l) => !completedLessons.includes(l.id)) ?? modLessons[0];

            return (
              <div
                key={mod.id}
                className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)] flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs text-[var(--ink-2)]">
                        {formatUI(t('moduleLabel'), { id: mod.id })}
                      </span>
                      <h3 className="font-serif-heading text-lg font-semibold text-[var(--ink)]">
                        {mod.title}
                      </h3>
                    </div>
                    <ProgressRing done={done} total={mod.lessonIds.length} />
                  </div>

                  <p className="text-xs text-[var(--ink-2)] leading-relaxed">{mod.blurb}</p>

                  <ul className="flex flex-col gap-1 pt-2 border-t border-[var(--line)]">
                    {modLessons.map((l) => {
                      const isDone = completedLessons.includes(l.id);
                      return (
                        <li key={l.id}>
                          <button
                            type="button"
                            onClick={() => onStartLesson(l.id)}
                            className="w-full text-start text-xs py-1 flex items-center justify-between gap-2 text-[var(--ink)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                          >
                            <span className="truncate">{l.title}</span>
                            <span className="text-[11px] font-mono-num text-[var(--ink-2)] shrink-0">
                              {isDone ? t('doneLabel') : t('openLabel')}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {nextInMod && (
                  <button
                    type="button"
                    onClick={() => onStartLesson(nextInMod.id)}
                    className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <span>
                      {done > 0 && done < modLessons.length ? t('continueModule') : t('startModule')}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
