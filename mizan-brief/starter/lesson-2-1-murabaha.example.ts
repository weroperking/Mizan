import type { Lesson } from './types';

// GOLD-STANDARD LESSON DATA. Match this depth, tone, and structure for every lesson.
// Scenes read sceneState; the numbers below are example values the scene can animate.
// Purchase scenario: buyer needs a car whose market price is 100,000.

export const lesson: Lesson = {
  id: 'm2-1-loan-vs-murabaha-vs-mudarabah',
  module: 2,
  title: 'Loan vs Murabaha vs Mudarabah',
  oneLine: 'Three ways to finance something: lend money, sell goods at a markup, or share a venture. Each puts risk in a different place.',
  metaphor:
    'One isometric street with Bank, Buyer, Seller and Goods. Coins travel along curved paths, an ownership key moves with title, and a risk meter shows who is exposed at each step.',
  sceneAlt:
    'An isometric street: a bank on the left, a seller shop on the right, a buyer in the middle. Coins and a key move between them depending on the chosen contract.',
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
          id: 'l1', title: 'The buyer needs money',
          explain: 'A buyer wants a car priced at 100,000. They ask a bank for a loan of that amount.',
          alt: 'Buyer stands between bank and seller; bank holds a coin stack.',
          focus: ['buyer', 'bank'],
          sceneState: { coins: 'bank', key: 'seller', risk: { bank: 10, buyer: 10, seller: 0 } },
        },
        {
          id: 'l2', title: 'Cash moves, the bank owns nothing',
          explain: 'The bank hands over 100,000 in cash. The bank never owns or touches the car; its asset is now a claim on the buyer.',
          alt: 'Coins travel from bank to buyer. The ownership key stays at the seller.',
          focus: ['coins'],
          ruleCard: { arabic: 'قرض', transliteration: 'Qard', gloss: 'A loan', ruling: 'A loan is fine; adding a stipulated increase is riba.', status: 'neutral' },
          sceneState: { coins: 'buyer', key: 'seller', risk: { bank: 20, buyer: 20, seller: 0 } },
        },
        {
          id: 'l3', title: 'The buyer buys the car',
          explain: 'The buyer pays the seller and owns the car. If the car loses value or breaks, the bank still expects repayment.',
          focus: ['key', 'goods'],
          sceneState: { coins: 'seller', key: 'buyer', risk: { bank: 10, buyer: 70, seller: 0 } },
        },
        {
          id: 'l4', title: 'Repayment with interest',
          explain: 'The buyer repays 100,000 plus agreed interest, whatever happens to the car or the buyer\'s income. The bank\'s return is fixed; the risk sits with the borrower.',
          ruleCard: { arabic: 'ربا', transliteration: 'Riba', gloss: 'Increase on a loan', ruling: 'Classical jurists and most modern scholars treat a stipulated increase on a loan as prohibited.', status: 'prohibited' },
          sceneState: { coins: 'bank+', key: 'buyer', risk: { bank: 10, buyer: 85, seller: 0 } },
          verifyKeys: ['bank-interest-positions'],
          dynamicNote: (i) => `At ${i.rate ?? 8}% for ${i.years ?? 3} years the buyer repays about ${Math.round(100000 * Math.pow(1 + (i.rate ?? 8) / 100, i.years ?? 3)).toLocaleString()}, even if the car loses value.`,
        },
      ],
    },
    {
      id: 'murabaha',
      label: 'Murabaha (cost-plus sale)',
      steps: [
        {
          id: 'm1', title: 'The buyer asks the bank to buy the car',
          explain: 'Instead of asking for cash, the buyer asks the bank to buy a specific car, promising to buy it from the bank afterwards.',
          focus: ['buyer', 'bank'],
          sceneState: { coins: 'bank', key: 'seller', risk: { bank: 10, buyer: 10, seller: 0 } },
        },
        {
          id: 'm2', title: 'The bank buys and owns the car',
          explain: 'The bank pays the seller 100,000 and takes ownership. Now it is a real owner: if the car is damaged or lost before resale, the bank bears that loss.',
          focus: ['key', 'bank'],
          ruleCard: { arabic: 'ملكية وضمان', transliteration: 'Milkiyyah & daman', gloss: 'Ownership and responsibility for risk', ruling: 'Profit is earned by owning and bearing risk of the goods.', status: 'obligatory' },
          sceneState: { coins: 'seller', key: 'bank', risk: { bank: 60, buyer: 10, seller: 0 } },
          verifyKeys: ['murabaha-possession'],
        },
        {
          id: 'm3', title: 'The bank resells at cost plus a disclosed markup',
          explain: 'The bank tells the buyer its cost (100,000) and profit (10,000) and sells for 110,000, payable in installments. The price is fixed once agreed.',
          ruleCard: { arabic: 'مرابحة', transliteration: 'Murabaha', gloss: 'Sale at disclosed cost plus profit', ruling: 'Permitted when cost and margin are disclosed and the seller owns the goods.', status: 'permitted' },
          sceneState: { coins: 'bank-claim', key: 'buyer', risk: { bank: 20, buyer: 40, seller: 0 } },
          dynamicNote: (i) => `Markup of ${i.markup ?? 10}% on a cost of 100,000 gives a price of ${(100000 * (1 + (i.markup ?? 10) / 100)).toLocaleString()}.`,
        },
        {
          id: 'm4', title: 'Installments, and what lateness does',
          explain: 'The buyer pays installments. If they are late, the debt cannot grow; many standards route late-payment charges to charity rather than to the bank.',
          focus: ['coins'],
          sceneState: { coins: 'bank+', key: 'buyer', risk: { bank: 15, buyer: 45, seller: 0 } },
          verifyKeys: ['late-payment'],
        },
        {
          id: 'm5', title: 'The honest debate: form vs substance',
          explain: 'Supporters say a real sale with real risk transfer is a different contract from a loan. Critics say some retail products copy a loan\'s payments with a sale on top. Both views exist among scholars.',
          ruleCard: { arabic: 'الصورة والمضمون', transliteration: 'Surah & mudmun', gloss: 'Form versus substance', ruling: 'Disputed in practice, not in the basic contract.', status: 'disputed' },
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
          id: 'd1', title: 'Capital meets skill',
          explain: 'An investor has 100,000 but no business. An entrepreneur has a plan and skills but no capital. They agree to partner.',
          focus: ['bank', 'buyer'],
          sceneState: { coins: 'bank', key: 'none', risk: { bank: 30, buyer: 30, seller: 0 } },
        },
        {
          id: 'd2', title: 'Agree a profit ratio, not a fixed return',
          explain: 'They agree profit is split by percentage, for example 60 / 40. A guaranteed fixed payment to the investor would turn it into a loan in disguise.',
          ruleCard: { arabic: 'مضاربة', transliteration: 'Mudarabah', gloss: 'Profit-sharing partnership', ruling: 'Permitted; profit by agreed ratio, loss on the capital provider unless the manager was negligent.', status: 'permitted' },
          sceneState: { coins: 'buyer', key: 'none', risk: { bank: 50, buyer: 30, seller: 0 } },
        },
        {
          id: 'd3', title: 'The venture runs',
          explain: 'The entrepreneur runs the business. The result is unknown, which is why both sides now share risk: one risks money, the other risks time and effort.',
          sceneState: { coins: 'venture', key: 'none', risk: { bank: 60, buyer: 40, seller: 0 } },
          dynamicNote: (i) => {
            const out = i.outcome ?? 20; const profit = 100000 * out / 100;
            if (profit >= 0) return `Profit of ${profit.toLocaleString()}: investor gets ${(profit * 0.6).toLocaleString()}, entrepreneur gets ${(profit * 0.4).toLocaleString()}.`;
            return `Loss of ${Math.abs(profit).toLocaleString()}: the investor absorbs the money loss; the entrepreneur loses their unpaid effort.`;
          },
        },
        {
          id: 'd4', title: 'Settle: profit or loss',
          explain: 'Profit is split by the ratio. If there is a loss, the investor bears the capital loss and the entrepreneur loses their time, unless negligence or breach by the manager is proven.',
          sceneState: { coins: 'split', key: 'none', risk: { bank: 60, buyer: 40, seller: 0 } },
          verifyKeys: ['mudarabah-loss'],
        },
      ],
    },
  ],
  interaction: [
    { kind: 'toggle', id: 'scenario', label: 'Contract', options: [
      { value: 'loan', label: 'Loan' }, { value: 'murabaha', label: 'Murabaha' }, { value: 'mudarabah', label: 'Mudarabah' } ], default: 'loan' },
    { kind: 'slider', id: 'rate', label: 'Loan interest rate', min: 0, max: 20, step: 1, default: 8, unit: '%' },
    { kind: 'slider', id: 'markup', label: 'Murabaha markup', min: 0, max: 20, step: 1, default: 10, unit: '%' },
    { kind: 'slider', id: 'outcome', label: 'Business result', min: -30, max: 40, step: 5, default: 20, unit: '%' },
    { kind: 'button', id: 'damage', label: 'What if the car is damaged before delivery?' },
  ],
  schoolsDiffer: [
    {
      topic: 'Is a binding promise to buy allowed in bank murabaha?',
      positions: [
        { school: 'Maliki (classical)', view: 'A promise can bind in some conditions when expenses are incurred in reliance on it.' },
        { school: 'Many modern bodies', view: 'Permit a binding promise from the customer under conditions; others require it to be non-binding.' },
      ],
    },
    {
      topic: 'Organized tawarruq (cash raised via a series of sales)',
      positions: [
        { school: 'Some bodies', view: 'Considered a disguised loan and discouraged or prohibited.' },
        { school: 'Others', view: 'Permitted as a series of real sales, with conditions.' },
      ],
    },
  ],
  classicalVsModern:
    'Classically, murabaha is a simple sale where the seller discloses cost and profit. Islamic banks use a three-party version (customer, bank, supplier). Modern standards such as AAOIFI set conditions on ownership, risk and late-payment charges, and scholars still debate how far some retail products depart from the classical sale.',
  sources: [
    { title: 'Shari\'ah Standard on Murabahah (SS 8)', author: 'AAOIFI', type: 'standard' },
    { title: 'Al-Hidaya', author: 'Al-Marghinani', type: 'classical', note: 'Hanafi sales law' },
    { title: 'Bidayat al-Mujtahid', author: 'Ibn Rushd', type: 'classical', note: 'Comparative juristic positions' },
  ],
  verify: [
    { key: 'bank-interest-positions', claim: 'Positions of different institutions on bank interest, including in Egypt, have varied over time.' },
    { key: 'murabaha-possession', claim: 'Exact possession requirement (physical vs constructive) in AAOIFI SS 8.' },
    { key: 'late-payment', claim: 'Late-payment charges directed to charity under many standards.' },
    { key: 'form-vs-substance', claim: 'Scope of critique of retail murabaha products.' },
    { key: 'mudarabah-loss', claim: 'Loss-bearing and negligence exception wording.' },
  ],
  quiz: [
    {
      id: 'q1', prompt: 'In a bank murabaha, why must the bank own the car before reselling it?',
      options: [ { id: 'a', text: 'To earn profit through real ownership and risk' }, { id: 'b', text: 'To avoid paperwork' }, { id: 'c', text: 'Because the buyer asks for it' } ],
      correctId: 'a', explanation: 'The classical logic ties profit to owning the goods and bearing their risk, which is what separates a sale from a loan.',
    },
    {
      id: 'q2', prompt: 'In a mudarabah that ends in a loss, who bears the money loss (absent negligence)?',
      options: [ { id: 'a', text: 'The entrepreneur' }, { id: 'b', text: 'The capital provider' }, { id: 'c', text: 'Both equally' } ],
      correctId: 'b', explanation: 'The capital provider bears the loss of capital; the manager loses their effort unless negligence or breach is proven.',
    },
    {
      id: 'q3', prompt: 'What happens to the price in a murabaha if the buyer pays late?',
      options: [ { id: 'a', text: 'It rises each month' }, { id: 'b', text: 'It stays fixed' }, { id: 'c', text: 'It is renegotiated by the bank' } ],
      correctId: 'b', explanation: 'A fixed debt cannot grow with time; late charges, where used, are typically directed to charity under many standards.',
    },
  ],
  related: ['m1-1-riba', 'm2-2-mudarabah-musharakah'],
};
