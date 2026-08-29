import type { TranslationKey } from './i18n.types';

export type InteriorStyle = 'beige' | 'color' | 'minimalism' | 'classical' | 'Loft';

export interface InteriorImage {
  src: string;
  alt: string;
}

export interface InteriorData {
  id: InteriorStyle;
  labelKey: TranslationKey;
  titleKey: TranslationKey;
  textKey: TranslationKey;
  // Four gallery slots. An entry with an empty `src` renders as a placeholder
  // box, so a tab can ship with some or all slots waiting for real photos.
  images: [InteriorImage, InteriorImage, InteriorImage, InteriorImage];
}
