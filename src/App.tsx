import React, { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { LanguageProvider } from "./context/LanguageContext";
import { ModalProvider } from "./context/ModalContext";

// Layout
import Footer from "./components/layout/Footer/Footer";
import GlowCursor from "./components/layout/GlowCursor/GlowCursor";
import Header from "./components/layout/Header/Header";

// UI
import FloatingCta from "./components/ui/FloatingCta/FloatingCta";
// import Modal from "./components/ui/Modal/Modal";

// The landing page is the entry point for virtually every visitor, so it stays
// in the main chunk. Everything else is split out: the apartments explorer drags
// in the whole building data layer, and the legal pages are rarely opened —
// neither should be paid for on first paint.
import HomePage from "./pages/HomePage";

const VideoGalleryPage = lazy(() => import("./pages/VideoGalleryPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const TermsOfUsePage = lazy(() => import("./pages/TermsOfUsePage"));
// TEMP: "All Apartments" listing disabled — landing cards now deep-link to a
// unit detail page. Restore this import together with the /apartament/all route.
// const ListingPage = lazy(() => import("./pages/apartament/ListingPage"));
const ApartmentLayout = lazy(() => import("./pages/apartament/ApartmentLayout"));
const BuildingPage = lazy(() => import("./pages/apartament/BuildingPage"));
const FloorPage = lazy(() => import("./pages/apartament/FloorPage"));
const UnitDetailPage = lazy(() => import("./pages/apartament/UnitDetailPage"));
const ApartmentNotFound = lazy(() => import("./pages/apartament/ApartmentNotFound"));

// No MUI ThemeProvider / CssBaseline at the root: the app's reset lives in
// globals.css, and the only MUI left is a handful of SvgIcons in lazy-loaded
// chunks (they render fine on MUI's default theme). This keeps @mui + emotion
// out of the landing page's critical bundle entirely.
const App: React.FC = () => (
  <LanguageProvider>
      <ModalProvider>
        <BrowserRouter>
          <GlowCursor />
          <Header />

          {/* The fallback reserves a viewport's worth of height. A null fallback
              collapses the routed area to zero for a frame, which yanks the Footer
              up and then drops it back — measured as a 0.37 CLS hit. No spinner:
              the chunks are tiny, and a flashing loader would be worse. */}
          <Suspense fallback={<div className="route-fallback" aria-hidden="true" />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/video_gallery" element={<VideoGalleryPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-of-use" element={<TermsOfUsePage />} />

              <Route path="/apartament" element={<ApartmentLayout />}>
                {/* /apartament opens directly as the House 1 explorer — no
                    separate overview/gateway screen. */}
                <Route index element={<BuildingPage />} />
                {/* TEMP: "All Apartments" listing disabled. The path stays mapped
                    so it can't fall through to :building — it just redirects to
                    the building explorer. Restore:
                    <Route path="all" element={<ListingPage />} /> */}
                <Route path="all" element={<Navigate to="/apartament" replace />} />
                <Route path=":building" element={<BuildingPage />} />
                {/* Building → floor → unit. The floor page lists that floor's
                    apartments; the unit page is unchanged. */}
                <Route path=":building/:floor" element={<FloorPage />} />
                <Route path=":building/:floor/:unit" element={<UnitDetailPage />} />
                <Route path="*" element={<ApartmentNotFound />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>

          <Footer />
          {/* <Modal /> */}
          <FloatingCta />
        </BrowserRouter>
      </ModalProvider>
    </LanguageProvider>
);

export default App;
