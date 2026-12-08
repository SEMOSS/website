export type PersonaId = 'ciso' | 'business' | 'developers';

interface PersonaConfig {
  id: PersonaId;
  title: string;
  subtitle: string;
  heading: string;
  description: string;
  items: { title: string; detail: string }[];
}

const personas: PersonaConfig[] = [
  {
    id: 'ciso',
    title: 'CISOs & Enterprise IT',
    subtitle: 'Zero shadow AI and cloud control',
    heading: 'Zero shadow AI and complete cloud control',
    description:
      'Keep sensitive data inside your own cloud with real-time policy guardrails, automatic lockouts on policy hits, secret redaction, SSO/RBAC, department token and dollar spend caps, and complete audit logs across every model provider.',
    items: [
      {
        title: 'SSO & RBAC',
        detail: 'Role-based access across every model, database, and app.',
      },
      {
        title: 'Policy guardrails',
        detail: 'Deterministic checks with automatic lockout on policy hits.',
      },
      {
        title: 'Department spend caps',
        detail: 'Enforce monthly token, cost, and compute quotas by team.',
      },
      {
        title: 'Complete audit logs',
        detail: 'Full lineage of every prompt, tool call, and data query.',
      },
    ],
  },
  {
    id: 'business',
    title: 'Business Users',
    subtitle: 'Shared, repeatable AI workflows',
    heading: 'Turn personal AI habits into shared team workflows',
    description:
      'Give business teams governed workspaces and automated routines grounded in SharePoint, Microsoft Teams, CRM, and enterprise databases—so repeatable insights scale across departments without waiting months on IT.',
    items: [
      {
        title: 'Shared team assistants',
        detail: 'Grounded in verified corporate documents and live tables.',
      },
      {
        title: 'Automated routines',
        detail: 'Schedule recurring executive briefs and operational alerts.',
      },
      {
        title: 'SharePoint & Teams',
        detail: 'Connect existing Microsoft 365 files with user permissions intact.',
      },
      {
        title: 'Human-in-the-loop approvals',
        detail: 'Review and sign off before workflows trigger external actions.',
      },
    ],
  },
  {
    id: 'developers',
    title: 'Developers',
    subtitle: 'Open-source apps, MCP, and A2A',
    heading: 'Open-source apps, open protocols, zero lock-in',
    description:
      'Build and ship custom React and Python AI portals, expose enterprise tools via REST, MCP, and A2A, and deploy locally with Docker Compose or scale horizontally on Kubernetes under Apache 2.0.',
    items: [
      {
        title: 'Full-stack AI apps',
        detail: 'Ship React portals backed by Python, Java, and live engines.',
      },
      {
        title: 'REST, MCP & A2A',
        detail: 'Standardized tool manifests and agent interoperability.',
      },
      {
        title: 'Sandboxed execution',
        detail: 'Isolated per-session containers for agent-generated code.',
      },
      {
        title: 'Docker & Kubernetes',
        detail: 'Run locally with Docker Compose or scale across enterprise clusters.',
      },
    ],
  },
];

interface SolutionsSectionProps {
  activePersona: PersonaId;
  onSelectPersona: (id: PersonaId) => void;
}

export function SolutionsSection({ activePersona, onSelectPersona }: SolutionsSectionProps) {
  const current = personas.find((p) => p.id === activePersona) ?? personas[0];

  return (
    <section
      id="solutions"
      className="border-t border-[var(--line)] bg-[var(--surface)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-semibold text-[var(--ink)]">
            Built for every team in your organization
          </h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)]">
            One platform tailored to the priorities of security leaders, business teams, and
            engineers.
          </p>
        </div>

        {/* 3-Tab Switcher */}
        <div
          aria-label="Persona solutions"
          className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3"
          role="tablist"
        >
          {personas.map((persona) => {
            const isSelected = persona.id === current.id;
            return (
              <button
                key={persona.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectPersona(persona.id)}
                className={`rounded-xl border p-5 text-left transition-colors ${
                  isSelected
                    ? 'border-[var(--brand)] bg-[var(--brand-soft)]/60'
                    : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]'
                }`}
              >
                <div className="font-display text-base font-semibold text-[var(--ink)]">
                  {persona.title}
                </div>
                <div
                  className={`mt-1 text-sm ${
                    isSelected ? 'text-[var(--brand)]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {persona.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Persona Panel */}
        <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--canvas)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="space-y-4 p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-[var(--line)]">
              <h3 className="text-2xl font-semibold text-[var(--ink)]">{current.heading}</h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {current.description}
              </p>
            </div>
            <dl className="grid grid-cols-1 divide-y divide-[var(--line)] sm:grid-cols-2 sm:divide-y-0 lg:col-span-6">
              {current.items.map((item, idx) => (
                <div
                  key={item.title}
                  className={`p-6 ${idx < 2 ? 'sm:border-b sm:border-[var(--line)]' : ''} ${
                    idx % 2 === 0 ? 'sm:border-r sm:border-[var(--line)]' : ''
                  }`}
                >
                  <dt className="text-sm font-semibold text-[var(--ink)]">{item.title}</dt>
                  <dd className="mt-1 text-sm text-[var(--ink-muted)]">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
