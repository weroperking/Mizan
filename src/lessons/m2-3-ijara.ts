import type { Lesson } from '../types/types';

export const m2_3_lesson: Lesson = {
  id: 'm2-3-ijara',
  module: 2,
  title: 'Ijara: Leasing Use While Keeping Ownership',
  oneLine:
    'In Ijara, the owner retains legal title and bears major structural risks while renting out the asset\'s useful service (usufruct) for an agreed payment.',
  metaphor:
    'A leased car between Owner and Lessee: the use-key travels to the Lessee, the ownership deed stays anchored to the Owner, and maintenance shields divide responsibility by fault.',
  sceneAlt:
    'An isometric car lease setup showing the Owner holding title, the Lessee holding the use-key, a rent meter, and a maintenance responsibility split.',
  actors: [
    { id: 'owner', label: 'Owner (Lessor)', kind: 'bank' },
    { id: 'lessee', label: 'User (Lessee)', kind: 'person' },
    { id: 'asset', label: 'Leased asset', kind: 'goods' },
    { id: 'deed', label: 'Ownership title', kind: 'key' },
    { id: 'shield', label: 'Maintenance split', kind: 'shield' },
  ],
  steps: [
    {
      id: 's1',
      title: 'Selling use, not the asset itself',
      explain:
        '{{ijara}} means leasing an asset\'s benefit (usufruct) for a known period and rent. Because the owner still holds title, the lessor earns rent for providing a real, usable asset.',
      alt: 'Owner sits on left platform with the car and ownership key.',
      focus: ['owner', 'asset'],
      ruleCard: {
        arabic: 'إجارة',
        transliteration: 'Ijara',
        gloss: 'Lease of usufruct or services',
        ruling: 'Permitted when asset, rental period, and rent are clearly defined.',
        status: 'permitted',
      },
      sceneState: { keyOwner: 'owner', transferred: false },
    },
    {
      id: 's2',
      title: 'Use passes; ownership title stays put',
      explain:
        'The lessee drives the car and pays agreed rent, while legal ownership remains anchored with the lessor—unlike a loan where the borrower owns the car from day one.',
      alt: 'Car moves to the central bay for the lessee to use, while the ownership key stays on the owner platform.',
      focus: ['lessee', 'deed'],
      sceneState: { keyOwner: 'owner', transferred: false },
    },
    {
      id: 's3',
      title: 'Who pays for damage or breakdown?',
      explain:
        'Because ownership carries risk, the owner bears structural maintenance and accidental total loss. The lessee pays for routine fuel and any damage caused by misuse or negligence.',
      alt: 'Maintenance shield highlights Owner for structural faults or Lessee for misuse.',
      focus: ['shield', 'asset'],
      ruleCard: {
        arabic: 'الخراج بالضمان',
        transliteration: 'Al-kharaj bil-daman',
        gloss: 'Entitlement to yield follows bearing liability',
        ruling: 'The lessor must handle ownership-related repairs to justify collecting rent.',
        status: 'obligatory',
      },
      sceneState: { keyOwner: 'owner', transferred: false },
      dynamicNote: (i) => {
        const dmg = String(i.damageType ?? 'none');
        if (dmg === 'structural') {
          return 'Structural / ownership defect: Owner (lessor) pays for repair; if the asset becomes unusable through no fault of the lessee, rent stops.';
        }
        if (dmg === 'misuse') {
          return 'User misuse / negligence: Lessee bears repair liability because the damage arose from breach of care.';
        }
        return 'Select a maintenance event above to inspect who bears repair costs.';
      },
    },
    {
      id: 's4',
      title: 'Ijara wa Iqtina: lease ending in ownership',
      explain:
        'Islamic banks often pair a lease with a separate unilateral promise to gift or sell the asset at lease end ({{ijara-wa-iqtina}}). Combining both into one binding condition is disputed.',
      alt: 'In lease-to-own mode, a separate transfer deed bridges the asset to the lessee at term end.',
      focus: ['deed', 'lessee'],
      ruleCard: {
        arabic: 'إجارة منتهية بالتمليك',
        transliteration: 'Ijara muntahia bittamleek',
        gloss: 'Lease ending in ownership transfer',
        ruling: 'Permitted by AAOIFI when ownership transfers via a separate gift or sale contract.',
        status: 'disputed',
      },
      verifyKeys: ['ijara-transfer'],
      sceneState: { keyOwner: 'transfer', transferred: true },
      dynamicNote: (i) =>
        i.mode === 'iqtina'
          ? 'Lease-to-own active: at the end of the term, a separate gift/sale deed transfers ownership key to the lessee.'
          : 'Plain Ijara active: at the end of the lease, the car returns to the owner.',
    },
    {
      id: 's5',
      title: 'How banks adjust rent over long terms',
      explain:
        'For 15–25 year home leases, Islamic banks often reset rent periodically (every 1–3 years) using market benchmarks—provoking debate over whether variable rent mirrors floating interest rates.',
      alt: 'Rent meter displays periodic reset windows alongside fixed ownership responsibility.',
      focus: ['owner', 'shield'],
      sceneState: { keyOwner: 'transfer', transferred: true },
    },
  ],
  interaction: [
    {
      kind: 'toggle',
      id: 'mode',
      label: 'Lease model',
      options: [
        { value: 'plain', label: 'Plain Ijara (returns to owner)' },
        { value: 'iqtina', label: 'Ijara wa Iqtina (ends in transfer)' },
      ],
      default: 'plain',
    },
    {
      kind: 'pick',
      id: 'damageType',
      label: 'Test maintenance event',
      options: [
        { value: 'none', label: 'Normal operation' },
        { value: 'structural', label: 'Major engine / roof failure' },
        { value: 'misuse', label: 'Lessee misuse / wreck' },
      ],
      default: 'structural',
    },
  ],
  schoolsDiffer: [
    {
      topic: 'Tying a lease and a future transfer of ownership together',
      positions: [
        {
          school: 'AAOIFI & many contemporary boards',
          view: 'Permit {{ijara-wa-iqtina}} provided the lease contract and the final gift/sale transfer are legally separate documents.',
        },
        {
          school: 'Critics & strict classical view',
          view: 'Warn against combining two interdependent contracts (sale + lease) in one deal, or shifting major maintenance onto the lessee in practice.',
        },
      ],
    },
  ],
  classicalVsModern:
    'Classically, ijara governed hiring workers, renting houses, or leasing pack animals with clear owner liability for major repairs. Modern Islamic banks adapted it into equipment and home financing, where Sharia audits check that banks do not quietly push all ownership repairs onto customers.',
  sources: [
    { title: "Shari'ah Standard No. 9: Ijarah and Ijarah Muntahia Bittamleek", author: 'AAOIFI', type: 'standard' },
    { title: 'Al-Hidaya', author: 'Al-Marghinani', type: 'classical', note: 'Classical Hanafi rules on hire and lease' },
  ],
  verify: [
    { key: 'ijara-transfer', claim: 'Specific drafting conditions separating lease from final gift/sale in AAOIFI SS 9.' },
  ],
  quiz: [
    {
      id: 'q1',
      prompt: 'In a valid Ijara, who is responsible for major structural maintenance needed to keep the asset usable?',
      options: [
        { id: 'a', text: 'The owner (lessor)' },
        { id: 'b', text: 'Always the tenant, even for hidden structural defects' },
        { id: 'c', text: 'Neither party' },
      ],
      correctId: 'a',
      explanation: 'Because the owner retains title and collects rent for the asset\'s serviceability, ownership maintenance rests on the owner.',
    },
    {
      id: 'q2',
      prompt: 'What makes Ijara wa Iqtina different from plain Ijara?',
      options: [
        { id: 'a', text: 'It ends with a separate gift or sale transferring ownership to the lessee' },
        { id: 'b', text: 'It bans paying rent' },
        { id: 'c', text: 'It turns the lease into a cash loan' },
      ],
      correctId: 'a',
      explanation: 'Ijara wa Iqtina pairs leasing with a separate transfer mechanism at the conclusion of the lease term.',
    },
    {
      id: 'q3',
      prompt: 'When is the lessee liable for damage to a leased asset?',
      options: [
        { id: 'a', text: 'When damage results from the lessee\'s misuse or negligence' },
        { id: 'b', text: 'Never under any circumstance' },
        { id: 'c', text: 'Whenever global interest rates change' },
      ],
      correctId: 'a',
      explanation: 'The lessee acts as a trustee of the leased property and pays for harm caused by negligence or breach of agreed use.',
    },
  ],
  related: ['m2-1-loan-vs-murabaha-vs-mudarabah', 'm4-1-sukuk-vs-bond'],
};
