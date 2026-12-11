import type { Lesson } from '../types/types';

export const m0_1_lesson: Lesson = {
  id: 'm0-1-what-is-sharia',
  module: 0,
  title: 'What is Sharia?',
  oneLine:
    'Sharia is a broad moral and legal tradition ("path to water"), not a single book of state statutes; jurists derive specific rulings (fiqh) from shared roots.',
  metaphor:
    'A living tree beside a watering pool: revelation forms the roots, legal methodology forms the trunk, and the five major legal schools branch outward as distinct limbs.',
  sceneAlt:
    'An isometric watering pool feeding a large tree whose roots are Quran and Sunnah, whose trunk is legal methodology, and whose five branches represent the Hanafi, Maliki, Shafi\'i, Hanbali, and Ja\'fari schools.',
  actors: [
    { id: 'pool', label: 'Path to water', kind: 'fund' },
    { id: 'roots', label: 'Quran & Sunnah', kind: 'tree' },
    { id: 'trunk', label: 'Methodology (Usul)', kind: 'tree' },
    { id: 'branches', label: 'Five schools (Fiqh)', kind: 'tree' },
    { id: 'code', label: 'State codifications', kind: 'ledger' },
  ],
  steps: [
    {
      id: 's1',
      title: 'A path to water, not a statute book',
      explain:
        'In Arabic, {{sharia}} literally means "the path to a watering place." Historically it refers to an overarching moral and legal framework rather than one codified book.',
      alt: 'Watering pool at the base of the tree symbolizing Sharia as a life-sustaining path.',
      focus: ['pool'],
      ruleCard: {
        arabic: 'شريعة',
        transliteration: "Shari'a",
        gloss: 'The path to water; broad moral-legal framework',
        ruling: 'Encompasses worship, ethics, family, contracts, and public duties.',
        status: 'neutral',
      },
      sceneState: { stage: 'pool' },
    },
    {
      id: 's2',
      title: 'Two foundational roots',
      explain:
        'Classical jurisprudence rests on two primary roots: the {{quran}} (foundational scripture) and the {{sunnah}} (recorded teachings and practice of the Prophet Muhammad).',
      alt: 'Two glowing root systems draw water from the pool into the base of the tree.',
      focus: ['roots'],
      sceneState: { stage: 'roots' },
    },
    {
      id: 's3',
      title: 'Methodology turns roots into rulings',
      explain:
        'Just as a trunk channels water upward, {{usul-al-fiqh}} (principles of jurisprudence) provides rules of language, consensus, and analogy to interpret the texts.',
      alt: 'The tree trunk illuminates between the roots and canopy.',
      focus: ['trunk'],
      sceneState: { stage: 'trunk' },
    },
    {
      id: 's4',
      title: 'Fiqh is human interpretation',
      explain:
        'Scholars distinguish revealed principles from {{fiqh}}—jurists\' human understanding and derived rulings. Because jurists worked across different eras and regions, rulings adapted to context.',
      alt: 'Leaves and twigs sprout across the canopy while the trunk remains steady.',
      focus: ['branches'],
      ruleCard: {
        arabic: 'فقه',
        transliteration: 'Fiqh',
        gloss: 'Human understanding and derived legal rulings',
        ruling: 'Distinguished from revelation; open to scholarly disagreement and historical change.',
        status: 'neutral',
      },
      sceneState: { stage: 'fiqh' },
    },
    {
      id: 's5',
      title: 'Five major legal schools',
      explain:
        'Over the 8th and 9th centuries, jurists coalesced into major traditions ({{madhhab}}): four Sunni schools (Hanafi, Maliki, Shafi\'i, Hanbali) and the Shia Ja\'fari school.',
      alt: 'Five distinct limbs extend from the trunk: Hanafi, Maliki, Shafi\'i, Hanbali, and Ja\'fari.',
      focus: ['branches'],
      verifyKeys: ['school-dates'],
      sceneState: { stage: 'schools' },
      dynamicNote: (i) => {
        const b = String(i.branch ?? 'all');
        const notes: Record<string, string> = {
          all: 'Select any school branch above to inspect its founder and regional reach.',
          hanafi: 'Hanafi (Abu Hanifa, d. ~767 CE): emphasizes analogy and juristic preference (istihsan); historically prominent in Ottoman lands and South Asia.',
          maliki: 'Maliki (Malik ibn Anas, d. ~795 CE): weights Medina community practice and public interest (maslahah); prominent in North and West Africa.',
          shafii: 'Shafi\'i (al-Shafi\'i, d. ~820 CE): systematized legal theory in al-Risala; prominent in Egypt, East Africa, and Southeast Asia.',
          hanbali: 'Hanbali (Ahmad ibn Hanbal, d. ~855 CE): places strong weight on textual reports and hadith; influential in the Arabian Peninsula.',
          jafari: 'Ja\'fari (Ja\'far al-Sadiq, d. ~765 CE): principal Shia school, giving distinct weight to reason (\'aql) and teachings of the Imams.',
        };
        return notes[b] ?? notes.all;
      },
    },
    {
      id: 's6',
      title: 'A decentralized juristic tradition',
      explain:
        'Historically, independent jurists—not kings or parliaments—articulated {{fiqh}}. Legal historians compare its decentralized pluralism more to a common-law scholarly guild than a single state code.',
      alt: 'All five limbs flourish side-by-side without a central crown or single code.',
      focus: ['branches', 'trunk'],
      sceneState: { stage: 'decentralized' },
    },
    {
      id: 's7',
      title: 'News headlines vs. historical scholarship',
      explain:
        'Modern news often equates "Sharia law" with harsh criminal codes. Legal historians note that historically it acted as a check on rulers, and modern states only partially codify select parts (like the 1877 {{majalla}}).',
      alt: 'Toggle between the classical organic tree and partial modern state codification ledgers.',
      focus: ['code'],
      verifyKeys: ['majalla-articles'],
      sceneState: { stage: 'codification' },
      dynamicNote: (i) =>
        i.mode === 'codified'
          ? 'Modern state codes mode: Shows partial codifications—such as the 1877 Ottoman Majalla (Hanafi civil law), Fatawa Alamgiri, AAOIFI finance standards, and national family codes.'
          : 'Classical tradition mode: No single state-enforced code exists; multiple schools operate side by side.',
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'branch',
      label: 'Inspect school limb',
      options: [
        { value: 'all', label: 'All five schools' },
        { value: 'hanafi', label: 'Hanafi' },
        { value: 'maliki', label: 'Maliki' },
        { value: 'shafii', label: "Shafi'i" },
        { value: 'hanbali', label: 'Hanbali' },
        { value: 'jafari', label: "Ja'fari" },
      ],
      default: 'all',
    },
    {
      kind: 'toggle',
      id: 'mode',
      label: 'Perspective',
      options: [
        { value: 'classical', label: 'Classical tradition' },
        { value: 'codified', label: 'Modern state codes' },
      ],
      default: 'classical',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'How schools treat juristic disagreement (ikhtilaf)',
      positions: [
        {
          school: 'Sunni schools (Hanafi, Maliki, Shafi\'i, Hanbali)',
          view: 'Mutually recognize one another as valid interpretive methods; historically, major cities appointed judges from multiple schools.',
        },
        {
          school: "Ja'fari school",
          view: 'Shares Quran and core principles but relies on distinct hadith collections, the Imams\' teachings, and continuous {{ijtihad}} by senior jurists.',
        },
      ],
    },
  ],
  classicalVsModern:
    'In classical Islamic history, independent scholars (ulama) held authority to derive fiqh while rulers enforced administration. In the 19th–21st centuries, nation-states absorbed lawmaking into parliaments and ministries—creating partial statutory codes such as the Ottoman Majalla (1877) or modern family and Islamic finance codes.',
  sources: [
    { title: 'Sharī\'a: Theory, Practice, Transformations', author: 'Wael Hallaq', type: 'modern', note: 'Historical structure of Islamic jurisprudence' },
    { title: 'The Fall and Rise of the Islamic State', author: 'Noah Feldman', type: 'modern', note: 'Classical constitutional balance between scholars and rulers' },
    { title: 'Al-Risala', author: 'Imam al-Shafi\'i', type: 'classical', note: 'Foundational treatise on legal theory' },
  ],
  verify: [
    { key: 'school-dates', claim: 'Traditional death dates of school eponyms (Abu Hanifa ~767, Malik ~795, al-Shafi\'i ~820, Ibn Hanbal ~855, Ja\'far al-Sadiq ~765 CE).' },
    { key: 'majalla-articles', claim: 'Exact article count of the 1877 Ottoman Majalla (commonly cited as 1,851 articles) and scope of recent Saudi codification reforms.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'What is the literal meaning of the Arabic word Sharia?',
      options: [
        { id: 'a', text: 'A royal decree' },
        { id: 'b', text: 'The path to a watering place' },
        { id: 'c', text: 'A criminal statute book' },
      ],
      correctId: 'b',
      explanation: 'Sharia literally means the path to water—a broad moral and legal way rather than a single code book.',
    },
    {
      id: 'q2',
      prompt: 'How does fiqh differ from Sharia in classical scholarship?',
      options: [
        { id: 'a', text: 'Fiqh is human juristic interpretation derived from sources' },
        { id: 'b', text: 'Fiqh applies only to commercial taxes' },
        { id: 'c', text: 'There is no difference between the two terms' },
      ],
      correctId: 'a',
      explanation: 'Fiqh refers to scholars\' derived rulings, which is why multiple schools (madhhabs) can legitimately differ.',
    },
    {
      id: 'q3',
      prompt: 'Is there one universal codified Sharia book governing all Muslim-majority countries?',
      options: [
        { id: 'a', text: 'Yes, adopted in the 8th century' },
        { id: 'b', text: 'No—classical law was uncodified, and modern states write separate partial codes' },
        { id: 'c', text: 'Yes, the Majalla governs all countries today' },
      ],
      correctId: 'b',
      explanation: 'No universal Sharia code exists; the Majalla was an 1877 Ottoman Hanafi civil code, and modern countries legislate differently.',
    },
  ],
  related: ['m0-2-usul-al-fiqh', 'm6-1-seven-domain-board'],
};
