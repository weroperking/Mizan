# Mizan — Interactive Visual Learning Platform for Sharia Law & Islamic Economics

Mizan is a non-advocacy, step-by-step visual learning application explaining how classical Islamic jurisprudence, contracts, wealth distribution, historical institutions, and comparative legal systems work—separating foundational sources, scholarly school differences (*madhhabs*), and modern state or banking practice.

> **Disclaimer:** Educational overview of classical sources and modern practice. Not a fatwa or legal advice.

## Architecture (3-Layer Split)

1. **`/src/lessons/*.ts`** — Pure TypeScript lesson data (`Lesson`, `Module`, `dynamicNote` pure functions; no JSX).
2. **`/src/engine/*`** — Generic step-by-step interactive player (`LessonPlayer`, `Stage`, `ActorPool`, `StepControls`, `InteractionBar`, `ExplainCard`, `RuleCard`, `SchoolsPanel`, `SourcesPanel`, `QuizCard`, `GlossaryText`) with keyboard shortcuts (`←`/`→`, `Space`, `[`/`]`, `G`, `⌘K`), hash routing (`#/lesson/<id>/<step>`), `prefers-reduced-motion` support, and `aria-live` step announcements.
3. **`/src/scenes/*.tsx`** — One bespoke isometric/architectural SVG scene per lesson matching its physical metaphor, sharing base actor glyphs from `/src/scenes/shared/glyphs.tsx`.

## Curriculum Inventory (24 Lessons across 7 Modules)

### Module 0: Foundations
- **`m0-1-what-is-sharia`** — *What Sharia Actually Means*
  - **Metaphor:** A living tree beside a watering place: revelation as roots, methodology as the trunk, human fiqh as branching limbs across five legal schools.
  - **Interaction:** Inspect school limb (`pick`); Perspective (`toggle`: Classical tradition / Modern state codes).
  - **Verify:**
    - `school-dates`: Traditional death dates of school eponyms (Abu Hanifa ~767, Malik ~795, al-Shafi'i ~820, Ibn Hanbal ~855, Ja'far al-Sadiq ~765 CE).
    - `majalla-articles`: Exact article count of the 1877 Ottoman Majalla (commonly cited as 1,851 articles) and scope of recent Saudi codification reforms.
- **`m0-2-usul-al-fiqh`** — *Usul al-Fiqh: How Jurists Reason*
  - **Metaphor:** A four-stage vertical sieve tower (Quran → Sunnah → Ijma → Qiyas) with school-specific side channels that refine how an unprecedented question is approached.
  - **Interaction:** Test question (`pick`); School lens (`toggle`).
  - **Verify:**
    - `school-tools`: Nuances in how individual jurists within each school define and limit istihsan or maslahah mursalah.
- **`m0-3-maqasid`** — *Maqasid al-Shariah: Five Essentials*
  - **Metaphor:** Five concentric protective rings shielding a household: Faith/Conscience (Din), Life (Nafs), Intellect (Aql), Family/Lineage (Nasl), and Wealth (Mal).
  - **Interaction:** Priority level (`toggle`); Match law card to ring (`drag`).
  - **Verify:**
    - `modern-maqasid`: Specific categorization of justice/freedom in Ibn Ashur and modern Maqasid scholarship.

### Module 1: Principles of money
- **`m1-1-riba`** — *Riba: Debt Growth vs. Shared Risk*
  - **Metaphor:** Two side-by-side isometric plots: a thorny debt vine that compounds automatically regardless of harvest, and a shared field whose crop rises and falls with real outcomes.
  - **Interaction:** Principal (`slider`); Years (`slider`); Interest rate (`slider`); Investor profit share (`slider`); Venture outcome (`slider`).
  - **Verify:**
    - `quran-riba-refs`: Exact verse citations (commonly Surah al-Baqarah 2:275-280 and Al Imran 3:130) and phrasing.
    - `bank-interest-debate`: Historical timeline and scope of Egyptian institutional fatwas on bank interest.
- **`m1-2-gharar`** — *Gharar: Uncertainty in Contracts*
  - **Metaphor:** Sealed cargo crates shrouded in drifting fog: fog density reflects missing specifications, and an inspection gate labels deals Valid, Tolerated, or Defective.
  - **Interaction:** Contract example (`pick`); What is unknown? (`toggle`).
