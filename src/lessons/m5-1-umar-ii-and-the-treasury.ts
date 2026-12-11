import type { Lesson } from '../types/types';

export const m5_1_lesson: Lesson = {
  id: 'm5-1-umar-ii-and-the-treasury',
  module: 5,
  title: 'Umar II & Early Treasury Reforms (717–720 CE)',
  oneLine:
    'Chroniclers report that Umayyad caliph Umar ibn Abd al-Aziz curbed elite estate seizures, abolished irregular taxes on converts, and redirected zakat surpluses toward debts, marriages, and captives.',
  metaphor:
    'A regional province map across 717–720 CE where treasury inflows return from confiscated estates, irregular tolls vanish, and unspent zakat redirects to social relief and chronicled mountain-grain traditions.',
  sceneAlt:
    'An isometric map spanning Damascus, Iraq, North Africa, and mountain peaks showing zakat surplus channels redirecting across the years 717 to 720 CE.',
  actors: [
    { id: 'palace', label: 'Damascus treasury & estates', kind: 'bank' },
    { id: 'provinces', label: 'Iraq & North Africa provinces', kind: 'estate' },
    { id: 'relief', label: 'Debt, marriage & captive relief', kind: 'coin-stack' },
    { id: 'mountains', label: 'Mountain peaks (tradition)', kind: 'custom' },
  ],
  steps: [
    {
      id: 's1',
      title: '717 CE: Returning seized assets to the treasury',
      explain:
        'Umar ibn Abd al-Aziz (r. 717–720 CE) began his short reign by revoking irregular land grants and pensions taken by Umayyad elites, returning estates to prior owners or the {{bayt-al-mal}}.',
      alt: 'Asset flows return from royal estates into the central Damascus treasury.',
      focus: ['palace'],
      ruleCard: {
        arabic: 'بيت المال',
        transliteration: 'Bayt al-Mal Reforms',
        gloss: 'Restoring treasury accountability',
        ruling: 'Classical chroniclers cite Umar II as curbing arbitrary ruler extraction and irregular taxes.',
        status: 'neutral',
      },
      verifyKeys: ['umar-estates'],
      sceneState: { step: 1 },
    },
    {
      id: 's2',
      title: '718 CE: Ending convert jizya and mukus tolls',
      explain:
        'Chroniclers record that Umar II ended the practice of charging {{jizya}} to non-Arab converts and abolished non-canonical market tolls ({{mukus}}), while banning governors from private trade.',
      alt: 'Province gate markers clear mukus tolls and convert tax burdens across Iraq and North Africa.',
      focus: ['provinces'],
      verifyKeys: ['convert-tax'],
      sceneState: { step: 2 },
    },
    {
      id: 's3',
      title: '719 CE: Zakat surplus reports from provinces',
      explain:
        'Early historians such as Ibn Abd al-Hakam and Ibn Sa\'d report that governors in regions like North Africa and Iraq wrote that {{zakat}} funds exceeded local destitute applicants.',
      alt: 'Province zakat vaults fill and highlight surplus awaiting eligible social uses.',
      focus: ['provinces', 'relief'],
      verifyKeys: ['chronicle-surplus'],
      sceneState: { step: 3 },
      dynamicNote: (i) => {
        const yr = Number(i.year ?? 719);
        const caveats = i.viewPerspective === 'caveats';
        if (caveats) {
          return `Historical caveat (${yr} CE): modern historians note chronicles preserve exemplary administrative memories rather than modern audited GDP or census data; successor Yazid II reversed several fiscal limits after 720 CE.`;
        }
        const byYear: Record<number, string> = {
          717: '717 CE: Accession reforms—elite estates and stipends returned to the public treasury; royal palace expenses cut sharply.',
          718: '718 CE: Non-canonical mukus customs abolished; converts exempted from jizya; frontier expansion halted to stop fiscal drain.',
          719: '719 CE: Provincial treasuries in North Africa & Iraq report unspent zakat; funds shift to paying private debts and funding marriages.',
          720: '720 CE: Funds used to ransom/free captives; later tradition recounts scattering grain on mountains so birds would not starve (tradition/anecdote).',
        };
        return byYear[yr] ?? byYear[719];
      },
    },
    {
      id: 's4',
      title: '719–720 CE: Debts, marriages, and freeing captives',
      explain:
        'In response, chronicles state Umar II instructed officials to pay off honest debtors\' loans, help unmarried youth afford {{nikah}} costs, and purchase freedom for enslaved people—all recognized {{zakat}} channels.',
      alt: 'Coin flows split into three social channels: debtor relief, marriage support, and manumission.',
      focus: ['relief'],
      sceneState: { step: 4 },
    },
    {
      id: 's5',
      title: 'The grain-on-mountains tradition (anecdote)',
      explain:
        'Later tradition famously recounts Umar II ordering surplus grain scattered on mountain peaks so wild birds would not go hungry. Historians treat this as an illustrative moral anecdote rather than audited fiscal statistics.',
      alt: 'Stylized eastern peaks display a clear "Chronicled tradition / anecdote" badge.',
      focus: ['mountains'],
      verifyKeys: ['grain-anecdote'],
      sceneState: { step: 5 },
      dynamicNote: (i) =>
        i.viewPerspective === 'caveats'
          ? 'Caveat view: after Umar II died in 720 CE (after ~2.5 years), later dynasties frequently reimposed mukus tolls and suffered regional famines.'
          : 'Chronicle view: move the year slider (717–720 CE) to trace how fiscal cleanup preceded poverty-relief redirection.',
    },
  ],
  interaction: [
    {
      kind: 'slider',
      id: 'year',
      label: 'Reign timeline',
      min: 717,
      max: 720,
      step: 1,
      default: 719,
      unit: ' CE',
    },
    {
      kind: 'toggle',
      id: 'viewPerspective',
      label: 'Historical lens',
      options: [
        { value: 'reforms', label: 'Chronicled reforms' },
        { value: 'caveats', label: 'Historiographical caveats' },
      ],
      default: 'reforms',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Whether Umar II\'s redistribution model can simply be replicated by decrees today',
      positions: [
        {
          school: 'Traditional Islamic Economic Historians',
          view: 'Highlight strict anti-corruption, elimination of regressive tolls ({{mukus}}), and active {{zakat}} administration as replicable institutional principles.',
        },
        {
          school: 'Modern Economic Historians',
          view: 'Caution that chronicled 8th-century surplus reports reflect pre-industrial agrarian towns and hagiographic literary framing, and that reforms proved fragile once political leadership changed in 720 CE.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Umar II governed a pre-modern agrarian empire without central banks, national statistics agencies, or parliamentary budgets. His reforms relied on personal probity and direct caliphal letters to governors—illustrating both how effective anti-extraction policy could be and how quickly later rulers (beginning under Yazid II) reversed uncodified fiscal restraints.',
  sources: [
    { title: 'Sirat Umar ibn Abd al-Aziz', author: 'Ibn Abd al-Hakam', type: 'chronicle', note: 'Early 9th-century biographical chronicle of Umar II\'s decrees' },
    { title: 'Kitab al-Tabaqat al-Kubra', author: 'Ibn Sa\'d', type: 'chronicle', note: 'Early reports on land restitution and tax exemptions' },
  ],
  verify: [
    { key: 'umar-estates', claim: 'Chronicled figures for Umar II\'s surrendered personal estate income (often cited around 40,000 dinars reduced to ~200).' },
    { key: 'convert-tax', claim: 'Regional implementation and backlash to Umar II\'s fiscal rescript abolishing jizya on mawali converts.' },
    { key: 'chronicle-surplus', claim: 'Exact wording and regional scope (Basra vs. North Africa) of zakat-surplus reports in Ibn Abd al-Hakam and Abu Ubayd.' },
    { key: 'grain-anecdote', claim: 'Attribution and later transmission history of the "grain on mountain tops for birds" tradition.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'How do historians classify the story of Umar II scattering grain on mountain tops for birds?',
      options: [
        { id: 'a', text: 'As a widely told moral tradition/anecdote, not an audited economic statistic' },
        { id: 'b', text: 'As a modern central-bank agricultural subsidy audit' },
        { id: 'c', text: 'As a requirement of commercial murabaha contracts' },
      ],
      correctId: 'a',
      explanation: 'Responsible history separates well-documented fiscal decrees from celebratory moral anecdotes.',
    },
    {
      id: 'q2',
      prompt: 'Which tax injustice on non-Arab converts (mawali) did Umar II move to abolish?',
      options: [
        { id: 'a', text: 'Continuing to charge jizya poll tax after their conversion to Islam' },
        { id: 'b', text: 'Exempting merchants from written receipts' },
        { id: 'c', text: 'Requiring zakat payments twice a month' },
      ],
      correctId: 'a',
      explanation: 'Prior governors had kept taxing converts with jizya; Umar II ordered fiscal equality upon conversion.',
    },
    {
      id: 'q3',
      prompt: 'When chroniclers report provincial zakat funds went unspent for direct poverty relief, what lawful uses did Umar II direct them to?',
      options: [
        { id: 'a', text: 'Paying off debtors, supporting marriages, and freeing captives' },
        { id: 'b', text: 'Building luxury royal palaces in Damascus' },
        { id: 'c', text: 'Lending funds at 15% annual interest' },
      ],
      correctId: 'a',
      explanation: 'Paying debtors and freeing captives are explicitly enumerated categories of zakat recipients.',
    },
  ],
  related: ['m3-1-zakat', 'm3-4-bayt-al-mal'],
};
