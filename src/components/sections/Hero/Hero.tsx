import React, { useContext, useEffect, useRef, useState } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { ModalContext } from "../../../context/ModalContext";
import type { TranslationKey } from "../../../types/i18n.types";
import SecondHeroScene from "../../../assets/gvinda.webp";
import ThirdHeroScene from "../../../assets/ThirdHeroScene.webp";
import PooolHeroCard from "../../../assets/bavshvi.jpg"

// The first scene is the LCP image. It is served from a stable public path
// (not a hashed import) so index.html can <link rel="preload"> it and the
// browser starts the fetch before React renders — otherwise, in a client-
// rendered app, the hero image isn't discovered until first paint.
const RealHeroImg = "/assets/hero-main.webp";
// Responsive sources for that LCP image: phones (~720px display) pull the 60 KB
// 820w file instead of the 358 KB 2048w one, which is both a smaller download
// and a faster decode. Must match the <link rel="preload"> in index.html.
const HERO_SRCSET = "/assets/hero-main-820.webp 820w, /assets/hero-main.webp 2048w";

interface HeroScene {
  id: string;
  heroImage: string;
  cardImage: string;
  labelKey: TranslationKey;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: "life",
    heroImage: RealHeroImg,
    cardImage: RealHeroImg,
    labelKey: "hero.card1",
  },
  {
    id: "view",
    heroImage: SecondHeroScene,
    cardImage: SecondHeroScene,
    labelKey: "hero.card2",
  },
  {
    id: "green",
    heroImage: ThirdHeroScene,
    cardImage: ThirdHeroScene,
    labelKey: "hero.card3",
  },
  {
    id: "calm",
    heroImage: PooolHeroCard,
    cardImage: PooolHeroCard,
    labelKey: "hero.card4",
  },
];

// Scene shown by default in the background.
const DEFAULT_SCENE = 0;

// Initial rail order starts one past the default scene, so the first card the
// user sees is NOT the one already on screen — the change target is obvious.
const INITIAL_ORDER = HERO_SCENES.map(
  (_, i) => (i + 1 + DEFAULT_SCENE) % HERO_SCENES.length,
);

// One card + gap; matches .hero__card flex-basis (72%) and .hero__cards gap (1.25rem).
const SLIDE_STEP = "calc(-72% - 1.25rem)";

