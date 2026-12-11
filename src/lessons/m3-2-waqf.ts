import type { Lesson } from '../types/types';

export const m3_2_lesson: Lesson = {
  id: 'm3-2-waqf',
  module: 3,
  title: 'Waqf: Perpetual Endowments',
  oneLine:
    'A waqf locks an income-producing principal asset permanently in trust so its annual yield funds schools, hospitals, or civic needs across generations.',
  metaphor:
    'An enclosed orchard whose trees never leave the endowment, while harvested fruit baskets flow continuously to a school and a hospital.',
  sceneAlt:
    'An isometric orchard in a stone enclosure feeding a school and hospital over a 100-year timeline compared with a one-time donation.',
  actors: [
    { id: 'orchard', label: 'Locked Waqf principal', kind: 'tree' },
    { id: 'school', label: 'Endowed school', kind: 'building' },
    { id: 'hospital', label: 'Endowed hospital', kind: 'building' },
    { id: 'chart', label: '100-year yield curve', kind: 'meter' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Preserving principal, spending only yield',
      explain:
        'A {{waqf}} separates an asset\'s permanent corpus from its recurring revenue. Once dedicated, the land, shops, or orchard cannot be sold, inherited, or confiscated.',
      alt: 'Orchard trees stand inside a permanent protective wall.',
      focus: ['orchard'],
      ruleCard: {
        arabic: 'وقف',
        transliteration: 'Waqf',
        gloss: 'Perpetual charitable endowment',
        ruling: 'Principal stays preserved in trust; net income serves the founder\'s named purpose.',
        status: 'recommended',
      },
      sceneState: { phase: 'lock' },
    },
    {
      id: 's2',
      title: 'How historical cities funded public services',
      explain:
        'Across classical Muslim cities, merchants and rulers endowed markets, farms, and baths to fund free hospitals, soup kitchens, libraries, and universities—including institutions like al-Qarawiyyin and al-Azhar.',
      alt: 'Fruit harvest flows along channels from the orchard to the school and hospital.',
      focus: ['school', 'hospital'],
      verifyKeys: ['waqf-universities'],
      sceneState: { phase: 'civic' },
    },
    {
      id: 's3',
      title: 'Ordinary donation vs. Waqf over 100 years',
      explain:
        'An ordinary gift spends down its principal immediately. A {{waqf}} generates steady annual yield (say 5% per year), overtaking a one-time gift in cumulative impact after year 20.',
      alt: '100-year chart contrasts a one-time donation bar with a rising cumulative waqf curve.',
      focus: ['chart'],
      sceneState: { phase: 'timeline' },
      dynamicNote: (i) => {
        const yr = Number(i.years ?? 40);
        const mode = String(i.model ?? 'waqf');
        const principal = 100000;
        const waqfTotal = Math.round(principal * 0.05 * yr);
        if (mode === 'donation') {
          return `Ordinary donation at year ${yr}: $100,000 spent once at Year 1; remaining principal = $0, cumulative impact = $100,000.`;
        }
        return `Waqf at year ${yr}: $100,000 principal remains intact; at 5%/yr yield, cumulative civic funding reaches $${waqfTotal.toLocaleString()}.`;
      },
    },
    {
      id: 's4',
      title: 'Trustees (Mutawallis) and rigid charters',
      explain:
        'A trustee ({{mutawalli}}) manages the property and maintains it first before distributing surplus. Classically, founder deeds were nearly immutable—protecting against theft, yet sometimes locking land in outdated uses.',
      alt: 'Ledger highlights the mutawalli upkeep priority and deed boundaries.',
      focus: ['orchard'],
      verifyKeys: ['hanafi-irrevocability'],
      sceneState: { phase: 'charter' },
    },
    {
      id: 's5',
      title: 'Waqf vs. modern corporate foundations',
      explain:
        'Modern non-profit foundations hold corporate legal personhood and rebalance portfolios freely. Modern Islamic jurisdictions now adapt {{waqf}} statutes—including cash waqf and Sukuk al-Waqf—to regain flexibility.',
      alt: 'Full ecosystem balances perpetual endowment stability with modern governance.',
      focus: ['orchard', 'chart'],
      sceneState: { phase: 'modern' },
    },
  ],
  interaction: [
    { kind: 'slider', id: 'years', label: 'Horizon', min: 5, max: 100, step: 5, default: 40, unit: 'y' },
    {
      kind: 'toggle',
      id: 'model',
      label: 'Model',
      options: [
        { value: 'waqf', label: 'Waqf (principal kept)' },
        { value: 'donation', label: 'Ordinary gift (spent once)' },
      ],
      default: 'waqf',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Is a waqf immediately irrevocable, and is a "cash waqf" valid?',
      positions: [
        {
          school: 'Early Hanafi (Abu Hanifa) vs. later disciples',
          view: 'Abu Hanifa initially allowed revocability before death; his disciples Abu Yusuf and al-Shaybani—and the Maliki, Shafi\'i, and Hanbali majority—held a valid waqf is irrevocable once declared.',
        },
        {
          school: 'Ottoman Hanafis & modern councils vs. strict classical view',
          view: 'Some classical jurists restricted waqf to immovable real estate, while Ottoman courts and modern boards permit cash waqf when principal is preserved.',
        },
      ],
    },
  ],
  classicalVsModern:
    'At the Ottoman peak, waqfs financed a vast share of urban schools, hospitals, and waterworks outside state taxation. In the 19th–20th centuries, many nation-states nationalized waqf properties into Ministries of Endowments; today, modern cash waqfs and endowment funds are reviving decentralized civic philanthropy.',
  sources: [
    { title: 'The Long Divergence', author: 'Timur Kuran', type: 'modern', note: 'Economic analysis of waqf permanence and inflexibility' },
    { title: 'Al-Mughni', author: 'Ibn Qudamah', type: 'classical', note: 'Classical endowment conditions and mutawalli duties' },
  ],
  verify: [
    { key: 'hanafi-irrevocability', claim: 'Nuances of early Hanafi irrevocability debate between Abu Hanifa and his two senior students.' },
    { key: 'waqf-universities', claim: 'Historical founding dates and specific waqf deeds of al-Qarawiyyin (859 CE) and al-Azhar (970 CE).' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'What happens to the underlying principal asset (e.g., an orchard or building) in a waqf?',
      options: [
        { id: 'a', text: 'It is preserved permanently in trust while only its income is spent' },
        { id: 'b', text: 'It is sold off in year 1 and spent immediately' },
        { id: 'c', text: 'It is divided equally among distant cousins every year' },
      ],
      correctId: 'a',
      explanation: 'A waqf keeps the principal inalienable and distributes recurring revenue to designated beneficiaries.',
    },
    {
      id: 'q2',
      prompt: 'What trade-off did rigid classical waqf deeds create over centuries?',
      options: [
        { id: 'a', text: 'They protected funds from confiscation, but made reallocating assets to new civic needs difficult' },
        { id: 'b', text: 'They banned building schools' },
        { id: 'c', text: 'They required interest payments to the founder' },
      ],
      correctId: 'a',
      explanation: 'Immutability shielded endowments from rulers while sometimes locking real estate into outdated charters.',
    },
    {
      id: 'q3',
      prompt: 'Who administers a waqf and ensures the asset is maintained before distributing yield?',
      options: [
        { id: 'a', text: 'The mutawalli (trustee)' },
        { id: 'b', text: 'A stock broker' },
        { id: 'c', text: 'The buyer in a Murabaha' },
      ],
      correctId: 'a',
      explanation: 'The mutawalli manages the endowment, prioritizes upkeep so principal stays productive, and pays beneficiaries.',
    },
  ],
  related: ['m3-1-zakat', 'm3-4-bayt-al-mal'],
};
