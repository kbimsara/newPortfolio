'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // On touch/mobile devices or reduced-motion, rely on native hardware-accelerated scroll
    if (prefersReduced || !isFinePointer) {
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let lenisInstance: Lenis | undefined;

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const el = document.querySelector(href);
        if (el && lenisInstance) {
          e.preventDefault();
          lenisInstance.scrollTo(el as HTMLElement, { offset: -20 });
        }
      }
    };

    import('lenis').then(({ default: LenisCtor }) => {
      if (cancelled) return;

      const lenis = new LenisCtor({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenisInstance = lenis;
      window.__lenis = lenis;
      document.documentElement.classList.add('lenis');

      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      document.addEventListener('click', handleAnchorClick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      document.documentElement.classList.remove('lenis');
      lenisInstance?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return null;
}
