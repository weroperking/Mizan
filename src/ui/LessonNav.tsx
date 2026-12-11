import React, { useState } from 'react';
import { Check, ChevronDown, ChevronRight, X } from 'lucide-react';
import type { Lesson, Module } from '../types/types';
import { useI18n } from '../i18n/I18nContext';

interface LessonNavProps {
  modules: Module[];
  lessons: Record<string, Lesson>;
  activeLessonId: string;
  completedLessons: string[];
  recommendedLessonId?: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectLesson: (lessonId: string) => void;
}

export const LessonNav: React.FC<LessonNavProps> = ({
  modules,
  lessons,
  activeLessonId,
  completedLessons,
  recommendedLessonId,
  mobileOpen,
  onCloseMobile,
  onSelectLesson,
}) => {
  const { t } = useI18n();
  const activeLesson = lessons[activeLessonId];
  const [expanded, setExpanded] = useState<Record<number, boolean>>(() => {
    const map: Record<number, boolean> = {};
    for (const m of modules) {
      map[m.id] = activeLesson ? m.id === activeLesson.module : m.id === 0;
    }
    return map;
  });

  const toggleModule = (id: number) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const navContent = (
    <nav aria-label={t('curriculumLabel')} className="flex flex-col gap-1.5 p-3">
      <div className="flex items-center justify-between px-2 py-1 mb-1">
        <span className="text-xs font-semibold text-[var(--ink-2)]">{t('curriculumLabel')}</span>
        <span className="text-xs font-mono-num text-[var(--ink-2)]">
          {completedLessons.length}/{Object.keys(lessons).length}
        </span>
      </div>

      {modules.map((mod) => {
        const isOpen = expanded[mod.id] ?? mod.id === activeLesson?.module;
        const doneCount = mod.lessonIds.filter((id) => completedLessons.includes(id)).length;

        return (
          <div key={mod.id} className="flex flex-col">
            <button
              type="button"
              onClick={() => toggleModule(mod.id)}
              aria-expanded={isOpen}
              className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-start hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
            >
              <div className="min-w-0 flex items-center gap-1.5">
                {isOpen ? (
                  <ChevronDown className="w-3.5 h-3.5 text-[var(--ink-2)] shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-2)] shrink-0 rtl:rotate-180" />
                )}
                <span className="text-xs font-semibold text-[var(--ink)] truncate">
                  {mod.id}. {mod.title}
                </span>
              </div>
              <span className="text-[11px] font-mono-num text-[var(--ink-2)] shrink-0">
                {doneCount}/{mod.lessonIds.length}
              </span>
            </button>

            {isOpen && (
              <ul className="ps-4 pe-1 py-1 flex flex-col gap-0.5">
                {mod.lessonIds.map((lid) => {
                  const l = lessons[lid];
                  if (!l) return null;
                  const active = lid === activeLessonId;
                  const done = completedLessons.includes(lid);
                  const isRec = lid === recommendedLessonId;

                  return (
                    <li key={lid}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectLesson(lid);
                          onCloseMobile();
                        }}
                        className={`w-full text-start px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          active
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                            : 'text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-2)]/70'
                        }`}
                      >
                        <span className="truncate">{l.title}</span>
                        {done ? (
                          <Check className="w-3.5 h-3.5 text-[var(--ok)] shrink-0" />
                        ) : isRec ? (
                          <span className="text-[10px] font-medium text-[var(--accent)] shrink-0">
                            {t('nextBadge')}
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0 border-e border-[var(--line)] bg-[var(--surface)]/50 min-h-[calc(100vh-56px)]">
        {navContent}
      </aside>

      {/* Mobile / tablet drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-black/45"
          role="dialog"
          aria-modal="true"
          aria-label={t('curriculumLabel')}
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseMobile();
          }}
        >
          <div className="w-[280px] max-w-[85vw] h-full bg-[var(--surface)] border-e border-[var(--line)] overflow-y-auto">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--line)]">
              <span className="font-serif-heading text-base font-semibold text-[var(--ink)]">
                {t('navLessons')}
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label={t('closeMenu')}
                className="p-1.5 rounded-lg text-[var(--ink-2)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
