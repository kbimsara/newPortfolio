'use client';

import { useEffect, useRef, useState } from 'react';

// ── Visitor Counter Component ───────────────────────────────────────────────

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  const requestedRef = useRef(false);

  useEffect(() => {
    if (requestedRef.current) return;
    requestedRef.current = true;

    const counted = sessionStorage.getItem('kb_visited');

    const fetchCount = async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      try {
        const method = counted ? 'GET' : 'POST';
        const res = await fetch('/api/visitors', {
          method,
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();

        if (typeof data.count === 'number') {
          setCount(data.count);
          if (!counted) sessionStorage.setItem('kb_visited', '1');
        }
      } catch {
        // fail silently so the hero stays clean
      } finally {
        clearTimeout(timeoutId);
      }
    };

    fetchCount();
  }, []);

  return (
    <span
      aria-live="polite"
      aria-hidden={count === null}
      className={`min-w-[84px] min-h-[16px] inline-flex items-center justify-end lg:justify-end gap-2 font-mono text-xs text-ink-soft transition-opacity duration-300 ${
        count === null ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-status-ok" aria-hidden="true" />
      <span>{count !== null ? `${count.toLocaleString()} visits` : '\u00A0'}</span>
    </span>
  );
}
