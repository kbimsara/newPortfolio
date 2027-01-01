import { EXPERIENCES } from '@/lib/portfolio-data';

// ── Component ───────────────────────────────────────────────────────────────

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-16 md:py-24">
      <div className="w-full mb-8 glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ink"
          >
            DevOps and software engineering experience.
          </h2>
        </div>
        <p className="font-mono text-xs text-ink-soft">
          Behaviol Pty Ltd · Mahapola Academy
        </p>
      </div>

      <div className="space-y-5">
        {EXPERIENCES.map((exp, idx) => (
          <article
            key={`${exp.role}-${idx}`}
            className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
          >
            <div className="md:col-span-4 space-y-2">
              <div className="font-mono text-xs text-ink-soft">{exp.period}</div>
              <div className="text-sm font-medium text-ink">{exp.company}</div>
              {exp.current && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-paper/50 border border-rule text-status-ok">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-ok" aria-hidden="true" />
                  Current role
                </span>
              )}
            </div>

            <div className="md:col-span-8 space-y-4">
              <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-snug text-ink">
                {exp.role}
              </h3>

              <p className="text-[15px] leading-relaxed text-ink-muted">
                {exp.summary}
              </p>

              {exp.bullets.length > 0 && (
                <ul className="space-y-2 text-sm text-ink-muted">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-paper/45 border border-rule text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
