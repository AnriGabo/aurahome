import type { TranslationKey } from '../types/i18n.types';
import Video01 from "../Video/AuraVideo01.mp4"

export interface VideoFilm {
  id: string;
  /** Plate number shown on the card — editorial, not derived from the index
   *  so reordering the array can't silently renumber the films. */
  plate: string;
  src: string;
  poster: string;
  /** One-word caption, borrowed from the Interiors tabs so the two surfaces
   *  can never name the same style differently. */
  tagKey: TranslationKey;
}

export const VIDEO_FILMS: VideoFilm[] = [
  {
    id:"minimalizm",
    plate: '01',
    src: Video01,
    poster: '/assets/video/minimalizm-poster.webp',
    tagKey: '' as TranslationKey,
  },
  {
    id: 'loft',
    plate: '02',
    src: '/assets/video/loft.mp4',
    poster: '/assets/video/loft-poster.webp',
    tagKey: '' as TranslationKey,
  },
];
