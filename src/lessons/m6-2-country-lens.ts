import type { Lesson } from '../types/types';

export const m6_2_lesson: Lesson = {
  id: 'm6-2-country-lens',
  module: 6,
  title: 'Country Lens: How Modern States Blend Systems',
  oneLine:
    'Contemporary states do not copy classical Sharia wholesale; instead, they position family, commercial/finance, and criminal law at different points along a spectrum from religious codification to secular codes.',
  metaphor:
    'A regional spectrum dial board showing three separate needles per country—Family Law, Commercial/Finance, and Criminal Law—spanning Religious Law, Mixed, and Secular.',
  sceneAlt:
    'A regional country preset board with three separate legal-spectrum gauges measuring how Malaysia, Saudi Arabia, Egypt, Turkey, and the UK combine religious, mixed, and secular frameworks.',
  actors: [
    { id: 'map', label: 'Selected jurisdiction profile', kind: 'building' },
    { id: 'familyDial', label: 'Family & inheritance dial', kind: 'scale' },
    { id: 'financeDial', label: 'Commercial & finance dial', kind: 'bank' },
    { id: 'criminalDial', label: 'Criminal law dial', kind: 'shield' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Why one label ("Sharia" vs. "Secular") misleads',
      explain:
        'A single label hides how states divide domains. One country may run fully secular courts while hosting global {{sukuk}} markets; another uses European civil commercial codes alongside codified {{fiqh}} family courts.',
      alt: 'Three independent domain dials show divergent positions within the same country.',
      focus: ['map'],
      ruleCard: {
        arabic: 'التقنين المقارن',
        transliteration: 'Mixed Legal Systems',
        gloss: 'Domain-by-domain state adaptation',
        ruling: 'Modern states vary sharply across family, commercial/finance, and criminal spheres.',
        status: 'neutral',
      },
      sceneState: { step: 1 },
    },
    {
      id: 's2',
      title: 'Dual financial hubs vs. statutory commercial codes',
      explain:
        'Countries such as Malaysia, Bahrain, UAE, and Saudi Arabia operate regulated Islamic banks alongside conventional banks, while London (UK) has built a major Western {{sukuk}} and Islamic finance legal hub under English commercial law.',
      alt: 'Commercial and Finance dial compares dual banking tracks and English-law sukuk hubs.',
      focus: ['financeDial'],
      verifyKeys: ['uk-malaysia-hubs'],
      sceneState: { step: 2 },
      dynamicNote: (i) => {
        const c = String(i.country ?? 'malaysia');
        const notes: Record<string, string> = {
          malaysia: 'Malaysia: Dual system—federal civil/commercial & criminal law (common-law heritage) alongside state Syariah family courts and a centralized Bank Negara Sharia Advisory Council for finance.',
          'saudi-arabia': 'Saudi Arabia: Broad Sharia framework blended with royal statutory decrees and recent 2022–2023 codified Civil Transactions and Personal Status Laws; major dual banking sector.',
          egypt: 'Egypt: Civil-law codes (French-influenced civil/criminal law) paired with codified Muslim/Christian personal status law for family/inheritance, plus licensed Islamic banks.',
          turkey: 'Turkey: Secular republic civil, family, and criminal codes since the 1920s, while permitting state-regulated "participation banks" operating on Islamic finance contracts.',
          'uk-finance': 'United Kingdom: Secular common-law jurisdiction across criminal, civil, and family law, yet accommodates Sharia-compliant banking/sukuk tax parity and voluntary religious arbitration within statutory limits.',
        };
        return notes[c] ?? notes.malaysia;
      },
    },
    {
      id: 's3',
      title: 'Personal status (family) is most often retained',
      explain:
        'Across many Muslim-majority nations (like Egypt, Jordan, Morocco, Malaysia, and Indonesia), commercial and criminal codes follow European civil or common-law models, while {{nikah}}, divorce, and {{mirath}} follow codified personal-status laws.',
      alt: 'Family and inheritance dial highlights codified personal status courts alongside secular commercial courts.',
      focus: ['familyDial'],
      verifyKeys: ['personal-status-codes'],
      sceneState: { step: 3 },
    },
    {
      id: 's4',
      title: 'Criminal law shows the sharpest divergence',
      explain:
        'Most Muslim-majority states use statutory secular criminal codes rather than classical {{hudud}} or {{qisas}}. Only a smaller set of states incorporate codified religious criminal provisions alongside modern police and prison institutions.',
      alt: 'Criminal dial displays wide spectrum spread between secular penal codes and codified religious criminal statutes.',
      focus: ['criminalDial'],
      verifyKeys: ['criminal-classification'],
      sceneState: { step: 4 },
    },
    {
      id: 's5',
      title: 'The nation-state shifted who makes law',
      explain:
        'Compare all five presets: whether secular or Sharia-referencing, modern states codify rules through centralized legislatures and ministries—unlike the classical era when independent {{madhhab}} jurists held legal authority.',
      alt: 'Summary spectrum view highlights state codification across all selected jurisdictions.',
      focus: ['map', 'familyDial', 'financeDial', 'criminalDial'],
      sceneState: { step: 5 },
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'country',
      label: 'Country preset',
      options: [
        { value: 'malaysia', label: 'Malaysia (Dual System)' },
        { value: 'saudi-arabia', label: 'Saudi Arabia (Broad Sharia + Codes)' },
        { value: 'egypt', label: 'Egypt (Civil + Personal Status)' },
        { value: 'turkey', label: 'Turkey (Secular + Participation Banks)' },
        { value: 'uk-finance', label: 'UK (Secular + Islamic Finance Hub)' },
      ],
      default: 'malaysia',
    },
    {
      kind: 'toggle',
      id: 'focusDomain',
      label: 'Highlight domain',
      options: [
        { value: 'all', label: 'All 3 domains' },
        { value: 'finance', label: 'Finance focus' },
        { value: 'family', label: 'Family focus' },
      ],
      default: 'all',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'How states should harmonize Islamic finance with national statutes',
      positions: [
        {
          school: 'Centralized Statutory Model (e.g., Malaysia)',
          view: 'Places a single central-bank Sharia Advisory Council at the apex so all courts and banks follow uniform national rulings.',
        },
        {
          school: 'Market-Standard / Dual-Board Model (e.g., GCC & UK hubs)',
          view: 'Relies on {{aaoifi}} standards or firm-level Sharia boards operating under English or local commercial contract law.',
        },
      ],
    },
  ],
  classicalVsModern:
    'In the pre-modern Islamic world, legal authority was shared between non-state jurists (ulama) and state mazalim/siyasah courts, with autonomous religious courts for non-Muslim communities. In the 19th and 20th centuries, nation-states absorbed lawmaking into parliamentary codes—creating diverse hybrids across Malaysia, the Middle East, Europe, and South Asia.',
  sources: [
    { title: 'Shari\'a: Theory, Practice, Transformations', author: 'Wael B. Hallaq', type: 'modern', note: 'Colonial codification and modern nation-state transformations' },
    { title: 'Islamic Finance Stability Report', author: 'IFSB', type: 'standard', note: 'Cross-jurisdiction overview of dual Islamic banking frameworks' },
  ],
  verify: [
    { key: 'uk-malaysia-hubs', claim: 'Current statutory frameworks for Islamic finance tax parity in the UK and dual Syariah/Civil jurisdiction in Malaysia.' },
    { key: 'personal-status-codes', claim: 'Recent reforms to Egyptian, Moroccan, and Saudi Personal Status and Civil Transactions Laws (2022–2024).' },
    { key: 'criminal-classification', claim: 'Exact statutory boundaries across Malaysia (Syariah vs federal criminal jurisdiction), Saudi Arabia, Egypt, and Turkey.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'Which legal area is most commonly governed by codified religious rules in mixed Muslim-majority states like Egypt or Malaysia?',
      options: [
        { id: 'a', text: 'Family and inheritance law (marriage, divorce, custody, mirath)' },
        { id: 'b', text: 'Aviation and customs tariff treaties' },
        { id: 'c', text: 'Highway traffic codes' },
      ],
      correctId: 'a',
      explanation: 'Personal status (family and inheritance) remained widely codified along religious lines even where commercial codes adopted European models.',
    },
    {
      id: 'q2',
      prompt: 'How do secular countries like Turkey or the UK interact with Islamic finance?',
      options: [
        { id: 'a', text: 'They maintain secular state law while allowing regulated Sharia-compliant banking or sukuk contracts within commercial statutes' },
        { id: 'b', text: 'They replace criminal courts with classical Qadi courts' },
        { id: 'c', text: 'They prohibit sukuk issuance by law' },
      ],
      correctId: 'a',
      explanation: 'Secular commercial systems (such as London and Turkey\'s participation-banking framework) accommodate Islamic financial contracts without altering general state law.',
    },
    {
      id: 'q3',
      prompt: 'What key structural change distinguishes modern Sharia-referencing states from classical Abbasid jurisprudence?',
      options: [
        { id: 'a', text: 'Centralized state legislatures now codify rules into national statutes rather than leaving law purely to independent scholars' },
        { id: 'b', text: 'Modern states have abolished all written laws' },
        { id: 'c', text: 'Independent madhhab jurists pass all tax budgets today' },
      ],
      correctId: 'a',
      explanation: 'Codification by modern nation-states shifted legislative power from decentralized jurists to state institutions.',
    },
  ],
  related: ['m0-1-what-is-sharia', 'm6-1-seven-domain-board'],
};
