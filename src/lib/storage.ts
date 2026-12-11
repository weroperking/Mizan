// Safe localStorage wrapper with in-memory fallback so the app works when storage is blocked.
import { LANG_CODES, type LangCode } from '../i18n/languages';

const memoryStore: Record<string, string> = {};

function safeGet(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch {
    // Fallback below
  }
  return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
}

function safeSet(key: string, value: string): void {
  memoryStore[key] = value;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // In-memory fallback already updated
  }
}

export type ThemeMode = 'light' | 'dark';

export interface ProgressState {
  completedLessons: string[];
  quizScores: Record<string, { score: number; total: number }>;
  lastVisited?: { lessonId: string; stepIndex: number };
}

const THEME_KEY = 'mizan_theme';
const PROGRESS_KEY = 'mizan_progress_v1';

export function getInitialTheme(): ThemeMode {
  const stored = safeGet(THEME_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  try {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  safeSet(THEME_KEY, theme);
}

export function loadProgress(): ProgressState {
  const raw = safeGet(PROGRESS_KEY);
  if (!raw) {
    return { completedLessons: [], quizScores: {} };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      lastVisited: parsed.lastVisited,
    };
  } catch {
    return { completedLessons: [], quizScores: {} };
  }
}

const LANG_KEY = 'mizan_lang_v1';

export function saveProgress(state: ProgressState): void {
  try {
    safeSet(PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
}

export function getInitialLang(): LangCode {
  const stored = safeGet(LANG_KEY) as LangCode | null;
  if (stored && LANG_CODES.has(stored)) {
    return stored;
  }
  try {
    if (typeof navigator !== 'undefined' && navigator.language) {
      const base = navigator.language.toLowerCase().split('-')[0] as LangCode;
      if (LANG_CODES.has(base)) {
        return base;
      }
    }
  } catch {
    // Ignore
  }
  return 'en';
}

export function saveLang(lang: LangCode): void {
  safeSet(LANG_KEY, lang);
}
