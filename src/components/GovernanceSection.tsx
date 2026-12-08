import {
  ShieldAlert,
  Gauge,
  KeyRound,
  FileSearch,
  Check,
  Lock,
} from 'lucide-react';

const governancePillars = [
  {
    icon: ShieldAlert,
    title: 'Guardrail pipelines and hit limits',
    description:
      'Attach policy guardrails—including Jev / TypeSafe policy checks—to any engine call. Automatically close a room or lock out a session when violation thresholds are hit.',
  },
  {
    icon: Gauge,
    title: 'Model usage limits and billing',
    description:
      'Enforce granular token, dollar-cost, and compute-time quotas per user, group, or model engine. Every call is metered, verified pre-flight, and logged for chargeback.',
  },
  {
    icon: KeyRound,
    title: 'Granular engine RBAC and secret redaction',
    description:
      'Control who—and which app or agent—can read, edit, or execute each engine. Secret settings are masked and stripped from error text and model provider responses.',
  },
  {
    icon: FileSearch,
    title: 'Enterprise SSO, access keys, and audit logs',
    description:
      'Integrate with OAuth/OIDC, SAML, and enterprise identity providers, or issue scoped access and secret keys for CI and services—backed by a dedicated Audit Log app.',
  },
];

const activeChecks = [
  { name: 'Jev policy guardrail', status: '0 / 3 hits · Active' },
  { name: 'Secret settings redaction', status: 'Keys stripped from traces' },
  { name: 'Engine access verification', status: 'Read on crm-pg verified' },
  { name: 'Project reactor sandbox', status: 'Restricted classloader' },
];

export function GovernanceSection() {
  return (
    <section id="governance" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
              Enterprise security enforced inside the execution engine
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
              Governance is not a bolt-on proxy. SEMOSS checks permissions, guardrails, secret
              hygiene, and usage quotas on every reactor and model call.
            </p>

            <dl className="mt-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {governancePillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3 py-5">
                    <Icon
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <dt className="text-base font-medium text-[var(--ink)]">{item.title}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                        {item.description}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="surface-panel overflow-hidden rounded-xl lg:col-span-5 lg:mt-4">
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} />
                <span className="font-mono text-xs text-[var(--ink)]">
                  Runtime policy and quota gate
                </span>
              </div>
              <span className="font-mono text-xs text-[var(--success)]">Enforcing</span>
            </div>

            <div className="border-b border-[var(--border)] px-5 py-5">
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-[var(--ink-secondary)]">Monthly model budget</span>
                <span className="font-mono text-[var(--ink)] tabular-nums">$142 / $500</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--bg)]">
                <div className="h-full w-[28.5%] rounded-full bg-[var(--accent)]" />
              </div>
              <div className="mt-3 flex justify-between font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                <span>4,218,900 tokens metered</span>
                <span>Group: Data-Science</span>
              </div>
            </div>

            <ul className="divide-y divide-[var(--border)] px-5">
              {activeChecks.map((check) => (
                <li
                  key={check.name}
                  className="flex items-center justify-between gap-4 py-3 text-xs"
                >
                  <span className="flex items-center gap-2 text-[var(--ink)]">
                    <Check
                      className="h-4 w-4 shrink-0 text-[var(--success)]"
                      strokeWidth={1.5}
                    />
                    {check.name}
                  </span>
                  <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {check.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
