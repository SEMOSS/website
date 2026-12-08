import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SemossLogo } from './SemossLogo';

const navLinks = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Platform', href: '#platform' },
  { label: 'Security', href: '#security' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Developers', href: '#developers' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8"
      >
        <a href="#" className="flex items-center gap-3">
          <SemossLogo className="h-6 w-6 shrink-0" />
          <span className="font-display text-lg font-semibold text-[var(--ink)]">SEMOSS</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="https://github.com/SEMOSS/Semoss"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
          >
            GitHub
          </a>
          <a
            href="#developers"
            className="inline-flex items-center justify-center rounded-lg bg-[var(--ink)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-lg border border-[var(--line)] p-2 text-[var(--ink-secondary)] hover:text-[var(--ink)] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-[var(--line)] bg-[var(--surface)] px-6 pb-6 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3 border-t border-[var(--line)] pt-4">
            <a
              href="https://github.com/SEMOSS/Semoss"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              GitHub
            </a>
            <a
              href="#developers"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-[var(--ink)] px-4 py-2 text-center text-sm font-medium text-white"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
