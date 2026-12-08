export type PersonaId = 'ciso' | 'business' | 'developers';

interface PersonaConfig {
  id: PersonaId;
  title: string;
  mobileTitle: string;
  subtitle: string;
  heading: string;
  description: string;
  items: { title: string; detail: string }[];
}

const personas: PersonaConfig[] = [
  {
    id: 'ciso',
    title: 'CISOs & Enterprise IT',
    mobileTitle: 'CISOs & IT',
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
    mobileTitle: 'Business',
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
    mobileTitle: 'Developers',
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
      className="border-t border-[var(--line-stone)] bg-[var(--field-stone)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl font-semibold text-[var(--ink)]">
            Built for every team in your organization
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-slate-700">
            Security sets the rules once. Business teams share what works. Developers build on the
            same governed runtime.
          </p>
        </div>

        {/* High-Contrast Pill Tab Switcher — 3-col single-row segmented bar on mobile, editorial pills on desktop */}
        <div
          aria-label="Persona solutions"
          className="mb-8 grid grid-cols-3 gap-1 rounded-full border border-slate-900/15 bg-white/65 p-1 sm:flex sm:flex-wrap sm:gap-2.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0"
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
                className={`inline-flex items-center justify-center rounded-full px-2 py-2.5 text-xs font-semibold transition-all sm:border sm:px-5 sm:text-sm ${
                  isSelected
                    ? 'bg-[var(--ink)] text-white shadow-xs sm:border-[var(--ink)]'
                    : 'text-[var(--ink)] hover:bg-white/70 sm:border-slate-900/20 sm:bg-white/50 sm:hover:border-slate-900/40 sm:hover:bg-white/80'
                }`}
              >
                <span className="sm:hidden">{persona.mobileTitle}</span>
                <span className="hidden sm:inline">{persona.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Persona Panel — Crisp White Floating on Warm Stone */}
        <div className="overflow-hidden rounded-2xl border border-[var(--line-stone)] bg-[var(--surface)] shadow-[0_14px_36px_-22px_rgba(15,23,42,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="space-y-4 p-7 sm:p-10 lg:col-span-5 lg:border-r lg:border-[var(--line)]">
              <p className="text-xs font-semibold tracking-wide text-[var(--brand)] uppercase">
                {current.subtitle}
              </p>
              <h3 className="text-2xl font-semibold text-[var(--ink)]">{current.heading}</h3>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {current.description}
              </p>
            </div>
            <dl className="grid grid-cols-1 divide-y divide-[var(--line)] sm:grid-cols-2 sm:divide-y-0 lg:col-span-7">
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
