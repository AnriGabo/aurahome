// Apartments explorer domain model (placeholder-friendly, swap data source later).

export type BuildingId = string; // e.g. 'house-1'
export type RoomCount = 0 | 1 | 2 | 3 | 4; // 0 = studio, 4 = 4+
export type Orientation = 'park' | 'city' | 'mountain';

export interface AssetRef {
  src: string;
  alt?: string;
  /** Optional responsive candidates (`"<url> 820w, <url> 2048w"`). When set the
   *  consumer should render it as the img's srcSet with an appropriate sizes. */
  srcSet?: string;
}

export interface UnitAssets {
  plan2d: AssetRef;
  render3d?: AssetRef;
  floorPlan?: AssetRef; // full sheet: unit plan + floor plate + schedule
}

export interface Unit {
  id: string; // globally unique — used by getUnit + route :unit
  code: string; // display code, e.g. 'A-301'
  buildingId: BuildingId;
  floorLevel: number;
  variantIndex: number; // 0-based slot into the VARIANT_* arrays + VARIANT_SPECS
  rooms: RoomCount; // total rooms (bedrooms + living)
  bedrooms: RoomCount; // bedroom count (0 = studio)
  area: number; // m² total
  balconyArea?: number;
  orientation?: Orientation;
  assets: UnitAssets;
}

export interface FloorSummary {
  unitsTotal: number;
}

export interface Floor {
  id: string;
  buildingId: BuildingId;
  level: number;
  label: string;
  units: Unit[];
  summary?: FloorSummary;
}

export interface Building {
  id: BuildingId;
  name: string;
  shortLabel: string;
  order: number;
  floorsCount: number;
  image: AssetRef; // one static exterior photo — there is no 360 sequence
  floors: Floor[]; // ordered top floor → ground
  summary?: FloorSummary;
}

// Filters operate on the flattened unit list (wired fully in Phase 4).
export interface UnitFilters {
  buildingIds: BuildingId[]; // [] = all
  rooms: RoomCount[]; // total rooms; [] = all
  bedrooms: RoomCount[]; // bedroom count; [] = all
  floorRange: [number, number] | null;
  areaRange: [number, number]; // m²
}
