'use client';

import { useState, useEffect, useRef } from 'react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);
  const isScrollingToTop = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const next = !isScrollingToTop.current && window.scrollY > 360;
      if (next !== visibleRef.current) {
        visibleRef.current = next;
        setIsVisible(next);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const scrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    isScrollingToTop.current = true;
    visibleRef.current = false;
    setIsVisible(false);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const done = () => {
      isScrollingToTop.current = false;
      const next = window.scrollY > 360;
      visibleRef.current = next;
      setIsVisible(next);
    };

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = typeof window !== 'undefined' ? window.__lenis : undefined;

    if (lenis && typeof lenis.scrollTo === 'function') {
      if (prefersReducedMotion) {
        lenis.scrollTo(0, {
          duration: 0,
          immediate: true,
          onComplete: done,
        });
        done();
      } else {
        lenis.scrollTo(0, {
          duration: 1.0,
          onComplete: done,
        });
      }
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      if (prefersReducedMotion) {
        done();
      }
    }

    if (!prefersReducedMotion) {
      timeoutRef.current = setTimeout(done, 1200);
    }
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[60] flex items-center justify-center gap-1.5 min-h-11 min-w-11 sm:min-h-9 sm:min-w-0 px-4 py-2.5 sm:px-3.5 sm:py-2 bg-paper-elevated/95 md:backdrop-blur-md border border-rule-strong hover:border-accent text-ink text-xs font-medium rounded-full shadow-md hover:shadow-lg transition-[opacity,transform,border-color] duration-300 cursor-pointer group ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg
        className="w-3.5 h-3.5 text-accent group-hover:-translate-y-0.5 transition-transform duration-200"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
      <span>Top</span>
    </button>
  );
}
