import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ClipboardCheck, Info } from 'lucide-react';
import type { GlossaryTerm, Lesson, SceneProps, ViewBox } from '../types/types';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';
import { Stage } from './Stage';
import { StepControls } from './StepControls';
import { InteractionBar } from './InteractionBar';
import { ExplainCard } from './ExplainCard';
import { RuleCard } from './RuleCard';
import { SchoolsPanel } from './SchoolsPanel';
import { SourcesPanel } from './SourcesPanel';
import { QuizCard } from './QuizCard';

type PanelTab = 'explain' | 'rule' | 'schools' | 'sources';

interface LessonPlayerProps {
  lesson: Lesson;
  SceneComponent: React.FC<SceneProps>;
  initialStepIndex: number;
  glossaryMap: Record<string, GlossaryTerm>;
  allLessons: Record<string, Lesson>;
  isCompleted: boolean;
  isPartialTranslation?: boolean;
  quizScore?: { score: number; total: number };
  onStepChange: (stepIndex: number) => void;
  onOpenGlossary: (termId?: string) => void;
  onCompleteLesson: (lessonId: string, score: number, total: number) => void;
  onMarkComplete: (lessonId: string) => void;
  onNavigateLesson: (lessonId: string, stepIndex?: number) => void;
  onPrevLesson?: () => void;
  onNextLesson?: () => void;
}

function buildDefaultInteraction(lesson: Lesson): Record<string, any> {
  const init: Record<string, any> = {};
  for (const ctrl of lesson.interaction) {
    if (ctrl.kind === 'drag') {
      init[ctrl.id] = {};
    } else if (ctrl.kind === 'button') {
      init[ctrl.id] = false;
    } else {
      init[ctrl.id] = ctrl.default;
    }
  }
  return init;
}

