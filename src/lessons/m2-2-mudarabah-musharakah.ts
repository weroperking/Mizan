import type { Lesson } from '../types/types';

export const m2_2_lesson: Lesson = {
  id: 'm2-2-mudarabah-musharakah',
  module: 2,
  title: 'Mudarabah & Musharakah Partnerships',
  oneLine:
    'Islamic partnerships separate capital-only financing (Mudarabah) from joint equity ventures (Musharakah), tying profit to agreed ratios and loss to invested capital.',
  metaphor:
    'A shared terraced agricultural field: in Mudarabah one partner brings seed bags and the other brings farming labor; in Musharakah both bring seeds and work together.',
  sceneAlt:
    'An isometric shared field showing two partners, seed-money contributions, labor tools, and a split harvest bar reacting to profit ratios and outcomes.',
  actors: [
    { id: 'partner-a', label: 'Partner A (Investor)', kind: 'person' },
    { id: 'partner-b', label: 'Partner B (Manager / Co-owner)', kind: 'person' },
    { id: 'field', label: 'Shared enterprise field', kind: 'field' },
    { id: 'harvest', label: 'Profit / loss distribution', kind: 'meter' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Two classic equity structures',
      explain:
        'When debt with interest is off the table, Islamic commerce uses equity partnerships: {{mudarabah}} (silent investor + working manager) and {{musharakah}} (joint capital venture).',
      alt: 'Two partners stand at opposite edges of an isometric field.',
      focus: ['partner-a', 'partner-b'],
      ruleCard: {
        arabic: 'مضاربة ومشاركة',
        transliteration: 'Mudarabah & Musharakah',
        gloss: 'Trustee finance and joint equity partnership',
        ruling: 'Permitted alternatives to interest-bearing business loans.',
        status: 'permitted',
      },
      sceneState: { phase: 'setup' },
    },
    {
      id: 's2',
      title: 'Who puts in the seed money?',
      explain:
        'In {{mudarabah}}, only Partner A ({{rabb-al-mal}}) supplies capital (100,000), while Partner B ({{mudarib}}) manages. In {{musharakah}}, both supply capital (e.g., 60,000 and 40,000).',
      alt: 'Coin sacks sit on Partner A only in Mudarabah, or on both partners in Musharakah.',
      focus: ['partner-a', 'field'],
      sceneState: { phase: 'capital' },
    },
    {
      id: 's3',
      title: 'Profits are shared by agreed ratio',
      explain:
        'Both contracts prohibit guaranteeing a fixed dollar return. Partners agree on a percentage split—such as 60/40—so each side\'s payout scales with actual business profit.',
      alt: 'Harvest bar divides gains according to the selected profit-ratio slider.',
      focus: ['harvest'],
      sceneState: { phase: 'profit' },
      dynamicNote: (i) => {
        const type = String(i.kind ?? 'mudarabah');
        const ratio = Number(i.ratio ?? 60);
        const out = Number(i.outcome ?? 25);
        const pnl = (100000 * out) / 100;
        if (pnl >= 0) {
          return `${type === 'mudarabah' ? 'Mudarabah' : 'Musharakah'} (+${out}%): Profit ${pnl.toLocaleString()} splits ${ratio}% (${Math.round((pnl * ratio) / 100).toLocaleString()}) to Partner A and ${100 - ratio}% (${Math.round((pnl * (100 - ratio)) / 100).toLocaleString()}) to Partner B.`;
        }
        return `${type === 'mudarabah' ? 'Mudarabah' : 'Musharakah'} (${out}% loss): ${type === 'mudarabah' ? 'Partner A absorbs 100% of the capital loss; Partner B loses unpaid effort.' : 'Loss of ' + Math.abs(pnl).toLocaleString() + ' splits strictly 60/40 by capital share (60k / 40k).'}`;
      },
    },
    {
      id: 's4',
      title: 'Losses follow capital ownership',
      explain:
        'If the venture loses money without negligence, financial loss strictly follows capital share: 100% on the investor in {{mudarabah}}, or proportional to capital (e.g., 60/40) in {{musharakah}}.',
      alt: 'Negative outcome shifts the loss bar strictly onto capital contributors.',
      focus: ['harvest', 'partner-a'],
      verifyKeys: ['hanafi-profit-ratio'],
      sceneState: { phase: 'loss' },
    },
    {
      id: 's5',
      title: 'Diminishing Musharakah in modern housing',
      explain:
        'Modern Islamic banks adapt {{musharakah}} into "Diminishing Musharakah" for home purchases: bank and buyer co-own the home while the buyer pays rent and buys out the bank\'s equity gradually.',
      alt: 'Field ownership indicators show Partner B gradually acquiring full equity.',
      focus: ['field'],
      sceneState: { phase: 'modern' },
    },
  ],
  interaction: [
    {
      kind: 'toggle',
      id: 'kind',
      label: 'Partnership',
      options: [
        { value: 'mudarabah', label: 'Mudarabah (100% / 0% capital)' },
        { value: 'musharakah', label: 'Musharakah (60% / 40% capital)' },
      ],
      default: 'mudarabah',
    },
    { kind: 'slider', id: 'ratio', label: 'Partner A profit share', min: 20, max: 80, step: 5, default: 60, unit: '%' },
    { kind: 'slider', id: 'outcome', label: 'Venture result', min: -40, max: 50, step: 5, default: 25, unit: '%' },
  ],
  schoolsDiffer: [
    {
      topic: 'Can profit ratios differ from capital ratios in Musharakah?',
      positions: [
        {
          school: 'Hanafi & Hanbali',
          view: 'Permit profit ratios to differ from capital ratios if one partner contributes extra management or skill (while losses must still follow capital share).',
        },
        {
          school: "Maliki & Shafi'i",
          view: 'Generally require both profit and loss shares in standard capital partnerships to match each partner\'s capital ratio.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classical mudarabah and musharakah powered Silk Road and Mediterranean caravan trade. Modern Islamic banks rely less on pure equity for small business loans due to moral-hazard monitoring costs, using Diminishing Musharakah primarily for real estate and corporate project finance.',
  sources: [
    { title: 'Al-Mabsut', author: 'Al-Sarakhsi', type: 'classical', note: 'Classical Hanafi partnership rules' },
    { title: "Shari'ah Standard No. 12: Sharikah & Musharakah", author: 'AAOIFI', type: 'standard' },
  ],
  verify: [
    { key: 'hanafi-profit-ratio', claim: 'Specific conditions under which Hanafi jurists allow a non-working partner\'s profit share to exceed capital share.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'What is the core difference between Mudarabah and Musharakah?',
      options: [
        { id: 'a', text: 'In Mudarabah only one party contributes capital; in Musharakah both contribute capital' },
        { id: 'b', text: 'Mudarabah charges fixed interest; Musharakah does not' },
        { id: 'c', text: 'Musharakah prohibits sharing profits' },
      ],
      correctId: 'a',
      explanation: 'Mudarabah pairs a pure capital provider with a working manager, whereas Musharakah involves joint capital contributions.',
    },
    {
      id: 'q2',
      prompt: 'If a Musharakah (60% / 40% capital) suffers a 10,000 loss without negligence, how is the loss shared?',
      options: [
        { id: 'a', text: 'By whatever profit ratio they picked' },
        { id: 'b', text: '6,000 by Partner A and 4,000 by Partner B (proportional to capital)' },
        { id: 'c', text: '100% by the managing partner' },
      ],
      correctId: 'b',
      explanation: 'Across mainstream jurisprudence, financial losses in Musharakah strictly follow each partner\'s capital proportion.',
    },
    {
      id: 'q3',
      prompt: 'How does Diminishing Musharakah apply to Islamic home finance?',
      options: [
        { id: 'a', text: 'Bank and buyer co-own the home; the buyer pays rent and buys out the bank\'s shares over time' },
        { id: 'b', text: 'The buyer never owns the home' },
        { id: 'c', text: 'The bank lends cash at floating interest' },
      ],
      correctId: 'a',
      explanation: 'Each payment includes rent for the bank\'s remaining share plus an equity purchase that increases the buyer\'s ownership.',
    },
  ],
  related: ['m2-1-loan-vs-murabaha-vs-mudarabah', 'm5-2-golden-age-trade-routes'],
};
