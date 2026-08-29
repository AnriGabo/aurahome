import React, { useContext, useRef, useState } from "react";
import { LanguageContext } from "../../../context/LanguageContext";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import type {
  InteriorData,
  InteriorImage,
  InteriorStyle,
} from "../../../types/interior.types";
import type { TranslationKey } from "../../../types/i18n.types";

// A gallery slot: the photo if it has a src, otherwise an empty placeholder box.
const renderSlot = (img: InteriorImage) =>
  img.src ? (
    <img src={img.src} alt={img.alt} loading="lazy" />
  ) : (
    <span className="style-panel__placeholder">ფოტო დაამატე</span>
  );

// ლოფტი
import Loft1 from "../../../assets/Loft1.webp";
import Loft2 from "../../../assets/Loft2.webp";
import Loft3 from "../../../assets/Loft3.webp";
import Loft4 from "../../../assets/Loft4.webp";

// classical
import ClassicalKitchen from "../../../../public/assets/interior/classical/ClassicalKitchen.webp";
import ClassicalBathroom from "../../../../public/assets/interior/classical/ClassicalBathroom.webp";
import ClassicalBedroom from "../../../../public/assets/interior/classical/ClassicalBedroom.webp";
import ClassicalLivingRoom from "../../../../public/assets/interior/classical/ClassicalLivingRoom.webp";

// Japandi

import JapandiBathroom from "../../../../public/assets/interior/color/japandi-bathroom.webp";
import JapandiKitchen from "../../../../public/assets/interior/color/japandi-kitchen.webp";
import JapandiLivingRoom from "../../../../public/assets/interior/color/japandi-livingroom.webp";
import JapandiBedroom from "../../../../public/assets/interior/color/japandi-bedroom.webp";

// Dark

import DarkBathroom from "../../../../public/assets/interior/minimalism/DarkBathroom.webp";
import DarkKitchen from "../../../../public/assets/interior/minimalism/DarkKitchen.webp";
import DarkBedroom from "../../../../public/assets/interior/minimalism/DarkBedroom.webp";
import DarkLivingRoom from "../../../../public/assets/interior/minimalism/DarkLivingRoom.webp";

//Beige

import BeigeKitchen from "../../../../public/assets/interior/beige/beige-kitchen.webp"
import BeigeBedroom from "../../../../public/assets/interior/beige/beige-bedroom.webp"
import BeigeBathroom from "../../../../public/assets/interior/beige/beige-bathroom.webp"
import BeigeLivingRoom from "../../../../public/assets/interior/beige/beige-livingroom.webp"

