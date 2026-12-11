import type { Lesson } from '../types/types';

export const m1_1_lesson: Lesson = {
  id: 'm1-1-riba',
  module: 1,
  title: 'Riba: Debt Growth vs. Shared Risk',
  oneLine:
    'Classical Islamic law prohibits guaranteed increase on a loan (riba) and instead directs financing toward shared-risk trade or equity partnerships.',
  metaphor:
    'Two side-by-side isometric plots: a thorny debt vine that compounds automatically regardless of harvest, and a shared field whose crop rises and falls with real outcomes.',
  sceneAlt:
    'Two isometric plots with live growth charts: a debt vine compounding over years on the left, a shared venture field on the right, and a loss-bearer meter below.',
  actors: [
    { id: 'debt-vine', label: 'Compounding debt vine', kind: 'tree' },
    { id: 'shared-field', label: 'Shared venture field', kind: 'field' },
    { id: 'charts', label: 'Payoff curves', kind: 'meter' },
    { id: 'loss-meter', label: 'Loss bearer meter', kind: 'scale' },
  ],
  steps: [
    {
      id: 's1',
      title: 'What riba means',
      explain:
        'Literally "increase" or "excess," {{riba}} refers to unearned gain fixed by contract on a loan or unequal exchange of specified staple goods.',
      alt: 'Two empty plots stand side by side before capital is deployed.',
      focus: ['debt-vine', 'shared-field'],
      ruleCard: {
        arabic: 'ربا',
        transliteration: 'Riba',
        gloss: 'Prohibited increase on debt or unequal barter',
        ruling: 'Strictly prohibited in classical consensus across all major schools.',
        status: 'prohibited',
      },
      verifyKeys: ['quran-riba-refs'],
      sceneState: { phase: 'intro' },
    },
    {
      id: 's2',
      title: "Riba al-Nasi'ah: increase for deferral",
      explain:
        '{{riba-al-nasiah}} is charging extra simply for delaying repayment of a {{qard}}. Whether the borrower succeeds or fails, the debt vine keeps compounding.',
      alt: 'The left debt vine grows taller each year on a fixed exponential curve.',
      focus: ['debt-vine', 'charts'],
      sceneState: { phase: 'nasiah' },
      dynamicNote: (i) => {
        const amt = Number(i.amount ?? 10000);
        const yrs = Number(i.years ?? 5);
        const rate = Number(i.rate ?? 10);
        const owed = Math.round(amt * Math.pow(1 + rate / 100, yrs));
        return `Debt vine: ${amt.toLocaleString()} at ${rate}% over ${yrs} years grows to ${owed.toLocaleString()} regardless of business results.`;
      },
    },
    {
      id: 's3',
      title: 'Riba al-Fadl: unequal same-class barter',
      explain:
        '{{riba-al-fadl}} prohibits trading unequal amounts of the same staple commodity (classically gold, silver, wheat, barley, dates, or salt) in spot barter to prevent hidden usury.',
      alt: 'Gold and wheat tokens highlight the spot equality requirement.',
      focus: ['loss-meter'],
      sceneState: { phase: 'fadl' },
    },
    {
      id: 's4',
      title: 'Why jurists objected—and the economic counter-view',
      explain:
        'Classical jurists held that money is a medium of exchange that should not breed money without risk or real trade. Conventional economists reply that interest prices time preference and inflation.',
      alt: 'Loss-bearer meter contrasts fixed borrower liability with shared investor risk.',
      focus: ['loss-meter'],
      sceneState: { phase: 'rationale' },
    },
    {
      id: 's5',
      title: 'The alternative: profit-and-loss sharing',
      explain:
        'Instead of lending money for fixed interest, Islamic law directs finance toward {{mudarabah}}, {{musharakah}}, or asset-backed sales—where return tracks real outcomes.',
      alt: 'The right shared field scales with the business outcome slider and shares returns.',
      focus: ['shared-field', 'charts'],
      ruleCard: {
        arabic: 'الغنم بالغرم',
        transliteration: 'Al-ghunm bil-ghurm',
        gloss: 'Gain is tied to bearing risk',
        ruling: 'Return on capital is legitimate when linked to real asset ownership or venture risk.',
        status: 'permitted',
      },
      sceneState: { phase: 'sharing' },
      dynamicNote: (i) => {
        const amt = Number(i.amount ?? 10000);
        const share = Number(i.profitShare ?? 60);
        const out = Number(i.outcome ?? 20);
        const pnl = Math.round((amt * out) / 100);
        if (pnl >= 0) {
          return `Shared field (${out}% outcome): total gain ${pnl.toLocaleString()}. Investor gets ${Math.round((pnl * share) / 100).toLocaleString()} (${share}%); worker gets ${Math.round((pnl * (100 - share)) / 100).toLocaleString()}.`;
        }
        return `Shared field (${out}% outcome): loss of ${Math.abs(pnl).toLocaleString()} is absorbed by capital; worker loses unpaid labor.`;
      },
    },
    {
      id: 's6',
      title: 'Modern debate on bank interest',
      explain:
        'Major bodies like the OIC Fiqh Academy classify conventional bank interest as {{riba}}. A minority of modern scholars and some historical fatwas (including debates in Egypt) argued certain bank deposits differ.',
      alt: 'Both plots and meters display side-by-side comparison.',
      focus: ['charts', 'loss-meter'],
      verifyKeys: ['bank-interest-debate'],
      sceneState: { phase: 'modern' },
    },
  ],
  interaction: [
    { kind: 'slider', id: 'amount', label: 'Principal', min: 5000, max: 50000, step: 5000, default: 10000 },
    { kind: 'slider', id: 'years', label: 'Years', min: 1, max: 10, step: 1, default: 5, unit: 'y' },
    { kind: 'slider', id: 'rate', label: 'Interest rate', min: 0, max: 20, step: 1, default: 10, unit: '%' },
    { kind: 'slider', id: 'profitShare', label: 'Investor profit share', min: 20, max: 80, step: 5, default: 60, unit: '%' },
    { kind: 'slider', id: 'outcome', label: 'Venture outcome', min: -30, max: 40, step: 5, default: 20, unit: '%' },
  ],
  schoolsDiffer: [
    {
      topic: 'How riba al-fadl extends beyond the six classical commodities',
      positions: [
        {
          school: 'Hanafi & Hanbali',
          view: 'Extend the rule based on shared measure/weight and genus across commodities.',
        },
        {
          school: "Maliki & Shafi'i",
          view: 'Tie the analogy specifically to currency (gold/silver/money) and storable or staple foodstuffs.',
        },
      ],
    },
    {
      topic: 'Modern bank interest',
      positions: [
        {
          school: 'Mainstream councils (OIC Fiqh Academy, AAOIFI)',
          view: 'Treat conventional interest-bearing loans and deposits as {{riba-al-nasiah}}.',
        },
        {
          school: 'Minority / historical institutional opinions',
          view: 'Some scholars (e.g., certain Egyptian fatwas on state investment certificates or deposits) argued modern regulated bank returns differ from pre-Islamic usury.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classical jurists debated commodity barter and direct loans in gold and silver coin. Modern scholars debate central-bank fiat money, inflation indexation, and whether regulated bank interest fits the classical definition of riba—with the mainstream Islamic finance industry built around the prohibition.',
  sources: [
    { title: 'Bidayat al-Mujtahid', author: 'Ibn Rushd', type: 'classical', note: 'Classical analysis of riba al-nasiah and riba al-fadl' },
    { title: 'Resolution on Bank Interest', author: 'OIC International Islamic Fiqh Academy', type: 'modern', note: 'Mainstream contemporary position' },
    { title: 'Islamic Finance: Law, Economics, and Practice', author: 'Mahmoud El-Gamal', type: 'modern', note: 'Economic theory and critique' },
  ],
  verify: [
    { key: 'quran-riba-refs', claim: 'Exact verse citations (commonly Surah al-Baqarah 2:275-280 and Al Imran 3:130) and phrasing.' },
    { key: 'bank-interest-debate', claim: 'Historical timeline and scope of Egyptian institutional fatwas on bank interest.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'What distinguishes riba al-nasiah from riba al-fadl?',
      options: [
        { id: 'a', text: "Riba al-nasiah is an increase for deferring debt; riba al-fadl is unequal spot barter of the same commodity" },
        { id: 'b', text: 'Riba al-nasiah applies only to gold; riba al-fadl applies only to paper money' },
        { id: 'c', text: 'Both terms mean charitable donations' },
      ],
      correctId: 'a',
      explanation: 'Nasi\'ah concerns time-based increases on loans/debts, whereas fadl concerns unequal spot exchange of like-kind staple goods.',
    },
    {
      id: 'q2',
      prompt: 'If a shared venture suffers a -20% business loss (without negligence), what happens under conventional debt vs. profit-loss sharing?',
      options: [
        { id: 'a', text: 'In both systems the borrower pays back principal plus interest' },
        { id: 'b', text: 'Under debt, the borrower still owes principal plus interest; under sharing, capital absorbs the loss' },
        { id: 'c', text: 'Under sharing, the worker must pay a penalty to the investor' },
      ],
      correctId: 'b',
      explanation: 'A loan guarantees repayment regardless of project performance, whereas profit-and-loss sharing ties returns and losses to actual outcomes.',
    },
    {
      id: 'q3',
      prompt: 'How do mainstream international fiqh bodies view conventional bank interest?',
      options: [
        { id: 'a', text: 'They unanimously approve it' },
        { id: 'b', text: 'The majority treat it as prohibited riba, though minority opinions exist' },
        { id: 'c', text: 'They require all banks to charge 5% interest' },
      ],
      correctId: 'b',
      explanation: 'Bodies such as the OIC Fiqh Academy classify conventional interest as riba, while acknowledging minority institutional debates.',
    },
  ],
  related: ['m2-1-loan-vs-murabaha-vs-mudarabah', 'm2-2-mudarabah-musharakah'],
};
