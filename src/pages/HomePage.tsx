import React, { Suspense, lazy, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDeferredMount } from "../hooks/useDeferredMount";

// Hero is the only above-the-fold section, so it loads eagerly.
import Hero from "../components/sections/Hero/Hero";

// Everything below the hero lives in a separate chunk that is both lazy-loaded
// (its JS — Swiper and eight sections — stays out of the critical download) and
// mounted one idle tick later (see useDeferredMount), so the hero paints
// against a near-empty page. It still mounts long before it can be scrolled to.
const HomeSections = lazy(() => import("./HomeSections"));

interface HomeNavState {
  scrollTo?: string;
}

const HomePage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // When arriving with a scroll target the sections must exist immediately, so
  // skip the deferral for that case; otherwise mount them one idle tick later.
  const wantsScroll = !!(location.state as HomeNavState | null)?.scrollTo;
  const deferredReady = useDeferredMount();
  const showBelowFold = deferredReady || wantsScroll;

  // Header links clicked from another route (e.g. /apartament) navigate here
  // with { state: { scrollTo: "#id" } } since the section anchors only exist
  // in this DOM. Scroll to the target once mounted, then clear the state so
  // it doesn't re-trigger on a later mount (e.g. back/forward navigation).
  useEffect(() => {
    const scrollTo = (location.state as HomeNavState | null)?.scrollTo;
    if (!scrollTo) return;

    document.querySelector(scrollTo)?.scrollIntoView({ behavior: "smooth" });
    navigate(location.pathname, { replace: true, state: {} });
  }, [location, navigate]);

  return (
    <main>
      <Hero />
      {showBelowFold && (
        <Suspense fallback={null}>
          <HomeSections />
        </Suspense>
      )}
    </main>
  );
};

export default HomePage;
