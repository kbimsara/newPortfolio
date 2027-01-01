import type { Metadata } from 'next';
import Link from 'next/link';

// ── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: false,
  },
};

// ── Not Found Page ──────────────────────────────────────────────────────────

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-paper px-6 py-24 text-ink">
      <div className="glass-card w-full max-w-xl rounded-2xl p-8 sm:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
          Error 404
        </p>

        <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
          Page not found
        </h1>

        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          The page you are looking for does not exist or may have moved. Head
          back to the portfolio to explore projects, experience, and contact
          details.
        </p>

        <div className="mt-8 border-t border-rule pt-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-rule-strong bg-paper-elevated px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
