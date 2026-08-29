import React, { createContext, useState, useCallback, useEffect } from 'react';
import type { Language, TranslationKey, Translations } from '../types/i18n.types';
import { en } from '../i18n/en';
import { ka } from '../i18n/ka';
import { ru } from '../i18n/ru';

const STORAGE_KEY = 'aura-lang';

const dictionaries: Record<Language, Translations> = { en, ka, ru };

// Per-language document head. index.html ships Georgian defaults; this keeps
// <title>, <meta description>, OG/Twitter and <html lang> in sync with the
// active language on the client. (Indexing each language separately still
// requires the language to be reflected in the URL — see the SEO notes.)
const SEO_BY_LANG: Record<
  Language,
  { lang: string; locale: string; title: string; description: string }
> = {
  ka: {
    lang: 'ka',
    locale: 'ka_GE',
    title: 'AuraHome — თბილისის პირველი კომპლექსი პარკის გარშემო | საბურთალო',
    description:
      'AuraHome — თბილისში პირველი საცხოვრებელი კომპლექსი, აშენებული პარკის გარშემო. აღმოაჩინე ცხოვრების ახალი თავი.',
  },
  en: {
    lang: 'en',
    locale: 'en_US',
    title: "AuraHome — Tbilisi's First Residential Complex Around a Park",
    description:
      "AuraHome — Tbilisi's first residential complex built around a park. Low-rise architecture, car-free grounds, minutes from Saburtalo.",
  },
  ru: {
    lang: 'ru',
    locale: 'ru_RU',
    title: 'AuraHome — первый в Тбилиси жилой комплекс вокруг парка',
    description:
      'AuraHome — первый в Тбилиси жилой комплекс, построенный вокруг парка. Малоэтажная застройка, территория без машин, рядом с Сабуртало.',
  },
};

function setMetaContent(selector: string, content: string): void {
  document.querySelector(selector)?.setAttribute('content', content);
}

function detectLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
  if (stored && stored in dictionaries) return stored;
  const nav = navigator.language.slice(0, 2).toLowerCase();
  if (nav === 'ka') return 'ka';
  if (nav === 'ru') return 'ru';
  return 'en';
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => undefined,
  t: (key) => key as string,
});

interface Props {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<Props> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(detectLanguage);

  const setLanguage = useCallback((lang: Language) => {
    localStorage.setItem(STORAGE_KEY, lang);
    setLanguageState(lang);
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => {
      const parts = (key as string).split('.');
      let node: unknown = dictionaries[language];

      for (let i = 0; i < parts.length; i++) {
        if (typeof node !== 'object' || node === null) return key as string;

        const val = (node as Record<string, unknown>)[parts[i]];

        if (typeof val === 'string') {
          // Reached a string leaf. If this is the last segment, done.
          if (i === parts.length - 1) return val;
          // More segments remain but the current value is already a string.
          // This happens for form keys like 'form.name' vs 'form.name.ph':
          // the sibling 'name.ph' is stored as a compound flat key on the
          // parent node. Try looking it up directly.
          const flatKey = parts.slice(i).join('.');
          const flat = (node as Record<string, unknown>)[flatKey];
          return typeof flat === 'string' ? flat : key as string;
        }

        node = val;
      }

      return typeof node === 'string' ? node : key as string;
    },
    [language],
  );

  useEffect(() => {
    const seo = SEO_BY_LANG[language];
    document.documentElement.lang = seo.lang;
    document.documentElement.classList.toggle('lang-ka', language === 'ka');
    document.title = seo.title;
    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[property="og:title"]', seo.title);
    setMetaContent('meta[property="og:description"]', seo.description);
    setMetaContent('meta[property="og:locale"]', seo.locale);
    setMetaContent('meta[name="twitter:title"]', seo.title);
    setMetaContent('meta[name="twitter:description"]', seo.description);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
