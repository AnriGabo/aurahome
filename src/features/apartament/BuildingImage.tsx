import React from 'react';
import type { AssetRef } from '../../types/apartment.types';

interface Props {
  image: AssetRef;
}

// One static exterior photo. Deliberately inert: it has no 360 sequence, no
// controls, and nothing on the page drives it — hovering the floor list must
// leave this image untouched.
const BuildingImage: React.FC<Props> = ({ image }) => (
  <div className="building-photo">
    {/* This is the LCP element on /apartament — above the fold, so it must not
        be lazy or low priority. */}
    <img
      className="building-photo__img"
      src={image.src}
      srcSet={image.srcSet}
      // The stage is full-width on phones and a little over half on desktop.
      sizes="(max-width: 900px) 100vw, 55vw"
      alt={image.alt ?? ''}
      draggable={false}
      fetchPriority="high"
      decoding="sync"
    />
  </div>
);

export default BuildingImage;
