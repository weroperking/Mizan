import type { Lesson } from '../types/types';

export const m3_4_lesson: Lesson = {
  id: 'm3-4-bayt-al-mal',
  module: 3,
  title: 'Bayt al-Mal: The Historical Public Treasury',
  oneLine:
    'Classical Islamic fiscal theory organized state revenue into distinct earmarked channels—separating zakat funds for the poor from land, trade, and general public budgets.',
  metaphor:
    'A treasury hall with four labeled intake channels (Zakat, Fay/Kharaj, Ushr, Jizya) feeding separate spending wings under dual-column ledger oversight.',
  sceneAlt:
    'An isometric treasury hall with separate intake vaults for Zakat, Kharaj/Fay, Ushr, and Jizya flowing to welfare, salaries, infrastructure, and defense.',
  actors: [
    { id: 'hall', label: 'Bayt al-Mal treasury', kind: 'bank' },
    { id: 'inflows', label: 'Revenue channels', kind: 'coin-stack' },
    { id: 'ledger', label: 'Dual-column ledger (Jarida)', kind: 'ledger' },
    { id: 'outflows', label: 'Public spending wings', kind: 'building' },
  ],
  steps: [
    {
      id: 's1',
      title: 'A public trust, not the ruler\'s wallet',
      explain:
        'The {{bayt-al-mal}} ("House of Wealth") functioned as the public treasury. Classical jurists stressed that treasury funds belonged to the community—rulers could not treat them as private property.',
      alt: 'Central treasury building stands on a raised stone platform.',
      focus: ['hall'],
      ruleCard: {
        arabic: 'بيت المال',
        transliteration: 'Bayt al-Mal',
        gloss: 'The classical public treasury',
        ruling: 'Managed as a public trust with earmarked funds rather than a ruler\'s personal purse.',
        status: 'neutral',
      },
      sceneState: { step: 1 },
    },
    {
      id: 's2',
      title: 'Separate pockets for different revenues',
      explain:
        'Unlike a single pooled tax bucket, jurists separated {{zakat}} (earmarked strictly for eight categories) from general state revenues like {{kharaj}} (land tax), {{fay}}, {{ushr}}, and {{jizya}}.',
      alt: 'Four distinct inflow conduits enter the treasury hall separately.',
      focus: ['inflows'],
      verifyKeys: ['jizya-variation'],
      sceneState: { step: 2 },
      dynamicNote: (i) => {
        const ch = String(i.channel ?? 'zakat');
        const map: Record<string, string> = {
          zakat: 'Zakat channel: 2.5% wealth levy from Muslims, legally restricted to the 8 recipient groups—kept in a separate ledger pocket by many jurists.',
          kharaj: "Fay' & Kharaj: agricultural land taxes and treaty-acquired state lands funding salaries, judges, irrigation, and roads.",
          ushr: "'Ushr: 5–10% agricultural tithe (varying by irrigation cost) or commercial customs duty on trade.",
          jizya: 'Jizya: historical tiered exemption tax on eligible non-Muslim adult men tied to military exemption and protection (rates varied across eras).',
        };
        return map[ch] ?? map.zakat;
      },
    },
    {
      id: 's3',
      title: 'Dual-column ledgers (Jarida)',
      explain:
        'Abbasid treasury clerks (katibs) kept strict dual-column ledgers tracking inflows and outflows separately, requiring regular balancing to curb embezzlement.',
      alt: 'Ledger book opens beside the treasury vaults.',
      focus: ['ledger'],
      sceneState: { step: 3 },
    },
    {
      id: 's4',
      title: 'Where general revenue went',
      explain:
        'While {{zakat}} stayed earmarked for poverty relief and debtors, general revenue paid salaries for judges ({{qadi}}), teachers, soldiers, road inns, wells, and bridges.',
      alt: 'Outflow channels feed civic infrastructure, judicial stipends, and defense.',
      focus: ['outflows'],
      sceneState: { step: 4 },
    },
    {
      id: 's5',
      title: 'Classical theory vs. fiscal reality',
      explain:
        'In practice, later dynasties sometimes bypassed treasury limits—imposing non-canonical tolls ({{mukus}}) or auctioning tax collection rights (iltizam) during wartime deficits.',
      alt: 'Toggle compares classical earmarked channels with modern consolidated state budgets.',
      focus: ['hall', 'outflows'],
      sceneState: { step: 5 },
      dynamicNote: (i) =>
        i.viewMode === 'modern'
          ? 'Modern state budget analogy: most modern states pool income taxes and VAT into a single general fund, whereas classical Bayt al-Mal maintained earmarked pockets.'
          : 'Classical earmarked view: strict separation protected Zakat from being diverted to palace or military budgets.',
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'channel',
      label: 'Inspect revenue channel',
      options: [
        { value: 'zakat', label: 'Zakat (2.5% wealth levy)' },
        { value: 'kharaj', label: "Kharaj & Fay' (land revenue)" },
        { value: 'ushr', label: "'Ushr (produce / trade tithe)" },
        { value: 'jizya', label: 'Jizya (historical protection tax)' },
      ],
      default: 'zakat',
    },
    {
      kind: 'toggle',
      id: 'viewMode',
      label: 'Comparison lens',
      options: [
        { value: 'classical', label: 'Classical earmarked channels' },
        { value: 'modern', label: 'Modern consolidated budget' },
      ],
      default: 'classical',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Keeping Zakat strictly separated from general Kharaj/Fay revenue',
      positions: [
        {
          school: 'Shafi\'i & Hanbali (classical treatises like al-Mawardi)',
          view: 'Maintained separate sub-treasuries so {{zakat}} could never be mixed with general administrative funds.',
        },
        {
          school: 'Practical administrative discretion (Siyasah)',
          view: 'Allowed temporary internal borrowing from one pocket to cover urgent public deficits if repaid—debated among jurists.',
        },
      ],
    },
  ],
  classicalVsModern:
    'The classical Bayt al-Mal combined social insurance, infrastructure spending, and decentralized religious earmarks. Modern Muslim-majority states collect conventional income taxes, VAT, and sovereign debt into unified ministries of finance, occasionally operating separate state zakat boards alongside the general budget.',
  sources: [
    { title: 'Al-Ahkam al-Sultaniyyah', author: 'Al-Mawardi', type: 'classical', note: 'Treasury structure and revenue categories' },
    { title: 'Kitab al-Kharaj', author: 'Abu Yusuf', type: 'classical', note: 'Early Abbasid fiscal treatise' },
  ],
  verify: [
    { key: 'jizya-variation', claim: 'Historical rates and regional exemptions for jizya across Umayyad, Abbasid, and Ottoman eras.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'Why did classical jurists separate Zakat from Kharaj inside the Bayt al-Mal?',
      options: [
        { id: 'a', text: 'Because Zakat is legally restricted to eight specific categories and cannot fund general palace expenses' },
        { id: 'b', text: 'Because Zakat was paid only in salt' },
        { id: 'c', text: 'So rulers could spend Zakat on luxury palaces' },
      ],
      correctId: 'a',
      explanation: 'Earmarking prevented rulers from diverting poverty-relief funds into general military or court budgets.',
    },
    {
      id: 'q2',
      prompt: 'What was Kharaj in historical Islamic fiscal systems?',
      options: [
        { id: 'a', text: 'A land tax assessed on agricultural holdings' },
        { id: 'b', text: 'A late-payment fee on car leases' },
        { id: 'c', text: 'A penalty for false advertising' },
      ],
      correctId: 'a',
      explanation: 'Kharaj was a primary agricultural land revenue feeding general civic and state expenditures.',
    },
    {
      id: 'q3',
      prompt: 'What were mukus criticized for by classical jurists?',
      options: [
        { id: 'a', text: 'Non-canonical market tolls and arbitrary customs taxes imposed by rulers' },
        { id: 'b', text: 'Standardized brass weights' },
        { id: 'c', text: 'Free roadside traveler inns' },
      ],
      correctId: 'a',
      explanation: 'Jurists frequently condemned mukus as extra-legal tolls burdening merchants and the poor.',
    },
  ],
  related: ['m3-1-zakat', 'm5-1-umar-ii-and-the-treasury'],
};
