import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { filterUnits, getBuilding } from "../../data/apartament";
import { useApartmentFilters } from "../../features/apartament/ApartmentFiltersContext";
import BuildingImage from "../../features/apartament/BuildingImage";
import FloorSelector from "../../features/apartament/FloorSelector";
import BuildingSummaryPanel from "../../features/apartament/BuildingSummaryPanel";

// The default building shown when there is no :building param, i.e. when this
// component renders at the /apartament index route itself. Exported so the
// landing-page preview (components/sections/Apartments) shows the same house.
export const DEFAULT_BUILDING_ID = "house-1";

// /apartament and /apartament/:building — exterior photo + floor list. The two
// are independent: the floor list does not drive the image.
const BuildingPage: React.FC = () => {
  const { building: buildingParam } = useParams();
  const buildingId = buildingParam ?? DEFAULT_BUILDING_ID;
  const building = getBuilding(buildingId);
  const { filters, isActive } = useApartmentFilters();

  // Per-floor match counts when filters are active (drives selector dimming).
  const matchByLevel = useMemo(() => {
    if (!building || !isActive) return undefined;
    const map: Record<number, number> = {};
    for (const floor of building.floors) {
      map[floor.level] = filterUnits(floor.units, filters).length;
    }
    return map;
  }, [building, filters, isActive]);

  if (!building) {
    return (
      <section className="apt-stub">
        <h1 className="apt-stub__title">Building not found</h1>
        <div className="apt-stub__links">
          <Link className="btn btn--primary btn--sm" to="/apartament">
            Back to apartments
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="apt-explorer">
      <div className="apt-explorer__stage">
        <BuildingImage image={building.image} />
      </div>
      <aside className="apt-explorer__panel">
        <BuildingSummaryPanel building={building} />
        <FloorSelector building={building} matchByLevel={matchByLevel} />
      </aside>
    </div>
  );
};

export default BuildingPage;
