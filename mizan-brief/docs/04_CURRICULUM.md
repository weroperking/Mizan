# Curriculum (build ALL lessons)

Lesson id format: `m<module>-<n>-<slug>`. Each lesson below gives: metaphor, actors, step outline (expand to 5-9 steps), interaction, and notes. Steps are outlines; write final text under 60 words per step. Facts come from docs/05_CONTENT_REFERENCE.md.

Learning path order = module order. Recommended next lesson = first incomplete in order. Locked state is advisory only (never block access).

---
## MODULE 0: Foundations

### m0-1-what-is-sharia
Metaphor: a tree beside a watering place. Roots = revelation (Quran, Sunnah); trunk = methodology; branches = fiqh rulings; the five schools as five main limbs. (Sharia literally = path to water.)
Steps: 1 meaning of the word; 2 two roots; 3 methods turn sources into rulings; 4 fiqh = human interpretation (changes by place and era); 5 five schools; 6 why it works like a decentralized tradition, not one code; 7 what "Sharia law" means in news vs scholarship.
Interaction: click any branch to open its role; toggle "Classical tradition / Modern state codes" to show how codification (Majalla etc.) changes the tree.

### m0-2-usul-al-fiqh
Metaphor: a four-stage sieve (filter tower). A question drops in from the top and passes through Quran -> Sunnah -> Ijma -> Qiyas, and comes out as a ruling.
Interaction: pick-scenario: choose a question (e.g., "Is a digital wallet money?", "Can a company be a legal person?", "Is a mortgage-style product allowed?") and watch which stage resolves it; toggle school (Hanafi/Maliki/Shafi'i/Hanbali) to see tools they weight differently (e.g., istihsan, maslahah mursalah, 'urf, amal ahl al-Madina).
Notes: mark school-specific detail carefully; keep the example questions framed as "how a jurist would approach it", not as final rulings.

### m0-3-maqasid
Metaphor: five concentric protective rings around a household: faith/conscience, life, intellect, family/lineage, wealth. Levels: necessities (daruriyyat), needs (hajiyyat), refinements (tahsiniyyat).
Interaction: drag a law card (e.g., ban on riba, inheritance shares, zakat, contract-witness rules) into a ring; the scene shows which essential it protects and at which level. Wrong guesses explain why it fits elsewhere.
Notes: attribute to Al-Ghazali and Al-Shatibi as in docs/05.

---
## MODULE 1: Principles of money

### m1-1-riba
Metaphor: two growing plants. One is a debt vine that compounds regardless of what the borrower earns; the other is a shared field where profit is divided and loss follows capital.
Interaction: sliders (amount, years, rate, profit share, business outcome from -30% to +40%). Two live charts and "who bears the loss" meter.
Steps: definition; riba al-nasi'ah (increase for deferral); riba al-fadl (unequal same-class exchange); why classical jurists objected (guaranteed gain without risk/ownership); the Islamic alternative = risk-sharing; modern debate (bank interest) with positions.

