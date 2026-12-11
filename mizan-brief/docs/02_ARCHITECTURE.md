# Architecture

## Stack
React 18 + Vite + TypeScript + Tailwind. No backend. Hash routing: `#/lesson/<lessonId>/<stepIndex>`; `#/` home; `#/path`; `#/glossary`. Only plain hash names (no query strings). Progress stored via localStorage in try/catch; app must work when storage is unavailable (keep in-memory fallback).

## Folder structure
```
/src
  main.tsx, App.tsx
  /types        types.ts            (copy of starter/types.ts)
  /lib          iso.ts, router.ts, storage.ts, search.ts
  /engine       LessonPlayer.tsx, StepControls.tsx, Stage.tsx (camera + viewBox),
                ActorPool.tsx, ExplainCard.tsx, RuleCard.tsx, SchoolsPanel.tsx,
                SourcesPanel.tsx, InteractionBar.tsx, QuizCard.tsx
  /ui           Shell.tsx, TopBar.tsx, LessonNav.tsx, Home.tsx, PathMap.tsx,
                GlossaryDrawer.tsx, SearchBox.tsx, ThemeToggle.tsx, Footer.tsx
  /lessons      index.ts (registry + module order), m0-*.ts ... m6-*.ts
  /scenes       one .tsx per lesson, registered in scenes/index.ts by lesson id
  /data         glossary.json (from starter/glossary.seed.json, extend it)
  /styles       tokens.css, app.css
```

## Engine contract
- `LessonPlayer` receives a `Lesson`, looks up its scene by `lesson.id`, holds `stepIndex`, `scenarioId`, `interactionState`, `playing`.
- A scene is `React.FC<{ step: Step; stepIndex: number; interaction: Record<string, any>; scenario?: string; onCamera: (vb: ViewBox) => void }>` and returns SVG children (not a full `<svg>`); the engine owns the `<svg>` and `viewBox`.
- Camera: scene may call `onCamera({x,y,w,h})`; engine animates the viewBox with a 450ms ease. Default: fit all visible actors with padding.
- Actor pooling: scenes pre-mount every actor they may need as `<g data-actor="id">` and toggle visibility with a CSS class (`display:none` when unused, `opacity` transition when entering/leaving) and position with `transform: translate(x y)` plus `transition: transform 500ms ease`.
- Controls: Next/Prev buttons, Play/Pause (auto-advance every 4s), scrubber, keys: Space (play/pause), ArrowLeft/Right (step), `[`/`]` (prev/next lesson), `g` (glossary). Honor `prefers-reduced-motion` (no auto-play, instant transitions).
- Interaction: `lesson.interaction` describes the control(s) rendered in `InteractionBar` (slider, toggle, pick-scenario, drag, calculator). Interaction state is passed to the scene and MUST change what the scene shows and what the explanation card says (use `step.dynamicNote?.(interaction)` for computed text).
- Panels (right side, tabs): Explain | Rule | Where scholars differ | Sources. A "needs verification" badge appears next to any claim whose key is in `lesson.verify`.
- Quiz: 3 multiple-choice questions per lesson with explanations, shown after last step. Progress ring per module on home.
- Glossary: any term in text written as `{{term-id}}` renders underlined; click opens GlossaryDrawer with Arabic, transliteration, gloss.
- Search: client-side over lesson titles, oneLine, step titles, glossary.

## Lesson registry
`lessons/index.ts` exports `modules: Module[]` (id, title, blurb, lessonIds[]) and `lessons: Record<string, Lesson>`. Adding a lesson = add data file + scene file + registry entries; no engine edits.

## Data rules
- Lessons are pure data: no JSX, no functions except `dynamicNote` (pure function of interaction state).
- Every lesson: 5-9 steps, explain text under 60 words per step, `schoolsDiffer` (may be a single "No major disagreement" entry only when true), `classicalVsModern`, `sources` (2+), `verify[]`, `quiz` (3 questions).

## Accessibility
Keyboard operable, visible focus, aria-live region announcing step title on change, text alternatives for scenes (`lesson.sceneAlt` and per-step `alt`), contrast AA in both themes, reduced motion supported.
