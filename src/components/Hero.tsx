import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  FileText,
  Play,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import { OperationalSankey } from './OperationalSankey';

interface DemoScenario {
  id: string;
  tab: string;
  role: string;
  prompt: string;
  steps: { label: string; detail: string; ms: string; badge: string }[];
  bars?: { label: string; value: number; status: string; color: string }[];
  callout: string;
}

const scenarios: DemoScenario[] = [
  {
    id: 'ops',
    tab: 'Business Ops',
    role: 'Operations Lead',
    prompt: 'Audit Q4 EMEA renewals against our Finance discount policy.',
    steps: [
      { label: 'SharePoint + CRM', detail: 'Joined 142 renewal rows + policy PDF', ms: '24 ms', badge: 'DATA' },
      { label: 'Policy Guardrail', detail: '0 policy hits · Budget $142 / $500', ms: '6 ms', badge: 'PASS' },
    ],
    bars: [
      { label: 'UK & Ireland ($4.2M)', value: 92, status: '92% on track', color: 'bg-[var(--brand)]' },
      { label: 'DACH ($3.1M)', value: 78, status: '78% review', color: 'bg-slate-600' },
      { label: 'Southern Europe ($1.8M)', value: 64, status: '64% at risk', color: 'bg-slate-400' },
    ],
    callout: 'Executive brief + 3 flagged accounts ready to share with Finance.',
  },
  {
    id: 'ciso',
    tab: 'Security & CISO',
    role: 'Security Admin',
    prompt: 'Debug prod billing query using key sk-live-9f8a2c...',
    steps: [
      { label: 'Secret Redaction', detail: 'Masked sk-live-•••• before LLM call', ms: '2 ms', badge: 'REDACTED' },
      { label: 'Quota & RBAC', detail: 'Finance-Eng verified · 0/3 guardrail hits', ms: '4 ms', badge: 'ENFORCED' },
      { label: 'Audit Log', detail: 'Prompt + response hashed to immutable log', ms: '5 ms', badge: 'LOGGED' },
    ],
    callout: 'Zero secrets leaked outside your VPC. Full compliance trace captured.',
  },
  {
    id: 'dev',
    tab: 'Developer / MCP',
    role: 'Staff Engineer',
    prompt: 'Forecast Q1 cohort churn from Postgres and build chart.',
    steps: [
      { label: 'MCP Tool Call', detail: 'database.query_postgres (pixel_mcp.json)', ms: '18 ms', badge: 'MCP' },
      { label: 'OpenShell Sandbox', detail: 'Ran Python cohort model in isolated container', ms: '410 ms', badge: 'SANDBOX' },
      { label: 'A2A Handoff', detail: 'Published interactive chart to RevOps Room', ms: '12 ms', badge: 'READY' },
    ],
    callout: 'Reproducible Python analysis shipped as a reusable team skill.',
  },
];

