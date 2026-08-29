import type { Unit } from '../../types/apartment.types';
import { VARIANT_SPECS } from '../../data/apartament/variantSpecs';

export interface UnitSummary {
  /** ჯამური ფართი, მ² */
  area: number;
  bedrooms: number;
  bathrooms: number;
}

// Everything here is read off VARIANT_SPECS — the same file the detail page's
// spec column renders from — so a card and the page it opens can never disagree.
//
// Deliberately NOT unit.area / unit.bedrooms: those are generated per floor slot
// in buildings.ts and are unrelated to the layout the unit actually has. The
// room list transcribed from the floor-plan sheets is the real figure.
const countSpaces = (unit: Unit, prefix: string): number =>
  VARIANT_SPECS[unit.variantIndex].spaces.filter((s) => s.label.startsWith(prefix)).length;

export function getUnitSummary(unit: Unit): UnitSummary {
  return {
    area: VARIANT_SPECS[unit.variantIndex].totalArea,
    bedrooms: countSpaces(unit, 'საძინებელი'),
    bathrooms: countSpaces(unit, 'WC'),
  };
}
