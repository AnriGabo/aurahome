import { useEffect } from 'react';
import type { RefObject } from 'react';

interface ScrollRevealOptions {
  delay?: number;
  threshold?: number;
  rootMargin?: string;
}

export function useScrollReveal(
  ref: RefObject<Element | null>,
  { delay = 0, threshold = 0.12, rootMargin = '0px 0px -60px 0px' }: ScrollRevealOptions = {},
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (delay > 0) {
      (el as HTMLElement).style.transitionDelay = `${delay}ms`;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, delay, threshold, rootMargin]);
}
