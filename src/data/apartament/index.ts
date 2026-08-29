import type { Building, Floor, Unit, UnitFilters } from '../../types/apartment.types';
import { BUILDINGS, VARIANT_PLANS } from './buildings';

// Read-only accessors. Swap the internals for a real API later; the UI only
// ever talks to these functions, never to the raw data.

export function getBuildings(): readonly Building[] {
  return BUILDINGS;
}

export function getBuilding(buildingId: string): Building | undefined {
  return BUILDINGS.find((b) => b.id === buildingId);
}

export function getFloor(buildingId: string, level: number): Floor | undefined {
  return getBuilding(buildingId)?.floors.find((f) => f.level === level);
}

let allUnitsCache: Unit[] | null = null;

export function getAllUnits(): readonly Unit[] {
  if (!allUnitsCache) {
    allUnitsCache = BUILDINGS.flatMap((b) => b.floors.flatMap((f) => f.units));
  }
  return allUnitsCache;
}

export function getUnit(unitId: string): Unit | undefined {
  return getAllUnits().find((u) => u.id === unitId);
}

// Pure filter used by the listing + explorer dimming (fully wired in Phase 4).
export function filterUnits(units: readonly Unit[], filters: UnitFilters): Unit[] {
  return units.filter((u) => {
    if (filters.buildingIds.length && !filters.buildingIds.includes(u.buildingId)) return false;
    if (filters.rooms.length && !filters.rooms.includes(u.rooms)) return false;
    if (filters.bedrooms.length && !filters.bedrooms.includes(u.bedrooms)) return false;
    if (filters.floorRange && (u.floorLevel < filters.floorRange[0] || u.floorLevel > filters.floorRange[1])) {
      return false;
    }
    if (u.area < filters.areaRange[0] || u.area > filters.areaRange[1]) return false;
    return true;
  });
}

// Detail-page route for each of the five layout variants — index 0 → variant 1.
// Derived from the data (first unit carrying each layout) rather than hardcoded,
// so the landing page's "ვარიანტი N" tab always opens a unit whose
// "ბინის განლაგება" tab really shows variantN.
export const VARIANT_ROUTES: string[] = VARIANT_PLANS.map((plan) => {
  const unit = getAllUnits().find((u) => u.assets.plan2d.src === plan);
  return unit
    ? `/apartament/${unit.buildingId}/${unit.floorLevel}/${unit.id}`
    : '/apartament';
});

export { BUILDINGS, VARIANT_RENDERS } from './buildings';
