'use client';

import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import { GITHUB_URL, RESUME_URL, SITE_NAME } from '@/lib/site';

// ── Constants ───────────────────────────────────────────────────────────────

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

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="w-full bg-paper/92 md:bg-paper/55 md:backdrop-blur-md border-b border-rule sticky top-0 z-50">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 md:px-12 h-16 flex items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#"
          className="font-serif text-xl sm:text-[22px] tracking-tight text-ink hover:text-accent transition-colors min-h-11 sm:min-h-0 inline-flex items-center"
        >
          {SITE_NAME}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {links.map(({ label, href }) => {
            const isActive = active === href;
            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? 'location' : undefined}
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
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Resume CV PDF in a new tab"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink text-paper hover:bg-accent hover:text-white transition-colors text-xs font-medium"
          >
            <span>Resume</span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
            </svg>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden min-w-11 min-h-11 flex items-center justify-center text-ink hover:text-accent transition-colors cursor-pointer rounded-full"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <div className="space-y-1.5" aria-hidden="true">
              <span
                className={`block w-5 h-0.5 bg-current transition-[transform,opacity] duration-200 ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-current transition-[transform,opacity] duration-200 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-current transition-[transform,opacity] duration-200 ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-paper-elevated/95 border-t border-rule px-5 py-4 space-y-2"
        >
          <nav aria-label="Mobile navigation" className="space-y-1">
            {links.map(({ label, href }) => {
              const isActive = active === href;
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`min-h-11 flex items-center px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'text-ink font-medium bg-paper-subtle/70'
                      : 'text-ink-muted hover:text-ink hover:bg-paper-subtle/50'
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-rule flex items-center gap-2.5">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Kavindu Bimsara on GitHub"
              className="flex-1 min-h-11 flex items-center justify-center rounded-full border border-rule text-xs font-medium text-ink"
            >
              GitHub
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Kavindu Bimsara Resume CV PDF in a new tab"
              className="flex-1 min-h-11 flex items-center justify-center rounded-full bg-ink text-paper text-xs font-medium"
            >
              Resume CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
