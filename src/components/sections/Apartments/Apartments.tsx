import React, { useContext, useRef } from 'react';
import { LanguageContext } from '../../../context/LanguageContext';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import type { TranslationKey } from '../../../types/i18n.types';
import { getBuilding } from '../../../data/apartament';
import { DEFAULT_BUILDING_ID } from '../../../pages/apartament/BuildingPage';
import BuildingImage from '../../../features/apartament/BuildingImage';
import BuildingSummaryPanel from '../../../features/apartament/BuildingSummaryPanel';
import FloorSelector from '../../../features/apartament/FloorSelector';

// Landing-page preview of the /apartament explorer: the same building photo
// and floor schedule shown there (BuildingImage, BuildingSummaryPanel,
// FloorSelector — reused as-is, not duplicated), for House 1. Clicking a
// floor row goes straight into the real flow at /apartament/:building/:level.
// The header nav's "Apartments" link is untouched — it still opens
// /apartament directly, same as before.
const Apartments: React.FC = () => {
  const { t } = useContext(LanguageContext);
  const building = getBuilding(DEFAULT_BUILDING_ID);

  const labelRef = useRef<HTMLParagraphElement>(null);
  useScrollReveal(labelRef);

  if (!building) return null;

  return (
    <section id="apartments" className="apartments-preview" aria-labelledby="apartments-preview-label">
      <div className="apartments-preview__header">
        <p ref={labelRef} id="apartments-preview-label" className="section-label reveal">
          {t('apt.label' as TranslationKey)}
        </p>
      </div>

      <div className="apartments-preview__wrap">
        <div className="apt-explorer">
          <div className="apt-explorer__stage">
            <BuildingImage image={building.image} />
          </div>
          <aside className="apt-explorer__panel">
            {/* h3: the page's one <h1> is the Hero headline. */}
            <BuildingSummaryPanel building={building} headingLevel="h3" />
            <FloorSelector building={building} />
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Apartments;
