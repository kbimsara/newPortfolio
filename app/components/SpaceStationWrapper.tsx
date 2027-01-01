'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

const SpaceStation = dynamic(() => import('./SpaceStation'), { ssr: false });

interface NetworkInformation {
  saveData?: boolean;
  effectiveType?: string;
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
  if (conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g') return true;
  return false;
}

// ── Constants ───────────────────────────────────────────────────────────────

const DESKTOP_LOAD_DELAY_MS = 5500;
const MOBILE_LOAD_DELAY_MS = 3500;
const IDLE_CALLBACK_TIMEOUT_MS = 1000;
const INTERACTION_EVENTS: (keyof WindowEventMap)[] = [
  'pointerdown',
  'pointermove',
  'wheel',
  'scroll',
  'keydown',
  'touchstart',
];

// ── Wrapper Component ───────────────────────────────────────────────────────

export default function SpaceStationWrapper() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const revealRafRef = useRef<number | null>(null);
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
    const delayMs = isMobile ? MOBILE_LOAD_DELAY_MS : DESKTOP_LOAD_DELAY_MS;

    let cancelled = false;
    let started = false;
    let delayTimer: number | undefined;
    let idleId: number | undefined;

    const cleanup = () => {
      for (const evt of INTERACTION_EVENTS) {
        window.removeEventListener(evt, handleInteraction);
      }
      window.removeEventListener('load', scheduleAfterLoad);
      if (delayTimer !== undefined) {
        window.clearTimeout(delayTimer);
        delayTimer = undefined;
      }
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
        idleId = undefined;
      }
    };

    const mount = () => {
      if (cancelled || started) return;
      started = true;
      cleanup();
      setReady(true);
    };

    const handleInteraction = () => {
      mount();
    };

    const scheduleAfterLoad = () => {
      if (cancelled || started) return;
      delayTimer = window.setTimeout(() => {
        if (cancelled || started) return;
        if ('requestIdleCallback' in window) {
          idleId = window.requestIdleCallback(mount, {
            timeout: IDLE_CALLBACK_TIMEOUT_MS,
          });
        } else {
          mount();
        }
      }, delayMs);
    };

    for (const evt of INTERACTION_EVENTS) {
      window.addEventListener(evt, handleInteraction, { passive: true, once: true });
    }

    if (document.readyState === 'complete') {
      scheduleAfterLoad();
    } else {
      window.addEventListener('load', scheduleAfterLoad, { once: true });
    }

    return () => {
      cancelled = true;
      cleanup();
      if (revealRafRef.current !== null) {
        window.cancelAnimationFrame(revealRafRef.current);
        revealRafRef.current = null;
      }
    };
  }, []);

  const handleCanvasReady = useCallback(() => {
    if (revealRafRef.current !== null) {
      window.cancelAnimationFrame(revealRafRef.current);
    }
    revealRafRef.current = window.requestAnimationFrame(() => {
      revealRafRef.current = null;
      setVisible(true);
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-paper"
    >
      {/* Deep-space backdrop rendered immediately for zero flash and zero CLS */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 72% 28%, rgba(28, 38, 56, 0.16) 0%, transparent 60%), radial-gradient(circle at 50% 50%, #07080d 0%, #030407 100%)',
        }}
      />
      <div className="absolute inset-0 dark:hidden bg-[radial-gradient(ellipse_at_72%_32%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_60%)]" />

      {ready && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <SpaceStation
            reducedMotion={reducedMotion}
            onReady={handleCanvasReady}
          />
        </div>
      )}
    </div>
  );
}
