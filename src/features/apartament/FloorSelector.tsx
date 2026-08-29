import React from 'react';
import { Link } from 'react-router-dom';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import type { Building } from '../../types/apartment.types';
import { useKeepSearch } from './useKeepSearch';

interface Props {
  building: Building;
  matchByLevel?: Record<number, number>; // when filters are active
}

// Zero-padded so the numbers form a straight column, like a drawing schedule.
const pad2 = (n: number) => String(n).padStart(2, '0');

// Floor schedule. Each row reads as a dimension line — level number, label, a
// leader rule, then the unit count on that floor. Counts come straight from the
// data (floor.units), so they follow any change to the building definition.
// Each row opens that floor's apartments at /apartament/:building/:level.
const FloorSelector: React.FC<Props> = ({ building, matchByLevel }) => {
  const keep = useKeepSearch();

  return (
    <div className="floor-selector">
      <p className="floor-selector__title">სართულები</p>
      <ul className="floor-selector__list">
        {building.floors.map((floor) => {
          const noMatch = matchByLevel !== undefined && matchByLevel[floor.level] === 0;
          return (
            <li key={floor.id} className={`floor-row${noMatch ? ' is-dimmed' : ''}`}>
              <Link
                to={keep(`/apartament/${building.id}/${floor.level}`)}
                className="floor-row__link"
                aria-label={`${floor.level} სართული — ${floor.units.length} აპარტამენტი`}
              >
                <span className="floor-row__level">{pad2(floor.level)}</span>
                <span className="floor-row__label">სართული</span>
                <span className="floor-row__rule" aria-hidden="true" />
                <span className="floor-row__count">
                  {/* GridViewOutlined over ApartmentOutlined: the latter's window
                      detail mushes into a blob at this size. A 2×2 grid stays crisp
                      and reads as units on a floor plate. */}
                  <span className="floor-row__icon" aria-hidden="true">
                    <GridViewOutlinedIcon fontSize="inherit" />
                  </span>
                  {floor.units.length} აპარტამენტი
                </span>
                <span className="floor-row__chev" aria-hidden="true">→</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FloorSelector;
