import type { LangCode } from './languages';
import { GLOSSARY_AR_EU, type GlossaryOverride } from './glossary_ar_eu';
import { GLOSSARY_ASIA } from './glossary_asia';

export type { GlossaryOverride };

export const GLOSSARY_TRANSLATIONS: Partial<Record<LangCode, Record<string, GlossaryOverride>>> = {
  ...GLOSSARY_AR_EU,
  ...GLOSSARY_ASIA,
};
