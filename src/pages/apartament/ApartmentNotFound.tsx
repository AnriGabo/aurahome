import React from "react";
import { Link } from "react-router-dom";

// Fallback for any unmatched /apartament/* path.
const ApartmentNotFound: React.FC = () => {
  return (
    <section className="apt-stub">
      <p className="apt-stub__eyebrow">Apartments</p>
      <h1 className="apt-stub__title">Not found</h1>
      <p className="apt-stub__lead">
        That apartments page doesn’t exist.
      </p>

      <div className="apt-stub__links">
        <Link className="btn btn--primary btn--sm" to="/apartament">
          Back to apartments
        </Link>
      </div>
    </section>
  );
};

export default ApartmentNotFound;