const DEFAULT_VIEWBOX: ViewBox = { x: -300, y: -170, w: 600, h: 360 };

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  lesson,
  SceneComponent,
  initialStepIndex,
  glossaryMap,
  allLessons,
  isCompleted,
  isPartialTranslation = false,
  quizScore,
  onStepChange,
  onOpenGlossary,
  onCompleteLesson,
  onMarkComplete,
  onNavigateLesson,
  onPrevLesson,
  onNextLesson,
}) => {
  const { t } = useI18n();
  const [interaction, setInteraction] = useState<Record<string, any>>(() =>
    buildDefaultInteraction(lesson)
  );
  const [playing, setPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<PanelTab>('explain');
  const [showQuiz, setShowQuiz] = useState(false);
  const [viewBox, setViewBox] = useState<ViewBox>(DEFAULT_VIEWBOX);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setPlaying(false);
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Reset interaction & quiz drawer when lesson switches
  useEffect(() => {
    setInteraction(buildDefaultInteraction(lesson));
    setPlaying(false);
    setShowQuiz(false);
    setActiveTab('explain');
    setViewBox(DEFAULT_VIEWBOX);
  }, [lesson.id]);

  // Determine active scenario & steps
  const activeScenarioId = lesson.scenarios
    ? (interaction.scenario as string) ?? lesson.scenarios[0]?.id
    : undefined;

  const steps = useMemo(() => {
    if (lesson.scenarios && lesson.scenarios.length > 0) {
      const found = lesson.scenarios.find((s) => s.id === activeScenarioId);
      return found ? found.steps : lesson.scenarios[0].steps;
    }
    return lesson.steps ?? [];
  }, [lesson, activeScenarioId]);

  const safeStepIndex = Math.min(Math.max(0, initialStepIndex), Math.max(0, steps.length - 1));
  const currentStep = steps[safeStepIndex];

  // Auto-play timer (4s per step, disabled on reduced motion)
  useEffect(() => {
    if (!playing || reducedMotion) return;
    if (safeStepIndex >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      onStepChange(safeStepIndex + 1);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [playing, reducedMotion, safeStepIndex, steps.length, onStepChange]);

  const handleInteractionChange = useCallback(
    (id: string, value: any) => {
      setInteraction((prev) => ({ ...prev, [id]: value }));
      if (id === 'scenario') {
        setPlaying(false);
        onStepChange(0);
      }
    },
    [onStepChange]
  );

  const handlePrev = useCallback(() => {
    setPlaying(false);
    if (safeStepIndex > 0) onStepChange(safeStepIndex - 1);
  }, [safeStepIndex, onStepChange]);

  const handleNext = useCallback(() => {
    setPlaying(false);
    if (safeStepIndex < steps.length - 1) onStepChange(safeStepIndex + 1);
  }, [safeStepIndex, steps.length, onStepChange]);

  const handleSelectStep = useCallback(
    (idx: number) => {
      setPlaying(false);
      setShowQuiz(false);
      onStepChange(idx);
    },
    [onStepChange]
  );

  const handleTogglePlay = useCallback(() => {
    if (reducedMotion) return;
    setPlaying((p) => {
      if (!p && safeStepIndex >= steps.length - 1) {
        onStepChange(0);
      }
      return !p;
    });
  }, [reducedMotion, safeStepIndex, steps.length, onStepChange]);

  const handleCamera = useCallback((vb: ViewBox) => {
    setViewBox((prev) => {
      if (
        Math.abs(prev.x - vb.x) < 0.5 &&
        Math.abs(prev.y - vb.y) < 0.5 &&
        Math.abs(prev.w - vb.w) < 0.5 &&
        Math.abs(prev.h - vb.h) < 0.5
      ) {
        return prev;
      }
      return vb;
    });
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === '[' && onPrevLesson) {
        e.preventDefault();
        onPrevLesson();
      } else if (e.key === ']' && onNextLesson) {
        e.preventDefault();
        onNextLesson();
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        onOpenGlossary();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleTogglePlay, handleNext, handlePrev, onPrevLesson, onNextLesson, onOpenGlossary]);

  const relatedLessons = (lesson.related ?? [])
    .map((id) => allLessons[id])
    .filter((l): l is Lesson => Boolean(l));

  if (!currentStep) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Screen-reader live announcement on step change */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`${formatUI(t('stepOf'), { current: safeStepIndex + 1, total: steps.length })}: ${currentStep.title}`}
      </div>

      {/* Lesson title & one-sentence idea */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-[var(--ink-2)] mb-1">
            <span>{formatUI(t('moduleLabel'), { id: lesson.module })}</span>
            <span aria-hidden="true">·</span>
            <span>{formatUI(t('stepsCount'), { count: steps.length })}</span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[var(--ok)] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t('completedBadge')}
                </span>
              </>
            )}
          </div>
          <h1 className="font-serif-heading text-2xl sm:text-3xl font-semibold text-[var(--ink)] tracking-tight">
            {lesson.title}
          </h1>
          <p className="text-sm text-[var(--ink-2)] mt-1">{lesson.oneLine}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isCompleted && (
            <button
              type="button"
              onClick={() => onMarkComplete(lesson.id)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ok)]" />
              <span>{t('markRead')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowQuiz((q) => !q)}
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              showQuiz
                ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--accent)]'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>
              {showQuiz ? t('backToStage') : formatUI(t('quizCount'), { count: lesson.quiz.length })}
            </span>
          </button>
        </div>
      </div>

      {isPartialTranslation && (
        <div
          role="note"
          className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-2)]/70 px-3.5 py-2 text-xs text-[var(--ink-2)]"
        >
          <Info className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
          <span>{t('fallbackNotice')}</span>
        </div>
      )}

      {/* Main grid: Center stage + Right panels */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-4 items-start">
        {/* Center stage column */}
        <div className="flex flex-col gap-3 min-w-0">
          {showQuiz ? (
            <QuizCard
              lessonId={lesson.id}
              lessonTitle={lesson.title}
              questions={lesson.quiz}
              previousScore={quizScore}
              onComplete={(score, total) => onCompleteLesson(lesson.id, score, total)}
              onNextLesson={onNextLesson}
              onClose={() => setShowQuiz(false)}
            />
          ) : (
            <>
              <InteractionBar
                controls={lesson.interaction}
                state={interaction}
                onChange={handleInteractionChange}
              />

              <div className="aspect-[4/3] sm:aspect-[16/10] w-full">
                <Stage
                  title={lesson.title}
                  alt={currentStep.alt ?? lesson.sceneAlt}
                  viewBox={viewBox}
                  reducedMotion={reducedMotion}
                >
                  <SceneComponent
                    step={currentStep}
                    stepIndex={safeStepIndex}
                    interaction={interaction}
                    scenario={activeScenarioId}
                    onCamera={handleCamera}
                  />
                </Stage>
              </div>

              <div className="sticky bottom-2 z-20 lg:static">
                <StepControls
                  stepIndex={safeStepIndex}
                  totalSteps={steps.length}
                  playing={playing}
                  reducedMotion={reducedMotion}
                  onPrev={handlePrev}
                  onNext={handleNext}
                  onTogglePlay={handleTogglePlay}
                  onSelectStep={handleSelectStep}
                  onReset={() => handleSelectStep(0)}
                  hasQuiz={lesson.quiz.length > 0}
                  onOpenQuiz={() => setShowQuiz(true)}
                />
              </div>
            </>
          )}
        </div>

        {/* Right explanation & rule panel */}
        <aside className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-card)] flex flex-col overflow-hidden">
          <div
            role="tablist"
            aria-label="Lesson details"
            className="grid grid-cols-4 border-b border-[var(--line)] bg-[var(--surface-2)]/60 p-1 gap-1"
          >
            {(
              [
                { id: 'explain', label: t('tabExplain') },
                { id: 'rule', label: t('tabRule') },
                { id: 'schools', label: t('tabScholars') },
                { id: 'sources', label: t('tabSources') },
              ] as { id: PanelTab; label: string }[]
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                    active
                      ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs border border-[var(--line)]'
                      : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-4 flex flex-col gap-4">
            {activeTab === 'explain' && (
              <>
                <ExplainCard
                  step={currentStep}
                  stepIndex={safeStepIndex}
                  totalSteps={steps.length}
                  interaction={interaction}
                  verifyItems={lesson.verify}
                  glossaryMap={glossaryMap}
                  onOpenGlossary={(id) => onOpenGlossary(id)}
                />
                {currentStep.ruleCard && (
                  <div className="pt-2 border-t border-[var(--line)]">
                    <RuleCard
                      ruleCard={currentStep.ruleCard}
                      onSwitchToSchools={() => setActiveTab('schools')}
                    />
                  </div>
                )}
              </>
            )}

            {activeTab === 'rule' && (
              <RuleCard
                ruleCard={currentStep.ruleCard}
                onSwitchToSchools={() => setActiveTab('schools')}
              />
            )}

            {activeTab === 'schools' && (
              <SchoolsPanel
                schoolsDiffer={lesson.schoolsDiffer}
                classicalVsModern={lesson.classicalVsModern}
                glossaryMap={glossaryMap}
                onOpenGlossary={(id) => onOpenGlossary(id)}
              />
            )}

            {activeTab === 'sources' && (
              <SourcesPanel
                sources={lesson.sources}
                verify={lesson.verify}
                related={relatedLessons.map((r) => ({ id: r.id, title: r.title }))}
                onNavigateLesson={(id) => onNavigateLesson(id, 0)}
              />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
