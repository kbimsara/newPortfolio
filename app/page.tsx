import Navbar from './components/Navbar';
import SpaceStationWrapper from './components/SpaceStationWrapper';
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
        <ScrollToTop />
        <Navbar />

        <main
          className="max-w-[1180px] mx-auto px-5 sm:px-8 md:px-12"
          aria-label="Main content"
        >
          {/* ── Hero ──────────────────────────────────────────────────────── */}
          <section className="min-h-[calc(100vh-4rem)] py-12 md:py-20 flex items-center">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-10 md:p-12 flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-ink-soft">
                  <span className="inline-flex items-center gap-1.5 text-status-ok">
                    <span className="w-1.5 h-1.5 rounded-full bg-status-ok" aria-hidden="true" />
                    Open to remote roles
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Kalutara, Sri Lanka</span>
                </div>

                <h1 className="font-serif text-[2.6rem] sm:text-[3.4rem] lg:text-[4rem] leading-[1.05] tracking-[-0.02em] text-ink">
                  Building{' '}
                  <span className="italic text-accent">reliable cloud</span>{' '}
                  systems and the software that runs on them.
                </h1>

                <p className="text-[16px] sm:text-[17px] leading-relaxed text-ink-muted max-w-xl">
                  Hi, I&apos;m <span className="text-ink font-medium">Kavindu Bimsara</span>, an
                  Associate DevOps Engineer at Behaviol Pty Ltd and a Software Engineering
                  undergraduate at SLTC. I work across Kubernetes, Terraform, GCP, AWS, and
                  full-stack Next.js and TypeScript applications.
                </p>

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-paper hover:bg-accent hover:text-white transition-colors text-sm font-medium"
                  >
                    <span>View selected work</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                  <a
                    href="/Kavindu%20Bimsara%20CV%20-%20DevOps%20%20acc.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-rule-strong bg-paper/40 hover:border-ink text-ink transition-colors text-sm font-medium"
                  >
                    <span>Download CV</span>
                  </a>
                </div>

                {/* Quiet Socials & Visit Count */}
                <div className="pt-4 mt-1 border-t border-rule flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-5 text-xs font-medium text-ink-muted">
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
                    <a
                      href="mailto:kavidubim2gamaethige@gmail.com"
                      className="hover:text-ink transition-colors"
                    >
                      Email
                    </a>
                  </div>

                  <VisitorCounter />
                </div>
              </div>
            </div>
          </section>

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
        <footer className="mt-10 border-t border-rule bg-paper/55 backdrop-blur-md">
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
    </div>
  );
}
