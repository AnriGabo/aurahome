import React, { useContext, useEffect, useRef, useState } from 'react';
import { ModalContext } from '../../../context/ModalContext';
// import { LanguageContext } from '../../../context/LanguageContext';
// import type { TranslationKey } from '../../../types/i18n.types';

// CSS from styles.css:
// .floating-cta: position fixed, bottom 2rem, right 2rem, z-index var(--z-float)
//   opacity 0, translateY(12px), pointer-events none, transition 0.4s var(--ease-rev)
// .floating-cta.is-visible: opacity 1, translateY(0), pointer-events auto
// .floating-cta__btn: display flex, align-items center, gap 0.65rem, padding 0.85rem 1.5rem
//   background var(--c-dark), color var(--c-white), border-radius 50px
//   font-size 0.78rem, font-weight 500, letter-spacing 0.08em, uppercase
//   box-shadow 0 8px 32px rgba(28,22,18,0.3)
// .floating-cta__icon: 0.65rem, color var(--c-accent)
// @media (max-width: 640px): .floating-cta__text { display: none }
// Trigger: IntersectionObserver on #hero, threshold 0.1 → is-visible when NOT intersecting

const FloatingCta: React.FC = () => {
  const { openModal } = useContext(ModalContext);
  // const { t }        = useContext(LanguageContext);
  const [visible, setVisible] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      className={`floating-cta${visible ? ' is-visible' : ''}`}
      id="floating-cta"
      aria-hidden={!visible}
    >
      <button
        ref={btnRef}
        className="floating-cta__btn js-open-modal"
        aria-label="Book a private viewing"
        onClick={() => openModal(btnRef.current)}
      >
        <span className="floating-cta__icon" aria-hidden="true">✦</span>
        {/* <span className="floating-cta__text">{t('cta.book' as TranslationKey)}</span> */}
      </button>
    </div>
  );
};

export default FloatingCta;
