import type { LangCode } from '../languages';
import { useI18n } from '../I18nContext';
import type { AllScenesStrings } from './types';
import { SCENE_STRINGS_AR, SCENE_STRINGS_EN } from './en_ar';
import { SCENE_STRINGS_DE, SCENE_STRINGS_FR } from './fr_de';
import { SCENE_STRINGS_ES, SCENE_STRINGS_PT } from './es_pt';
import { SCENE_STRINGS_JA, SCENE_STRINGS_ZH } from './zh_ja';
import { SCENE_STRINGS_ID, SCENE_STRINGS_KO, SCENE_STRINGS_TR } from './ko_tr_id';

export const SCENE_STRINGS_BY_LANG: Record<LangCode, AllScenesStrings> = {
  en: SCENE_STRINGS_EN,
  ar: SCENE_STRINGS_AR,
  fr: SCENE_STRINGS_FR,
  de: SCENE_STRINGS_DE,
  es: SCENE_STRINGS_ES,
  pt: SCENE_STRINGS_PT,
  zh: SCENE_STRINGS_ZH,
  ja: SCENE_STRINGS_JA,
  ko: SCENE_STRINGS_KO,
  tr: SCENE_STRINGS_TR,
  id: SCENE_STRINGS_ID,
};

export function useSceneStrings<K extends keyof AllScenesStrings>(sceneKey: K): AllScenesStrings[K] {
  const { lang } = useI18n();
  return (SCENE_STRINGS_BY_LANG[lang] ?? SCENE_STRINGS_EN)[sceneKey];
}
