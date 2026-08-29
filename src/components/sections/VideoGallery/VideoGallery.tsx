import React, { useContext, useRef } from 'react';
import { LanguageContext } from '../../../context/LanguageContext';
import { useScrollReveal } from '../../../hooks/useScrollReveal';
import type { TranslationKey } from '../../../types/i18n.types';
import { VIDEO_FILMS } from '../../../data/videoGallery';
import FilmCard from './FilmCard';

export const VIDEO_GALLERY_ROUTE = '/video_gallery';

interface Props {
  /** 'page' is the standalone /video_gallery route: it owns the document's
   *  <h1> and clears the fixed header. 'section' is the landing-page copy:
   *  a normal <h2> section whose films link through to the page. */
  variant?: 'page' | 'section';
}

// Single source for both surfaces — the landing page and /video_gallery render
// exactly the same markup, so the two can never drift apart.
const VideoGallery: React.FC<Props> = ({ variant = 'page' }) => {
  const { t } = useContext(LanguageContext);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef  = useRef<HTMLHeadingElement>(null);

  useScrollReveal(labelRef);
  useScrollReveal(headRef, { delay: 100 });

  const isPage = variant === 'page';
  const Heading = isPage ? 'h1' : 'h2';
  const headingProps = {
    ref: headRef as React.Ref<HTMLHeadingElement>,
    id: 'vgallery-heading',
    className: 'section-headline reveal reveal--d1',
    dangerouslySetInnerHTML: { __html: t('vgal.headline' as TranslationKey) },
  };

  return (
    <section
      id="video-gallery"
      className={`vgallery vgallery--${variant}`}
      aria-labelledby="vgallery-heading"
    >
      <div className="vgallery__header">
        <p ref={labelRef} className="section-label reveal">
          {t('vgal.label' as TranslationKey)}
        </p>
        <Heading {...headingProps} />
      </div>

      <div className="vgallery__grid">
        {VIDEO_FILMS.map((film, i) => (
          <FilmCard
            key={film.id}
            film={film}
            delay={i * 120}
            to={isPage ? undefined : VIDEO_GALLERY_ROUTE}
            linkLabel={isPage ? undefined : t('nav.videos' as TranslationKey)}
            // On the standalone page the first card is above the fold and is the
            // LCP element; on the home section the gallery is below the fold.
            priority={isPage && i === 0}
          />
        ))}
      </div>
    </section>
  );
};

export default VideoGallery;
