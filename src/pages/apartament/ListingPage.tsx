import React, { useEffect, useMemo, useState } from "react";
import { getAllUnits, filterUnits } from "../../data/apartament";
import { useApartmentFilters } from "../../features/apartament/ApartmentFiltersContext";
import FilterBar from "../../features/apartament/FilterBar";
import UnitCard from "../../features/apartament/UnitCard";

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Show at most this many apartments in the listing.
const LISTING_LIMIT = 8;

const ListingPage: React.FC = () => {
  const { filters, setFilters, resetFilters, isActive } = useApartmentFilters();
  const filtered = useMemo(
    () => filterUnits(getAllUnits(), filters).slice(0, LISTING_LIMIT),
    [filters],
  );

  const [loading, setLoading] = useState(!reduceMotion());
  useEffect(() => {
    if (reduceMotion()) return;
    const id = window.setTimeout(() => setLoading(false), 220);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="listing">
      <header className="listing__header">
        <h1 className="listing__title">All Apartments</h1>
      </header>

      <FilterBar
        filters={filters}
        setFilters={setFilters}
        resetFilters={resetFilters}
        isActive={isActive}
      />

      {loading ? (
        <div className="unit-grid unit-grid--listing" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="unit-card unit-card--skeleton">
              <div className="unit-card__plan">
                <div className="img-frame__skeleton" />
              </div>
              <div className="unit-card__info">
                <span className="skeleton-line skeleton-line--title" />
                <span className="skeleton-line skeleton-line--short" />
                <span className="skeleton-line skeleton-line--short" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="unit-grid unit-grid--listing">
          {filtered.map((u) => (
            <UnitCard key={u.id} unit={u} />
          ))}
        </div>
      ) : (
        <div className="apt-empty">
          <p className="apt-empty__title">No apartments match your filters</p>
          <button type="button" className="btn btn--outline btn--sm" onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ListingPage;
