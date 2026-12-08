import { useState, useEffect } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';

type HeroTab = 'agent' | 'pixel' | 'docker';

const agentSteps = [
  {
    id: 1,
    stage: 'Workspace',
    title: 'revenue-analyst-agent',
    detail: 'Model: claude-sonnet-4 · Budget: $0.50 / 12 turns · Sandbox: OpenShell',
    elapsed: '12 ms',
  },
  {
    id: 2,
    stage: 'MCP tool',
    title: 'database.query_postgres (pixel_mcp.json)',
    detail: 'SELECT region, SUM(arr) FROM renewals_q4 GROUP BY region → 4 rows',
    elapsed: '18 ms',
  },
  {
    id: 3,
    stage: 'Vector RAG',
    title: 'vector.semantic_search("EMEA discount policy")',
    detail: '3 grounded chunks from SharePoint Storage Engine (score 0.91)',
    elapsed: '41 ms',
  },
  {
    id: 4,
    stage: 'Guardrail',
    title: 'Jev policy and secret redaction passed',
    detail: '0 policy hits · 0 leaked secrets · Quota: 2,140 / 100,000 tokens',
    elapsed: '9 ms',
  },
  {
    id: 5,
    stage: 'Artifact',
    title: 'Executive brief and chart written to Room',
    detail: 'EMEA Q4 renewals up 14.2% vs last year; 2 deals flagged for VP sign-off',
    elapsed: '1,120 ms',
  },
];

const pixelSnippet = `# Federate Postgres, Vector RAG, and a governed LLM in one Pixel pipeline
Database(database="enterprise-crm")
  | Select(Account, Region, ARR, Renewal_Date)
  | Filter(Renewal_Date >= "2026-10-01")
  | Import(frame=CreateFrame(frameType=[PY], override=[true]).as(["crm_frame"]));

VectorDatabaseQuery(
  engine="policy-vectors",
  searchStatement="Q4 enterprise renewal approval thresholds",
  limit=4
) | As(["policy_context"]);

AskRoom(
  roomId="q4-revops-room",
  engine="anthropic-claude-sonnet",
  command="Analyze crm_frame against policy_context and flag at-risk accounts.",
  useHistory=true
);`;

const dockerSnippet = `git clone https://github.com/SEMOSS/Semoss.git
cd Semoss/docker-compose-examples

docker network create semoss-net
docker compose -f semoss-with-postgres.yml up -d

# Ready at http://localhost:9090/#/`;

export function Hero() {
  const [activeTab, setActiveTab] = useState<HeroTab>('agent');
  const [visibleSteps, setVisibleSteps] = useState<number>(agentSteps.length);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (activeTab !== 'agent') return;
    if (visibleSteps >= agentSteps.length) return;
    const timer = setTimeout(() => {
      setVisibleSteps((v) => Math.min(v + 1, agentSteps.length));
    }, 460);
    return () => clearTimeout(timer);
  }, [activeTab, visibleSteps]);

  const copyCommand = async () => {
    const text = activeTab === 'pixel' ? pixelSnippet : dockerSnippet;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 sm:pt-20 lg:px-8 lg:pb-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl font-medium leading-[1.08] text-[var(--ink)] sm:text-5xl lg:text-[3.75rem]">
              Run governed LLMs, federated data, and MCP agents on one open-source runtime
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
              SEMOSS connects frontier and self-hosted models, databases, vector stores, and
              sandboxed tools behind one permission layer. Licensed under Apache 2.0.
            </p>
          </div>
        </div>

        {/* One primary action + one secondary action + quiet runtime metadata */}
        <div className="mt-8 flex flex-col justify-between gap-6 border-y border-[var(--border)] py-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#quickstart"
              className="rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-medium text-[var(--btn-primary-ink)] transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              Deploy with Docker
            </a>
            <a
              href="https://github.com/SEMOSS/Semoss"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-hover)]"
            >
              View on GitHub
            </a>
          </div>

          <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--ink-muted)]">
            <div className="flex items-center gap-2">
              <dt>License</dt>
              <dd className="font-mono text-[var(--ink-secondary)]">Apache 2.0</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt>Protocols</dt>
              <dd className="font-mono text-[var(--ink-secondary)]">REST · MCP · A2A</dd>
            </div>
          </dl>
        </div>

        {/* Product Runtime Moment */}
        <div className="surface-panel mt-10 overflow-hidden rounded-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="font-mono text-xs text-[var(--ink-secondary)]">
                semoss-runtime · localhost:9090
              </span>
            </div>

            <div
              className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-1"
              role="tablist"
            >
              {(
                [
                  { id: 'agent', label: 'Agent run' },
                  { id: 'pixel', label: 'Pixel pipeline' },
                  { id: 'docker', label: 'Docker quickstart' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setCopied(false);
                    if (tab.id === 'agent') setVisibleSteps(1);
                  }}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[var(--surface-hover)] text-[var(--ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'agent' && (
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                  <p className="font-mono text-xs text-[var(--ink-secondary)]">
                    &gt; Audit Q4 EMEA renewals against our discount policy and summarize risks
                  </p>
                  <button
                    type="button"
                    onClick={() => setVisibleSteps(1)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-1 text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
                    <span>Replay run</span>
                  </button>
                </div>

                <ol className="divide-y divide-[var(--border)]">
                  {agentSteps.slice(0, visibleSteps).map((step) => (
                    <li
                      key={step.id}
                      className="grid gap-2 py-3 sm:grid-cols-12 sm:items-center sm:gap-4"
                    >
                      <span
                        className={`font-mono text-xs sm:col-span-2 ${
                          step.stage === 'Guardrail'
                            ? 'text-[var(--success)]'
                            : step.stage === 'Artifact'
                              ? 'text-[var(--accent)]'
                              : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {step.stage}
                      </span>
                      <div className="sm:col-span-8">
                        <p className="font-mono text-xs text-[var(--ink)]">{step.title}</p>
                        <p className="mt-1 text-xs text-[var(--ink-muted)]">{step.detail}</p>
                      </div>
                      <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums sm:col-span-2 sm:text-right">
                        {step.elapsed}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {activeTab === 'pixel' && (
              <div className="relative">
                <button
                  type="button"
                  onClick={copyCommand}
                  className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--success)]" strokeWidth={1.5} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
                  <code>{pixelSnippet}</code>
                </pre>
              </div>
            )}

            {activeTab === 'docker' && (
              <div className="relative">
                <button
                  type="button"
                  onClick={copyCommand}
                  className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--success)]" strokeWidth={1.5} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
                  <code>{dockerSnippet}</code>
                </pre>
                <p className="mt-3 text-xs text-[var(--ink-muted)]">
                  Starts SEMOSS Core, Monolith API, semoss-ui, PostgreSQL, and the Python runtime
                  with persistent volumes—no local Java or Node build required.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
