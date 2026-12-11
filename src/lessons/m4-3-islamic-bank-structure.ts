import type { Lesson } from '../types/types';

export const m4_3_lesson: Lesson = {
  id: 'm4-3-islamic-bank-structure',
  module: 4,
  title: 'Inside an Islamic Bank & Sharia Governance',
  oneLine:
    'An Islamic bank separates guaranteed current accounts from profit-sharing investment vaults, filters activities through a Sharia Supervisory Board, and purifies non-compliant earnings.',
  metaphor:
    'A cutaway bank building with an independent Sharia Supervisory Board on the roof, a screening gate at the entrance, split deposit vaults inside, and a charity purification chute at year-end.',
  sceneAlt:
    'An architectural cutaway of an Islamic bank showing rooftop Sharia scholars, entrance business and debt screening gate, separated Qard and Mudarabah vaults, and an external charity purification chute.',
  actors: [
    { id: 'ssb', label: 'Sharia Supervisory Board', kind: 'shield' },
    { id: 'gate', label: 'Screening gate', kind: 'gate' },
    { id: 'vaults', label: 'Current vs. Investment vaults', kind: 'bank' },
    { id: 'purification', label: 'Audit & purification chute', kind: 'fund' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Oversight sits above management',
      explain:
        'Every licensed Islamic bank appoints an independent Sharia Supervisory Board (SSB)—typically 3–5 scholars—to review contracts before launch and audit annual ledgers.',
      alt: 'Rooftop council of scholars oversees the entire bank building.',
      focus: ['ssb'],
      ruleCard: {
        arabic: 'هيئة الرقابة الشرعية',
        transliteration: 'Sharia Supervisory Board',
        gloss: 'Independent scholar audit council',
        ruling: 'Required governance layer to approve products ex-ante and audit compliance ex-post.',
        status: 'obligatory',
      },
      verifyKeys: ['ssb-mandate'],
      sceneState: { step: 1 },
    },
    {
      id: 's2',
      title: 'Two gates before investing funds',
      explain:
        'Funds pass a two-part screening gate: first, excluding prohibited industries (alcohol, gambling, weapons, interest lending); second, capping debt and cash ratios for equity funds.',
      alt: 'Front screening gate tests sector compliance and financial debt ratios.',
      focus: ['gate'],
      verifyKeys: ['aaoifi-ratios'],
      sceneState: { step: 2 },
      dynamicNote: (i) =>
        i.aaoifiOverlay === 'on'
          ? 'AAOIFI equity screening overlay: conventional interest-bearing debt must stay below 30% of market cap, and incidental non-compliant income under 5% must be purified.'
          : 'Toggle the "AAOIFI standards" switch to inspect quantitative screening thresholds used across major Islamic indices.',
    },
    {
      id: 's3',
      title: 'Two very different deposit vaults',
      explain:
        'Checking deposits sit in a {{qard}} vault: 100% principal-guaranteed, earning 0% return. Investment deposits enter a {{mudarabah}} vault: profits are shared by ratio, and depositor capital bears real investment risk.',
      alt: 'Interior cutaway divides into Qard Current Vault and Mudarabah Investment Vault.',
      focus: ['vaults'],
      sceneState: { step: 3 },
      dynamicNote: (i) => {
        const dept = String(i.department ?? 'ssb');
        const notes: Record<string, string> = {
          ssb: 'SSB inspects every contract flowchart before release and signs an independent compliance report in annual statements.',
          screening: 'Screening gate blocks interest-heavy firms and prohibited sectors before capital enters portfolios.',
          deposits: 'Current accounts = Qard (principal safe, zero return). Investment accounts = Mudarabah (profit shared, capital at risk in pure theory).',
          audit: 'If a branch executes steps out of order (e.g., selling before owning), profit is sent out the purification chute to charity.',
        };
        return notes[dept] ?? notes.ssb;
      },
    },
    {
      id: 's4',
      title: 'Year-end Sharia audit & purification',
      explain:
        'During ex-post audits, if a branch violated contract sequence (such as reselling goods before taking ownership) or received incidental interest, profits are routed to a charity purification fund—never paid to shareholders.',
      alt: 'Purification chute carries non-compliant earnings outside the bank to charitable disbursement.',
      focus: ['purification'],
      sceneState: { step: 4 },
    },
    {
      id: 's5',
      title: 'Standards vary across jurisdictions',
      explain:
        '{{aaoifi}} (Bahrain) and {{ifsb}} (Malaysia) issue global standards, yet rules vary by country: Malaysia uses a centralized national central-bank Sharia council, while Gulf and UK banks rely heavily on firm-level boards.',
      alt: 'Overlay compares AAOIFI harmonization against varying national regulatory approaches.',
      focus: ['ssb', 'gate'],
      verifyKeys: ['jurisdiction-variation'],
      sceneState: { step: 5 },
      dynamicNote: (i) =>
        i.aaoifiOverlay === 'on'
          ? 'AAOIFI governance standards mandate independent SSBs, internal Sharia review units, and mandatory public compliance disclosure.'
          : 'Critics warn that banks paying their own SSB members creates conflict-of-interest risks—driving calls for central-bank Sharia boards.',
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'department',
      label: 'Inspect bank department',
      options: [
        { value: 'ssb', label: 'Sharia Supervisory Board' },
        { value: 'screening', label: 'Screening Gate' },
        { value: 'deposits', label: 'Two Deposit Vaults' },
        { value: 'audit', label: 'Purification Chute' },
      ],
      default: 'ssb',
    },
    {
      kind: 'toggle',
      id: 'aaoifiOverlay',
      label: 'AAOIFI standard overlay',
      options: [
        { value: 'off', label: 'Standard view' },
        { value: 'on', label: 'AAOIFI overlay' },
      ],
      default: 'off',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Permissibility of mixed-company stock screening (30% debt / <5% revenue thresholds)',
      positions: [
        {
          school: 'AAOIFI & Major Index Boards (S&P / Dow Jones / FTSE Sharia)',
          view: 'Permit investing in companies with incidental interest debt under ~30–33% provided non-compliant revenue (<5%) is purified via charity.',
        },
        {
          school: 'Strict Purist Jurists',
          view: 'Hold that owning shares in any company taking or paying any amount of conventional interest is impermissible regardless of ratio.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classical merchants operated without central banks, fractional-reserve deposit multipliers, or corporate supervisory boards. Modern Islamic banks emerged in the 1960s–1970s (Mit Ghamr in Egypt, Dubai Islamic Bank in 1975) inside conventional central banking systems, leading to standardized accounting (AAOIFI) and prudential regulation (IFSB).',
  sources: [
    { title: 'Governance Standards for Islamic Financial Institutions', author: 'AAOIFI', type: 'standard', note: 'SSB appointment, independence, and Sharia audit rules' },
    { title: 'Islamic Finance: Law, Economics, and Practice', author: 'Mahmoud A. El-Gamal', type: 'modern', note: 'Critical assessment of Sharia arbitrage and bank governance' },
  ],
  verify: [
    { key: 'ssb-mandate', claim: 'Statutory mandates and board-size requirements for SSBs across Bahrain, UAE, Malaysia, and the UK.' },
    { key: 'aaoifi-ratios', claim: 'Exact AAOIFI equity screening thresholds (30% interest-bearing debt / <5% non-compliant revenue) and variations across indices.' },
    { key: 'jurisdiction-variation', claim: 'Centralized Sharia Advisory Council model in Malaysia vs. bank-level decentralized SSBs in Gulf and Western hubs.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'What happens if a year-end Sharia audit finds a branch earned profit from an improperly sequenced contract?',
      options: [
        { id: 'a', text: 'The tainted profit is diverted to a charity purification fund rather than distributed to shareholders' },
        { id: 'b', text: 'The profit is doubled and kept as a bonus' },
        { id: 'c', text: 'Depositors must pay a compounding late fee' },
      ],
      correctId: 'a',
      explanation: 'Purification removes non-compliant income from the bank\'s distributable profits.',
    },
    {
      id: 'q2',
      prompt: 'How do Islamic bank current accounts differ from Mudarabah investment accounts?',
      options: [
        { id: 'a', text: 'Current accounts are principal-guaranteed Qard (0% return), while Mudarabah accounts share profit and investment risk' },
        { id: 'b', text: 'Current accounts pay fixed compound interest' },
        { id: 'c', text: 'Investment accounts guarantee fixed returns by law' },
      ],
      correctId: 'a',
      explanation: 'Guaranteeing both principal and a return would turn a deposit into an interest-bearing loan.',
    },
    {
      id: 'q3',
      prompt: 'What is the main role of AAOIFI (founded 1991 in Bahrain)?',
      options: [
        { id: 'a', text: 'Issuing standardized Sharia, accounting, and governance rules for Islamic financial institutions' },
        { id: 'b', text: 'Printing gold dinar coins for all countries' },
        { id: 'c', text: 'Acting as a global criminal court' },
      ],
      correctId: 'a',
      explanation: 'AAOIFI harmonizes accounting, Sharia, and audit standards across jurisdictions.',
    },
  ],
  related: ['m2-1-loan-vs-murabaha-vs-mudarabah', 'm4-1-sukuk-vs-bond'],
};
