import React, { useContext, useRef } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import type { TranslationKey } from "../../../types/i18n.types";
import SecondHeroImage from "../../../assets/gvinda.webp";
import Architecture3 from "../../../assets/Architecture3.webp";
// import Architecture4 from "../../../assets/Architecture1.webp"
import AuraLobby from "../../../assets/AuraLobby.jpeg"
import ViewOfTerrace from "./../../../../public/assets/ext/terrace-2.jpg"
import AuraNight from "../../../assets/auranight.jpg"

const IMG_2 = ViewOfTerrace
const IMG_3 = Architecture3;
const IMG_4 = AuraLobby;

interface CardData {
  num: string;
  id: string;
  img: string;
  imgAlt: string;
  titleKey: TranslationKey;
  textKey: TranslationKey;
  delay: number;
}

const CARDS: CardData[] = [
  {
    num: "01",
    id: "arch-card-1",
    img: SecondHeroImage,
    imgAlt: "Low-rise blocks set into the landscape",
    titleKey: "arch.card1.title" as TranslationKey,
    textKey: "arch.card1.text" as TranslationKey,
    delay: 0,
  },
  {
    num: "02",
    id: "arch-card-2",
    img: IMG_2,
    imgAlt: "Deep three-metre terrace balcony with mountain views",
    titleKey: "arch.card2.title" as TranslationKey,
    textKey: "arch.card2.text" as TranslationKey,
    delay: 100,
  },
  {
    num: "03",
    id: "arch-card-3",
    img: IMG_3,
    imgAlt: "Warm stone and wood facade detail",
    titleKey: "arch.card3.title" as TranslationKey,
    textKey: "arch.card3.text" as TranslationKey,
    delay: 200,
  },
  {
    num: "04",
    id: "arch-card-4",
    img: IMG_4,
    imgAlt: "Frameless full-height interiors with natural light",
    titleKey: "arch.card4.title" as TranslationKey,
    textKey: "arch.card4.text" as TranslationKey,
    delay: 300,
  },
];

const Architecture: React.FC = () => {
  const { t } = useContext(LanguageContext);

  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const creditRef = useRef<HTMLParagraphElement>(null);

  useScrollReveal(labelRef);
  useScrollReveal(headRef, { delay: 100 });
  useScrollReveal(creditRef);

  return (
    <section
      id="architecture"
      className="architecture"
      aria-labelledby="arch-heading"
    >
      <div className="architecture__header">
        <p ref={labelRef} className="section-label reveal">
          {t("arch.label")}
        </p>
        <h2
          ref={headRef}
          id="arch-heading"
          className="section-headline reveal reveal--d1"
          dangerouslySetInnerHTML={{ __html: t("arch.headline") }}
        />
      </div>

      <div className="architecture__grid">
        {CARDS.map((card) => (
          <ArchCard key={card.id} card={card} t={t} />
        ))}
      </div>

      <p
        ref={creditRef}
        className="architecture__credit reveal"
        dangerouslySetInnerHTML={{ __html: t("arch.credit") }}
      />


      <div className="architecture__banner">
        <img
          src={AuraNight}
          alt="Aura Home, Aura Sport, and Aura Fitness masterplan overview"
          loading="lazy"
          decoding="async"
        />
      </div>
      
    </section>
  );
};

interface ArchCardProps {
  card: CardData;
  t: (key: TranslationKey) => string;
}

const ArchCard: React.FC<ArchCardProps> = ({ card, t }) => {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref as React.RefObject<Element>, { delay: card.delay });

  return (
    <article
      ref={ref}
      className={`arch-card reveal${card.delay ? ` reveal--d${card.delay / 100}` : ""}`}
      aria-labelledby={card.id}
    >
      <div className="arch-card__image">
        <img src={card.img} alt={card.imgAlt} loading="lazy" />
      </div>
      <div className="arch-card__body">
        <span className="arch-card__num" aria-hidden="true">
          {card.num}
        </span>
        <h3 id={card.id} className="arch-card__title">
          {t(card.titleKey)}
        </h3>
        <p className="arch-card__text">{t(card.textKey)}</p>
      </div>
    </article>
  );
};

export default Architecture;
