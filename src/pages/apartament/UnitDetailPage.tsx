import React, { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getBuilding, getUnit } from "../../data/apartament";
import UnitInfoPanel from "../../features/apartament/UnitInfoPanel";
import UnitViewer, { readViewMode } from "../../features/apartament/UnitViewer";

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const UnitDetailPage: React.FC = () => {
  const { building: buildingId, unit: unitId } = useParams();
  const [params] = useSearchParams();
  const unit = unitId ? getUnit(unitId) : undefined;
  const building = buildingId ? getBuilding(buildingId) : undefined;

  // The floor-plan sheet is a document in its own right — it already carries the
  // schedule, so the spec column steps aside and the sheet takes the full width.
  const sheetOnly = readViewMode(params.get("view")) === "floorplan";

  const [loading, setLoading] = useState(!reduceMotion());
  useEffect(() => {
    if (reduceMotion()) return;
    const id = window.setTimeout(() => setLoading(false), 220);
    return () => window.clearTimeout(id);
  }, [unitId]);

  if (!unit || !building) {
    return (
      <section className="apt-stub">
        <h1 className="apt-stub__title">Apartment not found</h1>
        <p className="apt-stub__lead">This apartment doesn’t exist or has moved.</p>
        <div className="apt-stub__links">
          <Link className="btn btn--primary btn--sm" to="/apartament">
            Back to apartments
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="unit-detail">
      <div
        className={`unit-detail__main${sheetOnly ? " unit-detail__main--sheet" : ""}`}
      >
        {/* Left: text / info */}
        {!sheetOnly && (
          <div className="unit-detail__info">
            {loading ? (
              <div className="unit-info unit-info--skeleton" aria-hidden="true">
                <span className="skeleton-line skeleton-line--title" />
                <span className="skeleton-line" />
                <span className="skeleton-line" />
                <span className="skeleton-line skeleton-line--short" />
              </div>
            ) : (
              <UnitInfoPanel unit={unit} building={building} />
            )}
          </div>
        )}

        {/* Right: 3D plan on white */}
        <div className="unit-detail__viewer">
          {loading ? (
            <div className="unit-viewer unit-viewer--skeleton" aria-hidden="true">
              <div className="img-frame__skeleton" />
            </div>
          ) : (
            <UnitViewer unit={unit} />
          )}
        </div>
      </div>
    </div>
  );
};

export default UnitDetailPage;
