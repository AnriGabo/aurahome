import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import React, { useContext, useEffect, useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  A11y,
  EffectCoverflow,
  Keyboard,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import terraceView from "../../../../public/assets/ext/terrace-2.jpg";
import AuraLobby from "../../../assets/AuraLobby.jpeg";
import AuraApartament from "../../../assets/gvinda.webp";
import HeroThirdImage from "../../../assets/ThirdHeroScene.webp";
import TbilisidanXedi from "../../../assets/xedi.webp";
import misagebi from "../../../assets/misagebi.jpg"
import bavshvi from "../../../assets/bavshvi.jpg"
import { LanguageContext } from "../../../context/LanguageContext";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import type { TranslationKey } from "../../../types/i18n.types";


interface SlideData {
  img: string;
  alt: string;
  captionKey: TranslationKey;
}

const SLIDES: SlideData[] = [
   {
    img: AuraApartament,
    alt: "Premium Apartament",
    // captionKey: "gallery.cap3" as TranslationKey,
    captionKey: "" as TranslationKey,
  },
  {
    img: TbilisidanXedi,
    alt: "Aerial view of AuraHome in the forest",
    // captionKey: "gallery.cap1" as TranslationKey,
    captionKey: "" as TranslationKey,
  },
  {
    img: AuraLobby,
    alt: "AuraHome lobby lounge",
    // captionKey: "gallery.cap2" as TranslationKey,
    captionKey: "" as TranslationKey,
  },
  {
    img: HeroThirdImage,
    alt: "Private rooftop terrace and pool",
    captionKey: "" as TranslationKey,
  },
   {
    img: bavshvi,
    alt: "Children playing in the garden",
    captionKey: "" as TranslationKey,
  },
  {
    img: misagebi,
    alt: "Warm minimal interior",
    // captionKey: "gallery.cap5" as TranslationKey,
    captionKey: "" as TranslationKey,
  },
  {
    img: terraceView,
    alt: "Landscaped park and lake",
    // captionKey: "gallery.cap6" as TranslationKey,
    captionKey: "" as TranslationKey,
  },
];

const Gallery: React.FC = () => {
  const { t } = useContext(LanguageContext);

  const labelRef = useRef<HTMLParagraphElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const paginationRef = useRef<HTMLDivElement>(null);
  const [swiperInstance, setSwiperInstance] = useState<SwiperInstance | null>(
    null,
  );

  useScrollReveal(labelRef);
  useScrollReveal(headRef, { delay: 100 });

  useEffect(() => {
    if (!swiperInstance || !prevRef.current || !nextRef.current) {
      return;
    }

    const navigation = swiperInstance.params.navigation;
    if (navigation && typeof navigation !== "boolean") {
      navigation.prevEl = prevRef.current;
      navigation.nextEl = nextRef.current;
    }

    swiperInstance.navigation.destroy();
    swiperInstance.navigation.init();
    swiperInstance.navigation.update();
  }, [swiperInstance]);

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section id="gallery" className="gallery" aria-labelledby="gallery-heading">
      <div className="gallery__header">
        <p ref={labelRef} className="section-label reveal">
          {t("gallery.label" as TranslationKey)}
        </p>
        <h2
          ref={headRef}
          id="gallery-heading"
          className="section-headline reveal reveal--d1"
        >
          {t("gallery.headline" as TranslationKey)}
        </h2>
      </div>

      {/* Wrapper gets gallery__swiper styles (max-width, overflow:visible) */}
      <div
        className="gallery__swiper"
        aria-label="Gallery of AuraHome spaces"
        role="region"
        style={{ marginBlockStart: "5rem" }}
      >
        <div className="gallery__viewport">
          <Swiper
            modules={[EffectCoverflow, Pagination, Navigation, Keyboard, A11y]}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView="auto"
            loop
            spaceBetween={24}
            speed={reduced ? 0 : 700}
            breakpoints={{
              0: { spaceBetween: 12 },
              640: { spaceBetween: 18 },
              900: { spaceBetween: 24 },
            }}
            coverflowEffect={{
              rotate: 6,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: false,
            }}
            pagination={{ el: ".gallery__pagination", clickable: true }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            keyboard={{ enabled: true }}
            a11y={{ enabled: true }}
            onBeforeInit={(swiper) => {
              if (
                swiper.params.navigation &&
                typeof swiper.params.navigation !== "boolean"
              ) {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
              if (
                paginationRef.current &&
                swiper.params.pagination &&
                typeof swiper.params.pagination !== "boolean"
              ) {
                (
                  swiper.params.pagination as {
                    el: HTMLElement | string | null;
                  }
                ).el = paginationRef.current;
              }
            }}
            onSwiper={setSwiperInstance}
          >
            {SLIDES.map((s) => (
              <SwiperSlide key={s.img} className="gallery__slide">
                <figure>
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="gallery__caption">
                    {t(s.captionKey)}
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            ref={prevRef}
            type="button"
            className="swiper-button-prev gallery__prev"
            aria-label="Previous image"
          >
            {/* <ArrowBackIcon/> */}
            <KeyboardArrowLeftIcon />
          </button>
          <button
            ref={nextRef}
            type="button"
            className="swiper-button-next gallery__next"
            aria-label="Next image"
          >
            <KeyboardArrowRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
