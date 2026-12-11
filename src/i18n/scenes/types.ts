export interface AllScenesStrings {
  m0_1: {
    shariaPath: string;
    quran: string;
    sunnah: string;
    usul: string;
    branches: {
      hanafi: string;
      maliki: string;
      shafii: string;
      hanbali: string;
      jafari: string;
    };
    codifications: string;
    majallaNote: string;
  };
  m0_2: {
    tiers: {
      quran: string;
      sunnah: string;
      ijma: string;
      qiyas: string;
    };
    juristMethod: string;
    questions: {
      wallet: string;
      company: string;
      mortgage: string;
      fallback: string;
    };
    schoolLensTitle: string;
    schools: Record<'hanafi' | 'maliki' | 'shafii' | 'hanbali', { name: string; tools: [string, string] }>;
  };
  m0_3: {
    priorityTier: (tierLabel: string) => string;
    tierLabels: {
      daruriyyat: string;
      hajiyyat: string;
      tahsiniyyat: string;
    };
    rings: {
      mal: string;
      nasl: string;
      aql: string;
      nafs: string;
      din: string;
    };
    cards: {
      'ban-riba': string;
      'nikah-contract': string;
      'ban-intoxicants': string;
      'emergency-food': string;
    };
  };
  m1_1: {
    debtVine: string;
    sharedField: string;
    debtChartTitle: (rate: number, years: number) => string;
    investorChartTitle: (outcomeStr: string) => string;
    whoBearsLoss: string;
    loanLoss: (pct: number) => string;
    sharingLoss: (pct: number) => string;
  };
  m1_2: {
    verdictValid: string;
    verdictTolerated: string;
    verdictDefective: string;
    contractSpec: string;
    unknownLabel: (val: string) => string;
    unknownValues: Record<'none' | 'subject' | 'price' | 'delivery', string>;
    caseLabel: (val: string) => string;
    contractValues: Record<'fish' | 'car' | 'salam' | 'rental', string>;
    heavyFog: string;
    lightClear: string;
  };
  m1_3: {
    zeroSumPot: string;
    stakePot: string;
    playerA: string;
    winner: string;
    playerB: string;
    valueChain: string;
    capital: string;
    rawGoods: string;
    customer: string;
    contestedCasesTitle: string;
    contestedCasesList: string;
  };
  m1_4: {
    gateRiba: string;
    gateGharar: string;
    gateMaysir: string;
    gateHalal: string;
    contract: string;
    flagRiba: string;
    flagGharar: string;
    flagMaysir: string;
    flagHalal: string;
    flaggedBanner: (reasons: string) => string;
    passedBanner: string;
  };
  m2_1: {
    sellerTitle: string;
    bankTitle: string;
    buyerTitle: string;
    kVal: (n: number) => string;
    damageBank: string;
    damageBuyer: string;
    damageSeller: string;
    damageVenture: string;
    investorLabel: string;
    bankFinancier: string;
    entrepreneurLabel: string;
    buyerLabel: string;
    carSeller: string;
    formVsSubstanceTitle: string;
    formVsSubstanceDesc: string;
    riskMeterTitle: string;
    scenarios: Record<'loan' | 'murabaha' | 'mudarabah', string>;
    barInvestor: string;
    barBank: string;
    barManager: string;
    barBuyer: string;
    barSeller: string;
  };
  m2_2: {
    musharakahField: string;
    mudarabahField: string;
    seed60: string;
    seed100: string;
    seed40: string;
    management: string;
    partnerA: string;
    partnerB: string;
    k60: string;
    k100: string;
    k40: string;
    laborSkill: string;
    settlementProfit: (pct: number) => string;
    settlementLoss: (pct: number) => string;
    ratioLabel: (a: number, b: number) => string;
    partnerAShare: (val: string) => string;
    partnerBShare: (val: string) => string;
    losesUnpaidLabor: string;
  };
  m2_3: {
    ownerLessor: string;
    userLessee: string;
    monthlyRent: string;
    leasedAsset: string;
    transferredTitle: string;
    titleStaysOwner: string;
    ruleTitle: string;
    ruleStructural: string;
    ruleMisuse: string;
    ruleNormal: string;
  };
  m2_4: {
    t0Planting: string;
    growingSeason: string;
    t1Harvest: string;
    buyer: string;
    farmer: string;
    vagueSpec: string;
    grade1Wheat: (tons: number) => string;
    tonsShort: (tons: number) => string;
    invalidUndefined: string;
    defectiveBanner: string;
    specifiedBanner: (tons: number, payStr: string) => string;
  };
  m2_5: {
    client: string;
    builder: string;
    progressFloors: (milestones: number) => string;
    paymentReleased: (pct: number, isUpfront: boolean) => string;
    upfrontWarning: (remainingPct: number) => string;
    stagedNote: string;
  };
  m3_1: {
    netWealth: (amtStr: string) => string;
    nisabLine: (amtStr: string, stdLabel: string) => string;
    stdGold: string;
    stdSilver: string;
    hawlComplete: string;
    hawlIncomplete: string;
    channelsHeader: (dueStr: string) => string;
    channels: [string, string, string, string, string, string, string, string];
  };
  m3_2: {
    preservedPrincipal: string;
    depletedPrincipal: string;
    spentYear1: string;
    school: string;
    hospital: string;
    cumulativeAtYear: (years: number) => string;
    waqfCompounds: string;
    oneTimeCapped: string;
  };
  m3_3: {
    mother: string;
    father: string;
    husband: string;
    wife: string;
    noSpouse: string;
    sons: (n: number) => string;
    daughters: (n: number) => string;
    willSummary: (pct: number, willAmt: string, netAmt: string) => string;
    distributedShares: string;
    awlHeading: string;
    scholarNoticeHeading: string;
    shareLabels: {
      husband: string;
      wife: string;
      mother: string;
      father: string;
      daughters: (n: number) => string;
      sons: (n: number) => string;
    };
    shareWhy: {
      husbandDesc: string;
      husbandNoDesc: string;
      wifeDesc: string;
      wifeNoDesc: string;
      motherDesc: string;
      motherNoDesc: string;
      fatherSon: string;
      fatherDaughtersOnly: string;
      fatherResidueNoSons: string;
      fatherNoDesc: string;
      daughter1: string;
      daughtersMany: string;
      sonsResidue21: string;
      sonsResidueOnly: string;
      awlSuffix: string;
    };
    notices: {
      bothSpouses: string;
      outOfScope: string;
      noHeirs: string;
      umariyyatayn: string;
      awl: (totalTwelfths: number) => string;
      radd: (rn: number, rd: number) => string;
    };
  };
  m3_4: {
    channels: {
      zakat: string;
      kharaj: string;
      ushr: string;
      jizya: string;
    };
    modernBudget: string;
    earmarkedPockets: string;
    jaridaLedger: string;
    wings: {
      poorDebtors: string;
      judgesSchools: string;
      publicWorks: string;
    };
  };
  m4_1: {
    realAsset: string;
    cashFlow: (pct: number) => string;
    iouBond: string;
    pureLoanClaim: string;
    spv: string;
    assetBasedLabel: string;
    assetBackedLabel: string;
    bondholders: string;
    sukukHolders: string;
    payoffImpactTitle: (kindLabel: string) => string;
    kindLabels: {
      bond: string;
      assetBased: string;
      assetBacked: string;
    };
    descBond: string;
    descAssetBased: string;
    descAssetBacked: string;
    payoffPct: (pct: number) => string;
  };
  m4_2: {
    members: string;
    premiumsSold: string;
    tabarruPledge: string;
    insurerTank: string;
    communalWell: string;
    reserveDraw: (pct: number) => string;
    qardBackup: (pct: number) => string;
    claims: (pct: number) => string;
    insurerProfit: (pct: number) => string;
    wakalaFee: (pct: number) => string;
    profitShort: (pct: number) => string;
    surplusShort: (pct: number) => string;
    surplusReturn: (pct: number) => string;
  };
  m4_3: {
    ssbTitle: string;
    screeningGate: string;
    aaoifiTitle: string;
    aaoifiThresholds: string;
    currentVault: string;
    qardZero: string;
    principalGuaranteed: string;
    investmentVault: string;
    mudarabahPool: string;
    profitSharedAtRisk: string;
    charityPurification: string;
    nonCompliantProfit: string;
    exPostAudit: string;
  };
  m5_1: {
    yearLabels: {
      y717: string;
      y718: string;
      y719: string;
      y720: string;
    };
    yearHeading: (year: number, phase: string) => string;
    provinces: string;
    taxesHalted: string;
    irregularTaxes: string;
    damascusTreasury: string;
    seizedReturned: string;
    palaceCut: string;
    zakatSurplusUses: string;
    surplusItems: string;
    mountainStory: string;
    chronicledAnecdote: string;
    historiographyNote: string;
  };
  m5_2: {
    layers: {
      instruments: string;
      institutions: string;
      debates: string;
    };
    hubs: Record<'cordoba' | 'cairo' | 'baghdad' | 'east', {
      title: string;
      instSub: string;
      otherSub: string;
    }>;
    debatesStrip: string;
    defaultStrip: string;
  };
  m5_3: {
    stalls: Record<'short-weight' | 'hoarding' | 'adulteration' | 'unsafe-building', string>;
    muhtasibTitle: string;
    refersClaim: string;
    immediateCheck: string;
    qadiCourt: string;
    qadiSub: string;
    mazalimCourt: string;
    mazalimSub: string;
  };
  m6_1: {
    rooms: Record<'constitution' | 'methodology' | 'commercial' | 'criminal' | 'family' | 'international' | 'finance', {
      label: string;
      sharia: string;
      modern: string;
    }>;
    wallHeader: (num: string, label: string) => string;
    classicalSharia: string;
    modernCivilCommon: string;
    caseSimulator: string;
    caseTheft: string;
    caseInheritance: string;
    caseContract: string;
    noUniversalCode: string;
    majallaParenthetical: string;
  };
  m6_2: {
    profiles: Record<'malaysia' | 'saudi-arabia' | 'egypt' | 'turkey' | 'uk-finance', {
      name: string;
      region: string;
      familyTag: string;
      financeTag: string;
      criminalTag: string;
    }>;
    dialFamily: string;
    dialFinance: string;
    dialCriminal: string;
    religious: string;
    mixed: string;
    secular: string;
    legendTitle: string;
    legendLine1: string;
    legendLine2: string;
  };
}
