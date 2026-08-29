import React, { useContext, useRef, useState } from 'react';
import { LanguageContext } from '../../../context/LanguageContext';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import type { ParkZone } from '../../../types/park.types';
import type { TranslationKey } from '../../../types/i18n.types';


const ZONES: ParkZone[] = [
  { id: 'wellness', index: 0, keyLabelKey: 'park.c1.k', nameKey: 'park.c1.name', tagKey: 'park.c1.tag', descKey: 'park.c1.desc', features: ['park.c1.f1', 'park.c1.f2', 'park.c1.f3', 'park.c1.f4'] },
  { id: 'sport',   index: 1, keyLabelKey: 'park.c2.k', nameKey: 'park.c2.name', tagKey: 'park.c2.tag', descKey: 'park.c2.desc', features: ['park.c2.f1', 'park.c2.f2', 'park.c2.f3', 'park.c2.f4'] },
  { id: 'family',  index: 2, keyLabelKey: 'park.c3.k', nameKey: 'park.c3.name', tagKey: 'park.c3.tag', descKey: 'park.c3.desc', features: ['park.c3.f1', 'park.c3.f2', 'park.c3.f3', 'park.c3.f4'] },
  { id: 'nature',  index: 3, keyLabelKey: 'park.c4.k', nameKey: 'park.c4.name', tagKey: 'park.c4.tag', descKey: 'park.c4.desc', features: ['park.c4.f1', 'park.c4.f2', 'park.c4.f3', 'park.c4.f4'] },
];

const Park: React.FC = () => {
  const { t } = useContext(LanguageContext);
  // First panel open by default so the section always has one prominent panel.
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const headRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef  = useRef<HTMLHeadingElement>(null);
  const subRef   = useRef<HTMLParagraphElement>(null);

  useScrollReveal(labelRef);
  useScrollReveal(headRef, { delay: 100 });
  useScrollReveal(subRef, { delay: 200 });

  const toggle = (i: number) => {
    setActiveIndex(prev => (prev === i ? -1 : i));
  };

  const handleKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      headRefs.current[(i + 1) % ZONES.length]?.focus();
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      headRefs.current[(i - 1 + ZONES.length) % ZONES.length]?.focus();
    }
  };

  return (
    <section id="park" className="explore" aria-labelledby="explore-heading">
      <div className="explore__header">
        <p ref={labelRef} className="section-label reveal">{t('park.label')}</p>
        <h2
          ref={headRef}
          id="explore-heading"
          className="section-headline reveal reveal--d1"
          dangerouslySetInnerHTML={{ __html: t('park.headline') }}
        />
        <p ref={subRef} className="explore__sub reveal reveal--d2">{t('park.sub')}</p>
      </div>

      <div className="explore__stage">
        <div className="park-panels">
          {ZONES.map((zone, i) => {
            const isActive = activeIndex === i;
            const isGround = zone.id === 'arrival';
            const bodyId = `park-panel-body-${zone.id}`;
            return (
              <article
                key={zone.id}
                className={`park-panel${isGround ? ' park-panel--ground' : ''}`}
                data-active={isActive}
              >
                <button
                  type="button"
                  ref={el => { headRefs.current[i] = el; }}
                  className="park-panel__head"
                  aria-expanded={isActive}
                  aria-controls={bodyId}
                  onClick={() => toggle(i)}
                  onKeyDown={e => handleKeyDown(e, i)}
                >
                  <span className="park-panel__index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="park-panel__titles">
                    <span className="park-panel__label">{t(zone.keyLabelKey as TranslationKey)}</span>
                    <span className="park-panel__name">{t(zone.nameKey as TranslationKey)}</span>
                    <span className="park-panel__tag">{t(zone.tagKey as TranslationKey)}</span>
                  </span>
                  <span className="park-panel__cue" aria-hidden="true">{t('park.cue')}</span>
                </button>

                <div id={bodyId} className="park-panel__body" role="region">
                  <div className="park-panel__body-inner">
                    <div className="park-panel__body-content">
                      <p className="park-panel__desc">{t(zone.descKey as TranslationKey)}</p>
                      <ul className="park-panel__features">
                        {zone.features.map(fk => (
                          <li key={fk}>{t(fk as TranslationKey)}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Park;
