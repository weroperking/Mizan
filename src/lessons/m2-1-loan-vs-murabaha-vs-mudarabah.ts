import type { Lesson } from '../types/types';

export const m2_1_lesson: Lesson = {
  id: 'm2-1-loan-vs-murabaha-vs-mudarabah',
  module: 2,
  title: 'Loan vs Murabaha vs Mudarabah',
  oneLine:
    'Three ways to finance something: lend money, sell goods at a markup, or share a venture. Each puts risk in a different place.',
  metaphor:
    'One isometric street with Bank, Buyer, Seller and Goods. Coins travel along curved paths, an ownership key moves with title, and a risk meter shows who is exposed at each step.',
  sceneAlt:
    'An isometric street: a bank on the left, a seller shop on the right, a buyer in the middle. Coins and an ownership key move between them depending on the chosen contract, alongside a live risk meter.',
  actors: [
    { id: 'bank', label: 'Bank / financier', kind: 'bank' },
    { id: 'buyer', label: 'Buyer / entrepreneur', kind: 'person' },
    { id: 'seller', label: 'Seller / supplier', kind: 'shop' },
    { id: 'goods', label: 'Car / goods', kind: 'goods' },
    { id: 'coins', label: 'Money', kind: 'coin-stack' },
    { id: 'key', label: 'Ownership', kind: 'key' },
    { id: 'risk', label: 'Risk meter', kind: 'meter' },
  ],
  scenarios: [
    {
      id: 'loan',
      label: 'Conventional loan',
      steps: [
        {
          id: 'l1',
          title: 'The buyer needs money',
          explain:
            'A buyer wants a car priced at 100,000. They ask a bank for a cash loan of that amount.',
          alt: 'Buyer stands between bank and seller; bank holds a coin stack while seller holds the car and ownership key.',
          focus: ['buyer', 'bank'],
          sceneState: { coins: 'bank', key: 'seller', risk: { bank: 10, buyer: 10, seller: 0 } },
        },
        {
          id: 'l2',
          title: 'Cash moves, the bank owns nothing',
          explain:
            'The bank hands over 100,000 in cash. The bank never owns or touches the car; its asset is now a debt claim on the buyer.',
          alt: 'Coins travel from bank to buyer. The ownership key stays at the seller.',
          focus: ['coins'],
          ruleCard: {
            arabic: 'قرض',
            transliteration: 'Qard',
            gloss: 'A loan',
            ruling: 'A loan itself is permitted; adding a stipulated increase is treated as riba.',
            status: 'neutral',
          },
          sceneState: { coins: 'buyer', key: 'seller', risk: { bank: 20, buyer: 20, seller: 0 } },
        },
        {
          id: 'l3',
          title: 'The buyer buys the car',
          explain:
            'The buyer pays the seller 100,000 and receives the car and its ownership key. The seller exits with cash.',
          alt: 'Coins move to the seller; the ownership key moves to the buyer.',
          focus: ['key', 'goods'],
          sceneState: { coins: 'seller', key: 'buyer', risk: { bank: 15, buyer: 65, seller: 0 } },
        },
        {
          id: 'l4',
          title: 'Who bears damage or value loss?',
          explain:
            'If the car is damaged or loses half its value, the buyer still owes the full cash loan. The debt is separate from the asset.',
          alt: 'Buyer holds damaged or depreciating car while debt obligation to bank stays intact.',
          focus: ['goods', 'buyer'],
          sceneState: { coins: 'seller', key: 'buyer', risk: { bank: 15, buyer: 80, seller: 0 } },
          dynamicNote: (i) =>
            i.damage
              ? 'With damage toggled on: if damaged before delivery from the seller, the seller bears it; once delivered, the buyer bears the loss and still owes the bank 100% of the loan.'
              : 'Toggle the damage button above to see who absorbs a pre-delivery loss under a conventional loan.',
        },
        {
          id: 'l5',
          title: 'Repayment with interest',
          explain:
            'The buyer repays 100,000 plus agreed interest, whatever happens to the car. Classical jurists treat a stipulated increase on a {{qard}} as {{riba}}.',
          alt: 'Larger coin stack returns to the bank while buyer bears most of the risk.',
          focus: ['coins', 'risk'],
          ruleCard: {
            arabic: 'ربا',
            transliteration: 'Riba',
            gloss: 'Increase on a loan',
            ruling: 'Classical jurists and most modern scholars treat a stipulated increase on a loan as prohibited.',
            status: 'prohibited',
          },
          sceneState: { coins: 'bank+', key: 'buyer', risk: { bank: 10, buyer: 85, seller: 0 } },
          verifyKeys: ['bank-interest-positions'],
          dynamicNote: (i) => {
            const rate = Number(i.rate ?? 8);
            const total = Math.round(100000 * Math.pow(1 + rate / 100, 3));
            return `At ${rate}% compounded over 3 years, total repayment is about ${total.toLocaleString()}, even if the car loses value.${i.damage ? ' Damage does not reduce the debt.' : ''}`;
          },
        },
      ],
    },
    {
      id: 'murabaha',
      label: 'Murabaha (cost-plus sale)',
      steps: [
        {
          id: 'm1',
          title: 'The buyer asks the bank to buy the car',
          explain:
            'Instead of asking for cash, the buyer asks the bank to buy a specific car, making a promise ({{wad}}) to buy it afterward.',
          alt: 'Buyer approaches bank; car and ownership key remain with seller.',
          focus: ['buyer', 'bank'],
          sceneState: { coins: 'bank', key: 'seller', risk: { bank: 10, buyer: 10, seller: 0 } },
        },
        {
          id: 'm2',
          title: 'The bank buys and owns the car',
          explain:
            'The bank pays the seller 100,000 and takes ownership ({{milkiyyah}}). Before resale, if the car is damaged or lost, the bank bears that risk ({{daman}}).',
          alt: 'Coins move from bank to seller; ownership key moves to bank. Bank risk meter spikes.',
          focus: ['key', 'bank'],
          ruleCard: {
            arabic: 'ملكية وضمان',
            transliteration: 'Milkiyyah & daman',
            gloss: 'Ownership and liability for risk',
            ruling: 'Profit in a sale is tied to owning and bearing risk of the goods.',
            status: 'obligatory',
          },
          sceneState: { coins: 'seller', key: 'bank', risk: { bank: 65, buyer: 10, seller: 0 } },
          verifyKeys: ['murabaha-possession'],
          dynamicNote: (i) =>
            i.damage
              ? 'With damage toggled on BEFORE resale: the bank currently holds title, so the bank absorbs the casualty loss—not the buyer!'
              : 'Click the damage button above to test who absorbs pre-delivery damage while the bank holds title.',
        },
        {
          id: 'm3',
          title: 'The bank resells at cost plus disclosed markup',
          explain:
            'The bank discloses its cost (100,000) and profit margin in a {{murabaha}} sale, payable in installments. Once agreed, the price stays fixed.',
          alt: 'Car and ownership key transfer from bank to buyer; buyer owes fixed deferred installments.',
          focus: ['goods', 'key'],
          ruleCard: {
            arabic: 'مرابحة',
            transliteration: 'Murabaha',
            gloss: 'Sale at disclosed cost plus profit',
            ruling: 'Permitted when cost and margin are disclosed and the seller owns the goods first.',
            status: 'permitted',
          },
          sceneState: { coins: 'bank-claim', key: 'buyer', risk: { bank: 20, buyer: 45, seller: 0 } },
          dynamicNote: (i) => {
            const markup = Number(i.markup ?? 10);
            const total = Math.round(100000 * (1 + markup / 100));
            return `A ${markup}% markup on 100,000 locks in a fixed sale price of ${total.toLocaleString()}.`;
          },
        },
        {
          id: 'm4',
          title: 'Installments, and what lateness does',
          explain:
            'The buyer pays fixed installments. If they pay late, the debt cannot grow with compounding fees; many standards route any late penalty to charity.',
          alt: 'Steady coin installments flow from buyer to bank; debt ceiling remains fixed.',
          focus: ['coins'],
          sceneState: { coins: 'bank+', key: 'buyer', risk: { bank: 15, buyer: 45, seller: 0 } },
          verifyKeys: ['late-payment'],
        },
        {
          id: 'm5',
          title: 'The honest debate: form vs substance',
          explain:
            'Supporters point to real asset ownership and fixed debt. Critics argue some retail products mimic a loan in pricing and cash flows. Both positions exist.',
          alt: 'Stage highlights the tension between legal sale form and loan-like payment schedule.',
          focus: ['risk'],
          ruleCard: {
            arabic: 'الصورة والمضمون',
            transliteration: 'Surah & madmun',
            gloss: 'Form versus substance',
            ruling: 'Retail banking implementation is actively debated, though the classical contract is accepted.',
            status: 'disputed',
          },
          sceneState: { coins: 'bank+', key: 'buyer', risk: { bank: 15, buyer: 45, seller: 0 }, compare: true },
          verifyKeys: ['form-vs-substance'],
        },
      ],
    },
    {
      id: 'mudarabah',
      label: 'Mudarabah (shared venture)',
      steps: [
        {
          id: 'd1',
          title: 'Capital meets skill',
          explain:
            'An investor ({{rabb-al-mal}}) has 100,000 but no project. An entrepreneur ({{mudarib}}) has skills and a plan but no capital. They partner.',
          alt: 'Investor on left holds coin stack; entrepreneur in center prepares a venture.',
          focus: ['bank', 'buyer'],
          sceneState: { coins: 'bank', key: 'none', risk: { bank: 35, buyer: 30, seller: 0 } },
        },
        {
          id: 'd2',
          title: 'Agree a profit ratio, not a fixed sum',
          explain:
            'They agree to split profit by percentage, such as 60 / 40. A guaranteed fixed payment to the investor would turn {{mudarabah}} into a disguised loan.',
          alt: 'Coins move from investor into the entrepreneur venture; profit-ratio split indicator appears.',
          focus: ['coins'],
          ruleCard: {
            arabic: 'مضاربة',
            transliteration: 'Mudarabah',
            gloss: 'Profit-and-loss-sharing partnership',
            ruling: 'Permitted when profit is a ratio and capital loss stays with the investor absent negligence.',
            status: 'permitted',
          },
          sceneState: { coins: 'buyer', key: 'none', risk: { bank: 55, buyer: 35, seller: 0 } },
        },
        {
          id: 'd3',
          title: 'The venture operates in the real economy',
          explain:
            'The entrepreneur deploys the 100,000 in active trade or services. Because outcome is uncertain, both bear risk: money versus unpaid labor.',
          alt: 'Coins work inside the central venture; risk meter shows shared exposure.',
          focus: ['buyer', 'risk'],
          sceneState: { coins: 'venture', key: 'none', risk: { bank: 65, buyer: 40, seller: 0 } },
          dynamicNote: (i) => {
            const out = Number(i.outcome ?? 20);
            const profit = (100000 * out) / 100;
            if (profit >= 0) {
              return `At ${out}% venture outcome, profit is ${profit.toLocaleString()}: investor receives ${(profit * 0.6).toLocaleString()} (60%), entrepreneur receives ${(profit * 0.4).toLocaleString()} (40%).`;
            }
            return `At ${out}% venture outcome, loss is ${Math.abs(profit).toLocaleString()}: investor absorbs the capital loss; entrepreneur loses unpaid effort.`;
          },
        },
        {
          id: 'd4',
          title: 'What if assets are lost or damaged?',
          explain:
            'If business goods suffer accidental loss or market decline without misconduct, the investor loses capital while the manager loses time and effort.',
          alt: 'Venture asset experiences casualty; capital loss meter shifts onto investor.',
          focus: ['goods', 'bank'],
          sceneState: { coins: 'venture', key: 'none', risk: { bank: 75, buyer: 35, seller: 0 } },
          dynamicNote: (i) =>
            i.damage
              ? 'With damage toggled on: accidental loss of venture goods reduces capital—borne by the investor—while the entrepreneur forfeits unpaid labor (assuming no negligence).'
              : 'Toggle the damage button or drag Business Result negative to see asymmetric loss bearing.',
        },
        {
          id: 'd5',
          title: 'Settle: profit split or loss absorption',
          explain:
            'At settlement, capital is returned first if intact, then profits divide by ratio. Losses fall on capital unless negligence or breach is proven.',
          alt: 'Coins settle back from venture according to profit/loss outcome.',
          focus: ['coins', 'risk'],
          sceneState: { coins: 'split', key: 'none', risk: { bank: 65, buyer: 40, seller: 0 } },
          verifyKeys: ['mudarabah-loss'],
          dynamicNote: (i) => {
            const out = Number(i.outcome ?? 20);
            const profit = (100000 * out) / 100;
            if (profit >= 0) {
              return `Settlement: investor receives ${(100000 + profit * 0.6).toLocaleString()}, entrepreneur receives ${(profit * 0.4).toLocaleString()}.`;
            }
            return `Settlement: investor recovers ${Math.max(0, 100000 + profit).toLocaleString()} of 100,000; entrepreneur receives 0.`;
          },
        },
      ],
    },
  ],
  interaction: [
    {
      kind: 'toggle',
      id: 'scenario',
      label: 'Contract',
      options: [
        { value: 'loan', label: 'Loan' },
        { value: 'murabaha', label: 'Murabaha' },
        { value: 'mudarabah', label: 'Mudarabah' },
      ],
      default: 'loan',
    },
    { kind: 'slider', id: 'rate', label: 'Loan interest', min: 0, max: 20, step: 1, default: 8, unit: '%' },
    { kind: 'slider', id: 'markup', label: 'Murabaha markup', min: 0, max: 20, step: 1, default: 10, unit: '%' },
    { kind: 'slider', id: 'outcome', label: 'Business result', min: -30, max: 40, step: 5, default: 20, unit: '%' },
    { kind: 'button', id: 'damage', label: 'What if goods are damaged before delivery?' },
  ],
  schoolsDiffer: [
    {
      topic: 'Is a binding promise to buy allowed in bank murabaha?',
      positions: [
        {
          school: 'Maliki (classical)',
          view: 'A promise ({{wad}}) can bind under certain conditions when expenses are incurred in reliance on it.',
        },
        {
          school: 'Many modern standards',
          view: '{{aaoifi}} and the OIC Fiqh Academy permit a binding customer promise under strict conditions; other jurists require it to stay non-binding.',
        },
      ],
    },
    {
      topic: 'Organized tawarruq (cash raised via chained sales)',
      positions: [
        {
          school: 'OIC Fiqh Academy & critical scholars',
          view: 'View organized {{tawarruq}} as replicating interest-bearing lending and discourage or prohibit it.',
        },
        {
          school: 'Other boards',
          view: 'Permit certain commodity-based structures when ownership transfers genuinely between distinct parties.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classically, murabaha is a simple two-party sale where a merchant discloses cost and profit. Modern Islamic banks adapted it into a three-party financing structure involving a customer, bank, and supplier, often benchmarking margins to interbank rates—sparking ongoing debate over form versus substance.',
  sources: [
    { title: "Shari'ah Standard No. 8: Murabahah", author: 'AAOIFI', type: 'standard' },
    { title: 'Al-Hidaya', author: 'Al-Marghinani', type: 'classical', note: 'Hanafi sales and partnership law' },
    { title: 'Bidayat al-Mujtahid', author: 'Ibn Rushd', type: 'classical', note: 'Comparative juristic positions' },
    { title: 'Islamic Finance: Law, Economics, and Practice', author: 'Mahmoud El-Gamal', type: 'modern', note: 'Form vs. substance critique' },
  ],
  verify: [
    { key: 'bank-interest-positions', claim: 'Institutional positions on bank interest across countries, including historical Egyptian fatwas, varied over time.' },
    { key: 'murabaha-possession', claim: 'Specific constructive vs. physical possession conditions in AAOIFI SS 8.' },
    { key: 'late-payment', claim: 'Late-payment charity routing rules under AAOIFI and national standards.' },
    { key: 'form-vs-substance', claim: 'Scope of contemporary scholarly critiques of retail murabaha pricing.' },
    { key: 'mudarabah-loss', claim: 'Exact threshold for proven mudarib negligence or breach of contract.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'In a bank murabaha, why must the bank own the car before reselling it?',
      options: [
        { id: 'a', text: 'To tie profit to real ownership and risk of loss' },
        { id: 'b', text: 'To avoid registering the vehicle' },
        { id: 'c', text: 'Because only the buyer can insure a vehicle' },
      ],
      correctId: 'a',
      explanation: 'Classical sales law links lawful profit to owning the asset and bearing its risk (milkiyyah and daman), separating a sale from a money loan.',
    },
    {
      id: 'q2',
      prompt: 'In a mudarabah that ends in a financial loss without misconduct, who absorbs the capital loss?',
      options: [
        { id: 'a', text: 'The entrepreneur (mudarib)' },
        { id: 'b', text: 'The capital provider (rabb al-mal)' },
        { id: 'c', text: 'Split 50/50 regardless of agreement' },
      ],
      correctId: 'b',
      explanation: 'The capital provider absorbs the financial loss, while the entrepreneur loses the value of their unpaid time and effort.',
    },
    {
      id: 'q3',
      prompt: 'What happens to the agreed debt in a valid murabaha if the buyer pays late?',
      options: [
        { id: 'a', text: 'It compounds every month for the bank' },
        { id: 'b', text: 'The principal sale price stays fixed' },
        { id: 'c', text: 'The bank converts it into a new equity share' },
      ],
      correctId: 'b',
      explanation: 'A fixed deferred price cannot increase with time; where late charges are applied as a deterrent, standards direct them to charity.',
    },
  ],
  related: ['m1-1-riba', 'm2-2-mudarabah-musharakah'],
};
