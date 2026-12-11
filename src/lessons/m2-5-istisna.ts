import type { Lesson } from '../types/types';

export const m2_5_lesson: Lesson = {
  id: 'm2-5-istisna',
  module: 2,
  title: "Istisna': Manufacturing & Construction Milestones",
  oneLine:
    "Istisna' lets a buyer commission a building or custom-manufactured asset with payments tied to construction milestones rather than full upfront cash.",
  metaphor:
    'An isometric building rising floor-by-floor as staged milestone payments flow from the buyer into each completed stage.',
  sceneAlt:
    'An isometric building under construction rising across four milestone floors as staged payments arrive from the buyer.',
  actors: [
    { id: 'buyer', label: 'Client / Financier', kind: 'person' },
    { id: 'builder', label: 'Manufacturer / Builder', kind: 'shop' },
    { id: 'site', label: 'Building under construction', kind: 'building' },
    { id: 'milestones', label: 'Milestone payments', kind: 'coin-stack' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Commissioning something not yet built',
      explain:
        'Unlike buying existing inventory, infrastructure, ships, or machinery must be built to order. {{istisna}} (manufacturing contract) lets parties agree on specifications before work starts.',
      alt: 'Empty foundation slab sits beside blueprint specifications.',
      focus: ['site'],
      ruleCard: {
        arabic: 'استصناع',
        transliteration: "Istisna'",
        gloss: 'Contract to manufacture or construct',
        ruling: 'Permitted with defined specifications; payment may be upfront, staged, or deferred.',
        status: 'permitted',
      },
      sceneState: { stage: 0 },
    },
    {
      id: 's2',
      title: 'How Istisna\' differs from Salam',
      explain:
        '{{salam}} generally requires 100% upfront cash for standardized goods. Originating in Hanafi {{istihsan}}, {{istisna}} allows staged or deferred payments aligned to construction progress.',
      alt: 'Milestone tracker links payment stages to building floors.',
      focus: ['milestones'],
      sceneState: { stage: 1 },
      dynamicNote: (i) => {
        const pay = String(i.payMode ?? 'staged');
        const m = Number(i.milestones ?? 2);
        return pay === 'staged'
          ? `Staged Istisna' mode: ${m} of 4 floors built (${m * 25}% paid upon verified completion).`
          : `All-upfront (Salam-like) mode: 100% paid at Stage 0 while ${m} of 4 floors are built—increasing client counterparty exposure.`;
      },
    },
    {
      id: 's3',
      title: 'Milestone inspection & staged disbursement',
      explain:
        'As each milestone passes inspection—foundation, frame, utilities, handover—another tranche of money is released, reducing the risk of paying upfront for unfinished work.',
      alt: 'Building rises floor by floor as coin stacks move at each stage.',
      focus: ['site', 'milestones'],
      sceneState: { stage: 2 },
    },
    {
      id: 's4',
      title: 'Who bears completion and defect risk?',
      explain:
        'Until formal handover, the builder bears construction risk, materials, and workmanship defects. Once inspected and delivered, risk passes to the client.',
      alt: 'Builder holds construction risk until final floor handover.',
      focus: ['builder', 'site'],
      sceneState: { stage: 3 },
    },
    {
      id: 's5',
      title: 'Parallel Istisna\' in infrastructure finance',
      explain:
        'Islamic banks often use Parallel {{istisna}} to fund hospitals, power plants, or housing: contracting a builder under one Istisna\' and a buyer under a separate contract.',
      alt: 'Completed four-story civic building stands beside satisfied buyer and builder.',
      focus: ['buyer', 'site'],
      verifyKeys: ['istisna-standard'],
      sceneState: { stage: 4 },
    },
  ],
  interaction: [
    { kind: 'slider', id: 'milestones', label: 'Build milestones', min: 1, max: 4, step: 1, default: 2 },
    {
      kind: 'toggle',
      id: 'payMode',
      label: 'Payment schedule',
      options: [
        { value: 'staged', label: 'Staged milestones (Istisna)' },
        { value: 'upfront', label: 'All upfront (Salam-like)' },
      ],
      default: 'staged',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Classical recognition of Istisna\' as an independent contract',
      positions: [
        {
          school: 'Hanafi',
          view: 'Recognized {{istisna}} as a distinct, valid contract based on {{istihsan}} and established custom ({{urf}}).',
        },
        {
          school: "Maliki, Shafi'i, Hanbali (classical)",
          view: 'Traditionally treated commissioned manufacturing either under {{salam}} (if paid upfront) or {{ijara}} (if labor-only); many modern scholars adopt the Hanafi view.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classically, istisna\' covered artisans making shoes, tools, or ships to order. Today, AAOIFI Standard 11 governs its use in multi-million-dollar real estate development, power stations, and sovereign sukuk al-istisna\'.',
  sources: [
    { title: "Shari'ah Standard No. 11: Istisna'a and Parallel Istisna'a", author: 'AAOIFI', type: 'standard' },
    { title: 'Majalla (Mecelle-i Ahkam-i Adliyye)', author: 'Ottoman Codification Commission', type: 'classical', note: 'Codified Hanafi istisna\' articles' },
  ],
  verify: [
    { key: 'istisna-standard', claim: 'Specific penalty-clause (liquidated damages) limits for late builder delivery in AAOIFI SS 11.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: "How does payment in Istisna' differ from Salam?",
      options: [
        { id: 'a', text: "Istisna' allows staged or deferred payments tied to milestones, whereas Salam generally requires full upfront payment" },
        { id: 'b', text: "Istisna' forbids paying anything until 10 years after delivery" },
        { id: 'c', text: 'There is no difference' },
      ],
      correctId: 'a',
      explanation: 'Flexible staged payment makes Istisna\' practical for large construction and manufacturing.',
    },
    {
      id: 'q2',
      prompt: "Which classical school originally championed Istisna' as an independent contract?",
      options: [
        { id: 'a', text: 'Hanafi' },
        { id: 'b', text: 'Zahiri' },
        { id: 'c', text: 'English Common Law' },
      ],
      correctId: 'a',
      explanation: 'Hanafi jurists validated Istisna\' as an independent contract via istihsan and commercial custom.',
    },
    {
      id: 'q3',
      prompt: 'Before final inspection and handover, who bears the risk of construction defects or site damage?',
      options: [
        { id: 'a', text: 'The manufacturer / builder' },
        { id: 'b', text: 'The client before any work is handed over' },
        { id: 'c', text: 'The municipality' },
      ],
      correctId: 'a',
      explanation: 'Until completion and handover, risk of the work in progress stays with the builder.',
    },
  ],
  related: ['m2-4-salam', 'm4-1-sukuk-vs-bond'],
};
