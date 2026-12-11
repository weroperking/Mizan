import type { Lesson } from '../types/types';

export const m1_3_lesson: Lesson = {
  id: 'm1-3-maysir',
  module: 1,
  title: 'Maysir: Zero-Sum Wagering vs. Value Creation',
  oneLine:
    'Islamic law prohibits maysir—zero-sum wagering where one person gains strictly at another\'s loss without creating real economic value.',
  metaphor:
    'A single closed pot where one player sweeps the stakes (zero-sum) versus an open production chain where each link adds tangible goods or services.',
  sceneAlt:
    'An isometric comparison between a closed wager pot with winners and losers and a productive trade chain adding value at each link.',
  actors: [
    { id: 'pot', label: 'Zero-sum pot', kind: 'fund' },
    { id: 'players', label: 'Participants', kind: 'person' },
    { id: 'chain', label: 'Value chain', kind: 'goods' },
    { id: 'debates', label: 'Modern gray areas', kind: 'scale' },
  ],
  steps: [
    {
      id: 's1',
      title: 'What maysir means',
      explain:
        '{{maysir}} comes from a classical Arabic root tied to games of chance and effortless gain. It refers to gambling or wagering where wealth simply changes hands by luck.',
      alt: 'Three figures put coins into a closed central pot.',
      focus: ['pot', 'players'],
      ruleCard: {
        arabic: 'ميسر',
        transliteration: 'Maysir',
        gloss: 'Gambling or zero-sum wagering',
        ruling: 'Prohibited across classical jurisprudence when wealth is risked on pure chance.',
        status: 'prohibited',
      },
      verifyKeys: ['quran-maysir-refs'],
      sceneState: { phase: 'pot' },
    },
    {
      id: 's2',
      title: 'Why zero-sum transfer is separated from commerce',
      explain:
        'In a wager, total wealth never grows—one winner takes what others lose. In valid trade or {{mudarabah}}, risk sits alongside producing real goods, services, or shared enterprise.',
      alt: 'Pot shows +200 for one winner and -100 each for two losers (net zero).',
      focus: ['pot'],
      sceneState: { phase: 'zero-sum' },
      dynamicNote: (i) => {
        const mode = String(i.mode ?? 'wager');
        const hasAsset = Boolean(i.realAsset);
        if (mode === 'venture' || hasAsset) {
          return 'Venture / Real Asset attached: total value grows as labor and goods combine—shifting from zero-sum pot to value-creating chain.';
        }
        return 'Wager mode: 3 players put in 100 each; 1 takes 300, 2 lose 100 each. Net social value created = 0.';
      },
    },
    {
      id: 's3',
      title: 'How a pot turns into a chain',
      explain:
        'Attach a real asset or useful service—such as pooling funds to transport wheat, manufacture goods, or share cooperative risk ({{takaful}})—and the economic structure transforms.',
      alt: 'Toggle switches the scene from closed pot to a multi-link goods and service chain.',
      focus: ['chain'],
      ruleCard: {
        arabic: 'تجارة حقيقية',
        transliteration: 'Tijarah haqiqiyyah',
        gloss: 'Real-economy exchange',
        ruling: 'Commercial risk is permitted when tied to real goods, services, or productive enterprise.',
        status: 'permitted',
      },
      sceneState: { phase: 'chain' },
    },
    {
      id: 's4',
      title: 'Speculation vs. commercial hedging',
      explain:
        'Every merchant faces price risk. Scholars distinguish unavoidable commercial risk (holding inventory) from pure side-bets on price movements with no intent to deliver real goods.',
      alt: 'Scale weighs real commercial hedging against pure side-betting.',
      focus: ['debates'],
      sceneState: { phase: 'hedging' },
    },
    {
      id: 's5',
      title: 'Contested modern cases',
      explain:
        'Contemporary jurists actively debate financial derivatives (futures, options), conventional commercial insurance, lotteries, and digital loot boxes—evaluating how far each involves {{maysir}} or {{gharar}}.',
      alt: 'Modern case cards appear around the debate scale.',
      focus: ['debates'],
      ruleCard: {
        arabic: 'المشتقات والتأمين',
        transliteration: 'Derivatives & Insurance',
        gloss: 'Contemporary financial contracts',
        ruling: 'Heavily debated; mainstream councils reject pure derivatives while offering takaful alternatives.',
        status: 'disputed',
      },
      verifyKeys: ['modern-maysir-cases'],
      sceneState: { phase: 'modern' },
    },
  ],
  interaction: [
    {
      kind: 'toggle',
      id: 'mode',
      label: 'Structure',
      options: [
        { value: 'wager', label: 'Zero-sum wager' },
        { value: 'venture', label: 'Productive venture' },
      ],
      default: 'wager',
    },
    {
      kind: 'checkbox',
      id: 'realAsset',
      label: 'Attach real good / service',
      default: false,
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Conventional commercial insurance and modern derivatives',
      positions: [
        {
          school: 'Majority of Islamic finance boards (OIC Fiqh Academy, AAOIFI)',
          view: 'Consider conventional commercial insurance and pure cash-settled financial derivatives defective due to {{gharar}} and {{maysir}}, promoting {{takaful}} instead.',
        },
        {
          school: 'Minority jurists',
          view: 'Argue regulated insurance distributes real risk across large pools and serves {{maslahah}} rather than acting as recreational gambling.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classical maysir rules targeted dice games, arrow-drawing lotteries, and speculative wagers. Today, the same anti-zero-sum lens is applied to stock options, commodity futures, cryptocurrency speculation, and video-game loot boxes.',
  sources: [
    { title: 'Islamic Finance: Law, Economics, and Practice', author: 'Mahmoud El-Gamal', type: 'modern', note: 'Gharar, maysir, and derivatives analysis' },
    { title: 'Resolution on Insurance & Financial Markets', author: 'OIC International Islamic Fiqh Academy', type: 'standard' },
  ],
  verify: [
    { key: 'quran-maysir-refs', claim: 'Exact verse citations on maysir (commonly Surah al-Baqarah 2:219 and al-Ma\'idah 5:90-91).' },
    { key: 'modern-maysir-cases', claim: 'Varying national fatwa positions on video-game loot boxes and hedging swaps.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'What makes a transaction maysir in Islamic jurisprudence?',
      options: [
        { id: 'a', text: 'One party gains strictly from another\'s loss via chance without real value creation' },
        { id: 'b', text: 'Any business that faces uncertain profits' },
        { id: 'c', text: 'Charging a fixed markup on delivered goods' },
      ],
      correctId: 'a',
      explanation: 'Maysir is zero-sum wagering where wealth transfers by luck, unlike commercial risk in trade or manufacturing.',
    },
    {
      id: 'q2',
      prompt: 'How do mainstream Islamic finance councils respond to conventional commercial insurance?',
      options: [
        { id: 'a', text: 'Most critique it for gharar/maysir and endorse cooperative takaful, though minority scholars permit it' },
        { id: 'b', text: 'All scholars agree conventional insurance is obligatory' },
        { id: 'c', text: 'Insurance is never discussed in modern fiqh' },
      ],
      correctId: 'a',
      explanation: 'Opinions differ: majority councils favor mutual takaful, while some jurists permit regulated insurance as social protection.',
    },
    {
      id: 'q3',
      prompt: 'Which element transforms a pooled-fund structure from a wager into legitimate commerce?',
      options: [
        { id: 'a', text: 'Adding a brighter dice board' },
        { id: 'b', text: 'Tying capital to real goods, services, or mutual risk-sharing' },
        { id: 'c', text: 'Hiding the rules from participants' },
      ],
      correctId: 'b',
      explanation: 'Real-economy trade, manufacturing, or mutual support moves the transaction out of zero-sum gambling.',
    },
  ],
  related: ['m1-2-gharar', 'm4-2-takaful'],
};
