import type { Lesson } from '../types/types';

export const m0_2_lesson: Lesson = {
  id: 'm0-2-usul-al-fiqh',
  module: 0,
  title: 'Usul al-Fiqh: How Jurists Reason',
  oneLine:
    'When a new question arises, jurists pass it through a layered filter of foundational texts, consensus, analogy, and school-specific reasoning tools.',
  metaphor:
    'A four-stage vertical sieve tower (Quran → Sunnah → Ijma → Qiyas) with school-specific side channels that refine how an unprecedented question is approached.',
  sceneAlt:
    'An isometric four-tier filter tower labeled Quran, Sunnah, Ijma, and Qiyas, with a legal question token moving down through each sieve and school-specific secondary tools beside it.',
  actors: [
    { id: 'question', label: 'Legal question', kind: 'document' },
    { id: 'sieve-quran', label: '1. Quran', kind: 'gate' },
    { id: 'sieve-sunnah', label: '2. Sunnah', kind: 'gate' },
    { id: 'sieve-ijma', label: '3. Ijma', kind: 'gate' },
    { id: 'sieve-qiyas', label: '4. Qiyas', kind: 'gate' },
    { id: 'tools', label: 'Secondary tools', kind: 'scale' },
  ],
  steps: [
    {
      id: 's1',
      title: 'A new question enters the sieve',
      explain:
        'Society keeps inventing new contracts and tools. Jurists use {{usul-al-fiqh}}—a structured method of legal reasoning—to examine unprecedented questions consistently.',
      alt: 'A legal question card enters the top funnel of the four-tier sieve tower.',
      focus: ['question'],
      ruleCard: {
        arabic: 'أصول الفقه',
        transliteration: 'Usul al-Fiqh',
        gloss: 'Roots and methodology of jurisprudence',
        ruling: 'Provides disciplined rules for moving from texts to legal opinions.',
        status: 'neutral',
      },
      sceneState: { tier: 0 },
    },
    {
      id: 's2',
      title: 'Stage 1: Check the Quran',
      explain:
        'First, the jurist asks whether the {{quran}} states an explicit command, prohibition, or broad principle—such as honoring contracts or avoiding {{riba}}.',
      alt: 'Question rests at the first Quran tier of the tower.',
      focus: ['sieve-quran'],
      sceneState: { tier: 1 },
    },
    {
      id: 's3',
      title: 'Stage 2: Check the Sunnah',
      explain:
        'Next, the jurist examines the {{sunnah}}—recorded rulings and practices of the Prophet Muhammad—to see how broad scriptural principles were applied in concrete cases.',
      alt: 'Question descends to the second Sunnah tier.',
      focus: ['sieve-sunnah'],
      sceneState: { tier: 2 },
    },
    {
      id: 's4',
      title: 'Stage 3: Check scholarly consensus (Ijma)',
      explain:
        'If texts do not settle the exact case, jurists check {{ijma}}—issues on which recognized scholars reached historical consensus, treating settled agreement as binding.',
      alt: 'Question passes through the third Ijma tier.',
      focus: ['sieve-ijma'],
      sceneState: { tier: 3 },
    },
    {
      id: 's5',
      title: 'Stage 4: Analogical reasoning (Qiyas)',
      explain:
        'For genuinely new cases, jurists apply {{qiyas}}: identifying the effective legal cause (\'illah) of an established rule and extending it by analogy.',
      alt: 'Question enters the fourth Qiyas tier for analogical mapping.',
      focus: ['sieve-qiyas'],
      ruleCard: {
        arabic: 'قياس',
        transliteration: 'Qiyas',
        gloss: 'Analogical reasoning via shared legal cause',
        ruling: 'Accepted by major Sunni schools; Ja\'fari methodology places greater emphasis on reason (\'aql).',
        status: 'disputed',
      },
      sceneState: { tier: 4 },
    },
    {
      id: 's6',
      title: 'Secondary tools where schools weigh differently',
      explain:
        'When analogy alone feels rigid or silent, schools draw on tools like {{istihsan}} (equity), {{maslahah-mursalah}} (public interest), {{urf}} (custom), or blocking harm ({{sadd-al-dharai}}).',
      alt: 'Question reaches the school-specific secondary tools beside the base of the tower.',
      focus: ['tools'],
      verifyKeys: ['school-tools'],
      sceneState: { tier: 5 },
      dynamicNote: (i) => {
        const q = String(i.question ?? 'wallet');
        const school = String(i.school ?? 'hanafi');
        const qMap: Record<string, string> = {
          wallet: 'Question: "How would a jurist evaluate a digital wallet?" — Often analogized (qiyas) to currency custody/wakala plus custom (\'urf).',
          company: 'Question: "Can a corporation hold separate legal personhood?" — Classically partnerships were personal; modern jurists analogize limited liability to waqf or bayt al-mal via maslahah.',
          mortgage: 'Question: "How is a lease-to-own home product checked?" — Tested against riba/gharar principles, ownership transfer timing, and blocking disguised loans.',
        };
        const sMap: Record<string, string> = {
          hanafi: 'Hanafi lens highlights istihsan (equitable preference) and \'urf (commercial custom).',
          maliki: 'Maliki lens weights maslahah mursalah (public interest), sadd al-dhara\'i\', and \'amal ahl al-Madina.',
          shafii: 'Shafi\'i lens relies strictly on disciplined qiyas and explicit textual chains from al-Risala.',
          hanbali: 'Hanbali lens emphasizes hadith texts alongside broad contractual freedom and maslahah.',
        };
        return `${qMap[q] ?? qMap.wallet} ${sMap[school] ?? sMap.hanafi}`;
      },
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'question',
      label: 'Test question',
      options: [
        { value: 'wallet', label: 'Is a digital wallet money?' },
        { value: 'company', label: 'Can a company be a legal person?' },
        { value: 'mortgage', label: 'How is lease-to-own housing checked?' },
      ],
      default: 'wallet',
    },
    {
      kind: 'toggle',
      id: 'school',
      label: 'School lens',
      options: [
        { value: 'hanafi', label: 'Hanafi' },
        { value: 'maliki', label: 'Maliki' },
        { value: 'shafii', label: "Shafi'i" },
        { value: 'hanbali', label: 'Hanbali' },
      ],
      default: 'hanafi',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Secondary reasoning tools beyond the four core sources',
      positions: [
        {
          school: 'Hanafi',
          view: 'Uses {{istihsan}} (preferring a fairer ruling over rigid analogy) and gives strong weight to established commercial {{urf}}.',
        },
        {
          school: 'Maliki',
          view: 'Emphasizes {{maslahah-mursalah}}, {{sadd-al-dharai}} (blocking means to harm), and {{amal-ahl-al-madina}}.',
        },
        {
          school: "Shafi'i",
          view: 'Rejects istihsan as overly subjective; favors strict {{qiyas}} and {{istishab}} (presumption of continuity).',
        },
        {
          school: 'Hanbali',
          view: 'Prioritizes textual reports even over weak analogy, while allowing wide contractual freedom when no text forbids it.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classical jurists worked through this four-stage sieve independently and published fatwas or legal manuals. Today, collective councils such as the OIC International Islamic Fiqh Academy and AAOIFI bring jurists and economists together to apply these same stages to modern finance and technology.',
  sources: [
    { title: 'Al-Risala', author: 'Imam al-Shafi\'i', type: 'classical', note: 'Systematized the four-source hierarchy' },
    { title: 'Principles of Islamic Jurisprudence', author: 'Mohammad Hashim Kamali', type: 'modern', note: 'Survey of Usul al-Fiqh and secondary tools' },
  ],
  verify: [
    { key: 'school-tools', claim: 'Nuances in how individual jurists within each school define and limit istihsan or maslahah mursalah.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'In standard Sunni Usul al-Fiqh, what is the primary order of the four main sources?',
      options: [
        { id: 'a', text: 'Qiyas → Ijma → Sunnah → Quran' },
        { id: 'b', text: 'Quran → Sunnah → Ijma → Qiyas' },
        { id: 'c', text: 'Custom → State statute → Quran → Qiyas' },
      ],
      correctId: 'b',
      explanation: 'Jurists check the Quran first, then the Sunnah, then scholarly consensus (Ijma), and then analogical reasoning (Qiyas).',
    },
    {
      id: 'q2',
      prompt: 'Which tool is especially associated with the Hanafi school for choosing an equitable outcome over rigid analogy?',
      options: [
        { id: 'a', text: 'Istihsan' },
        { id: 'b', text: 'Sakk' },
        { id: 'c', text: 'Hawala' },
      ],
      correctId: 'a',
      explanation: 'Istihsan (juristic preference) allows a jurist to depart from a strict analogy when equity or stronger evidence requires it.',
    },
    {
      id: 'q3',
      prompt: 'What does maslahah mursalah mean?',
      options: [
        { id: 'a', text: 'A fixed penalty in criminal law' },
        { id: 'b', text: 'Public interest not directly addressed by a specific text' },
        { id: 'c', text: 'A type of agricultural lease' },
      ],
      correctId: 'b',
      explanation: 'Maslahah mursalah refers to unrestricted public benefit—emphasized particularly in Maliki jurisprudence for new issues.',
    },
  ],
  related: ['m0-1-what-is-sharia', 'm0-3-maqasid'],
};
