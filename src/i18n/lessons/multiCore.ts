import type { LangCode } from '../languages';
import type { LessonTranslation } from '../types';
import { MULTI_CORE_EU } from './multiCoreEu';
import { MULTI_CORE_ASIA } from './multiCoreAsia';

import { FR_LESSONS_0_2 } from './fr_0_2';
import { FR_LESSONS_3_6 } from './fr_3_6';
import { DE_LESSONS_0_2 } from './de_0_2';
import { DE_LESSONS_3_6 } from './de_3_6';
import { ES_LESSONS_0_2 } from './es_0_2';
import { ES_LESSONS_3_6 } from './es_3_6';
import { PT_LESSONS_0_2 } from './pt_0_2';
import { PT_LESSONS_3_6 } from './pt_3_6';

import { ZH_LESSONS_0_2 } from './zh_0_2';
import { ZH_LESSONS_3_6 } from './zh_3_6';
import { JA_LESSONS_0_2 } from './ja_0_2';
import { JA_LESSONS_3_6 } from './ja_3_6';
import { KO_LESSONS_0_2 } from './ko_0_2';
import { KO_LESSONS_3_6 } from './ko_3_6';
import { TR_LESSONS_0_2 } from './tr_0_2';
import { TR_LESSONS_3_6 } from './tr_3_6';
import { ID_LESSONS_0_2 } from './id_0_2';
import { ID_LESSONS_3_6 } from './id_3_6';

export const MULTI_CORE: Partial<Record<LangCode, Record<string, LessonTranslation>>> = {
  fr: { ...MULTI_CORE_EU.fr, ...FR_LESSONS_0_2, ...FR_LESSONS_3_6 },
  de: { ...MULTI_CORE_EU.de, ...DE_LESSONS_0_2, ...DE_LESSONS_3_6 },
  es: { ...MULTI_CORE_EU.es, ...ES_LESSONS_0_2, ...ES_LESSONS_3_6 },
  pt: { ...MULTI_CORE_EU.pt, ...PT_LESSONS_0_2, ...PT_LESSONS_3_6 },
  zh: { ...MULTI_CORE_ASIA.zh, ...ZH_LESSONS_0_2, ...ZH_LESSONS_3_6 },
  ja: { ...MULTI_CORE_ASIA.ja, ...JA_LESSONS_0_2, ...JA_LESSONS_3_6 },
  ko: { ...MULTI_CORE_ASIA.ko, ...KO_LESSONS_0_2, ...KO_LESSONS_3_6 },
  tr: { ...MULTI_CORE_ASIA.tr, ...TR_LESSONS_0_2, ...TR_LESSONS_3_6 },
  id: { ...MULTI_CORE_ASIA.id, ...ID_LESSONS_0_2, ...ID_LESSONS_3_6 },
};
