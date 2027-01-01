'use client';

import { useState } from 'react';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '@/lib/site';

// ── Types ───────────────────────────────────────────────────────────────────

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const scope = (form.elements.namedItem('scope') as HTMLSelectElement).value.trim();
    const rawMessage = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim();

    const message = scope ? `[Scope: ${scope}]\n\n${rawMessage}` : rawMessage;

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Info */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div>
            <p className="font-mono text-xs text-accent tracking-wide uppercase mb-2">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-ink"
            >
              Get in touch for DevOps or software engineering roles.
            </h2>
          </div>

          <p className="text-[16px] sm:text-[15px] leading-relaxed text-ink-muted">
            I&apos;m open to Software Engineer and DevOps roles, cloud infrastructure projects on
            GCP or AWS, and collaborative full-stack builds. Feel free to send a note or reach out
            directly.
          </p>

          <div className="p-4 rounded-2xl border border-rule bg-paper/45 space-y-2.5">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-soft">
              Direct email
            </span>
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <a
                href={`mailto:${EMAIL}`}
                className="min-h-11 sm:min-h-0 inline-flex items-center text-sm font-medium text-ink hover:text-accent transition-colors break-all"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
                className="min-h-11 sm:min-h-8 px-4 sm:px-3 py-1.5 sm:py-1 rounded-full border border-rule hover:border-rule-strong text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium pt-1">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Kavindu Bimsara on GitHub"
              className="min-h-11 sm:min-h-0 inline-flex items-center text-ink hover:text-accent underline decoration-rule-strong hover:decoration-accent underline-offset-4 transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Kavindu Bimsara on LinkedIn"
              className="min-h-11 sm:min-h-0 inline-flex items-center text-ink hover:text-accent underline decoration-rule-strong hover:decoration-accent underline-offset-4 transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Kavindu Bimsara Resume CV PDF in a new tab"
              className="min-h-11 sm:min-h-0 inline-flex items-center text-ink hover:text-accent underline decoration-rule-strong hover:decoration-accent underline-offset-4 transition-colors"
            >
              Download CV ↗
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-ink-muted mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  className="w-full min-h-11 bg-paper/55 border border-rule focus:border-accent text-ink text-[16px] sm:text-sm px-3.5 py-2.5 rounded-xl transition-colors placeholder:text-ink-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/45"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-ink-muted mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  required
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="w-full min-h-11 bg-paper/55 border border-rule focus:border-accent text-ink text-[16px] sm:text-sm px-3.5 py-2.5 rounded-xl transition-colors placeholder:text-ink-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/45"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-scope"
                className="block text-xs font-medium text-ink-muted mb-1.5"
              >
                What are we talking about?
              </label>
              <select
                id="contact-scope"
                name="scope"
                className="w-full min-h-11 bg-paper/80 border border-rule focus:border-accent text-ink text-[16px] sm:text-sm px-3.5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/45"
              >
                <option value="Full-Time Role / Engineering Opportunity">
                  Full-Time Role / Engineering Opportunity
                </option>
                <option value="DevOps & Cloud Infrastructure (GCP / AWS / Terraform)">
                  DevOps &amp; Cloud Infrastructure (GCP / AWS / Terraform)
                </option>
                <option value="Full-Stack Application Development (Next.js / Node.js)">
                  Full-Stack Application Development (Next.js / Node.js)
                </option>
                <option value="Freelance / Collaboration">
                  Freelance / Collaboration
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-ink-muted mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                placeholder="Share a bit about the role, project, or just say hello..."
                className="w-full bg-paper/55 border border-rule focus:border-accent text-ink text-[16px] sm:text-sm px-3.5 py-2.5 rounded-xl transition-colors placeholder:text-ink-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/45 resize-none"
              />
            </div>

            <div className="flex items-center justify-end pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="min-h-11 px-6 py-2.5 rounded-full bg-ink text-paper hover:bg-accent hover:text-white disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-sm font-medium cursor-pointer"
              >
                {status === 'sending' ? 'Sending...' : 'Send message'}
              </button>
            </div>
          </form>

          {status === 'success' && (
            <div
              aria-live="polite"
              className="mt-5 p-4 rounded-xl bg-paper/70 border border-status-ok/40 text-sm text-status-ok"
            >
              Thanks for reaching out. Your message is in my inbox and I&apos;ll reply soon.
            </div>
          )}

          {status === 'error' && (
            <div
              aria-live="polite"
              className="mt-5 p-4 rounded-xl bg-paper/70 border border-accent/50 text-sm text-accent"
            >
              Couldn&apos;t send right now. Please email me directly at{' '}
              <a
                href={`mailto:${EMAIL}`}
                className="underline font-medium"
              >
                {EMAIL}
              </a>
              .
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
