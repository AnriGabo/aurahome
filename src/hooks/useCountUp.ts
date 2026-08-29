import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

interface CountUpOptions {
  target: number;
  decimals?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}

export function useCountUp(
  ref: RefObject<HTMLElement | null>,
  { target, decimals = 0, duration = 2000, prefix = '', suffix = '' }: CountUpOptions,
): void {
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasRun.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasRun.current) return;
        hasRun.current = true;
        observer.disconnect();

        let startTime: number | null = null;

        function tick(now: number) {
          if (startTime === null) startTime = now;
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const value = easeOutCubic(progress) * target;
          if (el) el.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, target, duration, prefix, suffix]);
}
