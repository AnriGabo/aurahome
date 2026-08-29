import React, { useContext } from "react";
import { Link, Outlet, useLocation, useParams } from "react-router-dom";
import { LanguageContext } from "../../context/LanguageContext";
import { ApartmentFiltersProvider } from "../../features/apartament/ApartmentFiltersContext";
import { useKeepSearch } from "../../features/apartament/useKeepSearch";

// Phase 2 shell: shared chrome for the /apartament flow.
// Breadcrumb is a placeholder — it will read real building/floor/unit
// labels from the data layer in Phase 3+.
const ApartmentLayout: React.FC = () => {
  const { t } = useContext(LanguageContext);
  const { building, floor, unit } = useParams();
  const keep = useKeepSearch();
  const isListing = useLocation().pathname === "/apartament/all";
  // Building explorer context (index or /apartament/:building) — where the
  // 360 photo is shown — is the only place the "view all" shortcut belongs.
  // TEMP: unused while the "All Apartments" listing is disabled.
  // const isBuildingContext = !isListing && !floor && !unit;

  return (
    <ApartmentFiltersProvider>
    <main className={`apt${isListing ? " apt--listing" : ""}`}>
      <div className="apt__shell">
        <div className="apt__top">
          <nav className="apt__breadcrumb" aria-label="Breadcrumb">
            <Link to={keep("/apartament")} className="apt__crumb">
              {t("nav.apartments")}
            </Link>
            {building && (
              <>
                <span className="apt__crumb-sep" aria-hidden="true">/</span>
                <Link to={keep(`/apartament/${building}`)} className="apt__crumb">
                  {building}
                </Link>
              </>
            )}
            {building && floor && (
              <>
                <span className="apt__crumb-sep" aria-hidden="true">/</span>
                {unit ? (
                  <Link to={keep(`/apartament/${building}/${floor}`)} className="apt__crumb">
                    {floor} სართული
                  </Link>
                ) : (
                  <span className="apt__crumb apt__crumb--current">{floor} სართული</span>
                )}
              </>
            )}
            {building && floor && unit && (
              <>
                <span className="apt__crumb-sep" aria-hidden="true">/</span>
                <span className="apt__crumb apt__crumb--current">{unit}</span>
              </>
            )}
          </nav>

          {/* TEMP: entry point into the disabled "All Apartments" listing.
              Restore together with the /apartament/all route in App.tsx.
          {isBuildingContext && (
            <Link className="btn btn--outline btn--sm apt__view-all" to={keep("/apartament/all")}>
              ყველა აპარტამენტის ნახვა
            </Link>
          )} */}
        </div>

        <div className="apt__outlet">
          <Outlet />
        </div>
      </div>
    </main>
    </ApartmentFiltersProvider>
  );
};

export default ApartmentLayout;
