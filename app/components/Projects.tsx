'use client';

import { useState } from 'react';
import { PROJECTS, type ProjectCategory } from '@/lib/portfolio-data';
import { GITHUB_URL } from '@/lib/site';

// ── Types & Constants ───────────────────────────────────────────────────────

type FilterKey = 'all' | ProjectCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'devops', label: 'DevOps & Cloud' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'ai', label: 'AI & ML' },
];

export default function Projects() {
  const [filter, setFilter] = useState<FilterKey>('all');

  const featured = PROJECTS.filter(
    (p) => p.featured && (filter === 'all' || p.category === filter)
  );
  const archive = PROJECTS.filter(
    (p) => !p.featured && (filter === 'all' || p.category === filter)
  );

  return (
    <section id="work" aria-labelledby="work-heading" className="py-16 md:py-24">
      {/* Section Header */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
            Selected Work
          </p>
          <h2
            id="work-heading"
            className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ink"
          >
            Systems, cloud infrastructure, and full-stack builds.
          </h2>
        </div>

        {/* Filter Pills */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.key)}
                className={`min-h-11 sm:min-h-9 px-4 sm:px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-ink text-paper'
                    : 'bg-paper/45 border border-rule text-ink-muted hover:text-ink hover:border-rule-strong'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Cards */}
      {featured.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {featured.map((p, idx) => (
            <article
              key={p.title}
              className="group glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-w-0"
            >
              <div className="min-w-0">
                {/* Meta row */}
                <div className="flex items-center justify-between gap-3 text-xs font-mono text-ink-soft mb-4">
                  <span>
                    0{idx + 1} · {p.categoryLabel}
                  </span>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    {p.stars !== null && (
                      <span className="text-ink-muted">★ {p.stars}</span>
                    )}
                    <span>{p.year}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-snug text-ink mb-1">
                  {p.title}
                </h3>
                <p className="text-sm text-accent mb-4">{p.subtitle}</p>

                {/* Description */}
                <p className="text-[16px] sm:text-[15px] leading-relaxed text-ink-muted mb-5">
                  {p.description}
                </p>

                {/* Highlights */}
                {p.highlights && (
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-muted mb-5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Semantic SSR-rendered architecture note */}
                {p.architectureNote && (
                  <details className="group/details mb-5 rounded-2xl border border-rule bg-paper/45 open:bg-paper/60 transition-colors">
                    <summary className="min-h-11 sm:min-h-8 w-full px-4 py-2 inline-flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-soft hover:text-ink cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden">
                      <span>Architecture notes</span>
                      <svg
                        className="w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 group-open/details:rotate-90"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </summary>
                    <div className="px-4 pb-4 text-xs leading-relaxed text-ink-muted">
                      {p.architectureNote}
                    </div>
                  </details>
                )}
              </div>

              {/* Footer */}
              <div className="pt-5 border-t border-rule space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-paper/45 border border-rule text-ink-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${p.title} source code repository on GitHub`}
                    className="min-h-11 sm:min-h-0 inline-flex items-center text-ink hover:text-accent underline decoration-rule-strong hover:decoration-accent underline-offset-4 transition-colors"
                  >
                    GitHub Repo ↗
                  </a>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live ${p.title} web application`}
                      className="min-h-11 sm:min-h-0 inline-flex items-center text-accent hover:text-ink underline decoration-accent/50 underline-offset-4 transition-colors"
                    >
                      Live Site ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Archive List */}
      {archive.length > 0 && (
        <div className="glass-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-soft whitespace-nowrap">
              More repositories ({archive.length})
            </h3>
            <a
              href={`${GITHUB_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Browse all GitHub repositories by Kavindu Bimsara"
              className="min-h-11 sm:min-h-0 inline-flex items-center text-xs font-medium text-ink-muted hover:text-accent transition-colors whitespace-nowrap"
            >
              Browse all 55 on GitHub ↗
            </a>
          </div>

          <div className="border-t border-rule divide-y divide-rule">
            {archive.map((p) => (
              <a
                key={p.title}
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${p.title} repository on GitHub`}
                className="group min-h-11 py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline hover:bg-paper/35 -mx-3 px-3 rounded-xl transition-colors"
              >
                <div className="md:col-span-4 flex items-baseline gap-3 min-w-0">
                  <span className="font-mono text-xs text-ink-soft flex-shrink-0">{p.year}</span>
                  <span className="font-medium text-ink group-hover:text-accent transition-colors break-words">
                    {p.title}
                  </span>
                </div>
                <p className="md:col-span-5 text-sm text-ink-muted leading-relaxed">
                  {p.description}
                </p>
                <div className="md:col-span-3 flex items-center md:justify-end gap-2.5 min-w-0">
                  <span className="font-mono text-[11px] text-ink-soft truncate">
                    {p.tech.slice(0, 3).join(' · ')}
                  </span>
                  <span className="text-ink-soft group-hover:text-accent transition-colors text-xs flex-shrink-0" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
