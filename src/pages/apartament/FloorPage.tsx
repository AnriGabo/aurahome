import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBuilding, getFloor } from '../../data/apartament';
import FloorApartmentsGrid from '../../features/apartament/FloorApartmentsGrid';
import { useKeepSearch } from '../../features/apartament/useKeepSearch';

// /apartament/:building/:floor — the step between the building's floor schedule
// and a unit's detail page. Renders whatever units the floor holds; it is never
// told how many to expect.
const FloorPage: React.FC = () => {
  const { building: buildingId, floor: floorParam } = useParams();
  const level = Number(floorParam);
  const building = buildingId ? getBuilding(buildingId) : undefined;
  const floor =
    buildingId && Number.isFinite(level) ? getFloor(buildingId, level) : undefined;
  const keep = useKeepSearch();

  if (!building || !floor) {
    return (
      <section className="apt-stub">
        <h1 className="apt-stub__title">სართული ვერ მოიძებნა</h1>
        <div className="apt-stub__links">
          <Link className="btn btn--primary btn--sm" to="/apartament">
            აპარტამენტებზე დაბრუნება
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="floor-page">
      <header className="floor-page__head">
        <p className="floor-page__eyebrow">{building.name}</p>
        <h1 className="floor-page__title">{floor.level} სართული</h1>
        <p className="floor-page__count">{floor.units.length} აპარტამენტი</p>
      </header>

      <section className="floor-page__plate" aria-label={`${floor.level} სართულის აპარტამენტები`}>
        <FloorApartmentsGrid floor={floor} />
      </section>

      <Link className="btn btn--outline btn--sm floor-page__back" to={keep(`/apartament/${building.id}`)}>
        სართულების სია
      </Link>
    </div>
  );
};

export default FloorPage;
