const userApps = [
  {
    name: 'Playground and Workbench',
    pkg: '@semoss/playground',
    summary:
      'Interactive AI chat rooms, default workbench agents, document RAG attachments, and streaming tool execution.',
  },
  {
    name: 'Client and App Builder',
    pkg: '@semoss/client',
    summary:
      'Catalog management for all six engine types plus a portal to build, host, and share custom React and Pixel apps.',
  },
  {
    name: 'Collaboration and Routines',
    pkg: '@semoss/collaboration',
    summary:
      'Shared team rooms, inbox routines, and recurring agentic workflows that coordinate across people and data.',
  },
  {
    name: 'Audit Log and Telemetry',
    pkg: '@semoss/auditlog',
    summary:
      'Inspect every model call, token count, latency metric, guardrail hit, and permission check in one console.',
  },
];

const devSurfaces = [
  {
    name: 'Automation and Webhooks',
    pkg: '@semoss/automation',
    summary:
      'Trigger pipelines from GitHub pushes, Microsoft 365 mailbox and calendar subscriptions, schedules, or browser automation.',
  },
  {
    name: 'CLI and Web Terminal',
    pkg: '@semoss/cli · terminal',
    summary:
      'Script deployments, test Pixel pipelines, manage engines, and run interactive terminal sessions from your shell.',
  },
  {
    name: 'VS Code and Chrome Extensions',
    pkg: 'vscode · chrome',
    summary:
      'Bring governed SEMOSS models, MCP tools, and corporate knowledge directly into your editor and browser.',
  },
  {
    name: 'TypeScript and Python SDKs',
    pkg: '@semoss/sdk · python-sdk',
    summary:
      'Build custom React portals or call SEMOSS models, databases, vectors, and functions natively from Python.',
  },
];

export function SurfacesSection() {
  return (
    <section
      id="ecosystem"
      className="border-b border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
            Every surface for analysts, operators, and developers
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
            Beyond the core Java and Python runtime,{' '}
            <code className="text-[var(--ink)]">semoss-ui</code> and our official SDKs ship
            production applications and developer tooling out of the box.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="border-b border-[var(--border-strong)] pb-3 text-sm font-medium text-[var(--ink)]">
              End-user applications
            </h3>
            <dl className="divide-y divide-[var(--border)]">
              {userApps.map((app) => (
                <div key={app.name} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <dt className="text-base font-medium text-[var(--ink)]">{app.name}</dt>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">{app.pkg}</span>
                  </div>
                  <dd className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {app.summary}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="border-b border-[var(--border-strong)] pb-3 text-sm font-medium text-[var(--ink)]">
              Developer tooling and automation
            </h3>
            <dl className="divide-y divide-[var(--border)]">
              {devSurfaces.map((tool) => (
                <div key={tool.name} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <dt className="text-base font-medium text-[var(--ink)]">{tool.name}</dt>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">{tool.pkg}</span>
                  </div>
                  <dd className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {tool.summary}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
