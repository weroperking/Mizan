import type { Lesson } from '../types/types';

export const m1_2_lesson: Lesson = {
  id: 'm1-2-gharar',
  module: 1,
  title: 'Gharar: Uncertainty in Contracts',
  oneLine:
    'Islamic contract law voids deals clouded by excessive uncertainty (gharar) over what is sold, its price, or delivery, while tolerating minor everyday ambiguity.',
  metaphor:
    'Sealed cargo crates shrouded in drifting fog: fog density reflects missing specifications, and an inspection gate labels deals Valid, Tolerated, or Defective.',
  sceneAlt:
    'An isometric cargo dock with sealed boxes under fog clouds of varying density and a validity inspection gate.',
  actors: [
    { id: 'crate', label: 'Contracted goods', kind: 'goods' },
    { id: 'fog', label: 'Uncertainty fog', kind: 'fog' },
    { id: 'gate', label: 'Validity gate', kind: 'gate' },
    { id: 'spec', label: 'Specification sheet', kind: 'document' },
  ],
  steps: [
    {
      id: 's1',
      title: 'What gharar means',
      explain:
        '{{gharar}} means excessive risk, hazard, or ambiguity in a contract—such as selling an item without knowing what it is, whether it exists, or if it can be delivered.',
      alt: 'A sealed crate sits under dense gray uncertainty fog.',
      focus: ['crate', 'fog'],
      ruleCard: {
        arabic: 'غرر',
        transliteration: 'Gharar',
        gloss: 'Excessive contractual uncertainty',
        ruling: 'Excessive gharar invalidates commutative contracts; minor gharar is tolerated.',
        status: 'prohibited',
      },
      sceneState: { fog: 0.7 },
    },
    {
      id: 's2',
      title: 'Three sources of uncertainty',
      explain:
        'Jurists inspect three items before enforcing a sale: Is the subject defined? Is the price clear? Is delivery within the seller\'s control?',
      alt: 'Specification scroll displays subject, price, and delivery checkpoints.',
      focus: ['spec'],
      sceneState: { fog: 0.5 },
    },
    {
      id: 's3',
      title: 'Classical prohibited examples',
      explain:
        'Textbook examples of major {{gharar}} include selling "the fish still swimming in the sea," an unripe crop before existence, or an unspecified item inside a sealed box.',
      alt: 'Heavy hatched fog obscures the crate; the inspection gate turns Defective.',
      focus: ['fog', 'gate'],
      sceneState: { fog: 0.9 },
      dynamicNote: (i) => {
        const c = String(i.contract ?? 'fish');
        const u = String(i.unknown ?? 'subject');
        if (c === 'fish') return 'Selling fish still in the sea: existence and delivery are unknown → Defective (major gharar).';
        if (c === 'crop') return 'Selling an un-grown harvest with no specification → Defective (major gharar).';
        if (c === 'car') return `Selling a car with ${u === 'none' ? 'full spec' : `unspecified ${u}`} → ${u === 'none' ? 'Valid' : 'Defective'}.`;
        if (c === 'rental') return 'Fixed monthly apartment rent with varying tap water use → Tolerated (minor unavoidable gharar).';
        return 'Standard Salam forward contract with exact grade, weight, and date → Valid exception.';
      },
    },
    {
      id: 's4',
      title: 'Minor gharar is tolerated',
      explain:
        'Law must stay practical. Classical jurists tolerated minor, unavoidable uncertainty (gharar yasir)—such as renting a room without measuring every drop of water a guest uses.',
      alt: 'Light mist drifts lightly while the gate remains Open / Tolerated.',
      focus: ['gate'],
      ruleCard: {
        arabic: 'غرر يسير',
        transliteration: 'Gharar yasir',
        gloss: 'Minor, unavoidable uncertainty',
        ruling: 'Tolerated so ordinary commerce and leases can function smoothly.',
        status: 'permitted',
      },
      sceneState: { fog: 0.2 },
    },
    {
      id: 's5',
      title: 'Valid forward contracts: Salam and Istisna\'',
      explain:
        'Non-existent goods can still be sold validly via {{salam}} (standardized agricultural goods paid upfront) or {{istisna}} (custom manufacturing) because clear specifications remove destructive ambiguity.',
      alt: 'Specification scroll clears the fog completely; gate lights up Valid.',
      focus: ['spec', 'gate'],
      sceneState: { fog: 0.1 },
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'contract',
      label: 'Contract example',
      options: [
        { value: 'fish', label: 'Fish still in the sea' },
        { value: 'crop', label: 'Unborn unmeasured crop' },
        { value: 'car', label: 'Car sale (customizable)' },
        { value: 'rental', label: 'House rent + minor water use' },
        { value: 'salam', label: 'Defined Salam forward sale' },
      ],
      default: 'fish',
    },
    {
      kind: 'toggle',
      id: 'unknown',
      label: 'What is unknown?',
      options: [
        { value: 'none', label: 'Nothing' },
        { value: 'subject', label: 'Subject' },
        { value: 'price', label: 'Price' },
        { value: 'delivery', label: 'Delivery' },
      ],
      default: 'subject',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'How strictly schools draw the line between minor and major gharar',
      positions: [
        {
          school: 'Maliki',
          view: 'Tends to allow certain ancillary sales and charitable gifts (hibah) even when minor uncertainty exists.',
        },
        {
          school: "Shafi'i & Hanbali",
          view: 'Apply stricter formal rules on knowing subject and price at contract signing in bilateral sales.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classical manuals tested market sales like unborn livestock or unweighed grain. Modern scholars apply the gharar test to derivatives, options, insurance policies, and digital loot boxes—leading to sharp debates over how much financial risk constitutes excessive gharar.',
  sources: [
    { title: 'Bidayat al-Mujtahid', author: 'Ibn Rushd', type: 'classical', note: 'Chapter on Gharar sales' },
    { title: 'Al-Fiqh al-Islami wa Adillatuhu', author: 'Wahbah al-Zuhayli', type: 'modern', note: 'Conditions of contract certainty' },
  ],
  verify: [],
  quiz: [
    {
      id: 'q1',
      prompt: 'Which three elements must be clear to avoid excessive gharar in a sale?',
      options: [
        { id: 'a', text: 'Subject matter, price, and delivery capability' },
        { id: 'b', text: 'Color of ink, day of week, and buyer age' },
        { id: 'c', text: 'Bank branch, tax ID, and currency symbol' },
      ],
      correctId: 'a',
      explanation: 'Jurists check whether the goods, price, and ability to deliver are sufficiently defined.',
    },
    {
      id: 'q2',
      prompt: 'How does Islamic law treat minor, unavoidable uncertainty (such as exact water consumed in a monthly rental)?',
      options: [
        { id: 'a', text: 'It voids every rental contract' },
        { id: 'b', text: 'It is tolerated as minor gharar (gharar yasir)' },
        { id: 'c', text: 'It turns the rental into riba' },
      ],
      correctId: 'b',
      explanation: 'Minor unavoidable uncertainty is tolerated so practical daily commerce is not paralyzed.',
    },
    {
      id: 'q3',
      prompt: 'Why is a Salam forward contract valid even though the crop does not exist yet?',
      options: [
        { id: 'a', text: 'Exact type, quality, quantity, and delivery date remove excessive uncertainty' },
        { id: 'b', text: 'Because forward sales ignore gharar rules completely' },
        { id: 'c', text: 'Because price is decided after harvest' },
      ],
      correctId: 'a',
      explanation: 'Full upfront payment and strict commodity specifications control ambiguity and serve farmers\' genuine need.',
    },
  ],
  related: ['m1-3-maysir', 'm2-4-salam'],
};
