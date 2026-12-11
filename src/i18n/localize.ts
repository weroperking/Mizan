import type {
  GlossaryTerm,
  InteractionControl,
  Lesson,
  Module,
  Step,
} from '../types/types';
import type { LangCode } from './languages';
import type { LessonTranslation, StepTranslation } from './types';
import { MODULE_TRANSLATIONS, LESSON_HEADER_TRANSLATIONS } from './modulesAndTitles';
import { GLOSSARY_TRANSLATIONS } from './glossary';
import { AR_LESSONS_0_2 } from './lessons/ar_0_2';
import { AR_LESSONS_3_6 } from './lessons/ar_3_6';
import { MULTI_CORE } from './lessons/multiCore';

const AR_LESSONS: Record<string, LessonTranslation> = {
  ...AR_LESSONS_0_2,
  ...AR_LESSONS_3_6,
};

function localizeStep(step: Step, tr?: StepTranslation): Step {
  if (!tr) return step;
  return {
    ...step,
    title: tr.title ?? step.title,
    explain: tr.explain ?? step.explain,
    ruleCard: step.ruleCard
      ? {
          ...step.ruleCard,
          gloss: tr.ruleCard?.gloss ?? step.ruleCard.gloss,
          ruling: tr.ruleCard?.ruling ?? step.ruleCard.ruling,
        }
      : undefined,
    dynamicNote: tr.dynamicNote ?? step.dynamicNote,
  };
}

function localizeInteraction(
  controls: InteractionControl[],
  trMap?: LessonTranslation['interaction']
): InteractionControl[] {
  if (!trMap) return controls;
  return controls.map((ctrl) => {
    const tr = trMap[ctrl.id];
    if (!tr) return ctrl;

    switch (ctrl.kind) {
      case 'toggle':
        return {
          ...ctrl,
          label: tr.label ?? ctrl.label,
          options: ctrl.options.map((opt) => ({
            ...opt,
            label: tr.options?.[opt.value] ?? opt.label,
          })),
        };
      case 'pick':
        return {
          ...ctrl,
          label: tr.label ?? ctrl.label,
          options: ctrl.options.map((opt) => ({
            ...opt,
            label: tr.options?.[opt.value] ?? opt.label,
          })),
        };
      case 'drag':
        return {
          ...ctrl,
          label: tr.label ?? ctrl.label,
          items: ctrl.items.map((item) => ({
            ...item,
            label: tr.items?.[item.id] ?? item.label,
          })),
          targets: ctrl.targets.map((target) => ({
            ...target,
            label: tr.targets?.[target.id] ?? target.label,
          })),
        };
      case 'slider':
      case 'number':
      case 'checkbox':
      case 'button':
        return {
          ...ctrl,
          label: tr.label ?? ctrl.label,
        };
    }
  });
}

export function localizeModules(modules: Module[], lang: LangCode): Module[] {
  if (lang === 'en') return modules;
  const dict = MODULE_TRANSLATIONS[lang];
  if (!dict) return modules;
  return modules.map((m) => {
    const tr = dict[m.id];
    if (!tr) return m;
    return {
      ...m,
      title: tr.title,
      blurb: tr.blurb,
    };
  });
}

export function localizeGlossary(glossary: GlossaryTerm[], lang: LangCode): GlossaryTerm[] {
  if (lang === 'en') return glossary;
  const dict = GLOSSARY_TRANSLATIONS[lang];
  if (!dict) return glossary;
  return glossary.map((g) => {
    const tr = dict[g.id];
    if (!tr) return g;
    return {
      ...g,
      term: tr.term ?? g.term,
      gloss: tr.gloss ?? g.gloss,
    };
  });
}

export function localizeLesson(
  lesson: Lesson,
  lang: LangCode
): { lesson: Lesson; isPartialTranslation: boolean } {
  if (lang === 'en') {
    return { lesson, isPartialTranslation: false };
  }

  const fullTrans = lang === 'ar' ? AR_LESSONS[lesson.id] : MULTI_CORE[lang]?.[lesson.id];
  const headerTrans = LESSON_HEADER_TRANSLATIONS[lang]?.[lesson.id];
  const isPartialTranslation = !fullTrans;

  if (!fullTrans && !headerTrans) {
    return { lesson, isPartialTranslation: true };
  }

  const localized: Lesson = {
    ...lesson,
    title: fullTrans?.title ?? headerTrans?.title ?? lesson.title,
    oneLine: fullTrans?.oneLine ?? headerTrans?.oneLine ?? lesson.oneLine,
    steps: lesson.steps
      ? lesson.steps.map((s) => localizeStep(s, fullTrans?.steps?.[s.id]))
      : undefined,
    scenarios: lesson.scenarios
      ? lesson.scenarios.map((sc) => {
          const scTr = fullTrans?.scenarios?.[sc.id];
          if (!scTr) return sc;
          return {
            ...sc,
            label: scTr.label ?? sc.label,
            steps: sc.steps.map((s) => localizeStep(s, scTr.steps?.[s.id])),
          };
        })
      : undefined,
    interaction: localizeInteraction(lesson.interaction, fullTrans?.interaction),
    schoolsDiffer: fullTrans?.schoolsDiffer ?? lesson.schoolsDiffer,
    classicalVsModern: fullTrans?.classicalVsModern ?? lesson.classicalVsModern,
    verify: fullTrans?.verify
      ? lesson.verify.map((v) => ({
          ...v,
          claim: fullTrans.verify?.[v.key] ?? v.claim,
        }))
      : lesson.verify,
    quiz: fullTrans?.quiz
      ? lesson.quiz.map((q) => {
          const qTr = fullTrans.quiz?.[q.id];
          if (!qTr) return q;
          return {
            ...q,
            prompt: qTr.prompt ?? q.prompt,
            options: q.options.map((opt) => ({
              ...opt,
              text: qTr.options?.[opt.id] ?? opt.text,
            })),
            explanation: qTr.explanation ?? q.explanation,
          };
        })
      : lesson.quiz,
  };

  return { lesson: localized, isPartialTranslation };
}
