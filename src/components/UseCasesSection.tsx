const useCases = [
  {
    num: '01',
    title: 'Financial & executive reporting automation',
    description:
      'Synthesize ERP, CRM, and SharePoint policy data into board-ready executive briefs with full data lineage.',
  },
  {
    num: '02',
    title: 'Governed corporate knowledge & policy assistant',
    description:
      'Give employees instant, permission-aware answers from internal handbooks, compliance docs, and Microsoft Teams.',
  },
  {
    num: '03',
    title: 'IT portfolio & operations rationalization',
    description:
      'Consolidate fragmented shadow AI tools into a single audited platform with department-level cost controls.',
  },
  {
    num: '04',
    title: 'Multi-model enterprise AI gateway',
    description:
      'Route requests across OpenAI, Anthropic, Gemini, Bedrock, and self-hosted models with unified RBAC and failover.',
  },
];

export function UseCasesSection() {
  return (
    <section id="use-cases" className="border-t border-[var(--line)] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-semibold text-[var(--ink)]">
            Operational impact across the enterprise
          </h2>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {useCases.map((uc) => (
            <div
              key={uc.num}
              className="grid grid-cols-1 items-baseline gap-3 py-6 md:grid-cols-12"
            >
              <div className="text-xs font-medium text-[var(--ink-muted)] tabular-nums md:col-span-1">
                {uc.num}
              </div>
              <div className="font-display text-base font-semibold text-[var(--ink)] md:col-span-4">
                {uc.title}
              </div>
              <div className="text-sm leading-relaxed text-[var(--ink-secondary)] md:col-span-7">
                {uc.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
