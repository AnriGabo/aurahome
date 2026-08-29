import React, { useState } from 'react';
import Slider from '@mui/material/Slider';
import type { RoomCount, UnitFilters } from '../../types/apartment.types';
import { FILTER_BOUNDS } from './ApartmentFiltersContext';

interface Props {
  filters: UnitFilters;
  setFilters: (next: UnitFilters) => void;
  resetFilters: () => void;
  isActive: boolean;
}

// Total rooms (bedrooms + living)
const ROOM_OPTIONS: { value: RoomCount; label: string }[] = [
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4+' },
];

// Bedroom count
const BEDROOM_OPTIONS: { value: RoomCount; label: string }[] = [
  { value: 0, label: 'Studio' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4+' },
];

function toggle<T>(arr: T[], value: T): T[] {
  return arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value];
}

const sliderSx = {
  color: 'var(--c-accent)',
  '& .MuiSlider-thumb': { width: 16, height: 16 },
  '& .MuiSlider-rail': { color: 'var(--c-line)', opacity: 1 },
};

type Panel = 'rooms' | 'bedrooms' | 'area' | null;

// Simplified filter bar: two dropdown buttons — Rooms and Area — each opening a
// popover on desktop / bottom-sheet on mobile. Building/status filters are kept
// in the shared UnitFilters model but hidden from this UI.
const FilterBar: React.FC<Props> = ({ filters, setFilters, resetFilters, isActive }) => {
  const [open, setOpen] = useState<Panel>(null);
  const { areaMin, areaMax } = FILTER_BOUNDS;

  const patch = (partial: Partial<UnitFilters>) => setFilters({ ...filters, ...partial });
  const close = () => setOpen(null);

  const areaNarrowed = filters.areaRange[0] > areaMin || filters.areaRange[1] < areaMax;
  const roomsSummary = filters.rooms.length ? ` · ${filters.rooms.length}` : '';
  const bedroomsSummary = filters.bedrooms.length ? ` · ${filters.bedrooms.length}` : '';
  const areaSummary = areaNarrowed ? ` · ${filters.areaRange[0]}–${filters.areaRange[1]}` : '';

  return (
    <div className="filter-bar">
      <div className="filter-bar__row">
        {/* Rooms */}
        <div className="filter-dd">
          <button
            type="button"
            className={`filter-dd__btn${open === 'rooms' ? ' is-open' : ''}${filters.rooms.length ? ' is-active' : ''}`}
            aria-expanded={open === 'rooms'}
            onClick={() => setOpen((o) => (o === 'rooms' ? null : 'rooms'))}
          >
            Rooms{roomsSummary}
            <span className="filter-dd__caret" aria-hidden="true">▾</span>
          </button>
          {open === 'rooms' && (
            <div className="filter-dd__panel">
              <div className="filter-dd__sheet-head">
                <span>Rooms</span>
                <button type="button" className="filter-dd__close" aria-label="Close" onClick={close}>✕</button>
              </div>
              <div className="filter-chips">
                {ROOM_OPTIONS.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    className={`filter-chip${filters.rooms.includes(r.value) ? ' is-active' : ''}`}
                    aria-pressed={filters.rooms.includes(r.value)}
                    onClick={() => patch({ rooms: toggle(filters.rooms, r.value) })}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bedrooms */}
        <div className="filter-dd">
          <button
            type="button"
            className={`filter-dd__btn${open === 'bedrooms' ? ' is-open' : ''}${filters.bedrooms.length ? ' is-active' : ''}`}
            aria-expanded={open === 'bedrooms'}
            onClick={() => setOpen((o) => (o === 'bedrooms' ? null : 'bedrooms'))}
          >
            Bedrooms{bedroomsSummary}
            <span className="filter-dd__caret" aria-hidden="true">▾</span>
          </button>
          {open === 'bedrooms' && (
            <div className="filter-dd__panel">
              <div className="filter-dd__sheet-head">
                <span>Bedrooms</span>
                <button type="button" className="filter-dd__close" aria-label="Close" onClick={close}>✕</button>
              </div>
              <div className="filter-chips">
                {BEDROOM_OPTIONS.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    className={`filter-chip${filters.bedrooms.includes(r.value) ? ' is-active' : ''}`}
                    aria-pressed={filters.bedrooms.includes(r.value)}
                    onClick={() => patch({ bedrooms: toggle(filters.bedrooms, r.value) })}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Area */}
        <div className="filter-dd">
          <button
            type="button"
            className={`filter-dd__btn${open === 'area' ? ' is-open' : ''}${areaNarrowed ? ' is-active' : ''}`}
            aria-expanded={open === 'area'}
            onClick={() => setOpen((o) => (o === 'area' ? null : 'area'))}
          >
            Area{areaSummary}
            <span className="filter-dd__caret" aria-hidden="true">▾</span>
          </button>
          {open === 'area' && (
            <div className="filter-dd__panel filter-dd__panel--area">
              <div className="filter-dd__sheet-head">
                <span>Area</span>
                <button type="button" className="filter-dd__close" aria-label="Close" onClick={close}>✕</button>
              </div>
              <Slider
                value={filters.areaRange}
                min={areaMin}
                max={areaMax}
                onChange={(_, value) => patch({ areaRange: value as [number, number] })}
                valueLabelDisplay="auto"
                aria-label="Area range in square metres"
                sx={sliderSx}
              />
              <div className="filter-dd__range-labels">
                <span>{filters.areaRange[0]} m²</span>
                <span>{filters.areaRange[1]} m²</span>
              </div>
            </div>
          )}
        </div>

        {isActive && (
          <button type="button" className="filter-bar__reset" onClick={resetFilters}>
            Reset
          </button>
        )}
      </div>

      {open && <div className="filter-dd__backdrop" onClick={close} />}
    </div>
  );
};

export default FilterBar;
