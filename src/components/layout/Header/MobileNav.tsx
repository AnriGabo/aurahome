import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { LanguageContext } from '../../../context/LanguageContext';
// import { ModalContext } from '../../../context/ModalContext';
import type { Language } from '../../../types/i18n.types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const MobileNav: React.FC<Props> = ({ isOpen, onClose }) => {
  const { t, language, setLanguage } = useContext(LanguageContext);
  // const { openModal } = useContext(ModalContext);

  const langs: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'ka', label: 'ქართული' },
    { code: 'ru', label: 'Русский' },
  ];

  const handleLink = () => onClose();

  return (
    <div
      className="mobile-nav"
      id="mobile-nav"
      aria-hidden={!isOpen}
    >
      {/* Contact intentionally excluded here — mobile uses the dedicated
          phone-call icon beside the burger button instead. */}
      <nav className="mobile-nav__links" aria-label="Mobile navigation">
        <a href="#concept" className="mobile-nav__link" onClick={handleLink}>{t('nav.concept')}</a>
        <a href="#park" className="mobile-nav__link" onClick={handleLink}>{t('nav.park')}</a>
        <NavLink to="/apartament" className="mobile-nav__link" onClick={handleLink}>{t('nav.apartments')}</NavLink>
        <NavLink to="/video_gallery" className="mobile-nav__link" onClick={handleLink}>{t('nav.videos')}</NavLink>
        <a href="#interiors" className="mobile-nav__link" onClick={handleLink}>{t('nav.interiors')}</a>
        <a href="#gallery" className="mobile-nav__link" onClick={handleLink}>{t('nav.gallery')}</a>
      </nav>
      <div className="mobile-nav__lang" role="group" aria-label="Language">
        {langs.map(({ code, label }) => (
          <button
            key={code}
            type="button"
            className={`mobile-lang${language === code ? ' is-active' : ''}`}
            onClick={() => setLanguage(code)}
          >
            {label}
          </button>
        ))}
      </div>
      {/* <button
        className="btn btn--primary mobile-nav__cta"
        onClick={() => { onClose(); openModal(); }}
      >
        {t('cta.book')}
      </button> */}
    </div>
  );
};

export default MobileNav;
