// Simplified Mirath (Islamic Inheritance) calculation engine scoped strictly to docs/05_CONTENT_REFERENCE.md.
// Never silently computes an unsupported case: flags Umariyyatayn, Radd, and out-of-scope heirs with "This case needs a scholar".

export interface MirathInput {
  estate: number;
  wasiyyahPct: number; // 0..33
  husband: boolean;
  wife: boolean;
  mother: boolean;
  father: boolean;
  sons: number; // 0..4
  daughters: number; // 0..4
  outOfScopeHeirs?: boolean;
}

export interface MirathShare {
  id: string;
  label: string;
  fractionLabel: string;
  numerator: number;
  denominator: number;
  ratio: number;
  amount: number;
  why: string;
}

export interface MirathResult {
  status: 'ok' | 'awl' | 'needs-scholar' | 'invalid';
  notice?: string;
  netAfterWasiyyah: number;
  wasiyyahAmount: number;
  shares: MirathShare[];
  isAwl: boolean;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function simplify(n: number, d: number): [number, number] {
  if (n === 0) return [0, 1];
  const g = gcd(n, d);
  return [n / g, d / g];
}

export function calculateMirath(input: MirathInput): MirathResult {
  const estate = Math.max(0, Number(input.estate || 0));
  const wasiyyahPct = Math.min(33, Math.max(0, Number(input.wasiyyahPct || 0)));
  const wasiyyahAmount = Math.round((estate * wasiyyahPct) / 100);
  const net = Math.max(0, estate - wasiyyahAmount);

  const sons = Math.max(0, Math.floor(Number(input.sons || 0)));
  const daughters = Math.max(0, Math.floor(Number(input.daughters || 0)));
  const hasDesc = sons > 0 || daughters > 0;

  if (input.husband && input.wife) {
    return {
      status: 'invalid',
      notice: 'Select either husband or wife (only one spouse can survive a single deceased person).',
      netAfterWasiyyah: net,
      wasiyyahAmount,
      shares: [],
      isAwl: false,
    };
  }

  if (input.outOfScopeHeirs) {
    return {
      status: 'needs-scholar',
      notice: 'This case needs a scholar: siblings, grandparents, uncles, grandchildren, or disputed heirs are outside this simplified calculator.',
      netAfterWasiyyah: net,
      wasiyyahAmount,
      shares: [],
      isAwl: false,
    };
  }

  if (!input.husband && !input.wife && !input.mother && !input.father && sons === 0 && daughters === 0) {
    return {
      status: 'invalid',
      notice: 'Select at least one surviving relative to calculate shares.',
      netAfterWasiyyah: net,
      wasiyyahAmount,
      shares: [],
      isAwl: false,
    };
  }

  // Umariyyatayn special cases: spouse + mother + father with NO descendants
  if ((input.husband || input.wife) && input.mother && input.father && !hasDesc) {
    return {
      status: 'needs-scholar',
      notice: 'This case needs a scholar: spouse + both parents without children is a special classical case (Umariyyatayn).',
      netAfterWasiyyah: net,
      wasiyyahAmount,
      shares: [],
      isAwl: false,
    };
  }

  // Base denominator 24 handles all 1/2, 1/4, 1/8, 1/3, 1/6, 2/3 cleanly
  const BASE = 24;
  interface RawEntry {
    id: string;
    label: string;
    fixedNum24: number;
    why: string;
  }

  const fixedEntries: RawEntry[] = [];

  if (input.husband) {
    fixedEntries.push({
      id: 'husband',
      label: 'Husband',
      fixedNum24: hasDesc ? 6 : 12, // 1/4 or 1/2
      why: hasDesc ? '1/4 fixed share (descendants present)' : '1/2 fixed share (no descendants)',
    });
  }

  if (input.wife) {
    fixedEntries.push({
      id: 'wife',
      label: 'Wife',
      fixedNum24: hasDesc ? 3 : 6, // 1/8 or 1/4
      why: hasDesc ? '1/8 fixed share (descendants present)' : '1/4 fixed share (no descendants)',
    });
  }

  if (input.mother) {
    fixedEntries.push({
      id: 'mother',
      label: 'Mother',
      fixedNum24: hasDesc ? 4 : 8, // 1/6 or 1/3
      why: hasDesc ? '1/6 fixed share (descendants present)' : '1/3 fixed share (no descendants)',
    });
  }

  // Father fixed share if descendants exist
  let fatherFixed24 = 0;
  if (input.father && hasDesc) {
    fatherFixed24 = 4; // 1/6
    fixedEntries.push({
      id: 'father',
      label: 'Father',
      fixedNum24: 4,
      why: sons > 0 ? '1/6 fixed share (son present)' : '1/6 fixed share + any residue (daughters only)',
    });
  }

  // Daughters fixed share ONLY when no sons exist
  if (daughters > 0 && sons === 0) {
    fixedEntries.push({
      id: 'daughters',
      label: daughters === 1 ? '1 Daughter' : `${daughters} Daughters`,
      fixedNum24: daughters === 1 ? 12 : 16, // 1/2 or 2/3
      why: daughters === 1 ? '1/2 fixed share (sole daughter, no sons)' : '2/3 fixed share split equally (no sons)',
    });
  }

  const fixedSum24 = fixedEntries.reduce((s, e) => s + e.fixedNum24, 0);

  // Case 1: Awl (fixed shares exceed 24/24)
  if (fixedSum24 > BASE) {
    const shares: MirathShare[] = fixedEntries.map((e) => {
      const [sn, sd] = simplify(e.fixedNum24, fixedSum24);
      const ratio = e.fixedNum24 / fixedSum24;
      return {
        id: e.id,
        label: e.label,
        fractionLabel: `${sn}/${sd}`,
        numerator: sn,
        denominator: sd,
        ratio,
        amount: Math.round(net * ratio),
        why: `${e.why} — reduced proportionally via 'Awl`,
      };
    });

    return {
      status: 'awl',
      notice: `Awl applied: fixed shares totaled ${fixedSum24 / 2}/12 (> 100%), so every fixed share scales down proportionally.`,
      netAfterWasiyyah: net,
      wasiyyahAmount,
      shares,
      isAwl: true,
    };
  }

  const remainder24 = BASE - fixedSum24;

  // Determine residuary ('Asabah): Sons (+ daughters 2:1), or Father if no sons
  const hasResiduary = sons > 0 || input.father;

  if (remainder24 > 0 && !hasResiduary) {
    // Radd case (fixed shares < 1 and no residuary) -> show "This case needs a scholar" per docs/05
    const shares: MirathShare[] = fixedEntries.map((e) => {
      const [sn, sd] = simplify(e.fixedNum24, BASE);
      const ratio = e.fixedNum24 / BASE;
      return {
        id: e.id,
        label: e.label,
        fractionLabel: `${sn}/${sd}`,
        numerator: sn,
        denominator: sd,
        ratio,
        amount: Math.round(net * ratio),
        why: e.why,
      };
    });
    const [rn, rd] = simplify(remainder24, BASE);
    return {
      status: 'needs-scholar',
      notice: `This case needs a scholar: fixed shares leave a ${rn}/${rd} surplus with no residuary heir (Radd).`,
      netAfterWasiyyah: net,
      wasiyyahAmount,
      shares,
      isAwl: false,
    };
  }

  // Build final shares with residuary allocation
  const finalMap: Record<string, { label: string; num: number; den: number; why: string }> = {};
  for (const e of fixedEntries) {
    finalMap[e.id] = { label: e.label, num: e.fixedNum24, den: BASE, why: e.why };
  }

  if (remainder24 > 0) {
    if (sons > 0) {
      // Children share residue 2:1 (male = 2 parts, female = 1 part)
      const totalParts = sons * 2 + daughters;
      const sonsNum = remainder24 * (sons * 2);
      const den = BASE * totalParts;
      finalMap['sons'] = {
        label: sons === 1 ? '1 Son' : `${sons} Sons`,
        num: sonsNum,
        den,
        why: daughters > 0 ? 'Residuary (2:1 share ratio with daughters)' : 'Residuary heir (takes remainder)',
      };
      if (daughters > 0) {
        const dNum = remainder24 * daughters;
        finalMap['daughters'] = {
          label: daughters === 1 ? '1 Daughter' : `${daughters} Daughters`,
          num: dNum,
          den,
          why: 'Residuary with son(s) at 2:1 male-to-female ratio',
        };
      }
    } else if (input.father) {
      // Father takes full residue (added to 1/6 if daughters exist, or full residue if no descendants)
      if (fatherFixed24 > 0) {
        finalMap['father'] = {
          label: 'Father',
          num: fatherFixed24 + remainder24,
          den: BASE,
          why: '1/6 fixed share + remaining residue (no sons)',
        };
      } else {
        finalMap['father'] = {
          label: 'Father',
          num: remainder24,
          den: BASE,
          why: 'Residuary heir (no descendants)',
        };
      }
    }
  }

  const shares: MirathShare[] = Object.entries(finalMap).map(([id, entry]) => {
    const [sn, sd] = simplify(entry.num, entry.den);
    const ratio = entry.num / entry.den;
    return {
      id,
      label: entry.label,
      fractionLabel: `${sn}/${sd}`,
      numerator: sn,
      denominator: sd,
      ratio,
      amount: Math.round(net * ratio),
      why: entry.why,
    };
  });

  return {
    status: 'ok',
    netAfterWasiyyah: net,
    wasiyyahAmount,
    shares,
    isAwl: false,
  };
}
