import type { Lesson } from '../types/types';

const SILVER_NISAB_USD = 650; // illustrative proxy for ~595g silver (flagged in verify)
const GOLD_NISAB_USD = 7200; // illustrative proxy for ~85g gold (flagged in verify)

export function computeZakat(i: Record<string, any>) {
  const cash = Math.max(0, Number(i.cash ?? 6000));
  const goldSilver = Math.max(0, Number(i.goldSilver ?? 2000));
  const tradeStock = Math.max(0, Number(i.tradeStock ?? 2000));
  const debts = Math.max(0, Number(i.debts ?? 1000));
  const hawl = Boolean(i.hawl ?? true);
  const nisabStd = String(i.nisabStd ?? 'silver');
  const nisabValue = nisabStd === 'gold' ? GOLD_NISAB_USD : SILVER_NISAB_USD;

  const net = Math.max(0, cash + goldSilver + tradeStock - debts);
  const aboveNisab = net >= nisabValue;
  const due = hawl && aboveNisab ? Math.round(net * 0.025) : 0;

  return { net, nisabValue, nisabStd, aboveNisab, hawl, due };
}

export const m3_1_lesson: Lesson = {
  id: 'm3-1-zakat',
  module: 3,
  title: 'Zakat: Wealth Threshold & Distribution',
  oneLine:
    'Zakat is an obligatory annual 2.5% levy on net monetary and trade wealth held above a minimum threshold (nisab) for one lunar year (hawl), directed to eight recipient categories.',
  metaphor:
    'A wealth reservoir with a Nisab spillway line: once net savings stay above the line for one lunar year, 2.5% spills over into eight recipient channels.',
  sceneAlt:
    'An isometric wealth reservoir with an adjustable Nisab threshold line and eight distribution channels receiving the 2.5% outflow.',
  actors: [
    { id: 'reservoir', label: 'Net zakatable wealth', kind: 'fund' },
    { id: 'nisab-line', label: 'Nisab threshold', kind: 'gate' },
    { id: 'channels', label: 'Eight recipient channels', kind: 'person' },
  ],
  steps: [
    {
      id: 's1',
      title: 'An obligatory pillar, not optional charity',
      explain:
        '{{zakat}} is an obligatory wealth duty in Islam designed to circulate idle savings and support vulnerable groups rather than letting wealth stagnate.',
      alt: 'Reservoir holds cash, gold/silver, and trade inventory minus immediate debts.',
      focus: ['reservoir'],
      ruleCard: {
        arabic: 'زكاة',
        transliteration: 'Zakat',
        gloss: 'Obligatory annual wealth levy',
        ruling: 'Obligatory at 2.5% on qualifying monetary and trade wealth above nisab after one lunar year.',
        status: 'obligatory',
      },
      sceneState: { flow: false },
    },
    {
      id: 's2',
      title: 'Step 1: Check the Nisab threshold',
      explain:
        'Only wealth above the {{nisab}} minimum is taxed. Classically, nisab equals about 85 grams of gold or 595 grams of silver; immediate short-term debts are deducted first.',
      alt: 'Nisab gauge line marks the minimum threshold across the reservoir.',
      focus: ['nisab-line'],
      verifyKeys: ['nisab-values', 'debt-deduction'],
      sceneState: { flow: false },
      dynamicNote: (i) => {
        const z = computeZakat(i);
        return `Net zakatable wealth: $${z.net.toLocaleString()} vs. ${z.nisabStd} nisab (~$${z.nisabValue.toLocaleString()}). ${z.aboveNisab ? 'Above nisab.' : 'Below nisab — 0 zakat due.'}`;
      },
    },
    {
      id: 's3',
      title: 'Step 2: One lunar year (Hawl)',
      explain:
        'Wealth must remain above {{nisab}} for one full lunar year ({{hawl}}) before zakat falls due. Personal homes, tools, and agricultural/livestock rules follow separate categories (not calculated here).',
      alt: 'Lunar year indicator confirms whether the 1-year holding period is complete.',
      focus: ['reservoir'],
      sceneState: { flow: false },
      dynamicNote: (i) => {
        const z = computeZakat(i);
        if (!z.hawl) return 'Hawl NOT complete: 0 zakat due until one lunar year passes above nisab.';
        return z.aboveNisab
          ? `Hawl complete & above nisab: 2.5% due = $${z.due.toLocaleString()}.`
          : 'Hawl complete, but net wealth is below nisab: 0 zakat due.';
      },
    },
    {
      id: 's4',
      title: 'Step 3: 2.5% spills into eight channels',
      explain:
        'Once due, 2.5% flows into eight scriptural categories: the poor, the needy, administrators, reconciliation of hearts, freeing captives, debtors, public/spiritual causes, and stranded travelers.',
      alt: 'Spillway animates 2.5% flowing equally across eight labeled recipient basins.',
      focus: ['channels'],
      verifyKeys: ['quran-9-60'],
      sceneState: { flow: true },
      dynamicNote: (i) => {
        const z = computeZakat(i);
        return z.due > 0
          ? `Animating $${z.due.toLocaleString()} across the eight channels (~$${Math.round(z.due / 8).toLocaleString()} per illustrated channel).`
          : 'No spillover due at current inputs—raise wealth above nisab and complete hawl to animate distribution.';
      },
    },
    {
      id: 's5',
      title: 'Modern assets: stocks, retirement, and jewelry',
      explain:
        'Contemporary standards apply the 2.5% rule to bank cash and crypto, and either full market value (traders) or ~25–30% proxy on zakatable assets for long-term shares. Note: agriculture and livestock use separate rates.',
      alt: 'Reservoir shows modern cash/trade inputs alongside the note on separate agricultural rules.',
      focus: ['reservoir', 'channels'],
      sceneState: { flow: true },
    },
  ],
  interaction: [
    { kind: 'number', id: 'cash', label: 'Cash & savings', min: 0, max: 1000000, default: 6000, unit: '$' },
    { kind: 'number', id: 'goldSilver', label: 'Gold / silver', min: 0, max: 1000000, default: 2000, unit: '$' },
    { kind: 'number', id: 'tradeStock', label: 'Trade goods', min: 0, max: 1000000, default: 2000, unit: '$' },
    { kind: 'number', id: 'debts', label: 'Immediate debts', min: 0, max: 1000000, default: 1000, unit: '$' },
    { kind: 'checkbox', id: 'hawl', label: '1 lunar year (Hawl) passed', default: true },
    {
      kind: 'toggle',
      id: 'nisabStd',
      label: 'Nisab standard',
      options: [
        { value: 'silver', label: 'Silver (~595g)' },
        { value: 'gold', label: 'Gold (~85g)' },
      ],
      default: 'silver',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Gold vs. Silver nisab standard for cash savings',
      positions: [
        {
          school: 'Hanafi & many welfare-oriented scholars',
          view: 'Use the lower silver {{nisab}} (~595g) for cash so more households contribute and more aid reaches the poor.',
        },
        {
          school: 'Many modern councils (e.g. AMJA, some Gulf boards)',
          view: 'Use the gold {{nisab}} (~85g) as a more stable benchmark of substantial surplus wealth in modern economies.',
        },
      ],
    },
    {
      topic: 'Personal worn gold and silver jewelry',
      positions: [
        {
          school: 'Maliki, Shafi\'i, Hanbali',
          view: 'Exempt personal jewelry worn habitually for adornment from annual zakat.',
        },
        {
          school: 'Hanafi',
          view: 'Includes gold and silver jewelry above {{nisab}} in annual zakat calculations.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Historically, zakat was collected and distributed through the Bayt al-Mal alongside private local giving. Today, a few states collect zakat by statute (such as Saudi Arabia, Pakistan, and Malaysia via state agencies), while in most countries individuals calculate and disburse it directly or through charities.',
  sources: [
    { title: "Shari'ah Standard No. 35: Zakah", author: 'AAOIFI', type: 'standard' },
    { title: 'Fiqh al-Zakah', author: 'Yusuf al-Qaradawi', type: 'modern', note: 'Comprehensive modern study of zakat categories and nisab' },
  ],
  verify: [
    { key: 'nisab-values', claim: 'Exact gram equivalents (~85g gold / ~595g silver) and live spot-price dollar conversions.' },
    { key: 'debt-deduction', claim: 'School differences on deducting long-term vs. immediate annual debt installments.' },
    { key: 'quran-9-60', claim: 'Exact verse citation (Surah al-Tawbah 9:60) listing the eight recipient categories.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'What is the standard annual zakat rate on qualifying cash, gold/silver, and trade inventory?',
      options: [
        { id: 'a', text: '2.5%' },
        { id: 'b', text: '20%' },
        { id: 'c', text: '10% on all personal salaries' },
      ],
      correctId: 'a',
      explanation: 'Monetary wealth and trade inventory held above nisab for one lunar year carry a 2.5% annual levy (agriculture and livestock use different rules).',
    },
    {
      id: 'q2',
      prompt: 'When is zero zakat due even if someone holds $4,000 in cash?',
      options: [
        { id: 'a', text: 'If net wealth is below the chosen nisab threshold or has not been held for one lunar year (hawl)' },
        { id: 'b', text: 'Whenever the person lives in a city' },
        { id: 'c', text: 'Cash is never subject to zakat' },
      ],
      correctId: 'a',
      explanation: 'Both conditions must be met: net zakatable wealth must reach nisab and remain above it for one lunar year.',
    },
    {
      id: 'q3',
      prompt: 'How many recipient categories are specified for zakat distribution?',
      options: [
        { id: 'a', text: 'Two categories' },
        { id: 'b', text: 'Eight categories (the poor, needy, debtors, wayfarers, etc.)' },
        { id: 'c', text: 'Unlimited general road budgets' },
      ],
      correctId: 'b',
      explanation: 'Classical jurisprudence limits zakat spending to the eight designated categories.',
    },
  ],
  related: ['m3-2-waqf', 'm3-4-bayt-al-mal'],
};
