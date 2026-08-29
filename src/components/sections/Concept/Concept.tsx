import React, { useContext, useRef } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { useScrollReveal } from "../../../hooks/useScrollReveal";

// CSS values from styles.css:
// .intro: padding var(--sp-xl) var(--gutter), max-width var(--max-w)
// .intro__layout: grid 2fr 3fr, gap 5rem, align-items start, margin-bottom 5rem
// .intro__text-col: position sticky, top 120px
// .intro__tagline: font-serif, 1.05rem, italic, color var(--c-muted)
// .intro__paragraph: 1.05rem, line-height 1.8, color var(--c-muted), margin-bottom 1.5rem
// .intro__images: grid 1fr 0.55fr, gap 1.5rem
// .intro__fig--main: grid-column 1, aspect-ratio 3/4
// .intro__fig--accent: grid-column 2, aspect-ratio 4/3, margin-top 6rem

const Concept: React.FC = () => {
  const { t } = useContext(LanguageContext);

  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const sigRef = useRef<HTMLDivElement>(null);
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p2Ref = useRef<HTMLParagraphElement>(null);
  const p3Ref = useRef<HTMLParagraphElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLElement>(null);

  useScrollReveal(labelRef);
  useScrollReveal(headRef, { delay: 100 });
  useScrollReveal(sigRef, { delay: 300 });
  useScrollReveal(p1Ref, { delay: 200 });
  useScrollReveal(p2Ref, { delay: 300 });
  useScrollReveal(p3Ref, { delay: 400 });
  useScrollReveal(imagesRef);
  useScrollReveal(accentRef, { delay: 200 });

  return (
    <section id="concept" className="intro" aria-labelledby="intro-heading">
      <div className="intro__layout">
        <div className="intro__text-col">
          <p ref={labelRef} className="section-label reveal">
            {t("intro.label")}
          </p>
          <h2
            ref={headRef}
            id="intro-heading"
            className="section-headline reveal reveal--d1"
            dangerouslySetInnerHTML={{ __html: t("intro.headline") }}
          />
        </div>

        <div className="intro__body-col">
          <p ref={p1Ref} className="intro__paragraph reveal reveal--d2">
            {t("intro.p1")}
          </p>
          <p ref={p2Ref} className="intro__paragraph reveal reveal--d3">
            {t("intro.p2")}
          </p>
          <p
            ref={p3Ref}
            className="intro__paragraph reveal reveal--d4"
            dangerouslySetInnerHTML={{ __html: t("intro.p3") }}
          />
        </div>
      </div>
    </section>
  );
};

export default Concept;
