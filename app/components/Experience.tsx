'use client';

const EXPERIENCES = [
  {
    role: 'Associate DevOps Engineer',
    company: 'Behaviol Pty Ltd',
    period: 'May 2026 - Present',
    current: true,
    summary:
      'Leading day-to-day application containerization, Google Cloud infrastructure provisioning with Terraform, and automated CI/CD delivery.',
    bullets: [],
    tags: ['Docker', 'Kubernetes', 'GCP', 'Terraform', 'CI/CD'],
  },
  {
    role: 'Intern DevOps Engineer',
    company: 'Behaviol Pty Ltd',
    period: 'Nov 2025 - May 2026',
    current: false,
    summary:
      'Transitioned from internship to associate role after building core deployment pipelines, IaC modules, and observability dashboards.',
    bullets: [
      'Containerized applications with Docker and managed deployments on Kubernetes (GCP).',
      'Provisioned Google Cloud infrastructure declaratively using Terraform.',
      'Built and maintained CI/CD pipelines across GitHub Actions and Jenkins.',
      'Wrote Bash automation scripts to eliminate repetitive operational tasks.',
      'Configured Prometheus and Grafana dashboards to monitor cluster health and metrics.',
    ],
    tags: ['Docker', 'Kubernetes', 'GCP', 'Terraform', 'GitHub Actions', 'Jenkins', 'Grafana', 'Prometheus'],
  },
  {
    role: 'Software Developer Trainee',
    company: 'Mahapola Ports & Maritime Academy',
    period: 'Jul 2022 - Jan 2023',
    current: false,
    summary:
      'Designed relational SQL databases and built responsive internal web interfaces with PHP, JavaScript, Ajax, and Bootstrap.',
    bullets: [
      'Designed and maintained SQL-based relational database schemas.',
      'Built responsive UI components with Bootstrap and dynamic Ajax data tables.',
      'Implemented client-side validation in JavaScript and reusable PHP server modules.',
    ],
    tags: ['PHP', 'MySQL', 'JavaScript', 'Ajax', 'Bootstrap'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="w-full mb-8 glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
            Experience
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ink">
            DevOps and software engineering experience.
          </h2>
        </div>
        <p className="font-mono text-xs text-ink-soft">
          Behaviol Pty Ltd · Mahapola Academy
        </p>
      </div>

      <div className="space-y-5">
        {EXPERIENCES.map((exp, idx) => (
          <div
            key={`${exp.role}-${idx}`}
            className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
          >
            {/* Left column: Date & status */}
            <div className="md:col-span-4 space-y-2">
              <div className="font-mono text-xs text-ink-soft">{exp.period}</div>
              <div className="text-sm font-medium text-ink">{exp.company}</div>
              {exp.current && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-paper/50 border border-rule text-status-ok">
                  <span className="w-1.5 h-1.5 rounded-full bg-status-ok" />
                  Current role
                </span>
              )}
            </div>

            {/* Right column: Role & details */}
            <div className="md:col-span-8 space-y-4">
              <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-snug text-ink">
                {exp.role}
              </h3>

              <p className="text-[15px] leading-relaxed text-ink-muted">
                {exp.summary}
              </p>

              {exp.bullets.length > 0 && (
                <ul className="space-y-2 text-sm text-ink-muted">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                      <span className="leading-relaxed">{b}</span>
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
          </div>
        ))}
      </div>
    </section>
  );
}
