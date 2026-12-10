'use client';

import { useState } from 'react';

const GH = 'https://github.com/kbimsara';

type FilterKey = 'all' | 'devops' | 'fullstack' | 'ai';

interface Project {
  title: string;
  subtitle: string;
  year: string;
  category: Exclude<FilterKey, 'all'>;
  categoryLabel: string;
  description: string;
  architectureNote?: string;
  highlights?: string[];
  tech: string[];
  featured: boolean;
  github: string;
  link?: string;
  stars: number | null;
}

const PROJECTS: Project[] = [
  // ── Featured Work ─────────────────────────────────────────
  {
    title: 'JobScrapper',
    subtitle: 'Automated job board aggregator',
    year: '2026',
    category: 'fullstack',
    categoryLabel: 'Full-Stack · Cloud',
    description:
      'A full-stack Next.js web application that collects live job listings from LinkedIn and major boards. A dedicated background worker on Oracle Cloud refreshes listings every 15 minutes into MongoDB, keeping the Vercel-hosted frontend fast and current.',
    architectureNote:
      'Split runtime: the Next.js UI runs on Vercel while a scheduled worker on Oracle Cloud handles scraping and writes normalized listings to MongoDB every 15 minutes.',
    highlights: ['15-min refresh cycle', 'Vercel + Oracle Cloud split', 'MongoDB persistence'],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Oracle Cloud', 'MongoDB', 'Vercel'],
    featured: true,
    github: `${GH}/JobScrapper`,
    link: 'https://job-scrapper-tau-nine.vercel.app/',
    stars: null,
  },
  {
    title: 'Todo App Cloud Infrastructure',
    subtitle: 'Terraform and GCP automated delivery',
    year: '2026',
    category: 'devops',
    categoryLabel: 'DevOps · IaC',
    description:
      'End-to-end cloud infrastructure on Google Cloud Platform provisioned declaratively with Terraform. The application stack is packaged with Docker and shipped automatically through GitHub Actions CI/CD pipelines with zero manual console steps.',
    architectureNote:
      'Infrastructure modules define networking, compute, and deployment targets on GCP. Every push triggers container builds and automated rollout through GitHub Actions.',
    highlights: ['Declarative Terraform on GCP', 'Dockerized runtime', 'GitHub Actions CI/CD'],
    tech: ['Terraform', 'GCP', 'Docker', 'GitHub Actions', 'Next.js', 'MongoDB'],
    featured: true,
    github: `${GH}/todo_infrastructure`,
    stars: null,
  },
  {
    title: 'Z-Score University Finder',
    subtitle: 'ML-powered Sri Lankan university course recommender',
    year: '2025',
    category: 'ai',
    categoryLabel: 'Machine Learning · Web',
    description:
      'Helps Sri Lankan G.C.E. A/L students explore eligible state university courses based on their Z-score, academic stream, and district. Combines LightGBM regression and scikit-learn models served via Python FastAPI with an instant-filter Next.js interface.',
    architectureNote:
      'A Python FastAPI service loads trained LightGBM and scikit-learn models to score course eligibility in real time, consumed by a responsive Next.js client.',
    highlights: ['LightGBM + scikit-learn', 'Python FastAPI backend', '3 GitHub stars'],
    tech: ['Next.js', 'FastAPI', 'Python', 'LightGBM', 'scikit-learn', 'Tailwind CSS'],
    featured: true,
    github: `${GH}/Z-ScoreUniFinder`,
    stars: 3,
  },
  {
    title: 'TripGo',
    subtitle: 'AI travel itinerary planner with geospatial guardrails',
    year: '2025',
    category: 'ai',
    categoryLabel: 'AI · Full-Stack',
    description:
      'Generates day-by-day travel plans with real road routing and an interactive Leaflet map. To prevent hallucinated places, every AI suggestion passes through GPS verification, bounding-box filtering, and haversine distance checks. Supports Claude, OpenRouter, and local Ollama.',
    architectureNote:
      'Pluggable LLM providers (Claude, OpenRouter, Ollama) feed a deterministic validation layer that verifies coordinates and road routes before rendering on Leaflet.',
    highlights: ['Bounding-box + Haversine checks', 'Claude / OpenRouter / Ollama', 'Leaflet + NextAuth'],
    tech: ['Next.js', 'TypeScript', 'Claude AI', 'MongoDB', 'Leaflet', 'NextAuth'],
    featured: true,
    github: `${GH}/tripGo`,
    stars: null,
  },
  // ── Archive ───────────────────────────────────────────────
  {
    title: 'LMS Cloud Infrastructure (AWS)',
    subtitle: 'Scalable AWS Terraform architecture',
    year: '2024',
    category: 'devops',
    categoryLabel: 'DevOps',
    description:
      'Terraform IaC for a scalable library management system on AWS with VPC, EC2 auto-scaling, RDS MySQL, ALB, S3, Lambda, CloudWatch, and GitHub Actions CI/CD.',
    tech: ['Terraform', 'AWS', 'EC2', 'RDS', 'Lambda', 'GitHub Actions'],
    featured: false,
    github: `${GH}/lms-infrastructure`,
    stars: 1,
  },
  {
    title: 'GlobalBooks Microservices ESB',
    subtitle: 'Event-driven book commerce',
    year: '2024',
    category: 'fullstack',
    categoryLabel: 'Microservices',
    description:
      'Enterprise Service Bus orchestrating order, payment, and shipping microservices with RabbitMQ, BPEL workflows, and OAuth2/JWT.',
    tech: ['Node.js', 'Java Spring Boot', 'RabbitMQ', 'MongoDB', 'Docker'],
    featured: false,
    github: `${GH}/MicroServices-CourceWork`,
    stars: null,
  },
  {
    title: 'MovieHub',
    subtitle: 'Full-stack movie platform',
    year: '2025',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    description:
      'TypeScript frontend paired with C# .NET backend services, containerized and orchestrated locally with Docker Compose.',
    tech: ['TypeScript', 'C#', '.NET', 'Docker Compose'],
    featured: false,
    github: `${GH}/movieHub`,
    stars: null,
  },
  {
    title: 'QReturn',
    subtitle: 'QR-based lost & found platform',
    year: '2025',
    category: 'fullstack',
    categoryLabel: 'Research',
    description:
      'Helps reconnect lost items, pets, and missing persons in Sri Lanka using QR tagging, Google Maps notifications, and privacy-first chat.',
    tech: ['React', 'Node.js', 'MongoDB', 'Google Maps API'],
    featured: false,
    github: `${GH}/Chat-Qreturn`,
    stars: null,
  },
  {
    title: 'MERN To-Do (Dockerized)',
    subtitle: 'Containerized task manager',
    year: '2024',
    category: 'devops',
    categoryLabel: 'Web · Docker',
    description:
      'Full-stack MERN task manager with REST API, packaged in Docker for consistent local development and deployment.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
    featured: false,
    github: `${GH}/Docker-Dev`,
    stars: 1,
  },
  {
    title: 'OnCloudOTP',
    subtitle: 'Email verification SaaS API',
    year: '2023',
    category: 'fullstack',
    categoryLabel: 'SaaS',
    description:
      'API-driven service letting developers manage users and verify email validity via custom cURL endpoints on Google Cloud.',
    tech: ['PHP', 'MySQL', 'cURL', 'Google Cloud'],
    featured: false,
    github: `${GH}/OnCloudOTP-SaaS`,
    stars: 1,
  },
  {
    title: 'Online Chat Application',
    subtitle: 'Real-time Ajax messaging',
    year: '2024',
    category: 'fullstack',
    categoryLabel: 'Web',
    description:
      'Lightweight PHP and MySQL chat app with contact management and live Ajax updates.',
    tech: ['PHP', 'JavaScript', 'MySQL', 'Ajax', 'Bootstrap'],
    featured: false,
    github: `${GH}/ChatWebApplication-php`,
    stars: 1,
  },
];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'devops', label: 'DevOps & Cloud' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'ai', label: 'AI & ML' },
];

