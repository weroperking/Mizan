import type { Lesson } from '../types/types';

export const m5_2_lesson: Lesson = {
  id: 'm5-2-golden-age-trade-routes',
  module: 5,
  title: 'Golden Age Trade Routes & Credit Instruments',
  oneLine:
    'Between the 8th and 13th centuries, Muslim and multi-confessional merchants linked Spain to China using written payment orders (sakk, suftaja), risk-sharing partnerships, and waqf-funded infrastructure.',
  metaphor:
    'An isometric Afro-Eurasian trade corridor from Córdoba to Guangzhou carrying paper payment instruments, mudarabah partnerships, and waqf civic institutions across interconnected hubs.',
  sceneAlt:
    'An isometric trade route map connecting Córdoba, Cairo, Baghdad, and Samarkand-Guangzhou with sakk, suftaja, and waqf institution markers.',
  actors: [
    { id: 'cordoba', label: 'Córdoba & Fez hub', kind: 'building' },
    { id: 'cairo', label: 'Cairo & Geniza hub', kind: 'ledger' },
    { id: 'baghdad', label: 'Baghdad & Basra hub', kind: 'bank' },
    { id: 'east', label: 'Samarkand & Guangzhou route', kind: 'goods' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Trading without hauling heavy gold',
      explain:
        'Hauling gold dinars and silver dirhams across deserts and seas carried bandit and shipwreck risks. Merchants relied on {{sarraf}} money-changers and written orders—reducing coin transport across hubs.',
      alt: 'Trade routes illuminate across Córdoba, Cairo, Baghdad, and Guangzhou.',
      focus: ['baghdad', 'cairo'],
      ruleCard: {
        arabic: 'صك / سفتجة',
        transliteration: 'Sakk & Suftaja',
        gloss: 'Written payment orders and bills of exchange',
        ruling: 'Permitted when exchange fees cover transport/currency service without charging interest on a loan.',
        status: 'permitted',
      },
      sceneState: { step: 1 },
    },
    {
      id: 's2',
      title: 'The Sakk (ancestor of "check")',
      explain:
        'A {{sakk}} (plural: {{sukuk}}) was a written instruction to pay a named sum upon presentation. Eleventh-century traveler Nasir Khusraw described Basra merchants settling market trades with paper instruments instead of coins.',
      alt: 'Sakk certificate highlights along the Baghdad-Basra commercial corridor.',
      focus: ['baghdad'],
      verifyKeys: ['sakk-sources'],
      sceneState: { step: 2 },
    },
    {
      id: 's3',
      title: 'The Suftaja (inter-city bill of exchange)',
      explain:
        'With a {{suftaja}}, a merchant deposited funds in one city (say Cairo) and drew equivalent value in another city (such as Baghdad or Córdoba), paying a transfer/exchange fee rather than loan interest.',
      alt: 'Suftaja payment arc links Cairo merchant vaults directly to distant trade hubs.',
      focus: ['cairo', 'cordoba'],
      verifyKeys: ['suftaja-debate'],
      sceneState: { step: 3 },
      dynamicNote: (i) => {
        const hub = String(i.hub ?? 'baghdad');
        const layer = String(i.layer ?? 'instruments');
        if (layer === 'debates') {
          return 'Influence debate: historians compare Islamic qirad/suftaja with medieval European commenda/bills of exchange—some posit direct borrowing, others parallel development.';
        }
        if (layer === 'institutions') {
          const instMap: Record<string, string> = {
            cordoba: 'Córdoba & Fez: al-Qarawiyyin (founded 859 CE) and Andalusian waqf-funded hospitals, baths, and libraries.',
            cairo: 'Cairo: Al-Azhar (founded 970 CE), Fatimid/Mamluk bimaristan hospitals, and Qadi & Mazalim courts.',
            baghdad: 'Baghdad & Basra: Bayt al-Hikma scholarly centers, Abbasid Jarida double-column treasury ledgers, and sarraf exchanges.',
            east: 'Samarkand & Silk Road: caravanserais (khans) offering travelers free lodging and protection funded by waqf.',
          };
          return instMap[hub] ?? instMap.baghdad;
        }
        const instrmMap: Record<string, string> = {
          cordoba: 'Córdoba / Maghreb hub: Mediterranean qirad/mudarabah sea ventures linked Andalusian textiles and olive oil to Egypt.',
          cairo: 'Cairo hub: Cairo Geniza letters (10th–13th c.) show Jewish and Muslim merchants using suftaja and partnerships together.',
          baghdad: 'Baghdad / Basra hub: 10th–11th century accounts document sarraf clearinghouses and sakk payment notes.',
          east: 'Samarkand / Guangzhou corridor: overland caravans and maritime dhows carried silk, porcelain, and credit notes.',
        };
        return instrmMap[hub] ?? instrmMap.baghdad;
      },
    },
    {
      id: 's4',
      title: 'Multi-confessional networks in the Cairo Geniza',
      explain:
        'Documents preserved in the Cairo Geniza show Jewish, Muslim, and Christian merchants across the Mediterranean collaborating via shared {{mudarabah}} partnerships, credit notes, and trusted merchant courts.',
      alt: 'Cairo hub highlights the Geniza merchant archive linking Mediterranean partners.',
      focus: ['cairo'],
      verifyKeys: ['geniza-records'],
      sceneState: { step: 4 },
    },
    {
      id: 's5',
      title: 'Waqf-funded universities and roads',
      explain:
        'Switch the overlay to Institutions: {{waqf}} endowments sustained roadside traveler inns (khans), bridges, hospitals, and major centers of learning like al-Qarawiyyin (859 CE) and Al-Azhar (970 CE).',
      alt: 'Institutions overlay displays waqf-supported civic buildings along trade routes.',
      focus: ['cordoba', 'cairo', 'east'],
      verifyKeys: ['waqf-dates'],
      sceneState: { step: 5 },
    },
    {
      id: 's6',
      title: 'Why long-run growth later diverged',
      explain:
        'Scholars cite multiple causes for later economic divergence (13th–17th c.): Mongol devastation in 1258, oceanic trade shifting around Africa after 1498, and rigid {{waqf}} or partnership-dissolution rules limiting permanent corporate scale.',
      alt: 'East-to-West route indicators highlight historical debates over institutional scale and trade shifts.',
      focus: ['east', 'cordoba'],
      verifyKeys: ['divergence-theories'],
      sceneState: { step: 6 },
    },
  ],
  interaction: [
    {
      kind: 'pick',
      id: 'hub',
      label: 'Select trade hub',
      options: [
        { value: 'cordoba', label: 'Córdoba & Fez' },
        { value: 'cairo', label: 'Cairo (Geniza)' },
        { value: 'baghdad', label: 'Baghdad & Basra' },
        { value: 'east', label: 'Samarkand → East' },
      ],
      default: 'baghdad',
    },
    {
      kind: 'toggle',
      id: 'layer',
      label: 'Map overlay',
      options: [
        { value: 'instruments', label: 'Credit instruments' },
        { value: 'institutions', label: 'Waqf & Institutions' },
        { value: 'debates', label: 'Influence debates' },
      ],
      default: 'instruments',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Permissibility of Suftaja when transfer fee benefits the lender',
      positions: [
        {
          school: 'Hanbali (e.g., Ibn Taymiyyah) & Some Maliki Jurists',
          view: 'Permitted {{suftaja}} when both parties gain genuine travel safety rather than disguised loan interest.',
        },
        {
          school: 'Early Strict Shafi\'i & Hanafi Caution',
          view: 'Flagged {{suftaja}} if framed as a loan giving the lender road-risk immunity ("every loan bringing benefit is riba"), preferring currency-exchange framing instead.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Golden Age networks operated across empires via personal merchant reputation, sakk/suftaja notes, and Sharia contract enforcement without modern limited-liability corporations. Economists note that while classical partnerships limited permanent capital pooling, modern Muslim-majority states eventually adopted corporate charters alongside Sharia-compliant finance.',
  sources: [
    { title: 'A Mediterranean Society (Cairo Geniza Studies)', author: 'S.D. Goitein', type: 'modern', note: 'Primary archival evidence of medieval merchant partnerships and credit' },
    { title: 'Safarnama (Book of Travels)', author: 'Nasir Khusraw', type: 'chronicle', note: '11th-century eye-witness account of Basra sakk market instruments' },
    { title: 'The Long Divergence', author: 'Timur Kuran', type: 'modern', note: 'Institutional analysis of partnerships, waqf, and corporate scale' },
  ],
  verify: [
    { key: 'sakk-sources', claim: 'Chronicle accounts of 9th–11th c. sakk/sukuk transfers between Iraq and East Asia (including Nasir Khusraw on Basra).' },
    { key: 'suftaja-debate', claim: 'Classical madhhab distinctions on suftaja as loan-with-benefit vs. exchange-transfer service.' },
    { key: 'geniza-records', claim: 'Cairo Geniza merchant partnership documents (10th–13th c.) analyzed by S.D. Goitein and Jessica Goldberg.' },
    { key: 'waqf-dates', claim: 'Founding dates and early waqf charters of al-Qarawiyyin (859 CE) and Al-Azhar (970 CE).' },
    { key: 'divergence-theories', claim: 'Scholarly debate comparing Islamic qirad/suftaja influence on European commenda/bills of exchange and reasons for post-1500 divergence.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'How did a historical Suftaja help long-distance merchants?',
      options: [
        { id: 'a', text: 'It let a merchant deposit funds in one city and draw value in another city without carrying heavy coins' },
        { id: 'b', text: 'It guaranteed 20% compound interest on gold hoards' },
        { id: 'c', text: 'It exempted goods from quality inspection' },
      ],
      correctId: 'a',
      explanation: 'Suftaja acted as an inter-city bill of exchange reducing highway robbery and bullion transport risks.',
    },
    {
      id: 'q2',
      prompt: 'Which linguistic connection links Golden Age credit notes to modern banking?',
      options: [
        { id: 'a', text: 'The Arabic word sakk (written payment order) is widely linked to the English word check/cheque' },
        { id: 'b', text: 'The word mortgage comes from mudarabah' },
        { id: 'c', text: 'The word inflation comes from waqf' },
      ],
      correctId: 'a',
      explanation: 'Arabic sakk entered medieval European commercial vocabulary as a root of "cheque/check".',
    },
    {
      id: 'q3',
      prompt: 'What institutional constraint do economists like Timur Kuran argue later slowed corporate scale in the Middle East?',
      options: [
        { id: 'a', text: 'Partnerships dissolved upon a partner\'s death and waqf charters could not easily reallocate capital' },
        { id: 'b', text: 'Islamic law banned written contracts and accounting ledgers' },
        { id: 'c', text: 'Private property ownership was illegal for merchants' },
      ],
      correctId: 'a',
      explanation: 'Classical Sharia strongly protected private property, yet automatic partnership dissolution upon death made multi-generational mega-firms harder to form.',
    },
  ],
  related: ['m2-2-mudarabah-musharakah', 'm3-2-waqf'],
};