export function Hero() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepCount, setStepCount] = useState(1);
  const [paused, setPaused] = useState(false);

  const active = scenarios[scenarioIdx];

  // Animate steps appearing briskly for the active scenario
  useEffect(() => {
    setStepCount(1);
    const t1 = setTimeout(() => setStepCount(2), 550);
    const t2 = setTimeout(() => setStepCount(3), 1150);
    const t3 = setTimeout(() => setStepCount(4), 1700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [scenarioIdx]);

  // Auto-cycle scenarios smoothly unless user interacts
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setScenarioIdx((prev) => (prev + 1) % scenarios.length);
    }, 4800);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="bg-[var(--field-sky)]">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 sm:px-8 lg:pb-28 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="space-y-6 lg:col-span-6">
            <p className="text-sm font-semibold text-[var(--brand)]">
              Personal AI speed. Enterprise control.
            </p>
            <h1 className="font-semibold text-[var(--ink)]">
              Turn personal AI wins into governed enterprise scale
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Deploy governed AI assistants, shared workflows, and custom applications across your
              organization—running inside your own cloud, with full cost control and zero vendor
              lock-in.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#developers"
                className="inline-flex items-center justify-center rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800"
              >
                Deploy in Your Cloud
              </a>
              <a
                href="#solutions"
                className="inline-flex items-center justify-center rounded-full border border-slate-900/20 bg-white/80 px-6 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-white"
              >
                Explore by Role
              </a>
            </div>
            <p className="border-t border-[var(--line-sky)] pt-5 text-xs text-slate-600">
              Apache 2.0 Open Source · Runs in your own cloud or Kubernetes · Any LLM provider · REST
              · MCP · A2A
            </p>
          </div>

          {/* Right Visual: Live Interactive 3-Scenario SEMOSS Run */}
          <div
            className="lg:col-span-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="overflow-hidden rounded-2xl border border-[var(--line-sky)] bg-[var(--surface)] shadow-[0_18px_48px_-20px_rgba(15,23,42,0.16)]">
            {/* Top Interactive Scenario Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs font-semibold text-[var(--ink)]">Live SEMOSS Run</span>
              </div>

              <div className="flex items-center gap-1" role="tablist">
                {scenarios.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={scenarioIdx === idx}
                    onClick={() => {
                      setScenarioIdx(idx);
                      setPaused(true);
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      scenarioIdx === idx
                        ? 'bg-[var(--ink)] text-white'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {sc.tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[var(--line)]">
              {/* Active Prompt */}
              <div className="bg-[var(--surface-subtle)]/40 px-5 py-4">
                <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                  <span>{active.role}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setStepCount(1);
                      setTimeout(() => setStepCount(2), 400);
                      setTimeout(() => setStepCount(3), 850);
                      setTimeout(() => setStepCount(4), 1300);
                    }}
                    className="inline-flex items-center gap-1 text-[var(--brand)] hover:underline"
                  >
                    <Play className="h-3 w-3" strokeWidth={2} />
                    <span>Replay</span>
                  </button>
                </div>
                <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">
                  &ldquo;{active.prompt}&rdquo;
                </p>
              </div>

              {/* Animated Execution Steps */}
              <div className="space-y-2.5 px-5 py-4 tabular-nums">
                {active.steps.map((s, idx) => {
                  const visible = stepCount > idx;
                  return (
                    <div
                      key={s.label}
                      className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 transition-all duration-300 ${
                        visible
                          ? 'translate-y-0 border-[var(--line)] bg-[var(--canvas)] opacity-100'
                          : 'translate-y-1 border-transparent bg-transparent opacity-25'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {s.badge === 'PASS' || s.badge === 'ENFORCED' || s.badge === 'REDACTED' ? (
                          <ShieldCheck
                            className="h-4 w-4 shrink-0 text-[var(--ok)]"
                            strokeWidth={1.75}
                          />
                        ) : s.badge === 'MCP' || s.badge === 'SANDBOX' ? (
                          <Wrench
                            className="h-4 w-4 shrink-0 text-[var(--brand)]"
                            strokeWidth={1.75}
                          />
                        ) : s.badge === 'DATA' ? (
                          <Database
                            className="h-4 w-4 shrink-0 text-[var(--brand)]"
                            strokeWidth={1.75}
                          />
                        ) : s.badge === 'LOGGED' ? (
                          <FileText
                            className="h-4 w-4 shrink-0 text-[var(--ink-secondary)]"
                            strokeWidth={1.75}
                          />
                        ) : (
                          <Terminal
                            className="h-4 w-4 shrink-0 text-[var(--ok)]"
                            strokeWidth={1.75}
                          />
                        )}
                        <div>
                          <p className="text-xs font-semibold text-[var(--ink)]">{s.label}</p>
                          <p className="text-xs text-[var(--ink-muted)]">{s.detail}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-[var(--ok)]">
                        {visible ? s.ms : '…'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Optional Live Bars (Ops tab) */}
              {active.bars && (
                <div className="space-y-2.5 px-5 py-4 tabular-nums">
                  {active.bars.map((bar) => (
                    <div key={bar.label} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-[var(--ink-secondary)]">{bar.label}</span>
                        <span className="font-medium text-[var(--ink)]">{bar.status}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ease-out ${bar.color}`}
                          style={{ width: stepCount >= 3 ? `${bar.value}%` : '8%' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Grounded Output Footer */}
              <div className="flex items-center gap-2 bg-[var(--ok-soft)]/70 px-5 py-3 text-xs font-medium text-[var(--ok)]">
                <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>{active.callout}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Operational Sankey Band (Full-width, readable cycling + gentle flow dot) */}
      <div className="mt-16 border-t border-[var(--line-sky)] pt-12">
        <div className="mb-6 max-w-2xl space-y-2">
          <h2 className="text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
            Bridge isolated AI habits into shared operations
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Watch how personal prompts, spreadsheets, and scripts pass through the SEMOSS Runtime
            into governed enterprise workflows—click any node to inspect.
          </p>
        </div>
        <OperationalSankey />
      </div>
      </div>
    </section>
  );
}
