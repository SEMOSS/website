const stackGroups = [
  {
    category: 'Models',
    items: 'OpenAI · Anthropic · Gemini · AWS Bedrock · vLLM · TGI',
  },
  {
    category: 'Data and storage',
    items: 'PostgreSQL · ClickHouse · RDF / Graph · MinIO / S3 · SharePoint & Teams',
  },
  {
    category: 'Infrastructure',
    items: 'Docker · Kubernetes · Redis · ZooKeeper · OpenShell Sandbox · MCP',
  },
];

export function EcosystemMarquee() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--bg-elevated)] py-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3 md:divide-x md:divide-[var(--border)]">
          {stackGroups.map((group, idx) => (
            <div key={group.category} className={idx > 0 ? 'md:pl-6' : ''}>
              <p className="text-xs font-medium text-[var(--ink)]">{group.category}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{group.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
