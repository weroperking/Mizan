# Progress Log (completed)

## Phases
- [x] P1 scaffold, types, iso helpers, tokens, routing
- [x] P2 engine
- [x] P3 shell (home, path map, glossary, search, progress)
- [x] P4 lesson m2-1 polished + self-review against 06
- [x] P5 modules 0 and 1
- [x] P6 module 2 rest and module 3
- [x] P7 modules 4, 5, 6
- [x] P8 quizzes, glossary links, mobile + accessibility pass
- [x] P9 full QA, README

## Lessons
m0-1 [x]  m0-2 [x]  m0-3 [x]
m1-1 [x]  m1-2 [x]  m1-3 [x]  m1-4 [x]
m2-1 [x]  m2-2 [x]  m2-3 [x]  m2-4 [x]  m2-5 [x]
m3-1 [x]  m3-2 [x]  m3-3 [x]  m3-4 [x]
m4-1 [x]  m4-2 [x]  m4-3 [x]
m5-1 [x]  m5-2 [x]  m5-3 [x]
m6-1 [x]  m6-2 (stretch) [x]

## Decisions
- Fonts: Paired Source Serif 4 (headings) + Plus Jakarta Sans (UI/body) + Amiri (Arabic RTL +15%) + JetBrains Mono (numeric calculators/tables) to honor both docs/03_DESIGN_SYSTEM.md and clean editorial typography.
- Tailwind v4 dark mode: Added @custom-variant dark alongside CSS custom properties on :root, [data-theme="dark"], and .dark so theme switching works across both utility classes and semantic tokens.
- Glossary extended upfront in src/data/glossary.json from starter/glossary.seed.json to cover secondary terms (istishab, sadd al-dharai, kharaj, fay, ushr, suftaja, sakk, etc.) used in lessons.

## Known issues
(none yet)
