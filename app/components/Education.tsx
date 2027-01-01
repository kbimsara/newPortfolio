import { EDUCATION, HACKATHON_NOTE } from '@/lib/portfolio-data';

// ── Component ───────────────────────────────────────────────────────────────

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="py-12 md:py-16">
      <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-4">
          <p className="font-mono text-xs text-accent tracking-wide uppercase">
            Education
          </p>
          <h2
            id="education-heading"
            className="font-serif text-3xl sm:text-4xl leading-[1.1] text-ink"
          >
            Software engineering education and certifications.
          </h2>
          <p className="text-sm leading-relaxed text-ink-muted">
            Also participated as a developer in{' '}
            <span className="text-ink font-medium">{HACKATHON_NOTE.event}</span> (
            {HACKATHON_NOTE.year}) at {HACKATHON_NOTE.institution}.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-rule border-t border-b border-rule">
          {EDUCATION.map((edu) => (
            <article
              key={edu.degree}
              className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-base font-medium text-ink">{edu.degree}</h3>
                  {edu.current && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-paper/50 border border-rule text-status-ok">
                      In progress
                    </span>
                  )}
                </div>
                <p className="text-sm text-ink-muted">{edu.institution}</p>
              </div>
              <span className="font-mono text-xs text-ink-soft whitespace-nowrap">
                {edu.period}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
