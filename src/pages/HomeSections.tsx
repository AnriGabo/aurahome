import React from "react";

// Everything below the hero, in its own chunk that HomePage lazy-loads after
// idle. Keeping Swiper and all eight sections' code out of the landing page's
// critical download is what this split buys; the hero and its JS are all the
// first paint needs.
import Gallery from "../components/sections/Gallery/Gallery";
import Concept from "../components/sections/Concept/Concept";
import Apartments from "../components/sections/Apartments/Apartments";
import Architecture from "../components/sections/Architecture/Architecture";
import Park from "../components/sections/Park/Park";
import Amenities from "../components/sections/Amenities/Amenities";
import Residences from "../components/sections/Residences/Residences";
import Interiors from "../components/sections/Interiors/Interiors";
import Location from "../components/sections/Location/Location";
import VideoGallery from "../components/sections/VideoGallery/VideoGallery";

const HomeSections: React.FC = () => (
  <>
    <Gallery />
    <Concept />
    {/* Same reused BuildingImage/BuildingSummaryPanel/FloorSelector pieces as
        /apartament — clicking a floor opens the real explorer at that floor. */}
    <Apartments />
    <Residences />
    {/* Same component as /video_gallery — here the films link through to it. */}
    <VideoGallery variant="section" />
    <Architecture />
    <Park />
    <Amenities />
    <Interiors />
    <Location />
    {/* <Metrics /> */}
  </>
);

export default HomeSections;
