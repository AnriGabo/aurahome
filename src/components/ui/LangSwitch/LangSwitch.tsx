import React, { useContext, useEffect, useRef, useState } from 'react';
import { LanguageContext } from '../../../context/LanguageContext';
import type { Language } from '../../../types/i18n.types';

// CSS values from styles.css:
// .lang-switch__toggle: border 1.5px solid rgba(255,255,255,0.32), font-size 0.72rem, padding 0.5rem 0.7rem
// .lang-switch__menu: top calc(100% + 0.6rem), min-width 148px, box-shadow 0 18px 40px -18px rgba(28,22,18,0.35)
// .lang-switch__chev: 4px CSS triangle, rotates 180deg when open
// All open/close via .is-open class on .lang-switch

const langs: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'ka', label: 'ქართული' },
  { code: 'ru', label: 'Русский' },
];

const LABELS: Record<Language, string> = { en: 'EN', ka: 'KA', ru: 'RU' };

const LangSwitch: React.FC = () => {
  const { language, setLanguage } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [isOpen]);

  return (
    <div ref={ref} className={`lang-switch${isOpen ? ' is-open' : ''}`} id="lang-switch">
      <button
        className="lang-switch__toggle"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select language"
        onClick={() => setIsOpen(prev => !prev)}
      >
        <svg
          className="lang-switch__globe"
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
        </svg>
        <span className="lang-switch__current">{LABELS[language]}</span>
        <span className="lang-switch__chev" aria-hidden="true" />
      </button>

      <ul className="lang-switch__menu" role="listbox" aria-label="Language">
        {langs.map(({ code, label }) => (
          <li key={code} role="none">
            <button
              type="button"
              role="option"
              className={`lang-switch__opt${language === code ? ' is-active' : ''}`}
              aria-selected={language === code}
              onClick={() => { setLanguage(code); setIsOpen(false); }}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LangSwitch;
