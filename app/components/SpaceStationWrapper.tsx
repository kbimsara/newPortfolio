'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, useSyncExternalStore } from 'react';

const SpaceStation = dynamic(() => import('./SpaceStation'), { ssr: false });

interface NetworkInformation {
  saveData?: boolean;
}

// ── Motion & Network Guards ─────────────────────────────────────────────────

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getServerReducedMotion(): boolean {
  return false;
}

function shouldSkipWebGL(): boolean {
  if (typeof window === 'undefined') return true;
  const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (conn?.saveData) return true;
  return false;
}

// ── Wrapper Component ───────────────────────────────────────────────────────

export default function SpaceStationWrapper() {
  const [ready, setReady] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion
  );

  useEffect(() => {
    if (shouldSkipWebGL()) return;

    const isMobile = window.matchMedia(
      '(max-width: 767px), (hover: none) and (pointer: coarse)'
    ).matches;

    let cancelled = false;
    const mount = () => {
      if (!cancelled) setReady(true);
    };

    // Defer 3D initialization slightly on mobile so first paint & touch stay instant
    if (isMobile && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(mount, { timeout: 600 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }

    const timer = window.setTimeout(mount, isMobile ? 200 : 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  if (!ready) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-paper"
      />
    );
  }

  return <SpaceStation reducedMotion={reducedMotion} />;
}
