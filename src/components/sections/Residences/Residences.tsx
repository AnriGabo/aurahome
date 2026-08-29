import React, { useContext, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../../../context/LanguageContext';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import { VARIANT_RENDERS, VARIANT_ROUTES } from '../../../data/apartament';
import type { ResidenceData, ResidenceType } from '../../../types/residence.types';
import type { TranslationKey } from '../../../types/i18n.types';

// ─────────────────────────────────────────────────────────────────────────────
// 3D RENDERS — VARIANT_RENDERS lives in the data layer (buildings.ts) and is
// the same array the detail page's 3D tab reads, so tab N here and the page it
// opens always show one and the same render. Edit paths ONLY in buildings.ts.
// ─────────────────────────────────────────────────────────────────────────────
const IMG_VARIANT1 = VARIANT_RENDERS[0];
const IMG_VARIANT2 = VARIANT_RENDERS[1];
const IMG_VARIANT3 = VARIANT_RENDERS[2];
const IMG_VARIANT4 = VARIANT_RENDERS[3];
const IMG_VARIANT5 = VARIANT_RENDERS[4];

// Each tab deep-links to a unit whose "ბინის განლაგება" tab shows the matching
// layout (variant1.png … variant5.png). VARIANT_ROUTES is derived from the data
// layer, so the tab and the layout it opens can never drift apart.
const DETAIL_ROUTE: Record<ResidenceType, string> = {
  variant1: VARIANT_ROUTES[0],
  variant2: VARIANT_ROUTES[1],
  variant3: VARIANT_ROUTES[2],
  variant4: VARIANT_ROUTES[3],
  variant5: VARIANT_ROUTES[4],
};

const RESIDENCES: ResidenceData[] = [
  {
    id: 'variant1',
    labelKey: 'res.tab.variant1',
    image: IMG_VARIANT1,
    imageAlt: 'Variant 1 apartment — 3D render',
    badge: 'res.badge.1bed',
    specs: [
      { value: 43.5,  unit: 'm²' as TranslationKey },
      { value: 1,   unit: 'საძინებელი'as TranslationKey },
      { value: 1,   unit: 'სველი წერტილი'  as TranslationKey  },
    ],
    descKey: 'res.desc.1bed',
  },
  {
    id: 'variant2',
    labelKey: 'res.tab.variant2',
    image: IMG_VARIANT2,
    imageAlt: 'Variant 2 apartment — 3D render',
    badge: 'res.badge.2bed',
    specs: [
      { value: 102.6, unit: 'm²' as TranslationKey },
      { value: 3,  unit: 'საძინებელი' as TranslationKey },
      { value: 2,  unit: 'სველი წერტილი'  as TranslationKey },
    ],
    descKey: 'res.desc.3bed',
  },
  {
    id: 'variant3',
    labelKey: 'res.tab.variant3',
    image: IMG_VARIANT3,
    imageAlt: 'Variant 3 apartment — 3D render',
    badge: 'res.badge.3bed',
    specs: [
      { value: 45.1, unit: 'm²' as TranslationKey },
      { value: 1,   unit: 'საძინებელი' as TranslationKey },
      { value: 1,   unit: 'სველი წერტილი'  as TranslationKey },
    ],
    descKey: 'res.desc.1bed',
  },
  {
    id: 'variant4',
    labelKey: 'res.tab.variant4',
    image: IMG_VARIANT4,
    imageAlt: 'Variant 4 apartment — 3D render',
    badge: 'res.badge.penthouse',
    specs: [
      { value: 70.6, unit: 'm²' as TranslationKey },
      { value: 2,   unit: 'საძინებელი' as TranslationKey},
      { value: 1,     unit: 'სველი წერტილი'as TranslationKey },
    ],
    descKey: 'res.desc.2bed',
  },
  {
    id: 'variant5',
    labelKey: 'res.tab.variant5',
    image: IMG_VARIANT5,
    imageAlt: 'Variant 5 apartment — 3D render',
    badge: 'res.badge.penthouse',
    specs: [
      { value: 68.9, unit: 'm²' as TranslationKey  },
      { value: 2,   unit: 'საძინებელი' as TranslationKey },
      { value: 1,     unit: 'სველი წერტილი' as TranslationKey },
    ],
    descKey: 'res.desc.2bed',
  },
];

const Residences: React.FC = () => {
  const { t } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState<ResidenceType>('variant1');

  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef  = useRef<HTMLHeadingElement>(null);
  useScrollReveal(labelRef);
  useScrollReveal(headRef, { delay: 100 });

  return (
    <section id="residences" className="residences" aria-labelledby="residences-heading">
      <div className="residences__header">
        <p ref={labelRef} className="section-label reveal">{t('res.label')}</p>
        <h2
          ref={headRef}
          id="residences-heading"
          className="section-headline reveal reveal--d1"
          dangerouslySetInnerHTML={{ __html: t('res.headline') }}
        />
      </div>

      <div className="residences__selector">
        <nav className="res-tabs" role="tablist" aria-label="Residence types">
          {RESIDENCES.map((r) => (
            <button
              key={r.id}
              className={`res-tab${activeTab === r.id ? ' is-active' : ''}`}
              role="tab"
              aria-selected={activeTab === r.id}
              aria-controls={`res-${r.id}`}
              id={`res-btn-${r.id}`}
              tabIndex={activeTab === r.id ? 0 : -1}
              onClick={() => setActiveTab(r.id)}
            >
              {t(r.labelKey as TranslationKey)}
            </button>
          ))}
        </nav>

        <div className="res-panels">
          {RESIDENCES.map((r) => (
            <div
              key={r.id}
              id={`res-${r.id}`}
              className={`res-panel${activeTab === r.id ? ' is-active' : ''}`}
              role="tabpanel"
              aria-labelledby={`res-btn-${r.id}`}
              aria-hidden={activeTab !== r.id}
            >
              <div className="res-panel__image-wrap">
                <img
                  src={r.image}
                  alt={r.imageAlt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <div className="res-panel__badge">{t(r.badge as TranslationKey)}</div>
              </div>
              <div className="res-panel__info">
                <div className="res-panel__specs">
                  {r.specs.map((spec, si) => (
                    <React.Fragment key={si}>
                      {si > 0 && <span className="spec-div" aria-hidden="true" />}
                      <span className="spec">
                        <strong className="spec__val">{spec.value}</strong>
                        <span className="spec__unit">{t(spec.unit as TranslationKey)}</span>
                      </span>
                    </React.Fragment>
                  ))}
                </div>
                <p className="res-panel__desc">{t(r.descKey as TranslationKey)}</p>
                <Link to={DETAIL_ROUTE[r.id]} className="btn btn--primary">{t('res.enquire')}</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Residences;
