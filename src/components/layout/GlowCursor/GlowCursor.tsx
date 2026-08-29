import { useEffect, useRef } from 'react';

export const GlowCursor: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const posRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Pure decoration for a real cursor. On touch devices the mouse never
    // moves, so the old permanent rAF loop just burned the main thread every
    // frame — skip it entirely there.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let running = false;
    const loop = () => {
      const { x, y } = posRef.current;
      el.style.setProperty('--glow-x', `${x}px`);
      el.style.setProperty('--glow-y', `${y}px`);
      rafRef.current = requestAnimationFrame(loop);
    };

    // The loop only spins while the pointer is actually moving, so an idle page
    // does no per-frame work.
    let idleTimer = 0;
    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!running) {
        running = true;
        rafRef.current = requestAnimationFrame(loop);
      }
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        running = false;
        cancelAnimationFrame(rafRef.current);
      }, 200);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
      window.clearTimeout(idleTimer);
    };
  }, []);

  return <div ref={ref} className="glow-cursor" aria-hidden="true" />;
};

export default GlowCursor;
