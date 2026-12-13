import Navbar from './components/Navbar';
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

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* Full-viewport 3D background reactive to scroll & mouse */}
      <SpaceStationWrapper />

      <div className="relative z-10">
        <Navbar />

        <main
          className="max-w-[1180px] mx-auto px-5 sm:px-8 md:px-12"
          aria-label="Main content"
        >
          {/* ── Hero ──────────────────────────────────────────────────────── */}
          <section className="pt-12 md:pt-20 pb-8 md:pb-10">
            <div className="w-full glass-card rounded-3xl p-7 sm:p-10 md:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <h1 className="font-serif text-[2.6rem] sm:text-[3.5rem] lg:text-[4.1rem] leading-[1.04] tracking-[-0.02em] text-ink">
                  I build the <span className="italic text-accent">cloud</span> and the software
                  that lives on it.
                </h1>

                <p className="text-[15px] sm:text-[16px] leading-relaxed text-ink-muted max-w-xl">
                  I&apos;m <strong className="font-medium text-ink">Kavindu Bimsara</strong>, an
                  Associate DevOps Engineer and Software Engineer in Sri Lanka. I build full-stack
                  Next.js and TypeScript applications alongside the Kubernetes clusters, Terraform
                  cloud infrastructure on GCP and AWS, and CI/CD pipelines behind them.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 flex-shrink-0">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-ink text-paper hover:bg-accent hover:text-white transition-colors text-sm font-medium"
                  >
                    <span>Explore work</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1.8}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                  <a
                    href="/Kavindu%20Bimsara%20CV%20-%20DevOps%20%20acc.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-rule-strong bg-paper/35 hover:border-ink text-ink transition-colors text-sm font-medium"
                  >
                    <span>Resume CV</span>
                  </a>
                </div>

                <div className="flex items-center gap-4 text-xs text-ink-muted">
                  <a
                    href="https://github.com/kbimsara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://linkedin.com/in/kavidu-bimsara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink transition-colors"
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
              <span className="font-serif text-base text-ink">Kavindu Bimsara</span>
              <span>·</span>
              <span>© {new Date().getFullYear()}</span>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-ink-muted">
              <a href="#work" className="hover:text-ink transition-colors">
                Work
              </a>
              <a href="#craft" className="hover:text-ink transition-colors">
                Craft
              </a>
              <a href="#experience" className="hover:text-ink transition-colors">
                Experience
              </a>
              <a href="#about" className="hover:text-ink transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-ink transition-colors">
                Contact
              </a>
            </nav>
          </div>
        </footer>
      </div>
      <ScrollToTop />
    </div>
  );
}
