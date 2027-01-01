import Image from 'next/image';
import { OWNER, QUICK_FACTS } from '@/lib/portfolio-data';
import { PORTRAIT_URL } from '@/lib/site';

// ── Component ───────────────────────────────────────────────────────────────

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 md:py-24">
      <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 sm:w-28 sm:h-28 overflow-hidden rounded-2xl border border-rule bg-paper-subtle flex-shrink-0">
              <Image
                src={PORTRAIT_URL}
                width={112}
                height={112}
                sizes="(max-width: 640px) 96px, 112px"
                quality={80}
                loading="lazy"
                alt="Kavindu Bimsara, Associate DevOps Engineer and Software Engineer in Sri Lanka"
                className="w-24 h-24 sm:w-28 sm:h-28 object-cover object-top grayscale contrast-[1.04]"
              />
            </div>
            <div className="space-y-1">
              <p className="font-serif text-xl text-ink leading-tight">
                {OWNER.name}
              </p>
              <p className="font-mono text-[11px] text-ink-soft">
                DevOps &amp; Software Engineer
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 lg:grid-cols-1 gap-3.5 pt-4 border-t border-rule">
            {QUICK_FACTS.map((fact) => (
              <div key={fact.label} className="space-y-0.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-soft">
                  {fact.label}
                </dt>
                <dd className="text-sm font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <div>
            <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
              About
            </p>
            <h2
              id="about-heading"
              className="font-serif text-3xl sm:text-4xl md:text-[2.6rem] leading-[1.1] text-ink"
            >
              An engineer who cares about both the code and where it runs.
            </h2>
          </div>

          <div className="space-y-4 text-[15px] sm:text-[16px] leading-relaxed text-ink-muted">
            <p>
              I&apos;m <span className="text-ink font-medium">{OWNER.name}</span>, an Associate
              DevOps Engineer at{' '}
              <span className="text-ink font-medium">{OWNER.currentCompany}</span> and a Software
              Engineering undergraduate at{' '}
              <span className="text-ink font-medium">SLTC Research University</span>. Working across
              application development and cloud infrastructure, I build automated, observable, and
              dependable systems from repository commit to production runtime.
            </p>
            <p>
              Based in <span className="text-ink font-medium">{OWNER.location}</span> and available
              for both <span className="text-ink font-medium">Sri Lanka and global remote</span>{' '}
              engineering teams, I operate Docker and Kubernetes workloads on Google Cloud Platform
              (GCP) and AWS using declarative Terraform IaC, GitHub Actions, Jenkins, Bash,
              Prometheus, and Grafana. On the application layer, I engineer full-stack web products
              and APIs with Next.js, React, TypeScript, Node.js, and Python FastAPI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
