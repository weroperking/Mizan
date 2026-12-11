import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion } from '../types/types';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';

interface QuizCardProps {
  lessonId: string;
  lessonTitle: string;
  questions: QuizQuestion[];
  previousScore?: { score: number; total: number };
  onComplete: (score: number, total: number) => void;
  onNextLesson?: () => void;
  onClose?: () => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({
  lessonTitle,
  questions,
  previousScore,
  onComplete,
  onNextLesson,
  onClose,
}) => {
  const { t } = useI18n();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = questions.length;
  const answeredCount = Object.keys(answers).length;
  const score = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctId ? acc + 1 : acc),
    0
  );

  const handleSelect = (qId: string, optId: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optId }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete(score, total);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)] flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3">
        <div>
          <span className="text-xs font-semibold text-[var(--accent)]">{t('quizTitle')}</span>
          <h3 className="font-serif-heading text-xl font-semibold text-[var(--ink)]">
            {lessonTitle}
          </h3>
        </div>
        {previousScore && !submitted && (
          <span className="text-xs font-mono-num text-[var(--ink-2)]">
            {formatUI(t('bestScore'), { score: previousScore.score, total: previousScore.total })}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-5">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctId;

          return (
            <div key={q.id} className="flex flex-col gap-2.5">
              <p className="text-sm font-semibold text-[var(--ink)]">
                {idx + 1}. {q.prompt}
              </p>

              <div className="flex flex-col gap-1.5">
                {q.options.map((opt) => {
                  const isPicked = picked === opt.id;
                  const showCorrect = submitted && opt.id === q.correctId;
                  const showWrong = submitted && isPicked && opt.id !== q.correctId;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(q.id, opt.id)}
                      className={`text-start px-3.5 py-2.5 rounded-xl border text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${
                        showCorrect
                          ? 'border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ink)]'
                          : showWrong
                          ? 'border-[var(--rose)] bg-[var(--rose-soft)] text-[var(--ink)]'
                          : isPicked
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]/60 text-[var(--ink)] font-medium'
                          : 'border-[var(--line)] bg-[var(--surface-2)]/40 text-[var(--ink)] hover:border-[var(--accent)]'
                      }`}
                    >
                      <span>{opt.text}</span>
                      {showCorrect && <CheckCircle2 className="w-4 h-4 text-[var(--ok)] shrink-0" />}
                      {showWrong && <XCircle className="w-4 h-4 text-[var(--rose)] shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`rounded-lg p-2.5 text-xs leading-relaxed ${
                    isCorrect
                      ? 'bg-[var(--ok-soft)]/50 text-[var(--ink)]'
                      : 'bg-[var(--surface-2)] text-[var(--ink)]'
                  }`}
                >
                  <span className="font-semibold">
                    {isCorrect ? t('correctPrefix') : t('explanationPrefix')}
                  </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--line)]">
        {!submitted ? (
          <>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-2)] hover:text-[var(--ink)] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                <span>{t('backToStage')}</span>
              </button>
            )}
            <button
              type="button"
              disabled={answeredCount < total}
              onClick={handleSubmit}
              className="ms-auto px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              {formatUI(t('submitAnswers'), { answered: answeredCount, total })}
            </button>
          </>
        ) : (
          <>
            <div className="text-sm font-semibold text-[var(--ink)] font-mono-num">
              {formatUI(t('scoreResult'), { score, total })}
            </div>
            <div className="flex items-center gap-2 ms-auto">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('retryQuiz')}</span>
              </button>
              {onNextLesson && (
                <button
                  type="button"
                  onClick={onNextLesson}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold hover:opacity-90 cursor-pointer"
                >
                  <span>{t('nextLessonBtn')}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
