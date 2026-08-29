import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../../../context/LanguageContext";
// Inline SVGs (same paths as the former @mui/icons-material Facebook/Instagram)
// so the footer no longer drags MUI + emotion into the eager bundle.
const FacebookIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 24 24" width="2rem" height="2rem" fill={color} aria-hidden="true">
    <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m13 2h-2.5A3.5 3.5 0 0 0 12 8.5V11h-2v3h2v7h3v-7h3v-3h-3V9a1 1 0 0 1 1-1h2V5z" />
  </svg>
);
const InstagramIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 24 24" width="2rem" height="2rem" fill={color} aria-hidden="true">
    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
  </svg>
);

const Footer: React.FC = () => {
  const { t } = useContext(LanguageContext);

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__layout">
        <div className="footer__brand">
          <a
            href="#hero"
            className="footer__logo"
            aria-label="AuraHome — return to top"
          >
            <span className="footer__logo-mark" aria-hidden="true">
              ✦
            </span>
            <span className="footer__logo-text">
              Aura<span className="logo__text-accent">Home</span>
            </span>
          </a>
          <p className="footer__tagline">{t("footer.tagline")}</p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <div className="footer__nav-col">
            <p className="footer__nav-heading">{t("footer.explore")}</p>
            <ul>
              <li>
                <a href="#park">{t("nav.park")}</a>
              </li>
              <li>
                <a href="#residences">{t("nav.residences")}</a>
              </li>
              <li>
                <a href="#interiors">{t("nav.interiors")}</a>
              </li>
              <li>
                <a href="#gallery">{t("nav.gallery")}</a>
              </li>
            </ul>
          </div>
          <div className="footer__nav-col">
            <p className="footer__nav-heading">{t("footer.contact")}</p>
            <ul>
              {/* <li>
                <a href="tel:+595569999">+995 595 56 99 99</a>
              </li>
              <li>
                <a href="mailto:aurahome.tbilisi@gmail.com">
                  aurahome.tbilisi@gmail.com
                </a>
              </li> */}
            </ul>
            <div style={{display:"flex", marginBlockStart:"1rem",gap:"0.5rem"}}>
              <li>
                <a href="https://www.facebook.com/profile.php?id=61591233464562" target="_blank" style={{cursor:"pointer"}}>
                  <FacebookIcon color="white" />
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/aurahome.tbilisi/" target="_blank" style={{cursor:"pointer"}}>
                  <InstagramIcon color="red" />
                </a>
              </li>
            </div>
          </div>
        </nav>
      </div>

      <div className="footer__bottom">
        <p className="footer__legal">{t("footer.legal")}</p>
        <div className="footer__legal-links">
          <Link to="/privacy-policy">{t("footer.privacy")}</Link>
          <Link to="/terms-of-use">{t("footer.terms")}</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
