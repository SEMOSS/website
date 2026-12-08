import { ArrowUpRight, GitBranch } from 'lucide-react';

const layers = [
  {
    step: '01',
    name: 'Clients and SDKs',
    component: 'semoss-ui · CLI · MCP',
    detail: 'Playground, Client App Builder, VS Code, Chrome, REST, and MCP clients.',
  },
  {
    step: '02',
    name: 'Web and API layer',
    component: 'Monolith',
    detail: 'HTTP/WebSocket APIs, OAuth/SAML sessions, access keys, and webhooks.',
  },
  {
    step: '03',
    name: 'Core runtime',
    component: 'SEMOSS Core',
    detail: 'Pixel parser, Java reactors, agent harness, guardrails, Python, and OpenShell.',
  },
  {
    step: '04',
    name: 'Engines and state',
    component: 'Models · Data · Sync',
    detail: 'LLMs, RDBMS/Graph/Vectors, S3/SharePoint, Postgres, and Redis/ZooKeeper.',
  },
];

const repos = [
  {
    name: 'SEMOSS/Semoss',
    lang: 'Java 21 · Python',
    description:
      'Execution engine, Pixel language and reactors, native agent harness, MCP support, guardrails, and all six engine connectors.',
    url: 'https://github.com/SEMOSS/Semoss',
  },
  {
    name: 'SEMOSS/Monolith',
    lang: 'Java · REST · WebSockets',
    description:
      'Packages the core runtime into a unified web application with HTTP APIs, OAuth/SSO sessions, webhooks, and streaming.',
    url: 'https://github.com/SEMOSS/Monolith',
  },
  {
    name: 'SEMOSS/semoss-ui',
    lang: 'TypeScript · React · Vite',
    description:
      'Playground, Client, Collaboration, Automation, Terminal, CLI, Audit Log, VS Code/Chrome extensions, and @semoss/sdk.',
    url: 'https://github.com/SEMOSS/semoss-ui',
  },
  {
    name: 'SEMOSS/SEMOSS-deployment',
    lang: 'Kubernetes · Helm · Docker',
    description:
      'Complete Kubernetes deployment manifests, cluster synchronization configs, and enterprise property templates.',
    url: 'https://github.com/SEMOSS/SEMOSS-deployment',
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
            Cleanly layered from browser to cluster
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
            Run the entire stack in a single container on your laptop, or scale horizontally
            across Kubernetes nodes with shared PostgreSQL, MinIO/S3, and Redis or ZooKeeper sync.
          </p>
        </div>

        <div className="surface-panel mt-12 grid divide-y divide-[var(--border)] overflow-hidden rounded-xl lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {layers.map((layer) => (
            <div key={layer.step} className="p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
                  {layer.step}
                </span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">{layer.component}</span>
              </div>
              <h3 className="mt-3 text-base font-medium text-[var(--ink)]">{layer.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{layer.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-[var(--border)]">
          <div className="divide-y divide-[var(--border)]">
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-3 py-5 transition-colors hover:bg-[var(--bg-elevated)] sm:px-4 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-center gap-2 lg:col-span-3">
                  <GitBranch
                    className="h-4 w-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)]"
                    strokeWidth={1.5}
                  />
                  <span className="font-mono text-sm text-[var(--ink)]">{repo.name}</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)] lg:col-span-6">
                  {repo.description}
                </p>
                <div className="flex items-center justify-between gap-3 lg:col-span-3 lg:justify-end">
                  <span className="font-mono text-xs text-[var(--ink-secondary)]">{repo.lang}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--ink)]"
                    strokeWidth={1.5}
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
