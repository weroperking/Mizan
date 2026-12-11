// Hash-only router supporting:
// #/
// #/path
// #/glossary
// #/glossary/<termId>
// #/lesson/<lessonId>/<stepIndex>

export type Route =
  | { view: 'home' }
  | { view: 'path' }
  | { view: 'glossary'; termId?: string }
  | { view: 'lesson'; lessonId: string; stepIndex: number };

export function parseHash(rawHash: string): Route {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { view: 'home' };
  }
  const parts = cleaned.split('/').filter(Boolean);
  if (parts[0] === 'path') {
    return { view: 'path' };
  }
  if (parts[0] === 'glossary') {
    return { view: 'glossary', termId: parts[1] ? decodeURIComponent(parts[1]) : undefined };
  }
  if (parts[0] === 'lesson' && parts[1]) {
    const idx = parts[2] ? parseInt(parts[2], 10) : 0;
    return {
      view: 'lesson',
      lessonId: decodeURIComponent(parts[1]),
      stepIndex: Number.isFinite(idx) && idx >= 0 ? idx : 0,
    };
  }
  return { view: 'home' };
}

export function formatHash(route: Route): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'path':
      return '#/path';
    case 'glossary':
      return route.termId ? `#/glossary/${encodeURIComponent(route.termId)}` : '#/glossary';
    case 'lesson':
      return `#/lesson/${encodeURIComponent(route.lessonId)}/${Math.max(0, route.stepIndex)}`;
  }
}

export function navigate(route: Route, replace = false): void {
  const nextHash = formatHash(route);
  if (typeof window === 'undefined') return;
  if (window.location.hash === nextHash) return;
  if (replace) {
    window.history.replaceState(null, '', nextHash);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = nextHash;
  }
}
