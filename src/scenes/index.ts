import type React from 'react';
import type { SceneProps } from '../types/types';
import { M0_1_WhatIsShariaScene } from './m0-1-what-is-sharia';
import { M0_2_UsulAlFiqhScene } from './m0-2-usul-al-fiqh';
import { M0_3_MaqasidScene } from './m0-3-maqasid';
import { M1_1_RibaScene } from './m1-1-riba';
import { M1_2_GhararScene } from './m1-2-gharar';
import { M1_3_MaysirScene } from './m1-3-maysir';
import { M1_4_ContractGateScene } from './m1-4-contract-validity-gate';
import { M2_1_LoanMurabahaMudarabahScene } from './m2-1-loan-vs-murabaha-vs-mudarabah';
import { M2_2_PartnershipScene } from './m2-2-mudarabah-musharakah';
import { M2_3_IjaraScene } from './m2-3-ijara';
import { M2_4_SalamScene } from './m2-4-salam';
import { M2_5_IstisnaScene } from './m2-5-istisna';
import { M3_1_ZakatScene } from './m3-1-zakat';
import { M3_2_WaqfScene } from './m3-2-waqf';
import { M3_3_MirathScene } from './m3-3-mirath';
import { M3_4_BaytAlMalScene } from './m3-4-bayt-al-mal';
import { M4_1_SukukVsBondScene } from './m4-1-sukuk-vs-bond';
import { M4_2_TakafulScene } from './m4-2-takaful';
import { M4_3_IslamicBankScene } from './m4-3-islamic-bank-structure';
import { M5_1_UmarIIScene } from './m5-1-umar-ii-and-the-treasury';
import { M5_2_TradeRoutesScene } from './m5-2-golden-age-trade-routes';
import { M5_3_MuhtasibScene } from './m5-3-the-muhtasib';
import { M6_1_SevenDomainScene } from './m6-1-seven-domain-board';
import { M6_2_CountryLensScene } from './m6-2-country-lens';

export const scenes: Record<string, React.FC<SceneProps>> = {
  'm0-1-what-is-sharia': M0_1_WhatIsShariaScene,
  'm0-2-usul-al-fiqh': M0_2_UsulAlFiqhScene,
  'm0-3-maqasid': M0_3_MaqasidScene,
  'm1-1-riba': M1_1_RibaScene,
  'm1-2-gharar': M1_2_GhararScene,
  'm1-3-maysir': M1_3_MaysirScene,
  'm1-4-contract-validity-gate': M1_4_ContractGateScene,
  'm2-1-loan-vs-murabaha-vs-mudarabah': M2_1_LoanMurabahaMudarabahScene,
  'm2-2-mudarabah-musharakah': M2_2_PartnershipScene,
  'm2-3-ijara': M2_3_IjaraScene,
  'm2-4-salam': M2_4_SalamScene,
  'm2-5-istisna': M2_5_IstisnaScene,
  'm3-1-zakat': M3_1_ZakatScene,
  'm3-2-waqf': M3_2_WaqfScene,
  'm3-3-mirath': M3_3_MirathScene,
  'm3-4-bayt-al-mal': M3_4_BaytAlMalScene,
  'm4-1-sukuk-vs-bond': M4_1_SukukVsBondScene,
  'm4-2-takaful': M4_2_TakafulScene,
  'm4-3-islamic-bank-structure': M4_3_IslamicBankScene,
  'm5-1-umar-ii-and-the-treasury': M5_1_UmarIIScene,
  'm5-2-golden-age-trade-routes': M5_2_TradeRoutesScene,
  'm5-3-the-muhtasib': M5_3_MuhtasibScene,
  'm6-1-seven-domain-board': M6_1_SevenDomainScene,
  'm6-2-country-lens': M6_2_CountryLensScene,
};
