import React from 'react';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import type { Lesson, Module } from '../types/types';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';

interface PathMapProps {
  modules: Module[];
  lessons: Record<string, Lesson>;
  completedLessons: string[];
  quizScores: Record<string, { score: number; total: number }>;
  recommendedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
}

export const PathMap: React.FC<PathMapProps> = ({
  modules,
  lessons,
  completedLessons,
  quizScores,
  recommendedLessonId,
  onSelectLesson,
}) => {
  const { t } = useI18n();

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-8">
      <div>
        <h1 className="font-serif-heading text-3xl font-semibold text-[var(--ink)]">
          {t('pathTitle')}
        </h1>
        <p className="text-sm text-[var(--ink-2)] mt-1">
          {formatUI(t('pathSubtitle'), { count: modules.length })}
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {modules.map((mod) => {
          const done = mod.lessonIds.filter((id) => completedLessons.includes(id)).length;
          return (
            <section
              key={mod.id}
              className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)] flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-3">
                <div>
                  <span className="text-xs text-[var(--ink-2)]">
                    {formatUI(t('moduleLabel'), { id: mod.id })}
                  </span>
                  <h2 className="font-serif-heading text-xl font-semibold text-[var(--ink)]">
                    {mod.title}
                  </h2>
                </div>
                <span className="text-xs font-mono-num text-[var(--ink-2)]">
                  {formatUI(t('completedOf'), { done, total: mod.lessonIds.length })}
                </span>
              </div>

              <p className="text-xs text-[var(--ink-2)]">{mod.blurb}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mod.lessonIds.map((lid, idx) => {
                  const l = lessons[lid];
                  if (!l) return null;
                  const isDone = completedLessons.includes(lid);
                  const isRec = lid === recommendedLessonId;
                  const qScore = quizScores[lid];

                  return (
                    <button
                      key={lid}
                      type="button"
                      onClick={() => onSelectLesson(lid)}
                      className={`text-start rounded-xl border p-3.5 transition-colors flex flex-col justify-between gap-2 cursor-pointer ${
                        isRec
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]/30'
                          : 'border-[var(--line)] bg-[var(--surface-2)]/40 hover:border-[var(--accent)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono-num text-[var(--ink-2)]">
                            {mod.id}.{idx + 1}
                            {isRec ? ` · ${t('recommendedNext')}` : ''}
                          </div>
                          <div className="text-sm font-semibold text-[var(--ink)] mt-0.5">
                            {l.title}
                          </div>
                        </div>
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-[var(--ok)] shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-4 h-4 text-[var(--ink-2)]/40 shrink-0 mt-0.5" />
                        )}
                      </div>

                      <p className="text-xs text-[var(--ink-2)] line-clamp-2">{l.oneLine}</p>

                      <div className="flex items-center justify-between text-[11px] pt-1">
                        <span className="font-mono-num text-[var(--ink-2)]">
                          {qScore
                            ? formatUI(t('quizScore'), { score: qScore.score, total: qScore.total })
                            : t('quizReady')}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-[var(--accent)]">
                          <span>{t('openLabel')}</span>
                          <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
