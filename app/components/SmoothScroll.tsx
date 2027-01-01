'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

// ── Constants ───────────────────────────────────────────────────────────────

const IDLE_CALLBACK_TIMEOUT_MS = 1500;
const FALLBACK_DELAY_MS = 400;

// ── Smooth Scroll Provider ──────────────────────────────────────────────────

export default function SmoothScroll() {
  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isFinePointer || prefersReducedMotion) {
      return;
    }

    let cancelled = false;
    let started = false;
    let rafId = 0;
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    let lenisInstance: Lenis | undefined;

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const el = document.querySelector(href);
        if (el && lenisInstance) {
          e.preventDefault();
          lenisInstance.scrollTo(el as HTMLElement, { offset: -20, duration: 1.8 });
        }
      }
    };

    const clearTriggers = () => {
      window.removeEventListener('wheel', startLenis);
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
        idleId = undefined;
      }
      if (timerId !== undefined) {
        globalThis.clearTimeout(timerId);
        timerId = undefined;
      }
    };

    const startLenis = () => {
      if (cancelled || started) return;
      started = true;
      clearTriggers();

      import('lenis')
        .then(({ default: LenisCtor }) => {
          if (cancelled) return;

          const lenis = new LenisCtor({
            duration: 1.8,
            wheelMultiplier: 0.72,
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
        })
        .catch(() => {
          // Keep native scrolling if Lenis chunk fails to load
        });
    };

    window.addEventListener('wheel', startLenis, { passive: true, once: true });

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(startLenis, {
        timeout: IDLE_CALLBACK_TIMEOUT_MS,
      });
    } else {
      timerId = globalThis.setTimeout(startLenis, FALLBACK_DELAY_MS);
    }

    return () => {
      cancelled = true;
      clearTriggers();
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      document.documentElement.classList.remove('lenis');
      lenisInstance?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return null;
}
