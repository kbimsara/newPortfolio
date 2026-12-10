'use client';

import Image from 'next/image';

const FACTS = [
  { label: 'Based in', value: 'Kalutara, Sri Lanka' },
  { label: 'Current Role', value: 'Associate DevOps Engineer, Behaviol' },
  { label: 'Studying', value: 'B.Sc. (Hons) Software Engineering, SLTC' },
  { label: 'Availability', value: 'Open to remote & engineering roles' },
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Portrait Column */}
        <div className="lg:col-span-5">
          <div className="relative max-w-sm mx-auto lg:max-w-none">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-rule bg-paper-subtle relative">
              <Image
                src="/b&w.png"
                alt="Kavindu Bimsara"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top grayscale contrast-[1.04]"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] text-ink-soft flex items-center justify-between">
              <span>Kavindu Bimsara</span>
              <span>Kalutara, LK</span>
            </p>
          </div>
        </div>

        {/* Story Column */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
              About
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ink">
              An engineer who cares about both the code and where it runs.
            </h2>
          </div>

          <div className="space-y-4 text-[16px] leading-relaxed text-ink-muted">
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
              Day to day, I work with Docker, Kubernetes on Google Cloud, Terraform, GitHub Actions,
              Jenkins, Prometheus, and Grafana. Outside of infrastructure, I still love building
              products end-to-end with Next.js, TypeScript, Node.js, and Python FastAPI.
            </p>
          </div>

          {/* Quick Facts */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-rule">
            {FACTS.map((f) => (
              <div key={f.label} className="space-y-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                  {f.label}
                </dt>
                <dd className="text-sm font-medium text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
