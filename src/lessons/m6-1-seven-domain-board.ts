import type { Lesson } from '../types/types';

export const m6_1_lesson: Lesson = {
  id: 'm6-1-seven-domain-board',
  module: 6,
  title: 'Seven-Domain State Comparison Board',
  oneLine:
    'Comparing classical Sharia jurisprudence with modern civil and common law across seven state domains reveals distinct approaches to sovereignty, proof, restitution, contracts, and family property—with no universal Sharia constitution.',
  metaphor:
    'A seven-room architectural blueprint of a state where each room holds a two-sided flip wall—Classical Sharia jurisprudence on one face, Modern Civil/Common Law on the other.',
  sceneAlt:
    'An architectural seven-room blueprint covering constitution, methodology, commercial, criminal, family, international, and finance domains with a comparative flip wall and case simulator.',
  actors: [
    { id: 'rooms', label: 'Seven state domain rooms', kind: 'building' },
    { id: 'wall', label: 'Two-sided comparative wall', kind: 'shield' },
    { id: 'codification', label: 'Historical codifications note', kind: 'document' },
    { id: 'simulator', label: 'Case simulator desk', kind: 'scale' },
  ],
  steps: [
    {
      id: 's1',
      title: 'No single universal Sharia constitution exists',
      explain:
        'Historically, {{sharia}} was not one state constitution written by a parliament. Independent jurists derived {{fiqh}} across schools, while partial codifications appeared later—like the 1877 Ottoman {{majalla}}, 17th-century Fatawa Alamgiri, {{aaoifi}}, and modern national codes.',
      alt: 'Overview of all seven architectural rooms with partial codification scrolls.',
      focus: ['rooms', 'codification'],
      ruleCard: {
        arabic: 'السياسة الشرعية',
        transliteration: 'Siyasah Shar\'iyyah',
        gloss: 'Governance policy within legal boundaries',
        ruling: 'Classical theory balanced fixed textual limits with administrative policy; no single universal Sharia code exists.',
        status: 'neutral',
      },
      verifyKeys: ['no-universal-code', 'majalla-articles'],
      sceneState: { step: 1 },
    },
    {
      id: 's2',
      title: 'Room 1 & 2: Sovereignty and legal methodology',
      explain:
        'In classical theory (e.g., al-Mawardi), ruler legitimacy rested on {{bayah}} and upholding law derived by jurists via {{usul-al-fiqh}} and {{maqasid}}. Modern states center popular or constitutional sovereignty in elected legislatures and supreme courts.',
      alt: 'Constitution and Methodology rooms flip between classical bayah/ijma and modern statutes/precedent.',
      focus: ['rooms', 'wall'],
      sceneState: { step: 2 },
      dynamicNote: (i) => {
        const d = String(i.domain ?? 'constitution');
        const side = String(i.side ?? 'both');
        const table: Record<string, { sharia: string; modern: string }> = {
          constitution: {
            sharia: 'Classical Sharia: ruler bound by law scholars derive; bay\'ah conditional; siyasah shar\'iyyah for administrative decrees.',
            modern: 'Modern state: written constitution, elected parliament/congress, judicial review by supreme/constitutional courts.',
          },
          methodology: {
            sharia: 'Classical Sharia: Quran, Sunnah, Ijma, Qiyas, plus Qawa\'id maxims ("hardship brings facility", "certainty not removed by doubt").',
            modern: 'Modern state: statutory interpretation, legislative amendment, and stare decisis precedent (common law) or civil codes.',
          },
          commercial: {
            sharia: 'Commercial: contracts cleared of riba, gharar, maysir; partnerships (mudarabah/musharakah), salam, istisna\', and waqf.',
            modern: 'Commercial: statutory freedom of contract, corporate legal personality, limited liability, and interest-bearing credit.',
          },
          criminal: {
            sharia: 'Criminal: Hudud (high proof barriers, suspended by shubhah doubt), Qisas/Diyya (private restitution/forgiveness), Ta\'zir (discretionary).',
            modern: 'Criminal: crimes prosecuted solely by the state under statutory codes; jury or bench trials; incarceration as primary penalty.',
          },
          family: {
            sharia: 'Family: nikah civil contract, exclusive mahr, separate spousal property, nafaqah duty, fixed inheritance shares (mirath).',
            modern: 'Family: equitable/community marital property regimes, statutory spousal support, broad testamentary will freedom.',
          },
          international: {
            sharia: 'International (Siyar, e.g., al-Shaybani): treaty sanctity, envoy immunity, non-combatant protections, dhimmi court autonomy.',
            modern: 'International: UN Charter, Geneva Conventions, bilateral treaties, and international courts of justice.',
          },
          finance: {
            sharia: 'Finance: asset-backed risk-sharing, no pure debt trading; modern Islamic banking regulated via AAOIFI/IFSB alongside central banks.',
            modern: 'Finance: fiat money, fractional-reserve banking, central-bank policy rates, sovereign bonds, and derivatives markets.',
          },
        };
        const row = table[d] ?? table.constitution;
        if (side === 'sharia') return row.sharia;
        if (side === 'modern') return row.modern;
        return `${row.sharia} | ${row.modern}`;
      },
    },
    {
      id: 's3',
      title: 'Room 3 & 7: Commerce, corporations, and finance',
      explain:
        'Classical {{fiqh}} banned {{riba}} and {{gharar}}, relying on personal partnerships and {{waqf}} endowments rather than immortal limited-liability corporations. Modern systems use fiat central banking, corporate personhood, and statutory securities.',
      alt: 'Commercial and Finance rooms contrast partnership risk-sharing with corporate limited liability.',
      focus: ['wall'],
      sceneState: { step: 3 },
    },
    {
      id: 's4',
      title: 'Room 4: Criminal categories and high proof barriers',
      explain:
        'Classical criminal doctrine separates {{hudud}} (strictly defined offenses with extraordinarily high proof bars suspended by any legal doubt, {{shubhah}}), {{qisas}}/{{diyya}} (victim-family choice of compensation, forgiveness, or equal retribution), and {{tazir}} (discretionary). Modern states vary widely—most do not apply classical hudud.',
      alt: 'Criminal room contrasts private restitution and high-bar shubhah protections against state-prosecuted statutory incarceration.',
      focus: ['rooms', 'wall'],
      verifyKeys: ['hudud-variation', 'diyya-reference'],
      sceneState: { step: 4 },
    },
    {
      id: 's5',
      title: 'Room 5: Family contracts and property separation',
      explain:
        'Classical family law treats {{nikah}} as a bilateral contract keeping spouses\' property legally separate while requiring husband-paid {{mahr}} and {{nafaqah}}, plus fixed {{mirath}} shares. Modern secular codes commonly favor community or equitable asset division and broad will freedom.',
      alt: 'Family room compares separate spousal property and fixed fractions against community property and wills.',
      focus: ['rooms'],
      sceneState: { step: 5 },
    },
    {
      id: 's6',
      title: 'Room 6: International law (Siyar) & procedural rules',
      explain:
        'Classical {{siyar}} (systematized by al-Shaybani in the 8th century) governed treaty sanctity, envoys, and non-combatant immunity; {{qadi}} courts placed proof on claimants, rejected coerced confessions, and decided both facts and law without juries.',
      alt: 'International and Procedural comparison highlights treaty rules and non-jury bench adjudication.',
      focus: ['wall'],
      sceneState: { step: 6 },
    },
    {
      id: 's7',
      title: 'Run a case across both systems',
      explain:
        'Pick a preset in the Case Simulator (contract dispute, theft case, or inheritance case) to trace how classical {{fiqh}} procedure and modern civil/common law proceed step by step.',
      alt: 'Case simulator compares classical and modern handling of concrete legal disputes.',
      focus: ['simulator'],
      sceneState: { step: 7 },
      dynamicNote: (i) => {
        const preset = String(i.casePreset ?? 'contract-dispute');
        const cases: Record<string, string> = {
          none: 'Select a case preset (Contract dispute, Theft case, or Inheritance case) to compare procedure in both systems.',
          'contract-dispute': 'Contract dispute: Classical Qadi checks free consent, clear price/subject (no gharar/riba), burden on claimant, oath on denier. Modern court checks statutory contract formation, remedies, and damages.',
          'theft-case': 'Theft case: Classical doctrine applies hadd only if strict threshold & secure-custody conditions hold with zero shubhah doubt (poverty/necessity triggers ta\'zir/restitution); modern code prosecutes as a state felony/misdemeanor under statutory proof.',
          'inheritance-case': 'Inheritance case: Classical fara\'id fixes 2/3+ of net estate by statutory fractions (wasiyyah capped at 1/3 to non-heirs). Modern civil/common law largely honors a written will (subject to family/spousal protections).',
        };
        return cases[preset] ?? cases['contract-dispute'];
      },
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'domain',
      label: 'Select state room',
      options: [
        { value: 'constitution', label: '1. Constitution & Governance' },
        { value: 'methodology', label: '2. Methodology & Maxims' },
        { value: 'commercial', label: '3. Commercial & Contracts' },
        { value: 'criminal', label: '4. Criminal & Procedure' },
        { value: 'family', label: '5. Family & Inheritance' },
        { value: 'international', label: '6. International (Siyar)' },
        { value: 'finance', label: '7. Finance & Money' },
      ],
      default: 'constitution',
    },
    {
      kind: 'toggle',
      id: 'side',
      label: 'Flip wall view',
      options: [
        { value: 'both', label: 'Side-by-side' },
        { value: 'sharia', label: 'Classical Sharia' },
        { value: 'modern', label: 'Modern Civil/Common' },
      ],
      default: 'both',
    },
    {
      kind: 'pick',
      id: 'casePreset',
      label: 'Case simulator',
      options: [
        { value: 'contract-dispute', label: 'Case: Contract dispute' },
        { value: 'theft-case', label: 'Case: Theft allegation' },
        { value: 'inheritance-case', label: 'Case: Estate division' },
      ],
      default: 'contract-dispute',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'How much authority rulers hold to enact administrative statutes (Siyasah Shar\'iyyah)',
      positions: [
        {
          school: 'Al-Mawardi & Classical Constitutionalists',
          view: 'Maintained independent jurists interpret law while rulers enforce policy only within revealed limits, accountable through {{bayah}} and {{mazalim}}.',
        },
        {
          school: 'Ibn Taymiyyah & Ibn Qayyim (Pragmatic Siyasah)',
          view: 'Granted broader policy flexibility in governance, evidence, and discretionary {{tazir}} when serving verified public interest ({{maslahah}}).',
        },
        {
          school: 'Modern Codified Nation-States',
          view: 'Centralize lawmaking in national parliaments or royal decrees, converting selected {{fiqh}} rules into uniform state statutes.',
        },
      ],
    },
  ],
  classicalVsModern:
    'The decisive structural shift between classical Sharia and modern legal systems is institutional: historically, independent scholars controlled legal doctrine outside state legislatures, whereas modern nation-states—whether secular or Islamic—monopolize statutory codification, police enforcement, and centralized prison systems.',
  sources: [
    { title: 'Al-Ahkam al-Sultaniyyah', author: 'Al-Mawardi', type: 'classical', note: 'Classical governance, caliphate duties, Qadi and Mazalim institutions' },
    { title: 'The Impossible State / Shari\'a: Theory, Practice, Transformations', author: 'Wael B. Hallaq', type: 'modern', note: 'Comparative analysis of pre-modern Sharia vs. modern nation-states' },
    { title: 'The Fall and Rise of the Islamic State', author: 'Noah Feldman', type: 'modern', note: 'Classical scholarly constitutional check on executive rulers' },
  ],
  verify: [
    { key: 'no-universal-code', claim: 'Scope and dates of partial historical codifications (Majalla 1877, Fatawa Alamgiri 17th c., AAOIFI 1991+, Saudi statutory codes 2022–2023).' },
    { key: 'majalla-articles', claim: 'Exact count of articles in the Ottoman Majalla (commonly cited as 1,851 articles).' },
    { key: 'hudud-variation', claim: 'Contemporary application vs. non-application of classical hudud penalties across Muslim-majority jurisdictions.' },
    { key: 'diyya-reference', claim: 'Classical reference benchmarks for diyya compensation (e.g., 100 camels) and differing modern statutory equivalents.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'Does a single universal codified "Sharia constitution" exist across Muslim nations?',
      options: [
        { id: 'a', text: 'No—Sharia functioned historically as an interpretive juristic tradition, with only partial or national codifications' },
        { id: 'b', text: 'Yes—one uniform parliamentary book has governed every country since 700 CE' },
        { id: 'c', text: 'Yes—AAOIFI writes all criminal codes worldwide' },
      ],
      correctId: 'a',
      explanation: 'Partial codifications (like the 1877 Majalla or modern national codes) exist, but there is no single universal code.',
    },
    {
      id: 'q2',
      prompt: 'In classical Islamic criminal jurisprudence, what is the role of Shubhah (legal doubt)?',
      options: [
        { id: 'a', text: 'Any legal or factual doubt suspends fixed hudud penalties' },
        { id: 'b', text: 'Doubt automatically doubles the prison sentence' },
        { id: 'c', text: 'Doubt transfers civil inheritance to the treasury' },
      ],
      correctId: 'a',
      explanation: 'Classical maxims instructed judges to avert hudud punishments whenever legal doubt (shubhah) existed.',
    },
    {
      id: 'q3',
      prompt: 'How did classical Sharia criminal law treat intentional homicide (Qisas/Diyya) differently from modern secular codes?',
      options: [
        { id: 'a', text: 'It treated it largely as a private right of the victim\'s family (who could choose compensation, forgiveness, or equal retribution), rather than solely a state prosecution' },
        { id: 'b', text: 'It relied exclusively on 12-member citizen juries' },
        { id: 'c', text: 'It abolished all financial compensation' },
      ],
      correctId: 'a',
      explanation: 'Qisas and Diyya placed pardon and compensation choices centrally with the victim\'s heirs.',
    },
  ],
  related: ['m0-1-what-is-sharia', 'm6-2-country-lens'],
};
