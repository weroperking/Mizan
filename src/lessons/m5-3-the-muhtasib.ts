import type { Lesson } from '../types/types';

export const m5_3_lesson: Lesson = {
  id: 'm5-3-the-muhtasib',
  module: 5,
  title: 'The Muhtasib: Classical Market Supervision',
  oneLine:
    'Under the classical doctrine of hisba, the muhtasib patrolled bazaars to check weights, stop hoarding and adulteration, and protect public safety—operating alongside formal qadi courts.',
  metaphor:
    'A bustling isometric bazaar street patrolled by a muhtasib holding calibrated brass balance weights, routing violations to street-level correction or formal qadi trials.',
  sceneAlt:
    'An isometric bazaar street with baker, grain merchant, apothecary, and building stalls patrolled by a muhtasib with scales, flanked by Qadi and Mazalim courts.',
  actors: [
    { id: 'muhtasib', label: 'Muhtasib (Inspector)', kind: 'scale' },
    { id: 'bazaar', label: 'Bazaar stalls', kind: 'shop' },
    { id: 'qadi', label: 'Qadi court (formal trial)', kind: 'ledger' },
    { id: 'mazalim', label: 'Mazalim (grievances)', kind: 'shield' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Proactive street oversight vs. waiting for a lawsuit',
      explain:
        'A {{qadi}} (judge) normally waited for a plaintiff to file a suit. By contrast, the {{muhtasib}} practiced {{hisba}}—proactively walking markets to prevent fraud, unsafe goods, and monopoly abuse.',
      alt: 'Muhtasib stands with brass scales between bustling bazaar stalls and the formal Qadi courthouse.',
      focus: ['muhtasib', 'bazaar'],
      ruleCard: {
        arabic: 'المحتسب / الحسبة',
        transliteration: 'Muhtasib & Hisba',
        gloss: 'Market inspector and public-conduct oversight',
        ruling: 'Classical administrative model combining weights inspection, consumer safety, and anti-monopoly checks.',
        status: 'neutral',
      },
      verifyKeys: ['hisba-manuals'],
      sceneState: { step: 1 },
    },
    {
      id: 's2',
      title: 'Weights, measures, and product disclosure',
      explain:
        'Medieval {{hisba}} manuals required merchants to use official stamped iron or brass weights—not easily chipped stones—and required sellers to disclose hidden defects before closing sales.',
      alt: 'Calibration balance checks bakery and merchant stall weights.',
      focus: ['muhtasib'],
      sceneState: { step: 2 },
    },
    {
      id: 's3',
      title: 'Hoarding (Ihtikar) and emergency price ceilings',
      explain:
        'Classical jurists normally favored competitive supply-and-demand pricing, yet prohibited {{ihtikar}} (hoarding staples during scarcity). Jurists like Ibn Taymiyyah allowed {{muhtasib}} price ceilings when cartels manipulated essential markets.',
      alt: 'Grain dealer stall shows ihtikar hoarding alert vs forced release to fair market sale.',
      focus: ['bazaar'],
      verifyKeys: ['tasir-debate'],
      sceneState: { step: 3 },
      dynamicNote: (i) => {
        const comp = String(i.complaint ?? 'short-weight');
        const forum = String(i.forum ?? 'muhtasib');
        const details: Record<string, { m: string; q: string }> = {
          'short-weight': {
            m: 'Short-weight scale: Muhtasib checks brass test weights on the spot, confiscates rigged scales, and orders immediate restitution.',
            q: 'Qadi court: Handles disputed civil damages or contested commercial claims requiring formal witness testimony.',
          },
          hoarding: {
            m: 'Grain hoarding (Ihtikar): During scarcity, Muhtasib compels release of hoarded staples at prevailing fair price, returning principal cost.',
            q: 'Qadi court: Resolves broader ownership disputes or contractual breaches raised by harmed merchants.',
          },
          adulteration: {
            m: 'Diluted milk / tainted drugs: Hisba manuals instructed surprise inspections, pouring out adulterated goods and barring repeat offenders.',
            q: 'Qadi court: Hears formal injury compensation claims if poisoned or defective goods harmed a buyer.',
          },
          'unsafe-building': {
            m: 'Leaning wall / blocked alley: Muhtasib orders immediate shoring or removal of public hazards obstructing street passage.',
            q: 'Qadi court: Adjudicates neighbor property boundaries and liability if a wall collapses.',
          },
        };
        const entry = details[comp] ?? details['short-weight'];
        return forum === 'qadi' ? entry.q : entry.m;
      },
    },
    {
      id: 's4',
      title: 'Public health and street safety',
      explain:
        'Pick different complaints below: {{hisba}} manuals covered bakers\' hygiene, pharmacists\' qualifications, covering food from flies, and ordering owners to repair leaning walls overhanging narrow market alleys.',
      alt: 'Apothecary and builder stalls display hygiene and public-safety checks.',
      focus: ['bazaar', 'muhtasib'],
      sceneState: { step: 4 },
    },
    {
      id: 's5',
      title: 'Where Muhtasib stopped and Qadi & Mazalim began',
      explain:
        'A {{muhtasib}} handled clear, visible infractions—not disputed factual trials or grievances against governors. Contested fact disputes belonged to the {{qadi}}, while complaints against abusive officials went to {{mazalim}} courts.',
      alt: 'Tripartite jurisdiction separates street Hisba from Qadi trial courts and Mazalim official appeals.',
      focus: ['qadi', 'mazalim'],
      sceneState: { step: 5 },
      dynamicNote: (i) =>
        i.forum === 'qadi'
          ? 'Qadi forum selected: formal litigation with burden of proof on claimant and oath on denier; coercive confessions excluded in classical doctrine.'
          : 'Muhtasib forum selected: rapid, proactive street remedy for clear, indisputable market or safety violations.',
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'complaint',
      label: 'Market complaint',
      options: [
        { value: 'short-weight', label: 'Short-weight scale' },
        { value: 'hoarding', label: 'Grain hoarding (Ihtikar)' },
        { value: 'adulteration', label: 'Adulterated food/goods' },
        { value: 'unsafe-building', label: 'Leaning unsafe wall' },
      ],
      default: 'short-weight',
    },
    {
      kind: 'toggle',
      id: 'forum',
      label: 'Institutional forum',
      options: [
        { value: 'muhtasib', label: 'Muhtasib (Hisba)' },
        { value: 'qadi', label: 'Qadi Court' },
      ],
      default: 'muhtasib',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'When authorities may impose price controls (Tas\'ir)',
      positions: [
        {
          school: 'Shafi\'i & Majority Classical Caution',
          view: 'Disliked fixing prices under competitive supply, citing the Prophetic refusal to fix Medina grain prices.',
        },
        {
          school: 'Hanbali (Ibn Taymiyyah & Ibn al-Qayyim) & Maliki Equity',
          view: 'Permitted—even required—the {{muhtasib}} to enforce fair price ceilings when monopolies, hoarding, or wartime scarcity distorted markets.',
        },
      ],
    },
  ],
  classicalVsModern:
    'The classical muhtasib combined functions today split across municipal health inspectors, weights-and-measures bureaus, antitrust commissions, and consumer-protection boards. Modern Muslim-majority states rely on statutory regulatory ministries rather than classical hisba manuals, though a few countries preserve specialized bodies using the historical hisba label.',
  sources: [
    { title: 'Al-Hisba fi al-Islam (Public Duties in Islam)', author: 'Ibn Taymiyyah', type: 'classical', note: 'Market monopoly, price controls, and public ethics' },
    { title: 'Nihayat al-Rutbah fi Talab al-Hisbah', author: 'Abd al-Rahman al-Shayzari', type: 'classical', note: '12th-century manual on guilds, weights, bakers, and pharmacists' },
  ],
  verify: [
    { key: 'hisba-manuals', claim: 'Specific craft inspection protocols across medieval manuals (al-Shayzari, Ibn al-Ukhuwwa, al-Mawardi).' },
    { key: 'tasir-debate', claim: 'Nuances among Hanafi, Maliki, Shafi\'i, and Hanbali jurists on emergency tas\'ir price controls.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'How did a Muhtasib\'s authority differ from that of a Qadi?',
      options: [
        { id: 'a', text: 'The Muhtasib patrolled proactively to stop clear market/safety abuses, while the Qadi heard formal contested lawsuits' },
        { id: 'b', text: 'The Muhtasib only judged international war treaties' },
        { id: 'c', text: 'The Qadi weighed bread in street stalls daily' },
      ],
      correctId: 'a',
      explanation: 'Hisba covered proactive, visible enforcement, whereas Qadi courts handled disputed facts and private claims.',
    },
    {
      id: 'q2',
      prompt: 'What is Ihtikar in classical market jurisprudence?',
      options: [
        { id: 'a', text: 'Hoarding essential staple goods during scarcity to artificially inflate prices' },
        { id: 'b', text: 'Stamping brass weights for accuracy' },
        { id: 'c', text: 'Using written contracts in long-distance trade' },
      ],
      correctId: 'a',
      explanation: 'Ihtikar (hoarding vital goods to exploit scarcity) was forbidden and subject to forced sale by the Muhtasib.',
    },
    {
      id: 'q3',
      prompt: 'Where could citizens take complaints against corrupt governors or tax officials?',
      options: [
        { id: 'a', text: 'Mazalim (Courts of Grievances)' },
        { id: 'b', text: 'A local spice guild' },
        { id: 'c', text: 'A private insurance pool' },
      ],
      correctId: 'a',
      explanation: 'Mazalim tribunals functioned as administrative courts hearing grievances against state officials.',
    },
  ],
  related: ['m5-2-golden-age-trade-routes', 'm6-1-seven-domain-board'],
};
