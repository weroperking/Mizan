import type { Lesson } from '../types/types';

export const m1_4_lesson: Lesson = {
  id: 'm1-4-contract-validity-gate',
  module: 1,
  title: 'The Contract Validity Gate',
  oneLine:
    'Islamic commercial law starts from broad contractual freedom, checking agreements against four gates: no riba, no excessive gharar, no maysir, and lawful consent.',
  metaphor:
    'A four-lamp security corridor (Riba, Gharar, Maysir, Subject & Consent) that every contract scroll must pass through to gain enforceability.',
  sceneAlt:
    'An isometric four-arch inspection corridor with four indicator lamps above a moving contract document.',
  actors: [
    { id: 'contract', label: 'Draft contract', kind: 'document' },
    { id: 'lamp-riba', label: 'No Riba gate', kind: 'gate' },
    { id: 'lamp-gharar', label: 'No Gharar gate', kind: 'gate' },
    { id: 'lamp-maysir', label: 'No Maysir gate', kind: 'gate' },
    { id: 'lamp-halal', label: 'Subject & Consent', kind: 'gate' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Freedom of contract is the baseline',
      explain:
        'A common misconception is that Islamic law only permits a short list of medieval contracts. Most jurists hold the default rule in commerce is permissibility unless a prohibition applies.',
      alt: 'Contract scroll approaches the four-gate inspection corridor.',
      focus: ['contract'],
      ruleCard: {
        arabic: 'الأصل في المعاملات الإباحة',
        transliteration: "Al-asl fil-mu'amalat al-ibahah",
        gloss: 'Baseline permissibility in transactions',
        ruling: 'New business contracts are valid if they avoid core prohibitions and injustice.',
        status: 'permitted',
      },
      sceneState: { gate: 0 },
    },
    {
      id: 's2',
      title: 'Gate 1: Free of Riba',
      explain:
        'First check: does the contract stipulate interest on a {{qard}} or compounding penalty on unpaid debt? If so, the first lamp flashes red.',
      alt: 'Contract pauses under Lamp 1 checking for riba.',
      focus: ['lamp-riba'],
      sceneState: { gate: 1 },
    },
    {
      id: 's3',
      title: 'Gate 2: Free of excessive Gharar',
      explain:
        'Second check: are the item, price, and delivery terms sufficiently defined? Minor uncertainty is tolerated; gross ambiguity trips the {{gharar}} lamp.',
      alt: 'Contract moves to Lamp 2 checking specification clarity.',
      focus: ['lamp-gharar'],
      sceneState: { gate: 2 },
    },
    {
      id: 's4',
      title: 'Gate 3: Free of Maysir',
      explain:
        'Third check: is this a real exchange of goods or services, or a pure zero-sum bet ({{maysir}}) where one gains solely from another\'s loss?',
      alt: 'Contract moves to Lamp 3 checking for wagering.',
      focus: ['lamp-maysir'],
      sceneState: { gate: 3 },
    },
    {
      id: 's5',
      title: 'Gate 4: Lawful subject & mutual consent',
      explain:
        'Final check: both parties must consent freely without coercion or fraud, and the subject cannot be unlawful goods (such as stolen property or intoxicants).',
      alt: 'All four lamps evaluate the active preset or custom contract.',
      focus: ['lamp-halal', 'contract'],
      sceneState: { gate: 4 },
      dynamicNote: (i) => {
        const preset = String(i.preset ?? 'clean-sale');
        const notes: Record<string, string> = {
          'clean-sale': 'Preset: Spot laptop sale — Clear price, delivered item, mutual consent. Passes all 4 gates!',
          'interest-loan': 'Preset: 12% interest cash loan — Fails Gate 1 (Riba).',
          'mystery-box': 'Preset: Sealed mystery crate — Fails Gate 2 (Excessive Gharar: unknown subject).',
          'lottery-ticket': 'Preset: Cash raffle ticket — Fails Gate 3 (Maysir) and Gate 2 (Gharar).',
          'late-compound': 'Preset: Credit sale with compounding late penalty — Fails Gate 1 (Riba on late debt).',
          'valid-salam': 'Preset: Defined wheat Salam forward sale — Passes all 4 gates via clear specs & upfront pay!',
        };
        if (i.hasRiba || i.hasGharar || i.hasMaysir || i.unlawful) {
          const fails = [
            i.hasRiba && 'Riba',
            i.hasGharar && 'Gharar',
            i.hasMaysir && 'Maysir',
            i.unlawful && 'Subject/Consent',
          ].filter(Boolean);
          return `Custom overrides active — Blocked at: ${fails.join(', ')}.`;
        }
        return notes[preset] ?? notes['clean-sale'];
      },
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'preset',
      label: 'Preset contract',
      options: [
        { value: 'clean-sale', label: '1. Spot laptop sale (Valid)' },
        { value: 'interest-loan', label: '2. 12% cash loan (Riba defect)' },
        { value: 'mystery-box', label: '3. Sealed mystery crate (Gharar defect)' },
        { value: 'lottery-ticket', label: '4. Cash raffle ticket (Maysir defect)' },
        { value: 'late-compound', label: '5. Sale + compounding late fee (Riba)' },
        { value: 'valid-salam', label: '6. Defined Salam harvest sale (Valid)' },
      ],
      default: 'clean-sale',
    },
    { kind: 'checkbox', id: 'hasRiba', label: 'Add interest / late fee', default: false },
    { kind: 'checkbox', id: 'hasGharar', label: 'Hide goods spec', default: false },
    { kind: 'checkbox', id: 'hasMaysir', label: 'Make payout chance-only', default: false },
    { kind: 'checkbox', id: 'unlawful', label: 'Coercion / unlawful item', default: false },
  ],
  schoolsDiffer: [
    {
      topic: 'How strictly default contractual freedom applies to custom clauses',
      positions: [
        {
          school: 'Hanbali (e.g. Ibn Taymiyyah)',
          view: 'Takes the widest view of contractual freedom: extra conditions added by parties are valid unless explicitly forbidden.',
        },
        {
          school: 'Zahiri (historical)',
          view: 'Held the strictest view, limiting valid stipulations mainly to those explicitly named in texts.',
        },
        {
          school: 'Hanafi, Maliki, Shafi\'i',
          view: 'Take intermediate positions, checking whether a condition contradicts the core purpose of a sale or introduces {{riba}}/{{gharar}}.',
        },
      ],
    },
  ],
  classicalVsModern:
    'In classical qadi courts, invalid contracts could be voided (batil) or cured by removing the defective clause (fasid, especially in Hanafi law). Modern Islamic financial institutions automate this four-gate screening through Sharia Supervisory Board checklists and AAOIFI product standards.',
  sources: [
    { title: 'Majalla (Mecelle-i Ahkam-i Adliyye)', author: 'Ottoman Codification Commission', type: 'classical', note: 'Codified Hanafi contract validity and fasid/batil rules' },
    { title: 'Al-Qawa\'id al-Nuraniyyah', author: 'Ibn Taymiyyah', type: 'classical', note: 'Baseline permissibility in contracts' },
  ],
  verify: [],
  quiz: [
    {
      id: 'q1',
      prompt: 'What is the starting principle for commercial contracts according to most Islamic jurists?',
      options: [
        { id: 'a', text: 'Permissibility unless a specific prohibition (like riba or excessive gharar) applies' },
        { id: 'b', text: 'All modern contracts are forbidden until invented before 900 CE' },
        { id: 'c', text: 'Only barter without money is permitted' },
      ],
      correctId: 'a',
      explanation: 'Most jurists affirm broad contractual freedom as long as contracts remain free of riba, excessive gharar, maysir, and coercion.',
    },
    {
      id: 'q2',
      prompt: 'Which gate would block a contract selling an unspecified item inside a locked box?',
      options: [
        { id: 'a', text: 'Gate 2: Excessive Gharar' },
        { id: 'b', text: 'Gate 1: Riba al-Nasi\'ah' },
        { id: 'c', text: 'None—blind boxes pass all gates' },
      ],
      correctId: 'a',
      explanation: 'Selling an undefined object introduces excessive uncertainty (gharar).',
    },
    {
      id: 'q3',
      prompt: 'In addition to avoiding riba, gharar, and maysir, what must Gate 4 confirm?',
      options: [
        { id: 'a', text: 'Mutual consent and a lawful subject matter' },
        { id: 'b', text: 'That the buyer is a bank' },
        { id: 'c', text: 'That the price doubles every year' },
      ],
      correctId: 'a',
      explanation: 'Valid contracts require free mutual consent and lawful, deliverable subject matter.',
    },
  ],
  related: ['m1-1-riba', 'm1-2-gharar', 'm1-3-maysir'],
};
