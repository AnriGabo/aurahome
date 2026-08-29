import React, { useContext, useEffect, useRef } from 'react';
import { LanguageContext } from '../../../context/LanguageContext';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import type { TranslationKey } from '../../../types/i18n.types';
import forest from "../../../assets/auranight.jpg"

const LOC_POINTS: TranslationKey[] = [
  'loc.point1' as TranslationKey,
  'loc.point2' as TranslationKey,
  'loc.point3' as TranslationKey,
  'loc.point4' as TranslationKey,
  'loc.point5' as TranslationKey,
];

const Location: React.FC = () => {
  const { t } = useContext(LanguageContext);

  const labelRef  = useRef<HTMLParagraphElement>(null);
  const headRef   = useRef<HTMLHeadingElement>(null);
  const bodyRef   = useRef<HTMLParagraphElement>(null);
  const pointsRef = useRef<HTMLUListElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const wrapRef   = useRef<HTMLDivElement>(null);
  const rafRef    = useRef<number>(0);

  useScrollReveal(labelRef);
  useScrollReveal(headRef,   { delay: 100 });
  useScrollReveal(bodyRef,   { delay: 200 });
  useScrollReveal(pointsRef, { delay: 300 });
  useScrollReveal(visualRef, { delay: 100 });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onEnter = () => {
      wrap.style.transition = 'none';
    };

    const onLeave = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      wrap.style.transition = 'transform 0.5s ease';
      wrap.style.transform  = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
    };

    const onMove = (e: MouseEvent) => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        const rect = wrap.getBoundingClientRect();
        const dx = (e.clientX - rect.left  - rect.width  / 2) / (rect.width  / 2);
        const dy = (e.clientY - rect.top   - rect.height / 2) / (rect.height / 2);
        wrap.style.transform = `perspective(800px) rotateY(${dx * 5}deg) rotateX(${-dy * 4}deg)`;
        rafRef.current = 0;
      });
    };

    wrap.addEventListener('mouseenter', onEnter);
    wrap.addEventListener('mouseleave', onLeave);
    wrap.addEventListener('mousemove',  onMove, { passive: true });

    return () => {
      wrap.removeEventListener('mouseenter', onEnter);
      wrap.removeEventListener('mouseleave', onLeave);
      wrap.removeEventListener('mousemove',  onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section id="location" className="location" aria-labelledby="location-heading">
      <div className="location__layout">

        <div className="location__text">
          <p ref={labelRef} className="section-label reveal">
            {t('loc.label' as TranslationKey)}
          </p>
          <h2
            ref={headRef}
            id="location-heading"
            className="section-headline reveal reveal--d1"
            dangerouslySetInnerHTML={{ __html: t('loc.headline' as TranslationKey) }}
          />
          <p ref={bodyRef} className="location__body reveal reveal--d2">
            {t('loc.body' as TranslationKey)}
          </p>
          <ul ref={pointsRef} className="location__points reveal reveal--d3" aria-label="Location highlights">
            {LOC_POINTS.map((key) => (
              <li key={key} className="location__point">
                <span className="location__dash" aria-hidden="true">—</span>
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={visualRef} className="location__visual reveal reveal--d1">
          <div ref={wrapRef} className="location__image-wrap" id="location-image-wrap">
            <img
              src={forest}
              alt="AuraHome in context — city and mountains"
              loading="lazy"
              decoding='async'
              className="location__img"
            />
          </div>
          <div className="location__pin-card" aria-label="Building location">
            <p className="location__pin-title">{t('loc.pin.title' as TranslationKey)}</p>
            <p className="location__pin-sub">{t('loc.pin.sub' as TranslationKey)}</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Location;