- **`m1-3-maysir`** — *Maysir: Zero-Sum Wagering vs. Value Creation*
  - **Metaphor:** A single closed pot where one player sweeps the stakes (zero-sum) versus an open production chain where each link adds tangible goods or services.
  - **Interaction:** Structure (`toggle`); Attach real good / service (`checkbox`).
  - **Verify:**
    - `quran-maysir-refs`: Exact verse citations on maysir (commonly Surah al-Baqarah 2:219 and al-Ma'idah 5:90-91).
    - `modern-maysir-cases`: Varying national fatwa positions on video-game loot boxes and hedging swaps.
- **`m1-4-contract-validity-gate`** — *The Contract Validity Gate*
  - **Metaphor:** A four-lamp security corridor (Riba, Gharar, Maysir, Subject & Consent) that every contract scroll must pass through to gain enforceability.
  - **Interaction:** Preset contract (`pick`); Add interest / late fee (`checkbox`); Hide goods spec (`checkbox`); Make payout chance-only (`checkbox`); Coercion / unlawful item (`checkbox`).

### Module 2: Contracts
- **`m2-1-loan-vs-murabaha-vs-mudarabah`** — *Loan vs Murabaha vs Mudarabah*
  - **Metaphor:** One isometric street with Bank, Buyer, Seller and Goods. Coins travel along curved paths, an ownership key moves with title, and a risk meter shows who is exposed at each step.
  - **Interaction:** Contract (`toggle`); Loan interest (`slider`); Murabaha markup (`slider`); Business result (`slider`); What if goods are damaged before delivery? (`button`).
  - **Verify:**
    - `bank-interest-positions`: Institutional positions on bank interest across countries, including historical Egyptian fatwas, varied over time.
    - `murabaha-possession`: Specific constructive vs. physical possession conditions in AAOIFI SS 8.
    - `late-payment`: Late-payment charity routing rules under AAOIFI and national standards.
    - `form-vs-substance`: Scope of contemporary scholarly critiques of retail murabaha pricing.
    - `mudarabah-loss`: Exact threshold for proven mudarib negligence or breach of contract.
- **`m2-2-mudarabah-musharakah`** — *Mudarabah & Musharakah Partnerships*
  - **Metaphor:** A shared terraced agricultural field: in Mudarabah one partner brings seed bags and the other brings farming labor; in Musharakah both bring seeds and work together.
  - **Interaction:** Partnership (`toggle`); Partner A profit share (`slider`); Venture result (`slider`).
  - **Verify:**
    - `hanafi-profit-ratio`: Specific conditions under which Hanafi jurists allow a non-working partner's profit share to exceed capital share.
- **`m2-3-ijara`** — *Ijara: Leasing Use While Keeping Ownership*
  - **Metaphor:** A leased car between Owner and Lessee: the use-key travels to the Lessee, the ownership deed stays anchored to the Owner, and maintenance shields divide responsibility by fault.
  - **Interaction:** Lease model (`toggle`); Test maintenance event (`pick`).
  - **Verify:**
    - `ijara-transfer`: Specific drafting conditions separating lease from final gift/sale in AAOIFI SS 9.
- **`m2-4-salam`** — *Salam: Forward Agricultural Finance*
  - **Metaphor:** A farmer's seasonal timeline: cash enters upfront at planting, wheat grows over the season, and exact specified grain sacks arrive at a warehouse on the agreed harvest date.
  - **Interaction:** Quantity (`slider`); Price per ton (`slider`); Specification is vague (`checkbox`).
- **`m2-5-istisna`** — *Istisna': Manufacturing & Construction Milestones*
  - **Metaphor:** An isometric building rising floor-by-floor as staged milestone payments flow from the buyer into each completed stage.
  - **Interaction:** Build milestones (`slider`); Payment schedule (`toggle`).
  - **Verify:**
    - `istisna-standard`: Specific penalty-clause (liquidated damages) limits for late builder delivery in AAOIFI SS 11.

### Module 3: Redistribution
- **`m3-1-zakat`** — *Zakat: Wealth Threshold & Distribution*
  - **Metaphor:** A wealth reservoir with a Nisab spillway line: once net savings stay above the line for one lunar year, 2.5% spills over into eight recipient channels.
  - **Interaction:** Cash & savings (`number`); Gold / silver (`number`); Trade goods (`number`); Immediate debts (`number`); 1 lunar year (Hawl) passed (`checkbox`); Nisab standard (`toggle`).
  - **Verify:**
    - `nisab-values`: Exact gram equivalents (~85g gold / ~595g silver) and live spot-price dollar conversions.
    - `debt-deduction`: School differences on deducting long-term vs. immediate annual debt installments.
    - `quran-9-60`: Exact verse citation (Surah al-Tawbah 9:60) listing the eight recipient categories.
- **`m3-2-waqf`** — *Waqf: Perpetual Endowments*
  - **Metaphor:** An enclosed orchard whose trees never leave the endowment, while harvested fruit baskets flow continuously to a school and a hospital.
  - **Interaction:** Horizon (`slider`); Model (`toggle`).
  - **Verify:**
    - `hanafi-irrevocability`: Nuances of early Hanafi irrevocability debate between Abu Hanifa and his two senior students.
    - `waqf-universities`: Historical founding dates and specific waqf deeds of al-Qarawiyyin (859 CE) and al-Azhar (970 CE).
- **`m3-3-mirath`** — *Mirath: Fixed Inheritance Shares ('Ilm al-Fara'id)*
  - **Metaphor:** An estate vault cake slicing itself dynamically into exact fractional wedges tied to a live family tree of surviving relatives.
  - **Interaction:** Net estate (`number`); Will (≤1/3) (`slider`); Husband / Wife / Mother / Father (`checkbox`); Sons / Daughters (`slider`); Siblings / grandparents / disputed (`checkbox`).
  - **Verify:**
    - `wasiyyah-consent`: School nuances on whether heir consent to a >1/3 bequest must occur after death.
    - `umariyyatayn-scope`: Two Umariyyatayn cases (spouse + mother + father with no children) where mother receives 1/3 of remainder.
    - `awl-ibn-abbas`: Historical reports attributing rejection of awl to Companion Ibn Abbas.
- **`m3-4-bayt-al-mal`** — *Bayt al-Mal: The Historical Public Treasury*
  - **Metaphor:** A treasury hall with four labeled intake channels (Zakat, Fay/Kharaj, Ushr, Jizya) feeding separate spending wings under dual-column ledger oversight.
  - **Interaction:** Inspect revenue channel (`pick`); Comparison lens (`toggle`).
  - **Verify:**
    - `jizya-variation`: Historical rates and regional exemptions for jizya across Umayyad, Abbasid, and Ottoman eras.

### Module 4: Modern finance
- **`m4-1-sukuk-vs-bond`** — *Sukuk vs. Conventional Bond*
  - **Metaphor:** An undivided pie slice carved out of a physical income-producing asset versus a sealed debt IOU slip, reacting differently when asset cash flow drops.
  - **Interaction:** Instrument structure (`toggle`); Asset cash-flow drop (`slider`).
  - **Verify:**
    - `aaoifi-ss17`: Exact clause numbering and current revision status of AAOIFI Shari'ah Standard No. 17 on Investment Sukuk.
    - `usmani-2008`: Taqi Usmani's 2008 assessment estimating that a high share of then-issued Mudarabah/Musharakah sukuk violated risk-sharing principles.
    - `sukuk-disputes`: Details of Nakheel (2009), East Cameron (2008–2010), and Dana Gas (2017–2018) legal rulings.
- **`m4-2-takaful`** — *Takaful: Cooperative Mutual Risk-Sharing*
  - **Metaphor:** A communal stone water well where members pour in contributions, claims draw water out, operator fees sit in a side bucket, and leftover surplus returns to the well.
  - **Interaction:** Insurance model (`toggle`); Annual claims drawn (`slider`).
  - **Verify:**
    - `takaful-models`: Distribution of Wakala, Mudarabah, and Hybrid Takaful operational models across Malaysia, GCC, and Sudan.
    - `conventional-minority`: Positions of jurists such as Mustafa al-Zarqa and Egypt's Dar al-Ifta on conventional commercial insurance.
- **`m4-3-islamic-bank-structure`** — *Inside an Islamic Bank & Sharia Governance*
  - **Metaphor:** A cutaway bank building with an independent Sharia Supervisory Board on the roof, a screening gate at the entrance, split deposit vaults inside, and a charity purification chute at year-end.
  - **Interaction:** Inspect bank department (`pick`); AAOIFI standard overlay (`toggle`).
  - **Verify:**
    - `ssb-mandate`: Statutory mandates and board-size requirements for SSBs across Bahrain, UAE, Malaysia, and the UK.
    - `aaoifi-ratios`: Exact AAOIFI equity screening thresholds (30% interest-bearing debt / <5% non-compliant revenue) and variations across indices.
    - `jurisdiction-variation`: Centralized Sharia Advisory Council model in Malaysia vs. bank-level decentralized SSBs in Gulf and Western hubs.

### Module 5: History
- **`m5-1-umar-ii-and-the-treasury`** — *Umar II & Early Treasury Reforms (717–720 CE)*
  - **Metaphor:** A regional province map across 717–720 CE where treasury inflows return from confiscated estates, irregular tolls vanish, and unspent zakat redirects to social relief and chronicled mountain-grain traditions.
  - **Interaction:** Reign timeline (`slider`); Historical lens (`toggle`).
  - **Verify:**
    - `umar-estates`: Chronicled figures for Umar II's surrendered personal estate income (often cited around 40,000 dinars reduced to ~200).
    - `convert-tax`: Regional implementation and backlash to Umar II's fiscal rescript abolishing jizya on mawali converts.
    - `chronicle-surplus`: Exact wording and regional scope (Basra vs. North Africa) of zakat-surplus reports in Ibn Abd al-Hakam and Abu Ubayd.
    - `grain-anecdote`: Attribution and later transmission history of the "grain on mountain tops for birds" tradition.
- **`m5-2-golden-age-trade-routes`** — *Golden Age Trade Routes & Credit Instruments*
  - **Metaphor:** An isometric Afro-Eurasian trade corridor from Córdoba to Guangzhou carrying paper payment instruments, mudarabah partnerships, and waqf civic institutions across interconnected hubs.
  - **Interaction:** Select trade hub (`pick`); Map overlay (`toggle`).
  - **Verify:**
    - `sakk-sources`: Chronicle accounts of 9th–11th c. sakk/sukuk transfers between Iraq and East Asia (including Nasir Khusraw on Basra).
    - `suftaja-debate`: Classical madhhab distinctions on suftaja as loan-with-benefit vs. exchange-transfer service.
    - `geniza-records`: Cairo Geniza merchant partnership documents (10th–13th c.) analyzed by S.D. Goitein and Jessica Goldberg.
    - `waqf-dates`: Founding dates and early waqf charters of al-Qarawiyyin (859 CE) and Al-Azhar (970 CE).
    - `divergence-theories`: Scholarly debate comparing Islamic qirad/suftaja influence on European commenda/bills of exchange and reasons for post-1500 divergence.
- **`m5-3-the-muhtasib`** — *The Muhtasib: Classical Market Supervision*
  - **Metaphor:** A bustling isometric bazaar street patrolled by a muhtasib holding calibrated brass balance weights, routing violations to street-level correction or formal qadi trials.
  - **Interaction:** Market complaint (`pick`); Institutional forum (`toggle`).
  - **Verify:**
    - `hisba-manuals`: Specific craft inspection protocols across medieval manuals (al-Shayzari, Ibn al-Ukhuwwa, al-Mawardi).
    - `tasir-debate`: Nuances among Hanafi, Maliki, Shafi'i, and Hanbali jurists on emergency tas'ir price controls.

### Module 6: State comparison
- **`m6-1-seven-domain-board`** — *Seven-Domain State Comparison Board*
  - **Metaphor:** A seven-room architectural blueprint of a state where each room holds a two-sided flip wall—Classical Sharia jurisprudence on one face, Modern Civil/Common Law on the other.
  - **Interaction:** Select state room (`pick`); Flip wall view (`toggle`); Case simulator (`pick`).
  - **Verify:**
    - `no-universal-code`: Scope and dates of partial historical codifications (Majalla 1877, Fatawa Alamgiri 17th c., AAOIFI 1991+, Saudi statutory codes 2022–2023).
    - `majalla-articles`: Exact count of articles in the Ottoman Majalla (commonly cited as 1,851 articles).
    - `hudud-variation`: Contemporary application vs. non-application of classical hudud penalties across Muslim-majority jurisdictions.
    - `diyya-reference`: Classical reference benchmarks for diyya compensation (e.g., 100 camels) and differing modern statutory equivalents.
- **`m6-2-country-lens`** — *Country Lens: How Modern States Blend Systems*
  - **Metaphor:** A regional spectrum dial board showing three separate needles per country—Family Law, Commercial/Finance, and Criminal Law—spanning Religious Law, Mixed, and Secular.
  - **Interaction:** Country preset (`pick`); Highlight domain (`toggle`).
  - **Verify:**
    - `uk-malaysia-hubs`: Current statutory frameworks for Islamic finance tax parity in the UK and dual Syariah/Civil jurisdiction in Malaysia.
    - `personal-status-codes`: Recent reforms to Egyptian, Moroccan, and Saudi Personal Status and Civil Transactions Laws (2022–2024).
    - `criminal-classification`: Exact statutory boundaries across Malaysia (Syariah vs federal criminal jurisdiction), Saudi Arabia, Egypt, and Turkey.

## Local Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```
