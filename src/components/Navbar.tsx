import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SemossLogo } from './SemossLogo';

const navLinks = [
  { label: 'Engines', href: '#engines' },
  { label: 'Agents & MCP', href: '#agents' },
  { label: 'Governance', href: '#governance' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Deploy', href: '#quickstart' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <SemossLogo className="h-5 w-5" />
          <span className="font-display text-base font-medium text-[var(--ink)]">SEMOSS</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href="https://github.com/SEMOSS/Semoss"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
          >
            GitHub
          </a>
          <a
            href="#quickstart"
            className="rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-medium text-[var(--btn-primary-ink)] transition-colors hover:bg-[var(--btn-primary-hover)]"
          >
            Get started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] p-2 text-[var(--ink-secondary)] hover:text-[var(--ink)] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-6 pb-6 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3 border-t border-[var(--border)] pt-4">
            <a
              href="https://github.com/SEMOSS/Semoss"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1 text-sm text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              GitHub
            </a>
            <a
              href="#quickstart"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-center text-sm font-medium text-[var(--btn-primary-ink)]"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
