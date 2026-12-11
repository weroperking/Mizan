# Acceptance Checklist (QA before declaring done)

## Global
- [ ] App builds and runs, zero console errors/warnings of note.
- [ ] All lessons in docs/04 exist and open from home, path map, nav and search.
- [ ] Hash routing works (#/lesson/<id>/<step>), deep links reload correctly, back/forward OK.
- [ ] Light/dark themes both pass contrast; theme persists (with in-memory fallback).
- [ ] Mobile layout works at 360px width: stage on top, controls reachable, no horizontal scroll.
- [ ] Keyboard-only use works for player, panels, glossary, search; focus visible; aria-live announces steps.
- [ ] prefers-reduced-motion respected (no autoplay, instant transitions).

## Per lesson
- [ ] States its metaphor in lesson data (`metaphor`) and the scene actually matches it.
- [ ] 5-9 steps, each explain text under 60 words, plain language, Arabic glossed with {{term}} links.
- [ ] At least one interaction changes the scene AND the explanation text.
- [ ] `schoolsDiffer` and `classicalVsModern` filled; 2+ `sources`; `verify[]` present where docs/05 says (verify).
- [ ] Rule card with correct status chip (Permitted/Prohibited/Disputed/Obligatory/Recommended).
- [ ] 3-question quiz with explanations.
- [ ] No scene looks like another; no generic box-and-arrow nodes.
- [ ] Footer disclaimer present.

## Special lessons
- [ ] m2-1: three scenarios work; risk meter changes with slider; "goods damaged" button shows bearer correctly per scenario; criticism of form-vs-substance included.
- [ ] m3-1: zakat calculator handles below-nisab, hawl not complete, debts; animates distribution to eight categories.
- [ ] m3-3: mirath handles in-scope combos correctly, applies awl with explanation, and shows "needs a scholar" for out-of-scope or radd cases (never a silent wrong answer). Unit-test the share math for at least: wife + 1 son; husband + 1 daughter; husband + 2 daughters + both parents (awl); 1 son + 1 daughter; mother + father only.
- [ ] m6-1: no claim of a universal Sharia constitution; criminal-law content factual and hedged.

## Content integrity
- [ ] No invented citations or quotes. Uncertain items flagged.
- [ ] No lesson advocates for or against; contested points show multiple positions.
- [ ] README lists every lesson, metaphor, interaction and all verify[] items.
