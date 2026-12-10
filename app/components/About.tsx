'use client';

import Image from 'next/image';

const FACTS = [
  { label: 'Based in', value: 'Kalutara, Sri Lanka' },
  { label: 'Current Role', value: 'Associate DevOps, Behaviol' },
  { label: 'Studying', value: 'B.Sc. (Hons) SE, SLTC' },
  { label: 'Focus', value: 'Cloud IaC & Full-Stack' },
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Compact Portrait + Quick Facts */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 sm:w-28 sm:h-28 overflow-hidden rounded-2xl border border-rule bg-paper-subtle relative flex-shrink-0">
              <Image
                src="/b&w.png"
                alt="Kavindu Bimsara, Associate DevOps Engineer and Software Engineer in Sri Lanka"
                fill
                sizes="112px"
                className="object-cover object-top grayscale contrast-[1.04]"
              />
            </div>
            <div className="space-y-1">
              <p className="font-serif text-xl text-ink leading-tight">
                Kavindu Bimsara
              </p>
              <p className="font-mono text-[11px] text-ink-soft">
                DevOps &amp; Software Engineer
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 lg:grid-cols-1 gap-3.5 pt-4 border-t border-rule">
            {FACTS.map((f) => (
              <div key={f.label} className="space-y-0.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
                  {f.label}
                </dt>
                <dd className="text-sm font-medium text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Column: Story */}
        <div className="lg:col-span-8 space-y-5">
          <div>
            <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
              About
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.6rem] leading-[1.1] text-ink">
              An engineer who cares about both the code and where it runs.
            </h2>
          </div>

          <div className="space-y-4 text-[15px] sm:text-[16px] leading-relaxed text-ink-muted">
            <p>
              I&apos;m an Associate DevOps Engineer at{' '}
              <span className="text-ink font-medium">Behaviol Pty Ltd</span> and a Software
              Engineering undergraduate at{' '}
              <span className="text-ink font-medium">SLTC Research University</span>. I started out
              building full-stack web applications and quickly realized I enjoyed the infrastructure
              side just as much, making sure the systems behind an app are automated, observable,
              and dependable.
            </p>
            <p>
              Based in <span className="text-ink font-medium">Kalutara, Sri Lanka</span>, I work
              day to day with Docker, Kubernetes on Google Cloud (GCP), AWS, Terraform IaC, GitHub
              Actions, Jenkins, Prometheus, and Grafana. Outside of cloud infrastructure, I build
              full-stack web applications with Next.js, React, TypeScript, Node.js, and Python
              FastAPI for local and remote engineering teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
