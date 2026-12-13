'use client';

import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Craft', href: '#craft' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive('#' + e.target.id);
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    links.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="w-full bg-paper/92 md:bg-paper/55 md:backdrop-blur-md border-b border-rule sticky top-0 z-50">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 md:px-12 h-16 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#"
          className="font-serif text-xl sm:text-[22px] tracking-tight text-ink hover:text-accent transition-colors"
        >
          Kavindu Bimsara
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {links.map(({ label, href }) => {
            const isActive = active === href;
            return (
              <a
                key={href}
                href={href}
                className={`text-sm transition-colors ${
                  isActive
                    ? 'text-ink font-medium underline decoration-accent decoration-2 underline-offset-8'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href="/Kavindu%20Bimsara%20CV%20-%20DevOps%20%20acc.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink text-paper hover:bg-accent hover:text-white transition-colors text-xs font-medium"
          >
            <span>Resume</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
            </svg>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden p-2 text-ink hover:text-accent transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <div className="space-y-1.5">
              <span className={`block w-5 h-0.5 bg-current transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-paper-elevated/95 border-t border-rule px-5 py-4 space-y-1"
        >
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active === href
                  ? 'text-ink font-medium bg-paper-subtle/70'
                  : 'text-ink-muted hover:text-ink hover:bg-paper-subtle/50'
              }`}
            >
              {label}
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-rule flex items-center gap-2">
            <a
              href="https://github.com/kbimsara"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 rounded-full border border-rule text-xs font-medium text-ink"
            >
              GitHub
            </a>
            <a
              href="/Kavindu%20Bimsara%20CV%20-%20DevOps%20%20acc.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 rounded-full bg-ink text-paper text-xs font-medium"
            >
              Resume CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
