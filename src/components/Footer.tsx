import { SemossLogo } from './SemossLogo';
import type { PersonaId } from './SolutionsSection';

interface FooterProps {
  onSelectPersona: (id: PersonaId) => void;
}

export function Footer({ onSelectPersona }: FooterProps) {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[var(--line)] pb-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-4">
            <a href="#" className="flex items-center gap-3">
              <SemossLogo className="h-6 w-6 shrink-0" />
              <span className="font-display text-base font-semibold text-[var(--ink)]">SEMOSS</span>
            </a>
            <p className="max-w-xs text-xs leading-relaxed text-[var(--ink-muted)]">
              Semantic Open Source Software. Governed enterprise AI platform licensed under Apache
              2.0.
            </p>
          </div>

          <div className="space-y-3 md:col-span-2">
            <div className="text-xs font-semibold text-[var(--ink)]">Solutions</div>
            <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
              <li>
                <a
                  href="#solutions"
                  onClick={() => onSelectPersona('ciso')}
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  CISOs &amp; Enterprise IT
                </a>
              </li>
              <li>
                <a
                  href="#solutions"
                  onClick={() => onSelectPersona('business')}
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  Business Users
                </a>
              </li>
              <li>
                <a
                  href="#solutions"
                  onClick={() => onSelectPersona('developers')}
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  Developers
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <div className="text-xs font-semibold text-[var(--ink)]">Platform</div>
            <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
              <li>
                <a href="#platform" className="transition-colors hover:text-[var(--ink)]">
                  Core Capabilities
                </a>
              </li>
              <li>
                <a href="#security" className="transition-colors hover:text-[var(--ink)]">
                  Security &amp; Guardrails
                </a>
              </li>
              <li>
                <a href="#use-cases" className="transition-colors hover:text-[var(--ink)]">
                  Use Cases
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <div className="text-xs font-semibold text-[var(--ink)]">Open Source</div>
            <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
              <li>
                <a
                  href="https://github.com/SEMOSS/Semoss"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  SEMOSS Core
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/Monolith"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  Monolith API
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/semoss-ui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  semoss-ui
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <div className="text-xs font-semibold text-[var(--ink)]">Resources</div>
            <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
              <li>
                <a
                  href="https://github.com/SEMOSS/Semoss/tree/dev/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  Docs on GitHub
                </a>
              </li>
              <li>
                <a href="#developers" className="transition-colors hover:text-[var(--ink)]">
                  Docker Quickstart
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/Semoss/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  GitHub Issues
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/Semoss/blob/dev/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  Apache 2.0 License
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-[var(--ink-muted)] sm:flex-row">
          <p>© 2027 SEMOSS. Licensed under the Apache License, Version 2.0.</p>
          <p>semoss.org</p>
        </div>
      </div>
    </footer>
  );
}
