import React from 'react';
import { Link } from 'react-router-dom';
import type { Floor } from '../../types/apartment.types';
import { getUnitSummary } from './unitSummary';
import { useKeepSearch } from './useKeepSearch';

interface Props {
  floor: Floor;
}

// The units of one floor, rendered from data — a floor with three or seven
// units needs no change here.
//
// Each card is a single link to the unit's existing detail route. The summary
// panel is a hover/focus affordance on desktop; on touch it is always visible
// (see the coarse-pointer rule in globals.css) so nothing is unreachable, and
// tapping the card goes straight to the detail page either way.
const FloorApartmentsGrid: React.FC<Props> = ({ floor }) => {
  const keep = useKeepSearch();

  return (
    <ul className="floor-units">
      {floor.units.map((unit) => {
        const { area, bedrooms, bathrooms } = getUnitSummary(unit);
        // Same URL shape the landing page's variant tabs already link to.
        const href = `/apartament/${unit.buildingId}/${unit.floorLevel}/${unit.id}`;

        return (
          <li key={unit.id} className="floor-unit">
            <Link
              to={keep(href)}
              className="floor-unit__card"
              aria-label={`აპარტამენტი ${unit.code} — ${area} მ², ${bedrooms} საძინებელი`}
            >
              <span className="floor-unit__code">{unit.code}</span>

              {/* Preview only — the full-size plan, 3D render and floor-plan
                  sheet all live on the detail page this links to. */}
              <span className="floor-unit__thumb">
                <img src={unit.assets.plan2d.src} alt="" loading="lazy" decoding="async" />
              </span>

              <span className="floor-unit__area">{area} მ²</span>

              <span className="floor-unit__panel">
                <span className="floor-unit__specs">
                  <span>{area} მ²</span>
                  <span>{bedrooms} საძინებელი</span>
                  <span>{bathrooms} სველი წერტილი</span>
                </span>
                <span className="floor-unit__cta">დეტალურად</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default FloorApartmentsGrid;
