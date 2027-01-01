import Navbar from './components/Navbar';
import JsonLd from './components/JsonLd';
import SpaceStationWrapper from './components/SpaceStationWrapper';
import GitHubContributions from './components/GitHubContributions';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import About from './components/About';
import Contact from './components/Contact';
import VisitorCounter from './components/VisitorCounter';
import ScrollToTop from './components/ScrollToTop';
import { GITHUB_URL, LINKEDIN_URL, RESUME_URL, SITE_NAME } from '@/lib/site';
import { HERO_FOCUS_ITEMS } from '@/lib/portfolio-data';

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <JsonLd />

      {/* Full-viewport 3D background reactive to scroll & mouse */}
      <SpaceStationWrapper />

      <div className="relative z-10">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-ink focus:text-paper focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar />

        <main
          id="main-content"
          className="max-w-[1180px] mx-auto px-5 sm:px-8 md:px-12"
          aria-label="Main content"
        >
          {/* ── Hero ──────────────────────────────────────────────────────── */}
          <section className="pt-10 md:pt-20 pb-8 md:pb-10">
            <div className="w-full glass-card rounded-3xl p-6 sm:p-10 md:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-5 min-w-0">
                <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-status-ok flex-shrink-0" aria-hidden="true" />
                  <span>Associate DevOps Engineer · Sri Lanka &amp; Global Remote</span>
                </p>

                <h1 className="font-serif text-[2.45rem] sm:text-[3.35rem] lg:text-[3.9rem] leading-[1.06] tracking-[-0.02em] text-ink">
                  Kavindu Bimsara — <span className="italic text-accent">DevOps</span>
                  {' '}&amp; Software Engineer
                </h1>

                <p className="text-[16px] leading-relaxed text-ink-muted max-w-xl">
                  At <strong className="font-medium text-ink">Behaviol Pty Ltd</strong>, I operate
                  Kubernetes clusters, declarative Terraform infrastructure on GCP and AWS, and
                  automated CI/CD pipelines—while engineering full-stack applications with Next.js,
                  TypeScript, and Python FastAPI.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-rule/80">
                  {HERO_FOCUS_ITEMS.map((item) => (
                    <div key={item.label} className="space-y-0.5 min-w-0">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                        {item.label}
                      </dt>
                      <dd className="text-xs leading-snug text-ink-muted">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 flex-shrink-0">
                <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                  <a
                    href="#work"
                    aria-label="Explore Kavindu Bimsara's selected work"
                    className="group inline-flex items-center justify-center gap-2 min-h-11 px-6 py-2.5 rounded-full bg-ink text-paper hover:bg-accent hover:text-white transition-colors text-sm font-medium"
                  >
                    <span>Explore work</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Kavindu Bimsara Resume CV PDF in a new tab"
                    className="inline-flex items-center justify-center gap-1.5 min-h-11 px-5 py-2.5 rounded-full border border-rule-strong bg-paper/35 hover:border-ink text-ink transition-colors text-sm font-medium"
                  >
                    <span>Resume CV</span>
                  </a>
                  <a
                    href="#contact"
                    aria-label="Jump to contact section"
                    className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded-full border border-rule bg-paper/25 hover:border-rule-strong text-ink-muted hover:text-ink transition-colors text-sm font-medium"
                  >
                    <span>Contact</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Kavindu Bimsara on GitHub"
                    className="min-h-11 sm:min-h-0 inline-flex items-center hover:text-ink transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Kavindu Bimsara on LinkedIn"
                    className="min-h-11 sm:min-h-0 inline-flex items-center hover:text-ink transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                  <VisitorCounter />
                </div>
              </div>
            </div>
          </section>

          {/* ── Live GitHub Contributions ─────────────────────────────────── */}
          <GitHubContributions />

          {/* ── Portfolio Sections ────────────────────────────────────────── */}
          <div className="cv-auto">
            <Projects />
          </div>
          <div className="cv-auto">
            <Skills />
          </div>
          <div className="cv-auto">
            <Experience />
          </div>
          <div className="cv-auto">
            <Education />
          </div>
          <div className="cv-auto">
            <About />
          </div>
          <div className="cv-auto">
            <Contact />
          </div>
        </main>

        {/* ── Footer ──────────────────────────────────────────────────────── */}
        <footer className="mt-10 border-t border-rule bg-paper/90 md:bg-paper/55 md:backdrop-blur-md">
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8 md:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-soft">
            <div className="flex items-center gap-3">
              <span className="font-serif text-base text-ink">{SITE_NAME}</span>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()}</span>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-1 text-ink-muted">
              <a href="#work" className="min-h-11 sm:min-h-0 inline-flex items-center hover:text-ink transition-colors">
                Work
              </a>
              <a href="#craft" className="min-h-11 sm:min-h-0 inline-flex items-center hover:text-ink transition-colors">
                Craft
              </a>
              <a href="#experience" className="min-h-11 sm:min-h-0 inline-flex items-center hover:text-ink transition-colors">
                Experience
              </a>
              <a href="#about" className="min-h-11 sm:min-h-0 inline-flex items-center hover:text-ink transition-colors">
                About
              </a>
              <a href="#contact" className="min-h-11 sm:min-h-0 inline-flex items-center hover:text-ink transition-colors">
                Contact
              </a>
              <a
                href="/llms.txt"
                className="min-h-11 sm:min-h-0 inline-flex items-center font-mono text-[11px] text-ink-soft hover:text-ink transition-colors"
              >
                llms.txt
              </a>
            </nav>
          </div>
        </footer>
      </div>
      <ScrollToTop />
    </div>
  );
}
