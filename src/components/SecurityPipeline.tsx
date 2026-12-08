import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

const gates = [
  {
    num: '01',
    title: 'Secret & PII redaction',
    metric: '0 leaks · 2 ms',
    detail: 'API keys and sensitive fields are stripped before leaving your VPC.',
  },
  {
    num: '02',
    title: 'Engine RBAC & quota check',
    metric: '$142 / $500 · 3 ms',
    detail: 'Verifies user permissions and enforces monthly department spend caps.',
  },
  {
    num: '03',
    title: 'Jev policy guardrail',
    metric: '0 / 3 hits · Pass',
    detail: 'Deterministic policy checks run pre- and post-model with auto-lockout.',
  },
  {
    num: '04',
    title: 'Model route & immutable audit log',
    metric: 'Streaming',
    detail: 'Routes to approved LLM and streams full lineage to the Audit Log.',
  },
];

export function SecurityPipeline() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  // Snappy 1.15s gate sweep so live request inspection feels active and responsive
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setStep((prev) => (prev + 1) % gates.length);
    }, 1150);
    return () => clearInterval(id);
  }, [paused]);

  const pct = ((step + 1) / gates.length) * 100;

  return (
    <div
      className="w-full rounded-2xl border border-[var(--line-sage)] bg-[var(--surface)] p-5 shadow-[0_14px_36px_-22px_rgba(15,23,42,0.12)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mb-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-medium text-[var(--ink-secondary)]">
            Live request inspection
          </span>
        </div>
        <span className="font-semibold text-[var(--brand)] tabular-nums">
          Gate {gates[step].num} / 04
        </span>
      </div>

      {/* Animated progress bar across gates */}
      <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
        <div
          className="h-full rounded-full bg-[var(--brand)] transition-all duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ol className="space-y-2">
        {gates.map((gate, idx) => {
          const isCurrent = idx === step;
          const isCleared = idx < step;
          return (
            <li key={gate.num}>
              <button
                type="button"
                onClick={() => {
                  setStep(idx);
                  setPaused(true);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-200 ${
                  isCurrent
                    ? 'border-[var(--brand)] bg-[var(--brand-soft)]/80 shadow-xs'
                    : isCleared
                      ? 'border-[var(--ok-line)] bg-[var(--surface)]'
                      : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors ${
                      isCurrent
                        ? 'bg-[var(--brand)] text-white'
                        : isCleared
                          ? 'bg-[var(--ok-soft)] text-[var(--ok)]'
                          : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {isCleared ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : gate.num}
                  </span>
                  <span className="text-sm font-medium text-[var(--ink)]">{gate.title}</span>
                </div>
                <span
                  className={`shrink-0 text-xs font-medium tabular-nums ${
                    isCurrent || isCleared ? 'text-[var(--ok)]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {gate.metric}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="mt-4 border-t border-[var(--line)] pt-3 text-xs text-[var(--ink-secondary)]">
        {gates[step].detail}
      </p>
    </div>
  );
}
