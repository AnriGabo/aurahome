import type { TranslationKey } from './i18n.types';

export type ResidenceType = 'variant1' | 'variant2' | 'variant3' | 'variant4' | 'variant5';

export interface ResidenceSpec {
  value: number | string;
  unit: TranslationKey;
}

export interface ResidenceData {
  id: ResidenceType;
  labelKey: TranslationKey;
  image: string; // public path, e.g. '/assets/apt/variant1-3d.jpg'
  imageAlt: string;
  badge: TranslationKey;
  specs: ResidenceSpec[];
  descKey: TranslationKey;
}
