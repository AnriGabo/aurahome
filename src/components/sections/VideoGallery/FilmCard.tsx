import React, { useContext, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../../../context/LanguageContext';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import type { VideoFilm } from '../../../data/videoGallery';

interface Props {
  film: VideoFilm;
  /** Stagger for the reveal, in ms. */
  delay?: number;
  /** When set, the frame becomes a link to that route. Used on the landing
   *  page, where the gallery is a teaser for the full page; omitted on
   *  /video_gallery itself, where there is nowhere further to go. */
  to?: string;
  /** Accessible name for the link — the films have no titles of their own. */
  linkLabel?: string;
  /** The first card on the standalone gallery page is the LCP element; its
   *  poster loads at high priority so it paints promptly. */
  priority?: boolean;
}

// One film in the gallery. The clip plays on its own, muted and looping, but
// only once it nears the viewport: the <video> starts at preload="none" and is
// given its source + play() by an IntersectionObserver. That keeps ~3.2 MB of
// video off the landing page's initial load — on the hero the clips are far
// below the fold, and eager-loading them was starving the LCP image of
// bandwidth. On /video_gallery they sit near the top, so they still begin
// almost immediately.
const FilmCard: React.FC<Props> = ({ film, delay = 0, to, linkLabel, priority = false }) => {
  const { t } = useContext(LanguageContext);
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useScrollReveal(cardRef, { delay });

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let startTimer = 0;
    const begin = () => {
      // Attach the source lazily so nothing downloads until we're close.
      if (!el.src) el.src = film.src;
      void el.play().catch(() => undefined);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // The priority (above-the-fold) card is the page's LCP element via its
          // preloaded poster. Hold its playback back briefly so the poster — not
          // the first decoded video frame — is what LCP measures; it still
          // autoplays, just a beat later. Other cards start immediately.
          if (priority) {
            startTimer = window.setTimeout(begin, 1200);
          } else {
            begin();
          }
        } else {
          window.clearTimeout(startTimer);
          el.pause();
        }
      },
      // Start a little before the card scrolls in, so it is already playing.
      { rootMargin: '200px 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(startTimer);
    };
  }, [film.src, priority]);

  const frame = (
    <>
      <video
        ref={videoRef}
        className="film-card__video"
        poster={film.poster}
        muted
        loop
        playsInline
        preload="none"
        // React's <video> types don't yet include fetchpriority (valid HTML that
        // hints the poster's load priority); pass it through as a DOM attribute.
        {...(priority ? ({ fetchpriority: "high" } as Record<string, string>) : {})}
        disablePictureInPicture
        aria-label={t(film.tagKey)}
      />
      <span className="film-card__scrim" aria-hidden="true" />
      <span className="film-card__plate" aria-hidden="true">{film.plate}</span>
    </>
  );

  return (
    <article ref={cardRef} className="film-card reveal">
      {to ? (
        <Link
          to={to}
          className="film-card__stage film-card__stage--link"
          aria-label={linkLabel}
        >
          {frame}
        </Link>
      ) : (
        <figure className="film-card__stage">{frame}</figure>
      )}

      <p className="film-card__tag">{t(film.tagKey)}</p>
    </article>
  );
};

export default FilmCard;
