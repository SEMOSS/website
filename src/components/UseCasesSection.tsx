const useCases = [
  {
    title: 'Governed enterprise AI assistants',
    engines: 'Model · Vector · Storage · Guardrails',
    description:
      'Deploy internal AI assistants grounded in SharePoint, Teams, Confluence, and SQL warehouses—with per-user RBAC, RAG citations, and zero data leakage.',
  },
  {
    title: 'Autonomous data and analytics agents',
    engines: 'Database · Agent Harness · OpenShell · MCP',
    description:
      'Give analysts agents that query federated warehouses, execute Python transformations in isolated containers, and deliver reproducible charts and slide decks.',
  },
  {
    title: 'Unified multi-model LLM gateway',
    engines: 'Model · Usage Limits · Jev Policy · Audit Log',
    description:
      'Centralize OpenAI, Anthropic, Gemini, Bedrock, and private vLLM models behind one API with token budgets, cost chargeback, policy guardrails, and full audit trails.',
  },
  {
    title: 'Custom full-stack domain AI apps',
    engines: 'Project · Function · Database · @semoss/sdk',
    description:
      'Build mission-critical portals for IT portfolio rationalization, biomedical research, financial review, and operations with React/Vite frontends backed by Pixel and Python.',
  },
];

export function UseCasesSection() {
  return (
    <section className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
            From rapid prototype to regulated production
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {useCases.map((uc) => (
            <div key={uc.title} className="grid gap-4 py-6 lg:grid-cols-12 lg:items-baseline">
              <div className="lg:col-span-4">
                <h3 className="text-base font-medium text-[var(--ink)]">{uc.title}</h3>
                <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">{uc.engines}</p>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-8">
                {uc.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
