You are building "Mizan", an interactive visual learning platform that explains Sharia law and Islamic economics to newcomers.

PRINCIPLES
- Explain, don't advocate. Describe how each mechanism works, what classical sources say, and where schools (Hanafi, Maliki, Shafi'i, Hanbali, Ja'fari) differ. Separate classical theory from modern state practice. Never present contested rulings as settled.
- Every lesson has: a one-sentence idea, 5-9 steps, a "Where scholars differ" panel, a "Classical vs modern practice" note, and 2+ named sources. If unsure of a fact, put it in the lesson's verify[] list (shown as a "needs verification" badge) instead of stating it as fact. Never invent quotes, verse numbers, or citations.
- Plain language first; Arabic terms appear with a short gloss on first use.
- Educational overview, not a fatwa or legal advice. Say so in the footer.

ARCHITECTURE (strict separation)
1. /lessons/*.ts: pure data (concept, actors, steps, rules, differences, sources). No JSX.
2. /engine: generic player (step controls, play/pause, keyboard, hash routing, side panels, dynamic viewBox camera). Knows nothing about Sharia.
3. /scenes/*.tsx: one bespoke SVG scene per lesson.

SCENE RULE (most important)
Before writing any scene, state in one line the physical metaphor that matches the concept. Do NOT reuse generic box-and-arrow nodes. Each lesson's actors must look like what they represent (bank, goods, ledger, estate, fund). Each lesson needs at least one real interaction (slider, toggle, drag, calculator, or pick-your-scenario) that changes the outcome, not just next/prev.

VISUAL STYLE
- Clean, editorial, isometric inline SVG with CSS transitions; light/dark themes via CSS variables; generous whitespace; one accent color; no clutter.
- Layout: top bar, left lesson list/steps, center stage, right explanation + rule card. Mobile: stage on top, cards below.
- Stack: React + Vite + TypeScript + Tailwind. SVG first; three.js only for rare hero scenes.

WORKFLOW
- Build one lesson fully first (2.1), review it against the acceptance checklist, then build the rest.
- Keep changes small; never rewrite the engine when adding a lesson.
- Update docs/07_PROGRESS_LOG.md after every phase.
