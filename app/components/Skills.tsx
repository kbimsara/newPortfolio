'use client';

import { useState } from 'react';
import {
  CAPABILITY_PILLARS,
  STACK_GROUPS,
  type StackCategory,
} from '@/lib/portfolio-data';

// ── Types & Constants ───────────────────────────────────────────────────────

type StackTab = 'all' | StackCategory;

const TABS: { key: StackTab; label: string }[] = [
  { key: 'all', label: 'Everything' },
  { key: 'cloud', label: 'DevOps & Cloud' },
  { key: 'app', label: 'Software' },
  { key: 'data', label: 'Data & Tools' },
];

export default function Skills() {
  const [tab, setTab] = useState<StackTab>('all');

  const groups =
    tab === 'all' ? STACK_GROUPS : STACK_GROUPS.filter((g) => g.category === tab);

  return (
    <section id="craft" aria-labelledby="craft-heading" className="py-16 md:py-24">
      <div className="w-full mb-8 glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
            Craft &amp; Stack
          </p>
          <h2
            id="craft-heading"
            className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ink"
          >
            Core Capabilities &amp; Engineering Focus.
          </h2>
        </div>
        <p className="font-mono text-xs text-ink-soft">
          Cloud Infrastructure · CI/CD · Full-Stack
        </p>
      </div>

      {/* 4 Engineering Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {CAPABILITY_PILLARS.map((item) => (
          <div
            key={item.num}
            className="glass-card glass-card-hover p-6 rounded-3xl flex flex-col gap-3"
          >
            <span className="font-mono text-xs text-accent">{item.num}</span>
            <h3 className="font-medium text-base text-ink">{item.title}</h3>
            <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
          </div>
        ))}
      </div>

      {/* Tools & Technologies */}
      <div className="glass-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-rule">
          <div>
            <h3 className="font-serif text-2xl text-ink">Tools I reach for</h3>
            <p className="text-sm text-ink-muted mt-0.5">
              Technologies used in production, coursework, and personal builds.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Technology groups">
            {TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.key)}
                  className={`min-h-11 sm:min-h-9 px-4 sm:px-3 py-2 sm:py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-ink text-paper'
                      : 'bg-paper/45 border border-rule text-ink-muted hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map((group) => (
            <div key={group.id} className="space-y-3 min-w-0">
              <h4 className="font-mono text-xs uppercase tracking-wider text-ink-soft">
                {group.title}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs bg-paper/45 border border-rule text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
