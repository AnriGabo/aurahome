import type { en } from '../i18n/en';

export type Language = 'en' | 'ka' | 'ru';

// Recursively produces all valid dot-notation key paths from a nested object.
// Leaf values (strings) return the key as-is; object values recurse.
type DotNotation<T, K extends keyof T = keyof T> =
  K extends string
    ? T[K] extends Record<string, unknown>
      ? `${K}.${DotNotation<T[K]>}`
      : K
    : never;

export type TranslationKey = DotNotation<typeof en>;

// Mutable version of en's shape with all leaf values widened to string.
// Used to type ka.ts and ru.ts without requiring exact string literals.
type DeepString<T> = {
  [K in keyof T]: T[K] extends object ? DeepString<T[K]> : string;
};
export type Translations = DeepString<typeof en>;
