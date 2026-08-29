import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { RoomCount, UnitFilters } from '../../types/apartment.types';
import { getAllUnits } from '../../data/apartament';

// Global bounds computed once from the data.
const UNITS = getAllUnits();
const AREA_MIN = Math.floor(Math.min(...UNITS.map((u) => u.area)));
const AREA_MAX = Math.ceil(Math.max(...UNITS.map((u) => u.area)));
const FLOOR_MIN = Math.min(...UNITS.map((u) => u.floorLevel));
const FLOOR_MAX = Math.max(...UNITS.map((u) => u.floorLevel));

export const FILTER_BOUNDS = {
  areaMin: AREA_MIN,
  areaMax: AREA_MAX,
  floorMin: FLOOR_MIN,
  floorMax: FLOOR_MAX,
};

export const DEFAULT_FILTERS: UnitFilters = {
  buildingIds: [],
  rooms: [],
  bedrooms: [],
  floorRange: null,
  areaRange: [AREA_MIN, AREA_MAX],
};

const FILTER_KEYS = ['building', 'rooms', 'bedrooms', 'area', 'floor'];

function parsePair(raw: string | null): [number, number] | null {
  if (!raw) return null;
  const [a, b] = raw.split('-').map(Number);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return [a, b];
}

function parseFilters(params: URLSearchParams): UnitFilters {
  const buildingIds = params.get('building')?.split(',').filter(Boolean) ?? [];
  const rooms = (params.get('rooms')?.split(',').filter(Boolean) ?? [])
    .map(Number)
    .filter((n) => !Number.isNaN(n)) as RoomCount[];
  const bedrooms = (params.get('bedrooms')?.split(',').filter(Boolean) ?? [])
    .map(Number)
    .filter((n) => !Number.isNaN(n)) as RoomCount[];
  const area = parsePair(params.get('area')) ?? [AREA_MIN, AREA_MAX];
  const floorRange = parsePair(params.get('floor'));
  return {
    buildingIds,
    rooms,
    bedrooms,
    floorRange,
    areaRange: [
      Math.max(AREA_MIN, Math.min(area[0], area[1])),
      Math.min(AREA_MAX, Math.max(area[0], area[1])),
    ],
  };
}

// Write filter keys onto existing params (preserving unrelated keys like `view`).
function applyFilters(params: URLSearchParams, f: UnitFilters): void {
  FILTER_KEYS.forEach((k) => params.delete(k));
  if (f.buildingIds.length) params.set('building', f.buildingIds.join(','));
  if (f.rooms.length) params.set('rooms', f.rooms.join(','));
  if (f.bedrooms.length) params.set('bedrooms', f.bedrooms.join(','));
  if (f.floorRange) params.set('floor', `${f.floorRange[0]}-${f.floorRange[1]}`);
  if (f.areaRange[0] > AREA_MIN || f.areaRange[1] < AREA_MAX) {
    params.set('area', `${f.areaRange[0]}-${f.areaRange[1]}`);
  }
}

export function isFiltersActive(f: UnitFilters): boolean {
  return (
    f.buildingIds.length > 0 ||
    f.rooms.length > 0 ||
    f.bedrooms.length > 0 ||
    f.floorRange !== null ||
    f.areaRange[0] > AREA_MIN ||
    f.areaRange[1] < AREA_MAX
  );
}

interface FiltersContextValue {
  filters: UnitFilters;
  setFilters: (next: UnitFilters) => void;
  resetFilters: () => void;
  bounds: typeof FILTER_BOUNDS;
  isActive: boolean;
}

const ApartmentFiltersContext = createContext<FiltersContextValue>({
  filters: DEFAULT_FILTERS,
  setFilters: () => undefined,
  resetFilters: () => undefined,
  bounds: FILTER_BOUNDS,
  isActive: false,
});

export const ApartmentFiltersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [params, setParams] = useSearchParams();

  const filters = useMemo(() => parseFilters(params), [params]);

  const setFilters = useCallback(
    (next: UnitFilters) => {
      setParams(
        (prev) => {
          const p = new URLSearchParams(prev);
          applyFilters(p, next);
          return p;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), [setFilters]);

  const value = useMemo<FiltersContextValue>(
    () => ({ filters, setFilters, resetFilters, bounds: FILTER_BOUNDS, isActive: isFiltersActive(filters) }),
    [filters, setFilters, resetFilters],
  );

  return (
    <ApartmentFiltersContext.Provider value={value}>{children}</ApartmentFiltersContext.Provider>
  );
};

export function useApartmentFilters(): FiltersContextValue {
  return useContext(ApartmentFiltersContext);
}
