'use client';

import { useState } from 'react';

type StackTab = 'all' | 'cloud' | 'app' | 'data';

const PILLARS = [
  {
    num: '01',
    title: 'Infrastructure as Code',
    body: 'I provision GCP and AWS environments with Terraform so networking, compute, and permissions stay versioned, repeatable, and free of manual console drift.',
  },
  {
    num: '02',
    title: 'Containers & Kubernetes',
    body: 'Packaging services in lean Docker builds and running reliable deployments on Kubernetes clusters so applications scale predictably.',
  },
  {
    num: '03',
    title: 'CI/CD & Observability',
    body: 'Automating build, test, and release workflows with GitHub Actions, Jenkins, and Bash, paired with Prometheus and Grafana dashboards for clear visibility.',
  },
  {
    num: '04',
    title: 'Full-Stack Engineering',
    body: 'Building the applications themselves with Next.js, TypeScript, Node.js, and Python FastAPI, bridging product code directly with its cloud runtime.',
  },
];

const STACK_GROUPS: {
  id: string;
  category: Exclude<StackTab, 'all'>;
  title: string;
  items: string[];
}[] = [
  {
    id: 'cloud',
    category: 'cloud',
    title: 'Cloud & Containers',
    items: ['Docker', 'Kubernetes', 'Terraform', 'Google Cloud (GCP)', 'AWS'],
  },
  {
    id: 'cicd',
    category: 'cloud',
    title: 'CI/CD & Observability',
    items: ['GitHub Actions', 'Jenkins', 'Prometheus', 'Grafana', 'Bash'],
  },
  {
    id: 'languages',
    category: 'app',
    title: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'Java', 'Dart', 'C'],
  },
  {
    id: 'frontend',
    category: 'app',
    title: 'Frontend & Mobile',
    items: ['Next.js', 'React', 'React Native', 'Flutter', 'Three.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    category: 'app',
    title: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'FastAPI', 'Laravel', 'Django', 'C# .NET'],
  },
  {
    id: 'data',
    category: 'data',
    title: 'Databases & Tooling',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Git', 'Postman', 'Firebase'],
  },
];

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
    <section id="craft" className="py-16 md:py-24">
      <div className="w-full mb-8 glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
            Craft &amp; Stack
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ink">
            Cloud infrastructure, DevOps automation, and full-stack software.
          </h2>
        </div>
        <p className="font-mono text-xs text-ink-soft">
          Cloud Infrastructure · CI/CD · Full-Stack
        </p>
      </div>

      {/* 4 Engineering Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {PILLARS.map((item) => (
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

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Technology groups">
            {TABS.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t.key)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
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
            <div key={group.id} className="space-y-3">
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
