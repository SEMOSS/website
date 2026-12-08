const useCases = [
  {
    num: '01',
    team: 'Finance · Executive office',
    title: 'Financial & executive reporting automation',
    description:
      'Synthesize ERP, CRM, and SharePoint policy data into board-ready executive briefs with full data lineage.',
  },
  {
    num: '02',
    team: 'Legal · HR · Operations',
    title: 'Governed corporate knowledge & policy assistant',
    description:
      'Give employees instant, permission-aware answers from internal handbooks, compliance docs, and Microsoft Teams.',
  },
  {
    num: '03',
    team: 'CIO · Enterprise IT',
    title: 'IT portfolio & operations rationalization',
    description:
      'Consolidate fragmented shadow AI tools into a single audited platform with department-level cost controls.',
  },
  {
    num: '04',
    team: 'Platform Engineering',
    title: 'Multi-model enterprise AI gateway',
    description:
      'Route requests across OpenAI, Anthropic, Gemini, Bedrock, and self-hosted models with unified RBAC and failover.',
  },
];

export function UseCasesSection() {
  return (
    <section
      id="use-cases"
      className="border-t border-[var(--line-sky)] bg-[var(--field-sky)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-12 max-w-3xl">
          <h2 className="font-semibold text-[var(--ink)]">
            Operational impact across the enterprise
          </h2>
        </div>

        <div className="divide-y divide-[var(--line-sky)] border-t-2 border-b border-t-[var(--ink)] border-b-[var(--line-sky)]">
          {useCases.map((uc) => (
            <div
              key={uc.num}
              className="grid grid-cols-1 items-baseline gap-3 py-8 md:grid-cols-12 md:gap-6"
            >
              <div className="font-display text-lg font-semibold text-[var(--ink)] tabular-nums md:col-span-1">
                {uc.num}
              </div>
              <div className="md:col-span-7">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
                  {uc.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
                  {uc.description}
                </p>
              </div>
              <div className="text-sm font-medium text-slate-600 md:col-span-4 md:text-right">
                {uc.team}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
