import type { TranslationKey } from './i18n.types';

export type AmenityTab = 'wellness' | 'sport' | 'family' | 'outdoor';

export interface AmenityData {
  id: AmenityTab;
  labelKey: TranslationKey;
  titleKey: TranslationKey;
  textKey: TranslationKey;
  items: [TranslationKey, TranslationKey, TranslationKey, TranslationKey];
  image: string;
  imageAlt: string;
}
