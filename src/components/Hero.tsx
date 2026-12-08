import { Database, Download, FileText, Layers, ShieldCheck, Table2 } from 'lucide-react';

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-16 pt-16 sm:px-8 lg:pb-24 lg:pt-20">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="space-y-6 lg:col-span-6">
          <p className="text-sm font-medium text-[var(--brand)]">
            Personal AI speed. Enterprise control.
          </p>
          <h1 className="font-semibold text-[var(--ink)]">
            Turn personal AI wins into governed enterprise scale
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Deploy governed AI assistants, shared workflows, and custom applications across your
            organization—running inside your own cloud, with full cost control and zero vendor
            lock-in.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#developers"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800"
            >
              Deploy in Your Cloud
            </a>
            <a
              href="#solutions"
              className="inline-flex items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
            >
              Explore by Role
            </a>
          </div>
          <p className="border-t border-[var(--line)] pt-5 text-xs text-[var(--ink-muted)]">
            Apache 2.0 Open Source · Runs in your own cloud or Kubernetes · Any LLM provider · REST
            · MCP · A2A
          </p>
        </div>

        {/* Right Visual: Clean Business-Ops Workspace */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_12px_36px_-18px_rgba(15,23,42,0.12)]">
            <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--surface-subtle)] px-5 py-3">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />
                <span className="text-sm font-medium text-[var(--ink)]">
                  SEMOSS Enterprise Workspace
                </span>
              </div>
              <span className="text-xs font-medium text-[var(--ink-muted)]">Operations Lead</span>
            </div>

            <div className="divide-y divide-[var(--line)]">
              {/* Prompt + Sources */}
              <div className="bg-[var(--surface-subtle)]/40 px-5 py-4">
                <p className="text-sm font-medium leading-relaxed text-[var(--ink)]">
                  &ldquo;Summarize Q4 EMEA renewal risks against our Finance discount policy and
                  prepare an executive brief.&rdquo;
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-secondary)]">
                  <span className="text-[var(--ink-muted)]">Sources:</span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                    <FileText className="h-3.5 w-3.5 text-[var(--ink-muted)]" strokeWidth={1.5} />
                    SharePoint Finance Policy
                  </span>
                  <span className="text-[var(--line-strong)]">·</span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                    <Database className="h-3.5 w-3.5 text-[var(--ink-muted)]" strokeWidth={1.5} />
                    Enterprise CRM
                  </span>
                  <span className="text-[var(--line-strong)]">·</span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                    <Table2 className="h-3.5 w-3.5 text-[var(--ink-muted)]" strokeWidth={1.5} />
                    Q4 Renewals
                  </span>
                </div>
              </div>

              {/* Governance Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--ok-soft)]/70 px-5 py-3 text-xs font-medium text-[var(--ok)] tabular-nums">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
                  <span>Policy guardrails passed</span>
                </div>
                <span>Budget: $142 / $500</span>
                <span>Audited</span>
              </div>

              {/* Grounded Executive Brief */}
              <div className="space-y-4 px-5 py-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[var(--ink)]">
                      Q4 EMEA Renewal Risk Brief
                    </p>
                    <p className="text-xs text-[var(--ink-muted)]">
                      3 accounts exceed the 15% Finance discount threshold
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand)] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--brand-hover)]"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Export deck</span>
                  </button>
                </div>

                {/* Regional Renewal Bar Chart */}
                <div className="space-y-3 pt-1 tabular-nums">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ink-secondary)]">UK &amp; Ireland ($4.2M)</span>
                      <span className="font-medium text-[var(--ink)]">92% on track</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                      <div
                        className="h-full rounded-full bg-[var(--brand)]"
                        style={{ width: '92%' }}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ink-secondary)]">DACH ($3.1M)</span>
                      <span className="font-medium text-[var(--ink)]">78% policy review</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                      <div className="h-full rounded-full bg-slate-500" style={{ width: '78%' }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--ink-secondary)]">Southern Europe ($1.8M)</span>
                      <span className="font-medium text-[var(--ink)]">64% at risk</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                      <div className="h-full rounded-full bg-slate-300" style={{ width: '64%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bespoke Architectural Visual Band */}
      <div className="mt-16 border-t border-[var(--line)] pt-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <h2 className="text-2xl font-semibold text-[var(--ink)]">
              Bridge isolated AI habits into shared operations
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              Individual employees already get fast personal wins with AI. SEMOSS brings those
              prompts, data connections, and workflows into one governed platform inside your own
              cloud.
            </p>
          </div>
          <div className="flex justify-center lg:col-span-8 lg:justify-end">
            <img
              src="./images/hero-scale.jpg"
              alt="Individual AI modules flowing through a governed blue bridge into an enterprise lattice"
              className="w-full max-w-xl rounded-xl mix-blend-multiply"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
