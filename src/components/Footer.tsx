import { SemossLogo } from './SemossLogo';

export function Footer() {
  return (
    <footer className="bg-[var(--bg)]">
      <div className="border-b border-[var(--border)] bg-[var(--bg-elevated)]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-16 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
              Own your enterprise AI stack
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Run SEMOSS locally with Docker in under a minute, or explore the Apache 2.0 source
              code on GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#quickstart"
              className="rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-medium text-[var(--btn-primary-ink)] transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              Deploy with Docker
            </a>
            <a
              href="https://github.com/SEMOSS/Semoss"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2">
              <SemossLogo className="h-5 w-5" />
              <span className="font-display text-base font-medium text-[var(--ink)]">SEMOSS</span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
              Semantic Open Source Software. An open-source platform for building governed AI
              agents, connecting enterprise data, and running analytics—licensed under Apache 2.0.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium text-[var(--ink)]">Platform</h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--ink-muted)]">
              <li>
                <a href="#engines" className="transition-colors hover:text-[var(--ink)]">
                  Unified engines
                </a>
              </li>
              <li>
                <a href="#agents" className="transition-colors hover:text-[var(--ink)]">
                  Agents, harness, and MCP
                </a>
              </li>
              <li>
                <a href="#governance" className="transition-colors hover:text-[var(--ink)]">
                  Guardrails and governance
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="transition-colors hover:text-[var(--ink)]">
                  Apps, CLI, and SDKs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium text-[var(--ink)]">Repositories</h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--ink-muted)]">
              <li>
                <a
                  href="https://github.com/SEMOSS/Semoss"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  SEMOSS Core
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/Monolith"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  Monolith Web &amp; API
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/semoss-ui"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  semoss-ui
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/SEMOSS-deployment"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  SEMOSS Deployment
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium text-[var(--ink)]">Resources</h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--ink-muted)]">
              <li>
                <a href="#quickstart" className="transition-colors hover:text-[var(--ink)]">
                  Docker quickstart
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/Semoss/tree/dev/docs"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  Developer docs
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/Semoss/issues"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  GitHub issues
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/SEMOSS/Semoss/blob/dev/LICENSE"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--ink)]"
                >
                  Apache 2.0 license
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 text-xs text-[var(--ink-muted)] sm:flex-row">
          <p>© {new Date().getFullYear()} SEMOSS Open Source Project · Apache 2.0</p>
          <p className="font-mono">semoss.org</p>
        </div>
      </div>
    </footer>
  );
}
