import React, { useState } from 'react';

interface Props {
  src?: string;
  alt: string;
  placeholderLabel: string; // e.g. "3D view", "Floor plan"
  className?: string;
  // Renders that carry their own canvas (3D exports, transparent plans) sit
  // directly on the page surface: `isolate` drops the frame's own background so
  // there's no second "card" behind the object. See .img-frame--isolate.
  isolate?: boolean;
}

// Image with a skeleton shimmer while loading and a clearly-labelled CSS
// placeholder if the image is missing/fails — never blank white space.
const ImageFrame: React.FC<Props> = ({ src, alt, placeholderLabel, className, isolate }) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!src);

  return (
    <div
      className={`img-frame${isolate ? ' img-frame--isolate' : ''}${className ? ` ${className}` : ''}`}
      data-loaded={loaded}
    >
      {!failed && src && (
        <img
          className="img-frame__img"
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      {!loaded && !failed && <div className="img-frame__skeleton" aria-hidden="true" />}
      {failed && (
        <div className="img-frame__placeholder" aria-label={`${placeholderLabel} placeholder`}>
          <span className="img-frame__placeholder-icon" aria-hidden="true">◱</span>
          <span className="img-frame__placeholder-label">{placeholderLabel}</span>
        </div>
      )}
    </div>
  );
};

export default ImageFrame;
