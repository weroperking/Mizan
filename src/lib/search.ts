import type { GlossaryTerm, Lesson } from '../types/types';

export type SearchResult =
  | { kind: 'lesson'; id: string; title: string; subtitle: string; stepIndex?: number }
  | { kind: 'step'; id: string; title: string; subtitle: string; lessonId: string; stepIndex: number }
  | { kind: 'glossary'; id: string; title: string; subtitle: string; arabic: string };

export function getLessonSteps(lesson: Lesson, scenarioId?: string) {
  if (lesson.scenarios && lesson.scenarios.length > 0) {
    const found = scenarioId ? lesson.scenarios.find((s) => s.id === scenarioId) : lesson.scenarios[0];
    return found ? found.steps : lesson.scenarios[0].steps;
  }
  return lesson.steps ?? [];
}

export function searchPlatform(
  query: string,
  lessonsList: Lesson[],
  glossary: GlossaryTerm[]
): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchResult[] = [];

  for (const lesson of lessonsList) {
    if (
      lesson.title.toLowerCase().includes(q) ||
      lesson.oneLine.toLowerCase().includes(q) ||
      lesson.metaphor.toLowerCase().includes(q)
    ) {
      results.push({
        kind: 'lesson',
        id: lesson.id,
        title: lesson.title,
        subtitle: lesson.oneLine,
      });
    }

    const allSteps = lesson.scenarios
      ? lesson.scenarios.flatMap((sc) => sc.steps.map((st, idx) => ({ st, idx, scLabel: sc.label })))
      : (lesson.steps ?? []).map((st, idx) => ({ st, idx, scLabel: undefined }));

    for (const { st, idx, scLabel } of allSteps) {
      if (st.title.toLowerCase().includes(q) || st.explain.toLowerCase().includes(q)) {
        results.push({
          kind: 'step',
          id: `${lesson.id}-${st.id}`,
          title: st.title,
          subtitle: `${lesson.title}${scLabel ? ` · ${scLabel}` : ''}`,
          lessonId: lesson.id,
          stepIndex: idx,
        });
      }
    }
  }

  for (const term of glossary) {
    if (
      term.term.toLowerCase().includes(q) ||
      term.transliteration.toLowerCase().includes(q) ||
      term.gloss.toLowerCase().includes(q) ||
      term.arabic.includes(q)
    ) {
      results.push({
        kind: 'glossary',
        id: term.id,
        title: term.term,
        subtitle: term.gloss,
        arabic: term.arabic,
      });
    }
  }

  return results.slice(0, 20);
}