const Hero: React.FC = () => {
  const { t } = useContext(LanguageContext);
  const { openModal } = useContext(ModalContext);
  const bgStackRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const animatingRef = useRef(false);

  const [activeScene, setActiveScene] = useState(DEFAULT_SCENE);
  const [order, setOrder] = useState<number[]>(INITIAL_ORDER);
  const [offset, setOffset] = useState(0); // 0 = home, 1 = slid one card left
  const [noTransition, setNoTransition] = useState(false);
  // The three non-default backgrounds sit behind the LCP image at opacity 0.
  // They must not compete with it for bandwidth on first load, so their src is
  // withheld until the browser is idle — a scene swap can't happen sooner than
  // that anyway (it needs a user click).
  const [extrasReady, setExtrasReady] = useState(false);

  useEffect(() => {
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(() => setExtrasReady(true), { timeout: 2500 });
      return () => cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setExtrasReady(true), 1500);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stack = bgStackRef.current;
    const inner = innerRef.current;
    if (!stack || !inner) return;

    let pending = false;

    const onScroll = () => {
      if (pending) return;
      pending = true;
      rafRef.current = requestAnimationFrame(() => {
        const y = window.scrollY;
        stack.style.transform = `translateY(${y * 0.35}px)`;
        inner.style.transform = `translateY(${y * 0.1}px)`;
        inner.style.opacity = String(Math.max(0, 1 - y / 550));
        pending = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // After the seamless re-home (transform reset with rotated order), turn the
  // transition back on once the browser has painted the homed state.
  useEffect(() => {
    if (!noTransition) return;
    const id = requestAnimationFrame(() => {
      setNoTransition(false);
      animatingRef.current = false;
    });
    return () => cancelAnimationFrame(id);
  }, [noTransition]);

  // Slide the rail one card left so the peeking next card becomes the front.
  const advance = () => {
    if (animatingRef.current) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      // No slide animation — rotate instantly and select.
      const nextFront = order[1];
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setActiveScene(nextFront);
      return;
    }
    animatingRef.current = true;
    setOffset(1);
  };

  const handleRailTransitionEnd = (
    e: React.TransitionEvent<HTMLUListElement>,
  ) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    if (!animatingRef.current) return;
    const nextFront = order[1];
    // Re-home seamlessly: kill the transition, rotate the order, snap back to 0.
    setNoTransition(true);
    setOrder((prev) => [...prev.slice(1), prev[0]]);
    setActiveScene(nextFront);
    setOffset(0);
  };

  const handleCardClick = (pos: number) => {
    if (pos === 0) {
      // Front card: select it (update background) without sliding.
      setActiveScene(order[0]);
    } else if (pos === 1) {
      // Peeking next card: advance the rail.
      advance();
    }
  };

  return (
    <section id="hero" className="hero" aria-label="Hero">
      <div className="hero__media" aria-hidden="true">
        <div ref={bgStackRef} className="hero__bg-stack">
          {HERO_SCENES.map((scene, i) => (
            <img
              key={scene.id}
              className="hero__bg"
              // The default scene loads immediately (it is the LCP element and
              // is preloaded in index.html); the rest wait for idle so they
              // don't share bandwidth with it.
              src={i === DEFAULT_SCENE || extrasReady ? scene.heroImage : undefined}
              srcSet={i === DEFAULT_SCENE ? HERO_SRCSET : undefined}
              sizes={i === DEFAULT_SCENE ? "100vw" : undefined}
              alt=""
              data-active={i === activeScene}
              fetchPriority={i === DEFAULT_SCENE ? "high" : "low"}
              decoding={i === DEFAULT_SCENE ? "sync" : "async"}
            />
          ))}
        </div>
        <div className="hero__overlay" />
      </div>

      <div ref={innerRef} className="hero__inner">
        <div className="hero__content">
          <h1
            className="hero__headline"
            // style={{ fontSize: "6rem" }}
            dangerouslySetInnerHTML={{ __html: t("hero.headline") }}
          />
          <p
            className="hero__subhead"
            dangerouslySetInnerHTML={{ __html: t("hero.subhead") }}
          />
          <div className="hero__actions">
            <button
              className="btn btn--primary btn--lg"
              aria-haspopup="dialog"
              onClick={(e) => openModal(e.currentTarget)}
            >
              {t("hero.book")}
            </button>
            {/* hero */}
            <button
              type="button"
              className="btn btn--outline btn--lg hero__see-btn"
              onClick={() => {
                document
                  .getElementById("residences")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {t("hero.see")}
            </button>
          </div>
        </div>

        <div className="hero__showcase">
          <ul
            className="hero__cards"
            style={{
              transform: offset ? `translateX(${SLIDE_STEP})` : undefined,
              transition: noTransition ? "none" : undefined,
            }}
            onTransitionEnd={handleRailTransitionEnd}
          >
            {order.map((sceneIdx, pos) => {
              const scene = HERO_SCENES[sceneIdx];
              const visible = pos <= 1;
              return (
                <li
                  className="hero__card"
                  key={scene.id}
                  aria-hidden={!visible}
                >
                  <button
                    type="button"
                    className="hero__card-btn"
                    data-active={sceneIdx === activeScene}
                    aria-pressed={sceneIdx === activeScene}
                    tabIndex={visible ? 0 : -1}
                    onClick={() => handleCardClick(pos)}
                  >
                    <img
                      className="hero__card-img"
                      src={scene.cardImage}
                      alt=""
                      loading="lazy"
                    />
                    <span className="hero__card-label">
                      {t(scene.labelKey)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-label">{t("hero.scroll")}</span>
      </div>

      <div className="hero__sentinel" aria-hidden="true" />
    </section>
  );
};

export default Hero;
