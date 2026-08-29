import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
// import PhoneIcon from "@mui/icons-material/Phone";
import { LanguageContext } from "../../../context/LanguageContext";
// import { ModalContext } from "../../../context/ModalContext";
import LangSwitch from "../../ui/LangSwitch/LangSwitch";
import MobileNav from "./MobileNav";

// const PHONE_TEL = "tel:+995595569999";
// const WHATSAPP_URL = "https://wa.me/995595569999";

const Header: React.FC = () => {
  const { t } = useContext(LanguageContext);
  // const { openModal } = useContext(ModalContext);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // On the home page the header turns solid once the hero scrolls out.
  // On every other route there is no hero, so keep it solid for readability.
  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }
    const sentinel = document.querySelector("#hero");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isHome]);

  // Hide the header on scroll down, bring it back on scroll up. rAF-throttled
  // so it never runs more than once per frame, with a small delta deadzone so
  // trackpad jitter can't make it flicker. Near the top it is always shown.
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const delta = y - lastY;
        if (Math.abs(delta) < 6) return;
        setHidden(delta > 0 && y > 160);
        lastY = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (navOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  const toggleNav = () => setNavOpen((prev) => !prev);
  const closeNav = () => setNavOpen(false);

  const headerClass = [
    "site-header",
    scrolled || !isHome ? "is-scrolled" : "",
    // Never slide away while the mobile menu (rendered inside the header) is open.
    hidden && !navOpen ? "is-hidden" : "",
    navOpen ? "nav-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Desktop "Contact" (header__actions) is hidden on mobile via CSS, so this
  // always opens WhatsApp. The mobile equivalent is the dedicated phone-call
  // icon beside the burger button below, which always dials directly.
  // const handleContact = () => {
  //   window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
  // };

  // Section anchors (#concept, #park, #interiors, #gallery) only exist in the
  // DOM on HomePage. On home, scroll directly; from any other route, navigate
  // home and pass the target id via location.state so HomePage can scroll to
  // it after mount.
  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    if (isHome) {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  return (
    <header className={headerClass} id="site-header">
      <div className="header__inner">
        {/* Same mechanism as the nav links: on home, smooth-scroll to the hero;
            from any other route, navigate home and scroll after mount. */}
        <Link
          to="/"
          className="header__logo"
          aria-label="AuraHome — back to top"
          onClick={(e) => handleSectionLink(e, "#hero")}
        >
            <span className="logo__mark" aria-hidden="true">
            ✦
          </span>
          <span className="logo__text">
            Aura<span className="logo__text-accent">Home</span>
          </span>
        </Link>

        <nav className="header__nav" aria-label="Main navigation">
          <a
            href="#concept"
            className="nav__link"
            onClick={(e) => handleSectionLink(e, "#concept")}
          >
            {t("nav.concept")}
          </a>
            <a
            href="#gallery"
            className="nav__link"
            onClick={(e) => handleSectionLink(e, "#gallery")}
          >
            {t("nav.gallery")}
          </a>
          <a
            href="#park"
            className="nav__link"
            onClick={(e) => handleSectionLink(e, "#park")}
          >
            {t("nav.park")}
          </a>
          <a
            href="#interiors"
            className="nav__link"
            onClick={(e) => handleSectionLink(e, "#interiors")}
          >
            {t("nav.interiors")}
          </a>
        

          {/* Divides the landing-page scroll links (above) from the standalone
              route link (below). Decorative only. */}
          <span className="nav__sep" aria-hidden="true" />

          <NavLink to="/apartament" className="nav__link">
            {t("nav.apartments")}
          </NavLink>

          <NavLink to="/video_gallery" className="nav__link">
            {t("nav.videos")}
          </NavLink>
        </nav>

        <div className="header__actions">
          <LangSwitch />
          {/* <a onClick={handleContact} className="btn btn--ghost btn--sm">
            {t("nav.contact")}
          </a> */}
          {/* <button
            className="btn btn--primary btn--sm"
            aria-haspopup="dialog"
            onClick={(e) => openModal(e.currentTarget)}
          >
            {t("cta.book")}
          </button> */}
        </div>

        <div className="header__mobile-actions">
          {/* <a href={PHONE_TEL} className="header__call" aria-label="Call us">
            <PhoneIcon fontSize="small" />
          </a> */}

          <button
            ref={burgerRef}
            className="header__burger"
            aria-label={
              navOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={navOpen}
            aria-controls="mobile-nav"
            onClick={toggleNav}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <MobileNav isOpen={navOpen} onClose={closeNav} />
    </header>
  );
};

export default Header;
