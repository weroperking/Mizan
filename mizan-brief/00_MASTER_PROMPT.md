You are about to build the complete "Mizan" platform in one long autonomous session. Do not ask me questions; make reasonable decisions, log them in docs/07_PROGRESS_LOG.md under "Decisions", and keep going until every item is done.

STEP 0: READ EVERYTHING FIRST, IN THIS ORDER
01_SYSTEM_INSTRUCTIONS.md, docs/02_ARCHITECTURE.md, docs/03_DESIGN_SYSTEM.md, docs/04_CURRICULUM.md, docs/05_CONTENT_REFERENCE.md, docs/06_ACCEPTANCE_CHECKLIST.md, starter/types.ts, starter/iso.ts, starter/lesson-2-1-murabaha.example.ts, starter/glossary.seed.json. Skim reference/algo-lab-mechanics.md for interaction mechanics only. Use reference/sharia-comparative-transcript.md as source material for content, applying the hedging rules in docs/05.

THE GOAL
A complete, deployable, polished web app with ALL modules and lessons in docs/04_CURRICULUM.md (Modules 0-6), each with its own bespoke metaphor scene and a real interaction, plus shell, home, learning-path map, glossary, search, quizzes, progress, and light/dark themes.

HARD RULES
1. Copy starter/types.ts and starter/iso.ts into the project unchanged (you may add, not remove).
2. Follow the 3-layer split: data in /lessons, generic player in /engine, bespoke scenes in /scenes.
3. Do NOT clone Algo Lab's look. Use its mechanics only (step sync, actor pooling, dynamic viewBox, CSS transitions). Every scene must look like its own subject.
4. Never invent citations, verse numbers, or quotes. Use docs/05 facts; anything uncertain goes in verify[].
5. Explain, don't advocate. Every lesson includes schoolsDiffer and classicalVsModern.

BUILD PHASES (finish and log each before the next)
P1 Project scaffold, types, iso helpers, theme tokens, routing.
P2 Engine: player, controls, keyboard, camera, actor pooling, panels, reduced motion.
P3 Shell: top bar, left nav, right panels, home, path map, glossary drawer, search, progress.
P4 Lesson 2.1 fully polished (gold standard). STOP and self-review against docs/06 before continuing; fix everything.
P5 Modules 0 and 1.
P6 Modules 2 (rest) and 3.
P7 Modules 4, 5, 6.
P8 Quizzes (3 questions per lesson, with explanations), glossary links for every Arabic term, mobile pass, accessibility pass.
P9 Full QA against docs/06; fix all failures; write README listing every lesson, its metaphor, its interaction, and every verify[] item.

SELF-CHECKS EVERY PHASE
- App builds and runs with zero console errors.
- No two scenes look alike. If they do, redesign one.
- Engine files untouched when adding lessons (bug fixes excepted, logged).
- Tick items in docs/07_PROGRESS_LOG.md.

If you run out of output room, stop at a clean file boundary and write "RESUME FROM: <phase/item>" at the top of docs/07_PROGRESS_LOG.md. Begin with Step 0 now.
