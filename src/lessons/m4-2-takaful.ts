import type { Lesson } from '../types/types';

export const m4_2_lesson: Lesson = {
  id: 'm4-2-takaful',
  module: 4,
  title: 'Takaful: Cooperative Mutual Risk-Sharing',
  oneLine:
    'Takaful replaces commercial risk-selling contracts with a mutual participant pool funded by donations (tabarru\'), where underwriting surplus belongs to participants rather than shareholders.',
  metaphor:
    'A communal stone water well where members pour in contributions, claims draw water out, operator fees sit in a side bucket, and leftover surplus returns to the well.',
  sceneAlt:
    'An isometric communal stone well receiving tabarru donations and disbursing claims, contrasted with a conventional insurer vault capturing underwriting profit.',
  actors: [
    { id: 'participants', label: 'Pool participants', kind: 'person' },
    { id: 'pool', label: 'Communal well / Insurer vault', kind: 'fund' },
    { id: 'claims', label: 'Member claims outflow', kind: 'coin' },
    { id: 'operator', label: 'Operator fee & surplus bucket', kind: 'coin-stack' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Why jurists questioned conventional insurance',
      explain:
        'Many classical and contemporary jurists argue commercial insurance embeds {{gharar}} (payout depends on an uncertain event) and {{maysir}} (insurer wins if no claim happens).',
      alt: 'Participants face uncertain loss risks alongside conventional insurer premium exchange.',
      focus: ['participants', 'pool'],
      ruleCard: {
        arabic: 'تكافل',
        transliteration: 'Takaful',
        gloss: 'Mutual cooperative guarantee',
        ruling: 'Permitted by mainstream councils when structured via tabarru\' pool and clear operator agency.',
        status: 'permitted',
      },
      sceneState: { step: 1 },
    },
    {
      id: 's2',
      title: 'Contributions enter as tabarru\' (donation)',
      explain:
        'In {{takaful}}, members agree to contribute funds as {{tabarru}} (a charitable mutual pledge) into a shared risk pool owned collectively by the policyholders, not by the managing company.',
      alt: 'Participants pour contributions into the communal Takaful well.',
      focus: ['participants', 'pool'],
      sceneState: { step: 2 },
    },
    {
      id: 's3',
      title: 'Operator manages for an explicit fee (Wakala)',
      explain:
        'A separate {{takaful}} operator administers underwriting and claims under an agency contract ({{wakala}}) for an agreed fee—or a {{mudarabah}} share of investment returns—rather than owning the risk pool.',
      alt: 'A separate side flask collects the operator Wakala administration fee.',
      focus: ['operator'],
      verifyKeys: ['takaful-models'],
      sceneState: { step: 3 },
    },
    {
      id: 's4',
      title: 'Where surplus goes in low-claim years',
      explain:
        'Move the claim frequency slider down: under {{takaful}}, unused pool money (underwriting surplus) remains with the well or returns to participants. In conventional insurance, leftover premiums become shareholder profit.',
      alt: 'Surplus pipe routes unused pool water back to participants in Takaful or to shareholders in conventional mode.',
      focus: ['pool', 'operator'],
      sceneState: { step: 4 },
      dynamicNote: (i) => {
        const claims = Number(i.claimRate ?? 50);
        const isConv = i.model === 'conventional';
        const fee = 15;
        const surplus = Math.max(0, 100 - fee - claims);
        const deficit = Math.max(0, claims + fee - 100);
        if (deficit > 0) {
          return isConv
            ? `Claims (${claims}%) exceed net premiums: insurer draws on shareholder capital reserves to pay claims.`
            : `Claims (${claims}%) exceed net pool: operator advances an interest-free Qard Hasan loan to cover the ${deficit}% shortfall, repaid from future surpluses.`;
        }
        return isConv
          ? `Conventional model at ${claims}% claims: ${surplus}% underwriting surplus becomes commercial insurer profit.`
          : `Takaful model at ${claims}% claims: ${fee}% goes to Wakala fee; ${surplus}% underwriting surplus stays in the communal well / returns to participants.`;
      },
    },
    {
      id: 's5',
      title: 'What happens if claims exceed the pool?',
      explain:
        'Push claims to 90%+: if the communal pool runs dry, the operator is usually required to provide an interest-free loan ({{qard}}) from its own funds, repaid later from future pool surpluses.',
      alt: 'Deficit backup Qard channel supports the well when claims outpace pooled contributions.',
      focus: ['claims', 'pool'],
      sceneState: { step: 5 },
    },
    {
      id: 's6',
      title: 'Not every scholar agrees on conventional insurance',
      explain:
        'While OIC and {{aaoifi}} bodies endorse {{takaful}} over conventional insurance, a minority of scholars—such as Mustafa al-Zarqa—argued modern commercial insurance itself functions like social cooperation and is permissible.',
      alt: 'Dual view marker highlights ongoing scholarly disagreement over conventional insurance.',
      focus: ['operator'],
      verifyKeys: ['conventional-minority'],
      sceneState: { step: 6 },
    },
  ],
  interaction: [
    {
      kind: 'toggle',
      id: 'model',
      label: 'Insurance model',
      options: [
        { value: 'takaful', label: 'Takaful (Mutual well)' },
        { value: 'conventional', label: 'Conventional insurer' },
      ],
      default: 'takaful',
    },
    {
      kind: 'slider',
      id: 'claimRate',
      label: 'Annual claims drawn',
      min: 20,
      max: 100,
      step: 10,
      default: 50,
      unit: '%',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Ruling on conventional commercial insurance vs. Takaful',
      positions: [
        {
          school: 'OIC Islamic Fiqh Academy & AAOIFI Majority',
          view: 'Treat commercial fixed-premium insurance as invalid due to {{gharar}}, {{maysir}}, and interest-bearing reserves; endorse cooperative {{takaful}}.',
        },
        {
          school: 'Minority Jurists (e.g., Mustafa al-Zarqa, Ali al-Khafif)',
          view: 'Argue modern commercial insurance pools aggregate statistical risk rather than gambling, viewing it as an innovative social security mechanism.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Pre-modern Islamic societies used mutual blood-money solidarity (aqila) and guild/merchant assistance pools, rather than corporate underwriting. Modern Takaful emerged in Sudan (1979) and Malaysia (1984) as a structured corporate alternative to commercial insurance, regulated today by AAOIFI and IFSB standards.',
  sources: [
    { title: 'Shari\'ah Standard No. 26: Islamic Insurance', author: 'AAOIFI', type: 'standard', note: 'Tabarru\', Wakala fee, and Qard Hasan deficit rules' },
    { title: 'Nizam al-Ta\'min (The System of Insurance)', author: 'Mustafa al-Zarqa', type: 'modern', note: 'Classical-informed defense of modern insurance contracts' },
  ],
  verify: [
    { key: 'takaful-models', claim: 'Distribution of Wakala, Mudarabah, and Hybrid Takaful operational models across Malaysia, GCC, and Sudan.' },
    { key: 'conventional-minority', claim: 'Positions of jurists such as Mustafa al-Zarqa and Egypt\'s Dar al-Ifta on conventional commercial insurance.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'Under Takaful, how do participants legally contribute premiums into the risk pool?',
      options: [
        { id: 'a', text: 'As tabarru\' (mutual donation/pledge) into a shared participant fund' },
        { id: 'b', text: 'As a guaranteed-interest loan to the insurer' },
        { id: 'c', text: 'As purchase of corporate shares in the operator' },
      ],
      correctId: 'a',
      explanation: 'Treating contributions as tabarru\' removes bilateral sale-of-uncertainty (gharar) from the risk exchange.',
    },
    {
      id: 'q2',
      prompt: 'Under a pure Wakala Takaful model, who owns the underwriting surplus after claims and operator fees?',
      options: [
        { id: 'a', text: 'The communal pool / participants' },
        { id: 'b', text: 'The regulator personally' },
        { id: 'c', text: 'Only the bank holding the account' },
      ],
      correctId: 'a',
      explanation: 'Underwriting surplus belongs to the participant pool rather than becoming automatic shareholder profit.',
    },
    {
      id: 'q3',
      prompt: 'How does the Takaful operator cover a temporary pool deficit in severe claim years?',
      options: [
        { id: 'a', text: 'By extending an interest-free loan (Qard Hasan) repaid from future pool surpluses' },
        { id: 'b', text: 'By charging compound interest to policyholders' },
        { id: 'c', text: 'By voiding all existing claims' },
      ],
      correctId: 'a',
      explanation: 'AAOIFI standards require an interest-free Qard Hasan facility from the operator when claims exceed the pool.',
    },
  ],
  related: ['m1-2-gharar', 'm1-3-maysir'],
};
