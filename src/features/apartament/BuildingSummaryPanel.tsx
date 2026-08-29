import React from 'react';
import type { Building } from '../../types/apartment.types';

interface Props {
  building: Building;
  // On /apartament this panel owns the page's only <h1>. Embedded elsewhere
  // (e.g. the landing page, whose <h1> is the Hero headline), the caller must
  // pass a lower level so the document keeps exactly one <h1>.
  headingLevel?: 'h1' | 'h2' | 'h3';
}

const BuildingSummaryPanel: React.FC<Props> = ({ building, headingLevel = 'h1' }) => {
  const Heading = headingLevel;
  return (
    <div className="building-summary">
      <p className="building-summary__eyebrow">კორპუსი</p>
      <Heading className="building-summary__name">{building.name}</Heading>
      <dl className="building-summary__stats">
        <div>
          <dt>სართული</dt>
          <dd>{building.floorsCount}</dd>
        </div>
        <div>
          <dt>აპარტამენტი</dt>
          <dd>{building.summary?.unitsTotal ?? 0}</dd>
        </div>
      </dl>
    </div>
  );
};

export default BuildingSummaryPanel;
