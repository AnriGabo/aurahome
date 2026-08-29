import React from 'react';
import type { Building, Unit } from '../../types/apartment.types';
import { VARIANT_SPECS } from '../../data/apartament/variantSpecs';
import ContactButton from './ContactButton';

interface Props {
  unit: Unit;
  building: Building;
}

// Room list + areas come from VARIANT_SPECS (src/data/apartament/variantSpecs.ts),
// keyed by the unit's variant slot — the same index that picks its layout, sheet
// and 3D render. Edit labels and square metres THERE, not here.
const UnitInfoPanel: React.FC<Props> = ({ unit, building }) => {
  const spec = VARIANT_SPECS[unit.variantIndex];

  return (
    <div className="unit-info">
      <h1 className="unit-info__title">ბინა №{unit.code}</h1>

      <div className="unit-info__summary">
        <div className="unit-info__sum-col">
          <span className="unit-info__sum-label">სართული</span>
          <span className="unit-info__sum-value">{unit.floorLevel}</span>
        </div>
        <div className="unit-info__sum-col">
          <span className="unit-info__sum-label">ბლოკი</span>
          <span className="unit-info__sum-value">{building.name}</span>
        </div>
        <div className="unit-info__sum-col">
          <span className="unit-info__sum-label">ჯამური ფართი</span>
          <span className="unit-info__sum-value">{spec.totalArea} მ²</span>
        </div>
      </div>

      <ul className="unit-info__spaces">
        {spec.spaces.map((s, i) => (
          <li key={i} className="unit-info__space">
            <span className="unit-info__space-label">{s.label}</span>
            <span className="unit-info__space-value">{s.area} მ²</span>
          </li>
        ))}
        <li className="unit-info__space">
          <span className="unit-info__space-label">საცხოვრებელი ფართი</span>
          <span className="unit-info__space-value">{spec.livingArea} მ²</span>
        </li>
        <li className="unit-info__space">
          <span className="unit-info__space-label">ჯამური ფართი</span>
          <span className="unit-info__space-value">{spec.totalArea} მ²</span>
        </li>
      </ul>

      <ContactButton />
    </div>
  );
};

export default UnitInfoPanel;
