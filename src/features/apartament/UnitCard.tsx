import React from 'react';
import { Link } from 'react-router-dom';
import type { Unit } from '../../types/apartment.types';
import ImageFrame from './ImageFrame';
import { useKeepSearch } from './useKeepSearch';

interface Props {
  unit: Unit;
}

const TYPE_LABEL: Record<number, string> = {
  0: 'Studio',
  1: 'One-bedroom',
  2: 'Two-bedroom',
  3: 'Three-bedroom',
  4: 'Four-bedroom+',
};

const fmt = (n: number) => n.toFixed(1);

// 3D-plan style card. Numbers map from the unit data:
//   main   = interior + balcony (gross area)
//   small1 = Unit.area          (interior)
//   small2 = Unit.balconyArea   (terrace / balcony, 0 if absent)
const UnitCard: React.FC<Props> = ({ unit }) => {
  const keep = useKeepSearch();
  const to = keep(`/apartament/${unit.buildingId}/${unit.floorLevel}/${unit.id}`);

  const balcony = unit.balconyArea ?? 0;
  const total = unit.area + balcony;

  return (
    <Link
      className="unit-card"
      to={to}
      aria-label={`${TYPE_LABEL[unit.bedrooms]} apartment, ${fmt(total)} square metres`}
    >
      <div className="unit-card__plan">
        <ImageFrame src={unit.assets.plan2d?.src} alt={`${unit.code} floor plan`} placeholderLabel="Floor plan" isolate />
      </div>
      <div className="unit-card__info">
        <p className="unit-card__area">{fmt(total)} m²</p>
        <p className="unit-card__type">{TYPE_LABEL[unit.bedrooms]}</p>
        <div className="unit-card__sub">
          <span>{fmt(unit.area)} m²</span>
          <span>{fmt(balcony)} m²</span>
        </div>
      </div>
    </Link>
  );
};

export default UnitCard;
