import React, { useContext, useRef, useState } from 'react';
import { LanguageContext } from '../../../context/LanguageContext';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import type { AmenityData, AmenityTab } from '../../../types/amenity.types';
import type { TranslationKey } from '../../../types/i18n.types';
import Stadium from "../../../assets/ThirdHeroScene.webp"
import Childreninstadium from "../../../assets/bavshvi2.jpg"
import FamilyWithChildren from "../../../assets/bavshvi.jpg"

const AMENITIES: AmenityData[] = [
  {
    id: 'sport',
    labelKey: 'amenities.tab.sport',
    titleKey: 'amenities.sport.title',
    textKey: 'amenities.sport.text',
    items: ['amenities.sport.li1', 'amenities.sport.li2', 'amenities.sport.li3', 'amenities.sport.li4'],
    image: Stadium,
    imageAlt: 'Sports courts within the complex',
  },
  {
    id: 'family',
    labelKey: 'amenities.tab.family',
    titleKey: 'amenities.family.title',
    textKey: 'amenities.family.text',
    items: ['amenities.family.li1', 'amenities.family.li2', 'amenities.family.li3', 'amenities.family.li4'],
    image: FamilyWithChildren,
    imageAlt: "Children's playground in the green park",
  },
  {
    id: 'outdoor',
    labelKey: 'amenities.tab.outdoor',
    titleKey: 'amenities.outdoor.title',
    textKey: 'amenities.outdoor.text',
    items: ['amenities.outdoor.li1', 'amenities.outdoor.li2', 'amenities.outdoor.li3', 'amenities.outdoor.li4'],
    image: Childreninstadium,
    imageAlt: 'Landscaped park and water features',
  },
];

const Amenities: React.FC = () => {
  const { t } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState<AmenityTab>('sport');

  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef  = useRef<HTMLHeadingElement>(null);
  useScrollReveal(labelRef);
  useScrollReveal(headRef, { delay: 100 });

  return (
    <section id="amenities" className="amenities" aria-labelledby="amenities-heading">
      <div className="amenities__header">
        <p ref={labelRef} className="section-label reveal">{t('amenities.label')}</p>
        <h2
          ref={headRef}
          id="amenities-heading"
          className="section-headline reveal reveal--d1"
          dangerouslySetInnerHTML={{ __html: t('amenities.headline') }}
        />
      </div>

      <div className="amenities__tabs-wrap">
        <div className="amenities__tabs" role="tablist" aria-label="Amenity categories">
          {AMENITIES.map((a) => (
            <button
              key={a.id}
              className={`amenity-tab${activeTab === a.id ? ' is-active' : ''}`}
              role="tab"
              aria-selected={activeTab === a.id}
              aria-controls={`tab-${a.id}`}
              id={`tab-btn-${a.id}`}
              tabIndex={activeTab === a.id ? 0 : -1}
              onClick={() => setActiveTab(a.id)}
            >
              {t(a.labelKey as TranslationKey)}
            </button>
          ))}
        </div>

        <div className="amenities__panels">
          {AMENITIES.map((a) => (
            <div
              key={a.id}
              id={`tab-${a.id}`}
              className={`amenity-panel${activeTab === a.id ? ' is-active' : ''}`}
              role="tabpanel"
              aria-labelledby={`tab-btn-${a.id}`}
              aria-hidden={activeTab !== a.id}
            >
              <figure className="amenity-panel__image">
                <img src={a.image} alt={a.imageAlt} loading="lazy" decoding='async' />
              </figure>
              <div className="amenity-panel__content">
                <h3 className="amenity-panel__title">{t(a.titleKey as TranslationKey)}</h3>
                <p className="amenity-panel__text">{t(a.textKey as TranslationKey)}</p>
                <ul className="amenity-panel__list">
                  {a.items.map((key) => (
                    <li key={key}>{t(key as TranslationKey)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
