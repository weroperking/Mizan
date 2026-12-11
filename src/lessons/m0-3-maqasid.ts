import type { Lesson } from '../types/types';

export const m0_3_lesson: Lesson = {
  id: 'm0-3-maqasid',
  module: 0,
  title: 'Maqasid al-Shariah: Five Essentials',
  oneLine:
    'Classical jurists such as al-Ghazali and al-Shatibi argued that legal rulings exist to protect five universal human essentials across three priority tiers.',
  metaphor:
    'Five concentric protective rings shielding a household: Faith/Conscience (Din), Life (Nafs), Intellect (Aql), Family/Lineage (Nasl), and Wealth (Mal).',
  sceneAlt:
    'Five concentric isometric protective rings surrounding a household hearth, representing Din, Nafs, Aql, Nasl, and Mal across necessities, needs, and refinements.',
  actors: [
    { id: 'household', label: 'Protected community', kind: 'building' },
    { id: 'ring-din', label: 'Faith / Conscience (Din)', kind: 'shield' },
    { id: 'ring-nafs', label: 'Life (Nafs)', kind: 'shield' },
    { id: 'ring-aql', label: 'Intellect (Aql)', kind: 'shield' },
    { id: 'ring-nasl', label: 'Family / Lineage (Nasl)', kind: 'shield' },
    { id: 'ring-mal', label: 'Wealth / Property (Mal)', kind: 'shield' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Why look at objectives, not just rules?',
      explain:
        'Al-Ghazali and later al-Shatibi organized {{maqasid}}—the higher objectives behind legal rules—showing that law exists to secure human well-being and prevent harm.',
      alt: 'Concentric protective rings surround the central community household.',
      focus: ['household'],
      ruleCard: {
        arabic: 'مقاصد الشريعة',
        transliteration: "Maqasid al-Shari'a",
        gloss: 'Higher objectives of the law',
        ruling: 'Every legitimate legal ruling seeks to uphold human benefit and ward off harm.',
        status: 'neutral',
      },
      sceneState: { ring: 'all' },
    },
    {
      id: 's2',
      title: 'Protecting Faith (Din) and Life (Nafs)',
      explain:
        'The innermost rings guard conscience and worship (Din) alongside human life and bodily safety (Nafs)—which is why necessity ({{daruriyyat}}) overrides minor rules to save a life.',
      alt: 'The inner rings for Faith and Life illuminate brightly.',
      focus: ['ring-din', 'ring-nafs'],
      sceneState: { ring: 'nafs' },
    },
    {
      id: 's3',
      title: 'Protecting Intellect (Aql)',
      explain:
        'The third ring shields human reason and mental clarity (Aql), explaining rules against intoxicants alongside support for education, literacy, and sound evidence.',
      alt: 'The Intellect ring glows.',
      focus: ['ring-aql'],
      sceneState: { ring: 'aql' },
    },
    {
      id: 's4',
      title: 'Protecting Family (Nasl) and Wealth (Mal)',
      explain:
        'The outer essentials guard family lineage (Nasl)—through clear marriage contracts—and property rights (Mal)—through contract fairness, {{zakat}}, and bans on theft or {{riba}}.',
      alt: 'The Family and Wealth rings highlight around the household.',
      focus: ['ring-nasl', 'ring-mal'],
      ruleCard: {
        arabic: 'ضروريات',
        transliteration: 'Daruriyyat',
        gloss: 'Five indispensable necessities',
        ruling: 'Policies that destroy any of the five necessities conflict with legal purpose.',
        status: 'obligatory',
      },
      sceneState: { ring: 'mal' },
    },
    {
      id: 's5',
      title: 'Three priority levels & legal maxims',
      explain:
        'Jurists rank protections into necessities ({{daruriyyat}}), needs ({{hajiyyat}}—removing hardship), and refinements ({{tahsiniyyat}}). Modern scholars like Ibn Ashur added justice and freedom.',
      alt: 'Ring elevation shifts according to the selected priority tier.',
      focus: ['household', 'ring-mal'],
      verifyKeys: ['modern-maqasid'],
      sceneState: { ring: 'all' },
      dynamicNote: (i) => {
        const tier = String(i.tier ?? 'daruriyyat');
        const map: Record<string, string> = {
          daruriyyat: 'Necessities (Daruriyyat): survival-level rules—banning murder, protecting basic property, preserving life.',
          hajiyyat: 'Needs (Hajiyyat): rules removing hardship—such as forward sales (salam) or travel concessions.',
          tahsiniyyat: 'Refinements (Tahsiniyyat): ethical polish—courtesy in commerce, clean markets, avoiding wasteful display.',
        };
        const placements = (i.assign ?? {}) as Record<string, string>;
        const feedback = Object.entries(placements).map(([card, target]) => {
          const expected: Record<string, string> = {
            'ban-riba': 'mal',
            'nikah-contract': 'nasl',
            'ban-intoxicants': 'aql',
            'emergency-food': 'nafs',
          };
          const ok = expected[card] === target;
          return ok
            ? `${card}: matches ${target.toUpperCase()}!`
            : `${card}: placed on ${target.toUpperCase()} (traditionally linked primarily to ${expected[card]?.toUpperCase()}).`;
        });
        return `${map[tier]}${feedback.length ? ' ' + feedback.join(' ') : ' Drag a law card onto a ring to test its fit.'}`;
      },
    },
  ],
  interaction: [
    {
      kind: 'toggle',
      id: 'tier',
      label: 'Priority level',
      options: [
        { value: 'daruriyyat', label: 'Necessities' },
        { value: 'hajiyyat', label: 'Needs' },
        { value: 'tahsiniyyat', label: 'Refinements' },
      ],
      default: 'daruriyyat',
    },
    {
      kind: 'drag',
      id: 'assign',
      label: 'Match law card to ring',
      items: [
        { id: 'ban-riba', label: 'Ban on riba' },
        { id: 'nikah-contract', label: 'Marriage & lineage record' },
        { id: 'ban-intoxicants', label: 'Protect clear judgment' },
        { id: 'emergency-food', label: 'Eat forbidden food to survive' },
      ],
      targets: [
        { id: 'nafs', label: 'Life (Nafs)' },
        { id: 'aql', label: 'Intellect (Aql)' },
        { id: 'nasl', label: 'Family (Nasl)' },
        { id: 'mal', label: 'Wealth (Mal)' },
      ],
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Expanding Maqasid beyond the five classical essentials',
      positions: [
        {
          school: 'Classical consensus (al-Ghazali / al-Shatibi)',
          view: 'Focused on five core protections (faith, life, intellect, lineage, wealth) ranked as {{daruriyyat}}, {{hajiyyat}}, and {{tahsiniyyat}}.',
        },
        {
          school: 'Modern Maqasid thinkers (e.g. Ibn Ashur)',
          view: 'Propose explicit higher objectives such as social justice, human dignity, and freedom alongside the classic five.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classically, Maqasid served as an overarching interpretive compass alongside legal maxims (al-qawa\'id al-fiqhiyyah) such as "harm is removed" and "hardship brings facility." In modern Islamic finance and bioethics, scholars frequently cite Maqasid to evaluate unprecedented instruments.',
  sources: [
    { title: 'Al-Mustasfa', author: 'Abu Hamid al-Ghazali', type: 'classical', note: 'Early formulation of the five essentials' },
    { title: 'Al-Muwafaqat', author: 'Abu Ishaq al-Shatibi', type: 'classical', note: 'Systematic framework of Maqasid al-Shariah' },
    { title: 'Treatise on Maqasid al-Shariah', author: 'Muhammad al-Tahir ibn Ashur', type: 'modern', note: '20th-century expansion' },
  ],
  verify: [
    { key: 'modern-maqasid', claim: 'Specific categorization of justice/freedom in Ibn Ashur and modern Maqasid scholarship.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'Which two classical scholars are most closely associated with formalizing the five Maqasid?',
      options: [
        { id: 'a', text: 'Al-Ghazali and al-Shatibi' },
        { id: 'b', text: 'Al-Maqrizi and Disraeli' },
        { id: 'c', text: 'Ibn Battuta and Adam Smith' },
      ],
      correctId: 'a',
      explanation: 'Al-Ghazali (al-Mustasfa) and al-Shatibi (al-Muwafaqat) articulated the five essentials and three priority levels.',
    },
    {
      id: 'q2',
      prompt: 'Which of these is NOT one of the five classical essentials?',
      options: [
        { id: 'a', text: 'Wealth (Mal)' },
        { id: 'b', text: 'Intellect (Aql)' },
        { id: 'c', text: 'Industrial monopoly' },
      ],
      correctId: 'c',
      explanation: 'The five classical essentials are faith (din), life (nafs), intellect (aql), family/lineage (nasl), and wealth (mal).',
    },
    {
      id: 'q3',
      prompt: 'Under the legal maxim "hardship brings facility," which tier allows relaxing a minor rule to save a human life?',
      options: [
        { id: 'a', text: 'Refinements (tahsiniyyat)' },
        { id: 'b', text: 'Necessities (daruriyyat)' },
        { id: 'c', text: 'Optional etiquette' },
      ],
      correctId: 'b',
      explanation: 'Preserving life sits at the necessity (daruriyyat) level, overriding lesser restrictions during genuine emergencies.',
    },
  ],
  related: ['m0-2-usul-al-fiqh', 'm1-1-riba'],
};
