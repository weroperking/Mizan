import type { Lesson } from '../types/types';

export const m2_4_lesson: Lesson = {
  id: 'm2-4-salam',
  module: 2,
  title: 'Salam: Forward Agricultural Finance',
  oneLine:
    'Salam allows a buyer to pay in full today for standardized goods delivered at a future harvest date—giving producers working capital without an interest-bearing loan.',
  metaphor:
    'A farmer\'s seasonal timeline: cash enters upfront at planting, wheat grows over the season, and exact specified grain sacks arrive at a warehouse on the agreed harvest date.',
  sceneAlt:
    'An isometric timeline from Spring planting to Autumn harvest showing upfront cash, growing wheat, and a specification-checked warehouse.',
  actors: [
    { id: 'buyer', label: 'Buyer / Financier', kind: 'bank' },
    { id: 'farmer', label: 'Farmer', kind: 'person' },
    { id: 'timeline', label: 'Planting-to-harvest timeline', kind: 'field' },
    { id: 'warehouse', label: 'Specified harvest delivery', kind: 'shop' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Why farmers need cash before harvest',
      explain:
        'A farmer needs money at planting time for seed and irrigation, months before crops exist. Borrowing cash at interest triggers {{riba}}; selling an unspecified future crop triggers {{gharar}}.',
      alt: 'Timeline begins at Spring planting where the farmer lacks seed capital.',
      focus: ['farmer', 'timeline'],
      sceneState: { phase: 'planting' },
    },
    {
      id: 's2',
      title: 'Full upfront payment at contract',
      explain:
        'Under {{salam}}, the buyer pays 100% of the price upfront at contract signing (majority rule). In exchange, the farmer locks in delivery of a set volume at harvest.',
      alt: 'Full coin stack moves from buyer to farmer at planting.',
      focus: ['buyer', 'farmer'],
      ruleCard: {
        arabic: 'سلم',
        transliteration: 'Salam',
        gloss: 'Spot-paid forward sale of defined fungible goods',
        ruling: 'Permitted exception to non-existence rules when price is paid upfront and specs are exact.',
        status: 'permitted',
      },
      sceneState: { phase: 'paid' },
      dynamicNote: (i) => {
        const tons = Number(i.tons ?? 10);
        const price = Number(i.price ?? 300);
        return `Upfront payment: ${tons} tons × ${price}/ton = ${(tons * price).toLocaleString()} paid at contract signing.`;
      },
    },
    {
      id: 's3',
      title: 'Strict specification removes Gharar',
      explain:
        'To prevent {{gharar}}, the contract must specify type, quality grade, exact weight or volume, delivery date, and delivery place—and the goods must be fungible (not one unique named field).',
      alt: 'Specification ledger checks type, quality, quantity, and date.',
      focus: ['warehouse'],
      sceneState: { phase: 'spec' },
      dynamicNote: (i) =>
        i.vagueSpec
          ? 'DEFECTIVE: With vague specifications, the Salam contract fails due to excessive gharar!'
          : 'VALID: Type (hard red wheat), Grade 1, exact tonnage, and harvest date are all fixed.',
    },
    {
      id: 's4',
      title: 'Harvest delivery without debt compounding',
      explain:
        'At harvest, the farmer delivers the wheat sacks to the buyer\'s warehouse. If crop yields vary across the region, the farmer sources the agreed grade from the market.',
      alt: 'Wheat sacks arrive at the warehouse at the Autumn end of the timeline.',
      focus: ['warehouse', 'timeline'],
      sceneState: { phase: 'harvest' },
    },
    {
      id: 's5',
      title: 'Modern Parallel Salam in commodity finance',
      explain:
        'Modern Islamic banks use "Parallel Salam": buying crops upfront from farmers under one Salam contract and selling equivalent commodities forward in a separate contract—never linking the two.',
      alt: 'Full cycle shows buyer working capital supporting real agricultural production.',
      focus: ['buyer', 'warehouse'],
      sceneState: { phase: 'parallel' },
    },
  ],
  interaction: [
    { kind: 'slider', id: 'tons', label: 'Quantity', min: 5, max: 30, step: 5, default: 10, unit: 't' },
    { kind: 'slider', id: 'price', label: 'Price per ton', min: 200, max: 500, step: 50, default: 300 },
    { kind: 'checkbox', id: 'vagueSpec', label: 'Specification is vague', default: false },
  ],
  schoolsDiffer: [
    {
      topic: 'Must the Salam price be paid immediately at the contract session?',
      positions: [
        {
          school: 'Hanafi, Shafi\'i, Hanbali',
          view: 'Require full payment at the contract session so the deal does not become trading one future debt for another.',
        },
        {
          school: 'Maliki',
          view: 'Permit a brief delay of up to three days (or by prior custom) if no price increase is attached.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classically, Salam financed dates, grain, and caravan trade in Medina and regional hubs. Today, banks and agribusinesses use Salam and Parallel Salam for crop financing and industrial commodity inputs while managing price swings through separate resale contracts.',
  sources: [
    { title: 'Bidayat al-Mujtahid', author: 'Ibn Rushd', type: 'classical', note: 'Conditions of valid Salam contracts' },
    { title: "Shari'ah Standard No. 10: Salam and Parallel Salam", author: 'AAOIFI', type: 'standard' },
  ],
  verify: [],
  quiz: [
    {
      id: 'q1',
      prompt: 'How does Salam help a farmer without an interest-bearing loan?',
      options: [
        { id: 'a', text: 'The buyer pays 100% upfront for specified crops to be delivered at harvest' },
        { id: 'b', text: 'The farmer borrows cash and pays 12% interest after harvest' },
        { id: 'c', text: 'Neither price nor quantity is agreed upfront' },
      ],
      correctId: 'a',
      explanation: 'Upfront payment gives the farmer immediate working capital in exchange for a fixed future commodity delivery.',
    },
    {
      id: 'q2',
      prompt: 'What happens to a Salam contract if the crop quality and quantity are left vague?',
      options: [
        { id: 'a', text: 'It becomes defective due to excessive gharar' },
        { id: 'b', text: 'The buyer chooses any amount at double price' },
        { id: 'c', text: 'Nothing changes' },
      ],
      correctId: 'a',
      explanation: 'Strict specification of type, quality, quantity, and delivery date is mandatory to eliminate gharar.',
    },
    {
      id: 'q3',
      prompt: 'How does the Maliki view differ from the majority on upfront payment in Salam?',
      options: [
        { id: 'a', text: 'Malikis permit payment up to ~3 days after contracting, whereas others require spot payment' },
        { id: 'b', text: 'Malikis ban Salam entirely' },
        { id: 'c', text: 'Malikis allow deferring all payment until after harvest' },
      ],
      correctId: 'a',
      explanation: 'Hanafi, Shafi\'i, and Hanbali require spot payment at the session, while Malikis permit a short grace window.',
    },
  ],
  related: ['m1-2-gharar', 'm2-5-istisna'],
};