// 
const INTERIORS: InteriorData[] = [
  {
    id: "beige",
    labelKey: "int.tab.beige" as TranslationKey,
    titleKey: "int.beige.title" as TranslationKey,
    textKey: "int.beige.text" as TranslationKey,
    // Four empty slots — drop the real photos in here.
    images: [
      {
        src:BeigeLivingRoom,
        alt:"Beige Kitchen"
      },
      {
        src:BeigeBedroom,
        alt:"Beige Kitchen"
      },
      {
        src:BeigeKitchen,
        alt:"Beige Kitchen"
      },
      {
        src:BeigeBathroom,
        alt:"Beige Kitchen"
      }
    ],
  },
  {
    id: "color",
    labelKey: "int.tab.color" as TranslationKey,
    titleKey: "int.color.title" as TranslationKey,
    textKey: "int.color.text" as TranslationKey,
    images: [
      {
        src: JapandiLivingRoom,
        alt: "Loft interior style — raw concrete and industrial character",
      },
      { src: JapandiBedroom, alt: "Loft interior detail" },
      { src: JapandiKitchen, alt: "Loft interior detail" },
      { src: JapandiBathroom, alt: "Loft interior detail" },
    ],
  },
  {
    id: "minimalism",
    labelKey: "int.tab.minimalism" as TranslationKey,
    titleKey: "int.minimalism.title" as TranslationKey,
    textKey: "int.minimalism.text" as TranslationKey,
    images: [
      {
        src: DarkLivingRoom,
        alt: "Loft interior style — raw concrete and industrial character",
      },
      { src: DarkBedroom, alt: "Loft interior detail" },
      { src: DarkKitchen, alt: "Loft interior detail" },
      { src: DarkBathroom, alt: "Loft interior detail" },
    ],
  },
  {
    id: "classical",
    labelKey: "int.tab.classical" as TranslationKey,
    titleKey: "int.classical.title" as TranslationKey,
    textKey: "int.classical.text" as TranslationKey,
    images: [
      {
        src: ClassicalLivingRoom,
        alt: "Loft interior style — raw concrete and industrial character",
      },
      { src: ClassicalBedroom, alt: "Loft interior detail" },
      { src: ClassicalKitchen, alt: "Loft interior detail" },
      { src: ClassicalBathroom, alt: "Loft interior detail" },
    ],
  },
  {
    id: "Loft",
    labelKey: "int.tab.loft" as TranslationKey,
    titleKey: "int.loft.title" as TranslationKey,
    textKey: "int.loft.text" as TranslationKey,
    // Loft keeps its three photos; the fourth slot is a placeholder.
    images: [
      {
        src: Loft3,
        alt: "Loft interior style — raw concrete and industrial character",
      },
      { src: Loft2, alt: "Loft interior detail" },
      { src: Loft1, alt: "Loft interior detail" },
      { src: Loft4, alt: "Loft interior detail" },
    ],
  },
];

const Interiors: React.FC = () => {
  const { t } = useContext(LanguageContext);
  const [activeStyle, setActiveStyle] = useState<InteriorStyle>("beige");

  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useScrollReveal(labelRef);
  useScrollReveal(headRef, { delay: 100 });
  useScrollReveal(subRef, { delay: 200 });

  return (
    <section
      id="interiors"
      className="interiors"
      aria-labelledby="interiors-heading"
    >
      <div className="interiors__header">
        <p ref={labelRef} className="section-label reveal">
          {t("int.label" as TranslationKey)}
        </p>
        <h2
          ref={headRef}
          id="interiors-heading"
          className="section-headline reveal reveal--d1"
          dangerouslySetInnerHTML={{
            __html: t("int.headline" as TranslationKey),
          }}
        />
        <p ref={subRef} className="interiors__sub reveal reveal--d2">
          {t("int.sub" as TranslationKey)}
        </p>
      </div>

      <div className="interiors__wrap">
        <div className="style-tabs" role="tablist" aria-label="Interior styles">
          {INTERIORS.map((s) => (
            <button
              key={s.id}
              className={`style-tab${activeStyle === s.id ? " is-active" : ""}`}
              role="tab"
              aria-selected={activeStyle === s.id}
              aria-controls={`style-${s.id}`}
              id={`style-btn-${s.id}`}
              tabIndex={activeStyle === s.id ? 0 : -1}
              onClick={() => setActiveStyle(s.id)}
            >
              {t(s.labelKey)}
            </button>
          ))}
        </div>

        <div className="style-panels">
          {INTERIORS.map((s) => (
            <div
              key={s.id}
              id={`style-${s.id}`}
              className={`style-panel${activeStyle === s.id ? " is-active" : ""}`}
              role="tabpanel"
              aria-labelledby={`style-btn-${s.id}`}
              aria-hidden={activeStyle !== s.id}
            >
              <div className="style-panel__grid">
                <figure>{renderSlot(s.images[0])}</figure>
                <figure>{renderSlot(s.images[1])}</figure>
                <figure>{renderSlot(s.images[2])}</figure>
                <figure>{renderSlot(s.images[3])}</figure>
              </div>
              <div className="style-panel__caption">
                <h3>{t(s.titleKey)}</h3>
                <p>{t(s.textKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interiors;
