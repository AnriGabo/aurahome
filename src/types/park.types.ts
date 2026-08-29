import type { TranslationKey } from './i18n.types';

export type ParkZoneId = 'wellness' | 'sport' | 'family' | 'nature' | 'arrival';

export interface ParkZone {
  id: ParkZoneId;
  index: number;
  keyLabelKey: TranslationKey;
  nameKey: TranslationKey;
  tagKey: TranslationKey;
  descKey: TranslationKey;
  features: [TranslationKey, TranslationKey, TranslationKey, TranslationKey];
}
