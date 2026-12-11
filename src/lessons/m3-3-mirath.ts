import type { Lesson } from '../types/types';
import { calculateMirath, type MirathInput } from '../lib/mirath';

export function mirathInputFromInteraction(i: Record<string, any>): MirathInput {
  return {
    estate: Number(i.estate ?? 120000),
    wasiyyahPct: Number(i.wasiyyah ?? 0),
    husband: Boolean(i.husband ?? false),
    wife: Boolean(i.wife ?? true),
    mother: Boolean(i.mother ?? false),
    father: Boolean(i.father ?? false),
    sons: Number(i.sons ?? 1),
    daughters: Number(i.daughters ?? 1),
    outOfScopeHeirs: Boolean(i.outOfScope ?? false),
  };
}

export const m3_3_lesson: Lesson = {
  id: 'm3-3-mirath',
  module: 3,
  title: "Mirath: Fixed Inheritance Shares ('Ilm al-Fara'id)",
  oneLine:
    'Islamic inheritance law limits personal bequests to one-third for non-heirs and divides the rest by fixed Quranic fractions across spouses, parents, and children.',
  metaphor:
    'An estate vault cake slicing itself dynamically into exact fractional wedges tied to a live family tree of surviving relatives.',
  sceneAlt:
    'An interactive family tree alongside an isometric estate pie slicing into exact fractional shares with a live Awl or Needs-a-Scholar indicator.',
  actors: [
    { id: 'estate', label: 'Net estate pie', kind: 'estate' },
    { id: 'wasiyyah', label: 'Optional bequest (≤1/3)', kind: 'document' },
    { id: 'tree', label: 'Surviving family tree', kind: 'person' },
    { id: 'shares', label: 'Computed heir shares', kind: 'scale' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Debts and bequests come before heirs',
      explain:
        'Before dividing an estate ({{mirath}}), funeral costs and debts are paid first. A will ({{wasiyyah}}) may leave up to one-third (1/3) to non-heirs; anything above requires heir consent.',
      alt: 'Estate bar separates optional bequest slice (up to 1/3) before fixed shares.',
      focus: ['wasiyyah', 'estate'],
      ruleCard: {
        arabic: 'وصية',
        transliteration: 'Wasiyyah',
        gloss: 'Optional bequest capped at one-third',
        ruling: 'Capped at 1/3 of net estate to non-heirs; bequests to heirs require other heirs\' consent.',
        status: 'obligatory',
      },
      verifyKeys: ['wasiyyah-consent'],
      sceneState: { focus: 'wasiyyah' },
    },
    {
      id: 's2',
      title: 'Spouses and parents take fixed shares',
      explain:
        'Spouses and parents receive fixed fractions ({{faraid}}) based on whether children survive: husband gets 1/2 (or 1/4 with children); wife gets 1/4 (or 1/8); mother gets 1/3 (or 1/6).',
      alt: 'Family tree highlights spouse and parent nodes updating fractional slices.',
      focus: ['tree', 'estate'],
      sceneState: { focus: 'parents' },
    },
    {
      id: 's3',
      title: 'Children and the 2:1 ratio',
      explain:
        'Without sons, one daughter takes 1/2 and two or more share 2/3. With sons, sons and daughters share the residue at a 2:1 ratio—classically paired with men\'s legal duty to support the household.',
      alt: 'Estate slices divide remaining residue among sons and daughters.',
      focus: ['estate', 'shares'],
      sceneState: { focus: 'children' },
      dynamicNote: (i) => {
        const res = calculateMirath(mirathInputFromInteraction(i));
        if (res.notice) return res.notice;
        return res.shares
          .map((s) => `${s.label}: ${s.fractionLabel} ($${s.amount.toLocaleString()}) — ${s.why}`)
          .join(' | ');
      },
    },
    {
      id: 's4',
      title: "When shares exceed 100%: 'Awl",
      explain:
        "Sometimes fixed shares sum above 100%—such as husband (1/4), two daughters (2/3), mother (1/6), and father (1/6) totaling 15/12. Under {{awl}}, the majority scales every share down proportionally.",
      alt: 'Shares adjust proportionally when total fractions exceed 100%.',
      focus: ['shares'],
      ruleCard: {
        arabic: 'عول',
        transliteration: "'Awl",
        gloss: 'Proportional reduction when fixed shares exceed 1',
        ruling: 'Majority Sunni consensus reduces all fixed shares proportionally.',
        status: 'disputed',
      },
      verifyKeys: ['awl-ibn-abbas'],
      sceneState: { focus: 'awl' },
      dynamicNote: (i) => {
        const res = calculateMirath(mirathInputFromInteraction(i));
        if (res.isAwl) return res.notice ?? 'Awl active!';
        return 'Try setting Husband = on, Mother = on, Father = on, Sons = 0, Daughters = 2 to trigger live Awl scaling!';
      },
    },
    {
      id: 's5',
      title: 'Complex cases need a specialist scholar',
      explain:
        'Surplus without residuaries ({{radd}}), spouse + both parents with no children (Umariyyatayn), or siblings/grandparents involve detailed rules. This tool flags those cases clearly instead of guessing.',
      alt: 'Special notice panel flags Radd, Umariyyatayn, or out-of-scope relatives for scholarly review.',
      focus: ['shares', 'tree'],
      verifyKeys: ['umariyyatayn-scope'],
      sceneState: { focus: 'scholar' },
      dynamicNote: (i) => {
        const res = calculateMirath(mirathInputFromInteraction(i));
        return res.notice
          ? res.notice
          : 'Try Husband = on + 1 Daughter (only) to see a Radd case flagged "This case needs a scholar."';
      },
    },
  ],
  interaction: [
    { kind: 'number', id: 'estate', label: 'Net estate', min: 1000, max: 10000000, default: 120000, unit: '$' },
    { kind: 'slider', id: 'wasiyyah', label: 'Will (≤1/3)', min: 0, max: 33, step: 1, default: 0, unit: '%' },
    { kind: 'checkbox', id: 'husband', label: 'Husband', default: false },
    { kind: 'checkbox', id: 'wife', label: 'Wife', default: true },
    { kind: 'checkbox', id: 'mother', label: 'Mother', default: false },
    { kind: 'checkbox', id: 'father', label: 'Father', default: false },
    { kind: 'slider', id: 'sons', label: 'Sons', min: 0, max: 4, step: 1, default: 1 },
    { kind: 'slider', id: 'daughters', label: 'Daughters', min: 0, max: 4, step: 1, default: 1 },
    { kind: 'checkbox', id: 'outOfScope', label: 'Siblings / grandparents / disputed', default: false },
  ],
  schoolsDiffer: [
    {
      topic: "Proportional reduction ('Awl) and return of surplus (Radd)",
      positions: [
        {
          school: 'Sunni majority',
          view: "Apply {{awl}} proportionally when shares exceed 1; apply {{radd}} to non-spouse fixed heirs (Hanbali/Hanafi) or all fixed heirs excluding spouse when no residuary exists.",
        },
        {
          school: 'Ibn Abbas (historical report) & Ja\'fari school',
          view: 'Ja\'fari jurisprudence rejects {{awl}}, reducing specific heirs\' shares (like daughters or sisters) rather than scaling spouses/parents proportionally.',
        },
      ],
    },
    {
      topic: 'Gender share ratio (2:1 among children of same degree)',
      positions: [
        {
          school: 'Classical rationale',
          view: 'Links male double shares to men\'s enforceable legal duty of {{nafaqah}} (supporting wife and family), while women keep their shares entirely for themselves.',
        },
        {
          school: 'Modern debates',
          view: 'Contemporary scholars and legal reformers debate how household roles today affect equity, with some states preserving fixed shares and others exploring equalizing gifts during life.',
        },
      ],
    },
  ],
  classicalVsModern:
    'In most Muslim-majority countries—even those with secular commercial and criminal codes—personal status courts still apply codified versions of Quranic inheritance shares. Unlike Western probate where a will can disinherit children entirely, two-thirds or more of a net estate remains locked into family shares.',
  sources: [
    { title: 'Al-Sirajiyyah', author: 'Al-Sajawandi', type: 'classical', note: 'Standard Hanafi manual on fara\'id' },
    { title: 'Bidayat al-Mujtahid', author: 'Ibn Rushd', type: 'classical', note: 'Comparative inheritance rules across schools' },
  ],
  verify: [
    { key: 'wasiyyah-consent', claim: 'School nuances on whether heir consent to a >1/3 bequest must occur after death.' },
    { key: 'umariyyatayn-scope', claim: 'Two Umariyyatayn cases (spouse + mother + father with no children) where mother receives 1/3 of remainder.' },
    { key: 'awl-ibn-abbas', claim: 'Historical reports attributing rejection of awl to Companion Ibn Abbas.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'What is the maximum share of a net estate a Muslim may normally leave by will (wasiyyah) to non-heirs without heirs\' consent?',
      options: [
        { id: 'a', text: 'Up to one-third (1/3)' },
        { id: 'b', text: '100% to any charity or pet' },
        { id: 'c', text: '0%—wills are prohibited' },
      ],
      correctId: 'a',
      explanation: 'Testamentary bequests (wasiyyah) are capped at 1/3 of the net estate after debts so fixed family shares remain protected.',
    },
    {
      id: 'q2',
      prompt: 'When fixed shares total more than 100% (e.g., husband + 2 daughters + both parents), what mechanism do majority Sunni jurists use?',
      options: [
        { id: 'a', text: "'Awl — scaling all fixed shares down proportionally" },
        { id: 'b', text: 'Borrowing money from a bank' },
        { id: 'c', text: 'Giving everything to the youngest child' },
      ],
      correctId: 'a',
      explanation: '\'Awl raises the common denominator so every fixed-share heir receives a proportionally scaled fraction summing to 100%.',
    },
    {
      id: 'q3',
      prompt: 'What happens if only a wife and one son survive (no will or debts)?',
      options: [
        { id: 'a', text: 'Wife receives 1/8 and the son receives 7/8 as residuary' },
        { id: 'b', text: 'Wife receives 1/2 and the son receives 1/2' },
        { id: 'c', text: 'The state confiscates the estate' },
      ],
      correctId: 'a',
      explanation: 'With descendants present, a wife receives a 1/8 fixed share and the surviving son takes the remaining 7/8.',
    },
  ],
  related: ['m3-1-zakat', 'm6-1-seven-domain-board'],
};
