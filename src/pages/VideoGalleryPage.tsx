import React, { useEffect } from 'react';
import VideoGallery from '../components/sections/VideoGallery/VideoGallery';

// /video_gallery — the standalone route. The gallery itself lives in a shared
// section component that the landing page renders too.
const VideoGalleryPage: React.FC = () => {
  // Arriving from another route keeps the previous scroll position, which lands
  // visitors halfway down an unrelated page.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <VideoGallery variant="page" />
    </main>
  );
};

export default VideoGalleryPage;
