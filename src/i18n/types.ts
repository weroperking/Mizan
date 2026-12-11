export interface StepTranslation {
  title?: string;
  explain?: string;
  ruleCard?: {
    gloss?: string;
    ruling?: string;
  };
  dynamicNote?: (interaction: Record<string, any>) => string;
}

export interface InteractionTranslation {
  label?: string;
  options?: Record<string, string>;
  items?: Record<string, string>;
  targets?: Record<string, string>;
}

export interface QuizQuestionTranslation {
  prompt?: string;
  options?: Record<string, string>;
  explanation?: string;
}

export interface LessonTranslation {
  title?: string;
  oneLine?: string;
  steps?: Record<string, StepTranslation>;
  scenarios?: Record<string, { label?: string; steps?: Record<string, StepTranslation> }>;
  interaction?: Record<string, InteractionTranslation>;
  schoolsDiffer?: {
    topic: string;
    positions: { school: string; view: string }[];
  }[];
  classicalVsModern?: string;
  verify?: Record<string, string>;
  quiz?: Record<string, QuizQuestionTranslation>;
}
