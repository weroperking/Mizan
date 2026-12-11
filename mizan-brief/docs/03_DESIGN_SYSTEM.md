# Design System

## Feel
Calm, editorial, scholarly but modern. Warm paper background, deep teal accent, generous whitespace, thin lines, soft shadows. Not corporate-SaaS, not "religious clipart". No stock mosque/crescent decoration; geometric pattern (subtle, low-contrast) allowed only as a header texture or empty-state accent.

## Tokens (CSS variables on :root, redefine under `@media (prefers-color-scheme: dark)` and `[data-theme="dark"]`)
Light: --bg #FAF8F4; --surface #FFFFFF; --surface-2 #F1EEE7; --ink #1B1D21; --ink-2 #5B6068; --line #E3DFD6;
--accent #0F766E; --accent-soft #D6EFEB; --gold #B7791F; --gold-soft #F6E7C8; --rose #B4474B; --rose-soft #F6DCDD; --ok #2F7D4F.
Dark: --bg #121416; --surface #1A1D20; --surface-2 #23272B; --ink #ECEAE4; --ink-2 #A0A5AD; --line #2E3338;
--accent #4FD1C0; --accent-soft #12403B; --gold #E3B35A; --gold-soft #3D3015; --rose #E58A8D; --rose-soft #43232A; --ok #6FCF97.
Semantic use: accent = focus/active, gold = money/value, rose = risk/prohibited/harm, ok = permitted/safe. Never rely on color alone: pair with icon or label.

## Type
UI: Inter (fallback system-ui). Headings: a serif such as "Source Serif 4" (fallback Georgia). Arabic: "Amiri" or "Noto Naskh Arabic", `dir="rtl"`, size +15%. Monospace for numbers in calculators: "JetBrains Mono". Body 16px/1.6; step explanation 15px.

## Layout
Desktop (>=1100px): grid `260px | 1fr | 380px`; top bar 56px. Left: module accordion + step list. Center: stage (min-height 60vh) with step controls beneath and interaction bar above. Right: tabs.
Tablet: left nav becomes a drawer. Mobile: stage on top (aspect 4:3), interaction bar, step controls sticky at bottom, panels below as tabs.
Radius 14px cards, 999px pills. Spacing scale 4/8/12/16/24/32/48.

## Isometric geometry (use starter/iso.ts)
2:1 isometric projection. Unit tile 40px. Platforms = rhombus top + two side faces (left face darker 12%, right face darker 24%). Objects stand on platforms and have soft contact shadows. Use `<pattern>` hatch fills sparingly for "restricted/unknown" zones (e.g., gharar fog, prohibited paths). Each actor type has its own drawing function in /scenes/shared/glyphs.tsx: coin, coin stack, bag of money, bank building, shop, house, car, wheat sack, ledger book, scale, shield, document/contract, person (simple faceless figure), fund/jar, tree, building (school/hospital), gate, fog cloud. Reuse glyphs but arrange scenes differently.

## Motion
Transitions 400-600ms ease-out for movement; 200ms for highlights. Coins travel along path curves using `offset-path` or stroke-dashoffset trails. One "focus" actor per step gets an accent halo. Respect reduced motion.

## Components
Rule card: Arabic term large, transliteration, plain gloss, one-line ruling, colored status chip (Permitted / Prohibited / Disputed / Obligatory / Recommended). Disputed uses gold chip and links to the "Where scholars differ" tab.
"Needs verification" badge: small gold pill with an info icon and tooltip "Flagged for scholarly review".
Footer on every lesson: "Educational overview of classical sources and modern practice. Not a fatwa or legal advice."

## Don'ts
No gradients-as-decoration, no neon, no emoji as icons, no more than one accent, no walls of text, no identical scenes.
