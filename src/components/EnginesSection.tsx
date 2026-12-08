import { useState } from 'react';
import {
  BrainCircuit,
  Database,
  Layers,
  HardDrive,
  FunctionSquare,
  Boxes,
  Check,
} from 'lucide-react';

interface EngineItem {
  id: string;
  name: string;
  tagline: string;
  icon: typeof BrainCircuit;
  description: string;
  highlights: string[];
  exampleLabel: string;
  exampleCode: string;
}

const engines: EngineItem[] = [
  {
    id: 'model',
    name: 'Model engines',
    tagline: 'Frontier and private LLMs behind one governed gateway',
    icon: BrainCircuit,
    description:
      'Connect OpenAI, Anthropic, Google Gemini, AWS Bedrock, Text Generation Inference, or GPU-backed self-hosted models through one standardized interface with reasoning effort controls and metering.',
    highlights: [
      'Swap commercial and private models without rewriting applications',
      'Built-in token, cost, and compute-time usage quotas',
      'Unified chat, embeddings, tool calling, and reasoning controls',
    ],
    exampleLabel: 'Ask a governed model engine',
    exampleCode: `LLM(
  engine="anthropic-claude-sonnet",
  command="Summarize the quarterly risk findings",
  paramValues=[{"max_tokens": 1200, "reasoning_effort": "medium"}]
);`,
  },
  {
    id: 'database',
    name: 'Database engines',
    tagline: 'Federate RDBMS, NoSQL, Graph, RDF, and flat files live',
    icon: Database,
    description:
      'Query PostgreSQL, ClickHouse, Snowflake, Oracle, Graph/RDF stores, APIs, and CSV/Excel files via unified QueryStructs and blend non-conforming sources into Python or Native DataFrames.',
    highlights: [
      'Live cross-source joins without brittle ETL pipelines',
      'QueryStruct abstraction prevents SQL injection and dialect lock-in',
      'Direct handoff to Python, visualizations, and AI agents',
    ],
    exampleLabel: 'Query and blend into a Python frame',
    exampleCode: `Database(database="warehouse-pg")
  | Select(Customer_ID, Tier, MRR)
  | Filter(Tier == "Enterprise")
  | Import(frame=CreateFrame(frameType=[PY]).as(["ent_df"]));`,
  },
  {
    id: 'vector',
    name: 'Vector engines',
    tagline: 'Permission-aware semantic search and enterprise RAG',
    icon: Layers,
    description:
      'Ingest PDFs, Office files, wikis, and structured records into governed vector stores. Combine semantic similarity with metadata filters so agents anchor answers in verified corporate knowledge.',
    highlights: [
      'Automated document parsing, chunking, and embedding pipelines',
      'Hybrid semantic and metadata filtering for high recall and precision',
      'Retrieval scoped to each user and workspace permission set',
    ],
    exampleLabel: 'Retrieve grounded context',
    exampleCode: `VectorDatabaseQuery(
  engine="corp-knowledge-vectors",
  searchStatement="SOC 2 data retention requirements",
  limit=5,
  filters=[{"department": "Security"}]
);`,
  },
  {
    id: 'storage',
    name: 'Storage engines',
    tagline: 'Unified file access across S3, MinIO, SharePoint, and Teams',
    icon: HardDrive,
    description:
      'Connect AWS S3, MinIO, SFTP, local volumes, and Microsoft SharePoint / Teams catalogs through one permissioned abstraction—giving apps and agents audited read/write file access.',
    highlights: [
      'First-class SharePoint and Microsoft Teams catalog setup',
      'MinIO and S3 central asset storage for multi-node clusters',
      'Per-space write permissions and audited file operations',
    ],
    exampleLabel: 'List governed cloud assets',
    exampleCode: `ListStoragePath(
  storage="sharepoint-finance-catalog",
  storagePath="/2026-Q4/Board-Decks/"
);`,
  },
  {
    id: 'function',
    name: 'Function engines',
    tagline: 'Expose Python, Java, and REST APIs as reusable tools',
    icon: FunctionSquare,
    description:
      'Package custom Python routines, Java reactors, mailers, or external SaaS APIs as governed Function Engines—callable from Pixel scripts, React apps, or directly by AI agents via MCP.',
    highlights: [
      'Strict input/output schemas and centralized secret storage',
      'Reusable across notebooks, apps, automations, and agents',
      'Shareable across teams with engine-level RBAC',
    ],
    exampleLabel: 'Invoke a function engine',
    exampleCode: `ExecuteFunctionEngine(
  engine="send-slack-approval",
  map=[{"channel": "#revops", "dealId": "DL-4092"}]
);`,
  },
  {
    id: 'project',
    name: 'Project engines',
    tagline: 'Ship full-stack AI apps, custom reactors, and skill packages',
    icon: Boxes,
    description:
      'Bundle React + Vite + Tailwind frontends, sandboxed custom Java reactors, Python MCP drivers, agent workspaces, and reusable Agent Skills into versioned, permissioned Project Engines.',
    highlights: [
      'Modern React/Tailwind portals backed by Java and Python',
      'Project Reactor Sandbox isolates custom backend code',
      'Publish agent templates and skill packages org-wide',
    ],
    exampleLabel: 'Project layout',
    exampleCode: `my-enterprise-app/
├── client/          # React, Vite, Tailwind CSS UI
├── java/            # Sandboxed custom Java reactors
├── py/              # Python tools & MCP drivers
├── py_mcp.json      # Standardized MCP tool manifest
└── skills/          # Reusable agent skill packages`,
  },
];

export function EnginesSection() {
  const [selectedId, setSelectedId] = useState<string>('model');
  const activeEngine = engines.find((e) => e.id === selectedId) ?? engines[0];

  return (
    <section id="engines" className="border-b border-[var(--border)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
            Six unified engines, one permission model
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
            Every model, database, vector store, storage system, custom function, and application
            in SEMOSS shares a single access-control layer and programmatic API.
          </p>
        </div>

        <div className="surface-panel mt-12 grid overflow-hidden rounded-xl lg:grid-cols-12">
          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)] lg:col-span-5 lg:border-b-0 lg:border-r">
            {engines.map((engine) => {
              const Icon = engine.icon;
              const isSelected = engine.id === activeEngine.id;
              return (
                <button
                  key={engine.id}
                  type="button"
                  onClick={() => setSelectedId(engine.id)}
                  className={`flex w-full items-start gap-3 px-5 py-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-[var(--surface-hover)] text-[var(--ink)]'
                      : 'bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--surface-hover)]/60 hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                    }`}
                    strokeWidth={1.5}
                  />
                  <div>
                    <div className="text-sm font-medium text-[var(--ink)]">{engine.name}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {engine.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between bg-[var(--bg-elevated)] p-6 sm:p-8 lg:col-span-7">
            <div>
              <h3 className="font-display text-xl font-medium text-[var(--ink)]">
                {activeEngine.name}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeEngine.description}
              </p>

              <ul className="mt-6 space-y-3">
                {activeEngine.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[var(--ink)]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                      strokeWidth={1.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <div className="mb-2 flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>{activeEngine.exampleLabel}</span>
                <span className="font-mono">SEMOSS runtime</span>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)]">
                <code>{activeEngine.exampleCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
