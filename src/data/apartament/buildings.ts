import type {
  Building,
  Floor,
  Orientation,
  RoomCount,
  Unit,
} from "../../types/apartment.types";

// Every building shows the same single exterior photo (the LCP element on
// /apartament). It is served from stable public paths (not hashed imports) so
// index.html can <link rel="preload"> it — on a lazy route the image is
// otherwise not discovered until the route's JS renders. The 820w variant lets
// phones pull a 59 KB file instead of the 356 KB one.
const BUILDING_IMAGE = "/assets/building.webp";
const BUILDING_IMAGE_SRCSET = `/assets/building-820.webp 820w, /assets/building.webp 2048w`;

const pad2 = (n: number) => String(n).padStart(2, "0");

export const VARIANT_PLANS = [
  "/assets/apt/variant5.webp",
  "/assets/apt/variant1.webp",
  "/assets/apt/variant3.webp",
  "/assets/apt/variant2.webp",
  "/assets/apt/variant4.webp",
];
// The "სართულის გეგმა" sheet for each of those five layouts — same index, so
// variant N always pairs with the sheet that documents it.
const FLOOR_PLAN_SHEETS = [
  "/assets/apt/apart10.webp",
  "/assets/apt/apart13.webp",
  "/assets/apt/apart11.webp",
  "/assets/apt/apart12.webp",
  "/assets/apt/apart14.webp",
];
// The 3D render for each variant slot — same index as VARIANT_PLANS and
// FLOOR_PLAN_SHEETS, so slot N's layout, sheet and 3D view always describe the
// same apartment. The landing page (Residences) imports this array too, which
// is what keeps its tabs and the detail page's 3D tab in sync — edit only here.
export const VARIANT_RENDERS = [
  "/assets/apt/flat-02.png",
  "/assets/apt/flat-01.webp",
  "/assets/apt/flat-03.png",
  "/assets/apt/flat-04.png",
  "/assets/apt/flat-05.png",
];

interface SlotDef {
  letter: "A" | "B" | "C" | "D" | "E";
  bedrooms: RoomCount;
  baseArea: number;
  orientation: Orientation;
}

// Five units per floor plate.
const SLOTS: SlotDef[] = [
  { letter: "A", bedrooms: 1, baseArea: 44, orientation: "park" },
  { letter: "B", bedrooms: 2, baseArea: 63, orientation: "city" },
  { letter: "C", bedrooms: 2, baseArea: 69, orientation: "mountain" },
  { letter: "D", bedrooms: 3, baseArea: 88, orientation: "park" },
  { letter: "E", bedrooms: 1, baseArea: 50, orientation: "park" },
];

const BUILDING_DEFS = [
  { id: "house-1", order: 1, floors: 8 },
  { id: "house-2", order: 2, floors: 8 },
  { id: "house-3", order: 3, floors: 8 },
  { id: "house-4", order: 4, floors: 8 },
];

function buildUnit(
  buildingId: string,
  order: number,
  level: number,
  slot: SlotDef,
  idx: number,
): Unit {
  const id = `${buildingId}-${level}-${slot.letter.toLowerCase()}`;
  const code = `${slot.letter}-${order}${pad2(level)}`;
  const area =
    Math.round((slot.baseArea + (level - 1) * 1.5 + (order - 1)) * 10) / 10;
  // Layout variant — stable per unit, cycles through all five across a floor.
  // One index drives ALL of the unit's imagery (layout, sheet, 3D render) and
  // its spec list, so the three tabs can never describe different apartments.
  const variant = (level + idx) % VARIANT_PLANS.length;
  return {
    id,
    code,
    buildingId,
    floorLevel: level,
    variantIndex: variant,
    bedrooms: slot.bedrooms,
    rooms: Math.min(4, slot.bedrooms + 1) as RoomCount, // total rooms = bedrooms + living
    area,
    balconyArea: 6 + idx,
    orientation: slot.orientation,
    assets: {
      plan2d: { src: VARIANT_PLANS[variant], alt: `Floor plan ${code}` },
      render3d: { src: VARIANT_RENDERS[variant], alt: `3D view ${code}` },
      floorPlan: {
        src: FLOOR_PLAN_SHEETS[variant],
        alt: `${code} — სართულის გეგმა`,
      },
    },
  };
}

function buildFloor(buildingId: string, order: number, level: number): Floor {
  const units = SLOTS.map((slot, idx) =>
    buildUnit(buildingId, order, level, slot, idx),
  );
  return {
    id: `${buildingId}-floor-${level}`,
    buildingId,
    level,
    label: `Floor ${level}`,
    units,
    summary: {
      unitsTotal: units.length,
    },
  };
}

function buildBuilding(def: {
  id: string;
  order: number;
  floors: number;
}): Building {
  const floors: Floor[] = [];
  for (let level = def.floors; level >= 1; level--) {
    floors.push(buildFloor(def.id, def.order, level)); // top floor first
  }
  return {
    id: def.id,
    name: `House ${def.order}`,
    shortLabel: `H${def.order}`,
    order: def.order,
    floorsCount: def.floors,
    image: {
      src: BUILDING_IMAGE,
      srcSet: BUILDING_IMAGE_SRCSET,
      alt: `House ${def.order} exterior`,
    },
    floors,
    summary: {
      unitsTotal: floors.reduce((n, f) => n + f.units.length, 0),
    },
  };
}

export const BUILDINGS: Building[] = BUILDING_DEFS.map(buildBuilding);
