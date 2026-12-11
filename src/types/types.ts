// Mizan core types. Copy into src/types/types.ts. Add, don't remove.

export type ViewBox = { x: number; y: number; w: number; h: number };

export type RulingStatus =
  | 'permitted' | 'prohibited' | 'disputed' | 'obligatory' | 'recommended' | 'neutral';

export type ActorKind =
  | 'bank' | 'person' | 'shop' | 'goods' | 'coin' | 'coin-stack' | 'ledger' | 'fund'
  | 'asset' | 'document' | 'key' | 'scale' | 'shield' | 'fog' | 'tree' | 'building'
  | 'gate' | 'field' | 'estate' | 'meter' | 'custom';

export interface Actor {
  id: string;
  label: string;
  kind: ActorKind;
  note?: string;
}

export interface RuleCard {
  arabic: string;          // e.g. "مرابحة"
  transliteration: string; // e.g. "Murabaha"
  gloss: string;           // plain-language meaning
  ruling: string;          // one line
  status: RulingStatus;
}

export interface Step {
  id: string;
  title: string;
  explain: string;                       // < 60 words; may contain {{glossary-id}} links
  alt?: string;                          // text alternative of what the scene shows
  ruleCard?: RuleCard;
  focus?: string[];                      // actor ids to halo
  sceneState: Record<string, unknown>;   // scene-specific positions/visibility/flows
  verifyKeys?: string[];                 // keys into lesson.verify that apply to this step
  // Pure function of interaction state; returns extra computed sentence(s) for the card.
  dynamicNote?: (interaction: Record<string, any>) => string;
}

export interface Scenario {
  id: string;
  label: string;
  steps: Step[];
}

export type InteractionControl =
  | { kind: 'slider'; id: string; label: string; min: number; max: number; step: number; default: number; unit?: string }
  | { kind: 'toggle'; id: string; label: string; options: { value: string; label: string }[]; default: string }
  | { kind: 'pick'; id: string; label: string; options: { value: string; label: string; hint?: string }[]; default: string }
  | { kind: 'drag'; id: string; label: string; items: { id: string; label: string }[]; targets: { id: string; label: string }[] }
  | { kind: 'number'; id: string; label: string; min?: number; max?: number; default: number; unit?: string }
  | { kind: 'checkbox'; id: string; label: string; default: boolean }
  | { kind: 'button'; id: string; label: string };

export interface SchoolPosition { school: string; view: string }
export interface SchoolsDiffer { topic: string; positions: SchoolPosition[] }

export type SourceType = 'quran' | 'hadith' | 'classical' | 'modern' | 'standard' | 'chronicle';
export interface Source { title: string; author?: string; type: SourceType; note?: string }

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
  correctId: string;
  explanation: string;
}

export interface Lesson {
  id: string;                 // e.g. "m2-1-loan-vs-murabaha-vs-mudarabah"
  module: number;             // 0..6
  title: string;
  oneLine: string;            // one-sentence idea
  metaphor: string;           // the physical picture the scene uses (state before building the scene)
  sceneAlt: string;
  actors: Actor[];
  steps?: Step[];             // use steps OR scenarios
  scenarios?: Scenario[];
  interaction: InteractionControl[];
  schoolsDiffer: SchoolsDiffer[];
  classicalVsModern: string;
  sources: Source[];          // 2+
  verify: { key: string; claim: string }[];  // shown as "needs verification"
  quiz: QuizQuestion[];       // exactly 3
  related?: string[];         // other lesson ids
}

export interface Module { id: number; title: string; blurb: string; lessonIds: string[] }

export interface GlossaryTerm {
  id: string; term: string; arabic: string; transliteration: string; gloss: string; see?: string[];
}

export interface SceneProps {
  step: Step;
  stepIndex: number;
  interaction: Record<string, any>;
  scenario?: string;
  onCamera: (vb: ViewBox) => void;
}
