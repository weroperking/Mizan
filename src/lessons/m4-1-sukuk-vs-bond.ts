import type { Lesson } from '../types/types';

export const m4_1_lesson: Lesson = {
  id: 'm4-1-sukuk-vs-bond',
  module: 4,
  title: 'Sukuk vs. Conventional Bond',
  oneLine:
    'In principle, sukuk represent undivided ownership slices in a real asset and its cash flows, whereas conventional bonds represent pure debt IOUs paying interest.',
  metaphor:
    'An undivided pie slice carved out of a physical income-producing asset versus a sealed debt IOU slip, reacting differently when asset cash flow drops.',
  sceneAlt:
    'An isometric terminal asset linked via an SPV trust to either a sliced ownership disc (sukuk) or a debt IOU note (bond), with a live cash-flow shock meter.',
  actors: [
    { id: 'asset', label: 'Underlying real asset', kind: 'building' },
    { id: 'spv', label: 'SPV trust / Issuer', kind: 'shield' },
    { id: 'holders', label: 'Investors (Sukuk / Bond)', kind: 'coin-stack' },
    { id: 'market', label: 'Cash-flow & risk readout', kind: 'meter' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Why bonds pose a riba problem',
      explain:
        'A conventional bond is a transferable debt contract: investors lend cash to a government or company and receive fixed or floating interest until maturity, which mainstream jurists classify as {{riba}}.',
      alt: 'Bond IOU document links investors directly to fixed coupon debt obligations.',
      focus: ['holders', 'market'],
      ruleCard: {
        arabic: 'صكوك',
        transliteration: 'Sukuk',
        gloss: 'Certificates of proportional asset ownership',
        ruling: 'Permissible when tied to real asset ownership or usufruct rather than pure debt.',
        status: 'permitted',
      },
      sceneState: { step: 1 },
    },
    {
      id: 's2',
      title: 'Ownership slices, not debt slips',
      explain:
        '{{sukuk}} (singular: {{sakk}}) are issued through a special-purpose vehicle (SPV) that buys or leases a tangible asset. Each certificate represents an undivided share in that asset, not a loan.',
      alt: 'SPV splits the airport asset into proportional ownership slices held by sukuk investors.',
      focus: ['asset', 'spv'],
      verifyKeys: ['aaoifi-ss17'],
      sceneState: { step: 2 },
    },
    {
      id: 's3',
      title: 'How returns reach investors',
      explain:
        'In a lease-based {{sukuk}} (Sukuk al-{{ijara}}), the issuer leases the asset back and pays rent to the SPV, which distributes rental income to holders instead of loan interest.',
      alt: 'Asset cash flows move through the SPV to holders as rental or profit distributions.',
      focus: ['asset', 'holders'],
      sceneState: { step: 3 },
      dynamicNote: (i) => {
        const inst = String(i.instrument ?? 'sukuk-backed');
        const drop = Number(i.cashFlowDrop ?? 0);
        const payout = 100 - drop;
        if (inst === 'bond') {
          return `Conventional bond at -${drop}% asset shock: issuer still legally owes 100% coupon and face value regardless of how the asset performed.`;
        }
        if (inst === 'sukuk-based') {
          return `Asset-based market sukuk at -${drop}% asset shock: holders legally rely on a repurchase undertaking, so payoffs often mirror debt unless default triggers dispute.`;
        }
        return `True asset-backed sukuk at -${drop}% asset shock: investor income falls to ${payout}% alongside real asset performance.`;
      },
    },
    {
      id: 's4',
      title: 'What happens when cash flow drops?',
      explain:
        'Test the shock slider: in pure asset-backed {{sukuk}}, investors share the upside and downside of the asset. In a conventional bond, fixed debt claims persist even if the project underperforms.',
      alt: 'Shock meter lowers asset output; bondholders keep fixed claim while backed sukuk holders absorb asset variance.',
      focus: ['market', 'holders'],
      sceneState: { step: 4 },
      dynamicNote: (i) => {
        const inst = String(i.instrument ?? 'sukuk-backed');
        const drop = Number(i.cashFlowDrop ?? 0);
        if (drop === 0) return 'No shock applied yet (0% drop). Move the cash-flow drop slider to compare risk absorption.';
        return inst === 'bond'
          ? `Shock -${drop}%: bondholders still demand full fixed coupon; issuer equity absorbs all loss until insolvency.`
          : inst === 'sukuk-based'
          ? `Shock -${drop}%: repurchase promises try to shield investors at par—creating the exact legal tension debated in courts.`
          : `Shock -${drop}%: asset-backed sukuk investors absorb proportional drop directly and hold real recourse to the underlying asset.`;
      },
    },
    {
      id: 's5',
      title: 'Secondary market trading rules',
      explain:
        'Under mainstream standards, {{sukuk}} representing tangible assets or equity can trade on secondary markets at market prices. Pure debt-based {{sukuk}} (pure {{murabaha}} receivables) generally cannot trade above or below par.',
      alt: 'Secondary trading board shows tangible-asset sukuk trading freely while pure debt certificates face par restrictions.',
      focus: ['market'],
      sceneState: { step: 5 },
    },
    {
      id: 's6',
      title: 'The asset-backed vs. asset-based debate',
      explain:
        'Critics note many real-world {{sukuk}} use issuer repurchase guarantees at face value, making payoffs look like conventional bonds. In 2008, scholar Taqi Usmani publicly criticized par-repurchase structures.',
      alt: 'Comparison highlight shows the contested gap between asset-backed legal ownership and asset-based market practice.',
      focus: ['spv', 'market'],
      verifyKeys: ['usmani-2008', 'sukuk-disputes'],
      sceneState: { step: 6 },
      dynamicNote: (i) =>
        i.instrument === 'sukuk-based'
          ? 'You are viewing an asset-based structure: investors depend more on issuer creditworthiness than seizing the physical asset.'
          : 'Switch the instrument toggle to "Asset-based sukuk" to compare how market repurchase undertakings blur the boundary with bonds.',
    },
  ],
  interaction: [
    {
      kind: 'toggle',
      id: 'instrument',
      label: 'Instrument structure',
      options: [
        { value: 'sukuk-backed', label: 'Asset-backed Sukuk' },
        { value: 'sukuk-based', label: 'Asset-based Sukuk' },
        { value: 'bond', label: 'Conventional Bond' },
      ],
      default: 'sukuk-backed',
    },
    {
      kind: 'slider',
      id: 'cashFlowDrop',
      label: 'Asset cash-flow drop',
      min: 0,
      max: 50,
      step: 10,
      default: 20,
      unit: '%',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Permissibility of issuer purchase undertakings at face value in Sukuk',
      positions: [
        {
          school: 'AAOIFI 2008 Guidance (following Taqi Usmani critique)',
          view: 'Prohibited fixed par-value repurchase guarantees in Mudarabah and Musharakah sukuk, requiring market-value or net-asset exits instead.',
        },
        {
          school: 'Earlier Market Practice & Some Local Boards',
          view: 'Permitted fixed purchase undertakings in specific {{ijara}} lease structures or to give institutional investors bond-like principal predictability.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classical merchants used written sakk payment certificates for trade transfers, whereas modern sukuk (developed primarily from the 1990s–2000s) adapt trust law and SPVs to sovereign and corporate capital markets. Court disputes such as East Cameron (US), Nakheel (Dubai), and Dana Gas (UK/UAE) illustrate ongoing friction between English commercial contracts and Sharia standards.',
  sources: [
    { title: 'Shari\'ah Standard No. 17: Investment Sukuk', author: 'AAOIFI', type: 'standard', note: 'Core industry classification of sukuk structures' },
    { title: 'Sukuk and Their Contemporary Applications', author: 'Muhammad Taqi Usmani', type: 'modern', note: '2007–2008 critique of par-repurchase sukuk' },
  ],
  verify: [
    { key: 'aaoifi-ss17', claim: 'Exact clause numbering and current revision status of AAOIFI Shari\'ah Standard No. 17 on Investment Sukuk.' },
    { key: 'usmani-2008', claim: 'Taqi Usmani\'s 2008 assessment estimating that a high share of then-issued Mudarabah/Musharakah sukuk violated risk-sharing principles.' },
    { key: 'sukuk-disputes', claim: 'Details of Nakheel (2009), East Cameron (2008–2010), and Dana Gas (2017–2018) legal rulings.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'What does a classic asset-backed sukuk certificate represent?',
      options: [
        { id: 'a', text: 'An undivided proportional ownership share in an underlying asset or usufruct' },
        { id: 'b', text: 'A pure cash loan bearing fixed interest' },
        { id: 'c', text: 'A lottery ticket tied to treasury auctions' },
      ],
      correctId: 'a',
      explanation: 'Sukuk tie investor claims to ownership or lease rights in real assets rather than pure debt.',
    },
    {
      id: 'q2',
      prompt: 'Why did scholar Taqi Usmani criticize many market sukuk in 2008?',
      options: [
        { id: 'a', text: 'Because repurchase promises at face value effectively guaranteed principal like conventional bonds' },
        { id: 'b', text: 'Because sukuk could never be used for real estate' },
        { id: 'c', text: 'Because paper certificates were banned under Hanafi law' },
      ],
      correctId: 'a',
      explanation: 'Guaranteeing face value in profit-sharing sukuk undermined genuine risk-sharing.',
    },
    {
      id: 'q3',
      prompt: 'Under mainstream Sharia rules, which sukuk are restricted from trading above or below par on secondary markets?',
      options: [
        { id: 'a', text: 'Pure debt-receivable sukuk (such as pure Murabaha receivables)' },
        { id: 'b', text: 'Tangible-asset lease (Ijara) sukuk' },
        { id: 'c', text: 'Joint-venture factory equity sukuk' },
      ],
      correctId: 'a',
      explanation: 'Trading pure debt certificates at a discount or premium is treated as bay\' al-dayn (debt trading) and restricted by mainstream boards.',
    },
  ],
  related: ['m2-3-ijara', 'm4-3-islamic-bank-structure'],
};
