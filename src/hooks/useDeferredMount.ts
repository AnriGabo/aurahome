import { useEffect, useState } from 'react';

// Returns false on the first render, then true once the browser is idle or the
// visitor first interacts — whichever comes first. Used to hold back mounting
// below-the-fold work (heavy sections, Swiper, image-laden grids) so the hero
// paints against a near-empty page. Everything is mounted well before it can be
// scrolled into view, so scroll-reveal and anchor navigation are unaffected.
export function useDeferredMount(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Server-safe / test guard; also lets reduced-data callers force-mount.
    let settled = false;
    const go = () => {
      if (settled) return;
      settled = true;
      cleanup();
      setReady(true);
    };

    const opts: AddEventListenerOptions = { once: true, passive: true };
    window.addEventListener('scroll', go, opts);
    window.addEventListener('pointermove', go, opts);
    window.addEventListener('pointerdown', go, opts);
    window.addEventListener('keydown', go, opts);

    let idleId = 0;
    let timerId = 0;
    if (typeof requestIdleCallback === 'function') {
      idleId = requestIdleCallback(go, { timeout: 1800 });
    } else {
      timerId = window.setTimeout(go, 900);
    }

    function cleanup() {
      window.removeEventListener('scroll', go);
      window.removeEventListener('pointermove', go);
      window.removeEventListener('pointerdown', go);
      window.removeEventListener('keydown', go);
      if (idleId && typeof cancelIdleCallback === 'function') cancelIdleCallback(idleId);
      if (timerId) window.clearTimeout(timerId);
    }

    return cleanup;
  }, []);

  return ready;
}
