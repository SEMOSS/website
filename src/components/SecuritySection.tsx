import { Shield } from 'lucide-react';

const checks = [
  { name: 'Jev policy guardrail', status: '0 / 3 hits · Active', ok: true },
  { name: 'Secret settings redaction', status: 'Masked from traces', ok: false },
  { name: 'Engine RBAC verification', status: 'Verified per call', ok: false },
  { name: 'Immutable audit log', status: 'Streaming', ok: false },
];

export function SecuritySection() {
  return (
    <section
      id="security"
      className="border-t border-[var(--line)] bg-[var(--surface)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-semibold text-[var(--ink)]">
              Governance and control built into the runtime
            </h2>
            <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
              Every prompt, tool call, and data query passes through SEMOSS&apos;s deterministic
              policy and quota gate—enforcing budgets, redacting secrets, and logging every action
              before it reaches any LLM.
            </p>
            <div className="pt-2">
              <img
                src="./images/security-enclave.jpg"
                alt="Private cloud security enclosure with frosted glass guardrails and modular enterprise data blocks"
                className="w-full max-w-md rounded-xl mix-blend-multiply"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--canvas)]">
              <div className="flex items-center justify-between border-b border-[var(--line)] bg-[var(--surface)] px-6 py-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-[var(--ink-secondary)]" strokeWidth={1.5} />
                  <span className="font-display text-base font-semibold text-[var(--ink)]">
                    Runtime Policy &amp; Quota Gate
                  </span>
                </div>
                <span className="rounded-md border border-[var(--ok-line)] bg-[var(--ok-soft)] px-3 py-0.5 text-xs font-medium text-[var(--ok)]">
                  Enforced
                </span>
              </div>

              <div className="border-b border-[var(--line)] px-6 py-5 tabular-nums">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--ink-secondary)]">Monthly team budget</span>
                  <span className="font-semibold text-[var(--ink)]">$142 / $500</span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                  <div
                    className="h-full rounded-full bg-[var(--brand)]"
                    style={{ width: '28.4%' }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs text-[var(--ink-muted)]">
                  <span>4,218,900 tokens metered</span>
                  <span>Group: Finance Operations</span>
                </div>
              </div>

              <ul className="divide-y divide-[var(--line)] bg-[var(--surface)] px-6 tabular-nums">
                {checks.map((check) => (
                  <li key={check.name} className="flex items-center justify-between py-4 text-sm">
                    <span className="text-[var(--ink)]">{check.name}</span>
                    <span
                      className={`text-xs font-medium ${
                        check.ok ? 'text-[var(--ok)]' : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {check.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