export default function Projects() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});

  const featured = PROJECTS.filter(
    (p) => p.featured && (filter === 'all' || p.category === filter)
  );
  const archive = PROJECTS.filter(
    (p) => !p.featured && (filter === 'all' || p.category === filter)
  );

  const toggleNote = (title: string) => {
    setOpenNotes((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <section id="work" className="py-16 md:py-24">
      {/* Section Header */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
            Selected Work
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ink">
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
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
          {featured.map((p, idx) => {
            const isOpen = !!openNotes[p.title];
            return (
              <article
                key={p.title}
                className="group glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Meta row */}
                  <div className="flex items-center justify-between gap-3 text-xs font-mono text-ink-soft mb-4">
                    <span>
                      0{idx + 1} · {p.categoryLabel}
                    </span>
                    <div className="flex items-center gap-3">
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
                  <p className="text-[15px] leading-relaxed text-ink-muted mb-5">
                    {p.description}
                  </p>

                  {/* Highlights */}
                  {p.highlights && (
                    <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink-muted mb-5">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-accent" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Expandable architecture note */}
                  {isOpen && p.architectureNote && (
                    <div className="mb-5 p-4 rounded-2xl bg-paper/55 border border-rule text-xs leading-relaxed text-ink-muted">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-soft mb-1">
                        How it&apos;s built
                      </span>
                      {p.architectureNote}
                    </div>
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

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4 font-medium">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${p.title} source code on GitHub`}
                        className="text-ink hover:text-accent underline decoration-rule-strong hover:decoration-accent underline-offset-4 transition-colors"
                      >
                        GitHub Repo ↗
                      </a>
                      {p.link && (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live ${p.title} web application`}
                          className="text-accent hover:text-ink underline decoration-accent/50 underline-offset-4 transition-colors"
                        >
                          Live Site ↗
                        </a>
                      )}
                    </div>

                    {p.architectureNote && (
                      <button
                        type="button"
                        onClick={() => toggleNote(p.title)}
                        className="font-mono text-[11px] text-ink-soft hover:text-ink transition-colors cursor-pointer"
                      >
                        {isOpen ? 'Hide notes -' : 'Architecture notes +'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Archive List */}
      {archive.length > 0 && (
        <div className="glass-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 mb-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-soft whitespace-nowrap">
              More repositories ({archive.length})
            </h3>
            <a
              href={`${GH}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-ink-muted hover:text-accent transition-colors whitespace-nowrap"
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
                className="group py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline hover:bg-paper/35 -mx-3 px-3 rounded-xl transition-colors"
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-ink-soft">{p.year}</span>
                  <span className="font-medium text-ink group-hover:text-accent transition-colors">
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
                  <span className="text-ink-soft group-hover:text-accent transition-colors text-xs flex-shrink-0">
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