### m1-2-gharar
Metaphor: sealed boxes under fog. Fog density = uncertainty about the subject, price, or delivery.
Interaction: choose a contract (sell a fish in the sea, sell a crop before it exists, sell a car with unspecified model, a standard salam); set what is unknown; the gate shows Valid / Defective / Tolerated (minor gharar) and why.
Notes: major vs minor gharar; exceptions that make forward sale valid (salam, istisna').

### m1-3-maysir
Metaphor: a single pot that one player takes from others (zero-sum) vs a chain where each link creates something (value-creating).
Interaction: toggle between "wager" and "venture"; add a real asset or service and watch the pot become a chain.
Notes: be clear that scholars distinguish speculation, insurance, and derivatives debates; mark contested modern cases.

### m1-4-contract-validity-gate
Metaphor: a three-lamp security gate (riba, gharar, maysir) a contract must pass; a fourth check for subject matter (halal) and consent.
Interaction: build a contract from parts (parties, subject, price, delivery, payment, penalty clause); gate lights up per defect with a plain explanation. Include 6 preset contracts.

---
## MODULE 2: Contracts (money-flow scenes: coins move along curved paths; a risk meter shows who bears risk each step)

### m2-1-loan-vs-murabaha-vs-mudarabah  (FLAGSHIP, polish first; see starter example)
Metaphor: three lanes on one isometric street between Bank, Buyer, Seller, Goods. Coins move along paths; ownership tag (a key) moves with title; a risk meter shows who is exposed.
Scenarios (toggle): A conventional loan; B Murabaha (cost-plus sale, bank owns goods briefly); C Mudarabah (investor funds an entrepreneur, profit shared).
Interaction: scenario toggle + slider for business outcome / item price change while bank holds goods + "what if the goods are damaged before delivery?" button showing who bears it.
Notes: include honest section on criticism that some bank murabaha products mimic loans in substance; describe the form-vs-substance debate without taking sides.

### m2-2-mudarabah-musharakah
Metaphor: a shared field. Mudarabah: one party brings seed money, another brings labor; Musharakah: both plant seed and work.
Interaction: outcome slider (loss / break-even / profit) and profit-ratio slider; scene shows split of profit and who absorbs loss (capital provider vs labor provider) for each partnership type.

### m2-3-ijara
Metaphor: a key that passes between owner and user while title stays put. Rent meter and ownership meter.
Interaction: toggle plain Ijara vs Ijara wa iqtina (lease ending in transfer); drag "damage" onto asset to see who is responsible (owner for major maintenance, user for misuse) as per docs/05.

### m2-4-salam
Metaphor: a farmer's timeline. Full payment goes in at planting; wheat arrives at harvest; a warehouse shows quantity/quality/date specifications.
Interaction: set quantity, price, delivery date; toggle "specification is vague" to show defect; show how the farmer gets working capital without a loan.

### m2-5-istisna
Metaphor: a building under construction with milestone payments feeding the build.
Interaction: set milestones; toggle "payment all upfront" (salam-like) vs "staged"; show who bears completion risk.

---
## MODULE 3: Redistribution

### m3-1-zakat
Metaphor: a wealth reservoir with a nisab line; above the line, a spillway releases 2.5% into eight recipient channels.
Interaction: enter cash, gold/silver value, trade stock, debts due; choose whether one lunar year (hawl) has passed; calculator shows whether zakat is due, amount, and animated distribution to the eight categories.
Notes: scope limited to money, gold/silver, trade goods; agricultural and livestock rates are listed as "different rules" without calculators. Nisab values per docs/05 with verify flag.

### m3-2-waqf
Metaphor: an orchard whose trees never leave the owner's name but whose fruit feeds a school and a hospital forever.
Interaction: time slider across 100 years; toggle "ordinary donation" (principal spent) vs "waqf" (principal preserved, income spent) with a running chart.

### m3-3-mirath
Metaphor: an estate cake slicing itself according to which relatives are present. A family tree where each person can be toggled alive/absent.
Interaction: toggles for spouse, mother, father, sons, daughters (counts 0-4); estate value input; will (up to 1/3 to non-heirs) slider. Live shares as fractions and amounts, with a short "why" line per heir.
Notes: implement the simplified rules in docs/05 only; if a combination needs awl, radd, or special cases (e.g., umariyyatayn) show the notice "This case needs a scholar" and flag it. Never silently compute an unsupported case.

### m3-4-bayt-al-mal
Metaphor: a treasury hall with labeled channels (zakat, fay', kharaj, jizya as historical categories) and separate spending channels.
Interaction: click a channel to see source, rules, and historical examples; toggle "classical" vs "modern state budget" analogy.

---
## MODULE 4: Modern finance

### m4-1-sukuk-vs-bond
Metaphor: a pie slice of ownership in a real asset vs an IOU slip.
Interaction: toggle; set asset cash flow drop; show who is hit (sukuk holder shares in asset performance, bondholder claims fixed payment) and the nuance that many market sukuk are structured to resemble bonds in payoffs (flag as debated).

### m4-2-takaful
Metaphor: a communal well. Participants pour in contributions; claims are drawn; surplus returns to the well, not to the operator.
Interaction: slider for claim frequency; compare conventional insurer profit vs takaful surplus; operator fee shown separately.

### m4-3-islamic-bank-structure
Metaphor: a bank building with a Sharia board on the roof and a screening gate at the door. Deposits sorted into investment accounts and current accounts; assets screened.
Interaction: click departments; toggle "AAOIFI standard" overlay showing what standards cover. Explain Sharia supervisory board role and the variation across jurisdictions.

---
## MODULE 5: History

### m5-1-umar-ii-and-the-treasury
Metaphor: a province map where bags of zakat reach treasuries and find no poor recipient; outflows redirect to debts, marriage support, freeing captives.
Interaction: timeline slider across 717-720 CE; each stop uses hedged language ("reported by chroniclers such as Ibn Abd al-Hakam"). Include the grain-on-mountains anecdote as tradition, flagged.
Notes: do not present anecdotes as audited statistics.

### m5-2-golden-age-trade-routes
Metaphor: an isometric trade map from Spain to China with contract icons (mudarabah, suftaja/bills of exchange, waqf) placed on routes.
Interaction: click a hub city to see which instruments and institutions operated (flag claims in verify[]); toggle "Instruments / Institutions / Universities".

### m5-3-the-muhtasib
Metaphor: a market street patrolled by an inspector with scales and measures.
Interaction: choose a market complaint (short weight, fraud, hoarding, unsafe building) and see how a muhtasib would act versus a qadi. Show that this is an early market-regulation model, labeled as classical practice.

---
## MODULE 6: State comparison

### m6-1-seven-domain-board
Metaphor: a seven-room map of a state (constitution, methodology, commercial, criminal, family, international, finance) with a two-sided wall in each room: classical Sharia on one side, modern civil/common law on the other.
Interaction: pick a domain and flip the wall; side-by-side table; "Case simulator" with 3 preset situations (a contract dispute, a theft case, an inheritance case) showing how each system proceeds.
Notes: use docs/05 and the transcript; keep criminal law factual (Hudud evidentiary thresholds, shubhah, Qisas/Diyya, Ta'zir) and note how modern states vary widely in application. Include: no universal codified Sharia constitution exists; partial codifications (Majalla 1877, Fatawa Alamgiri, AAOIFI standards, national codes).

### m6-2-country-lens (optional stretch, build last)
Metaphor: a world map where each country is a dial between "religious law", "mixed", "secular" per domain.
Interaction: choose a country preset from a small, carefully sourced set (flag every entry in verify[]).
