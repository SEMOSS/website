import { useState } from 'react';
import { Bot, Plug, Container, BookOpenCheck, ArrowRight } from 'lucide-react';

interface Pillar {
  id: string;
  tab: string;
  icon: typeof Bot;
  headline: string;
  summary: string;
  bullets: { title: string; detail: string }[];
  codeTitle: string;
  code: string;
}

const pillars: Pillar[] = [
  {
    id: 'harness',
    tab: 'Native agent harness',
    icon: Bot,
    headline: 'Durable, governed autonomous agents instead of fragile prompt loops',
    summary:
      'SEMOSS ships a production Java agent harness with workspaces, persistent rooms, asynchronous runs, event streaming, context compaction, lifecycle hooks, human approvals, and subagent delegation—plus pluggable harnesses like Claude Code.',
    bullets: [
      {
        title: 'Workspaces, rooms, and durable runs',
        detail: 'Persist state, stream tool events, and cancel or resume runs cleanly across cluster nodes.',
      },
      {
        title: 'Strict runtime budgets',
        detail: 'Enforce maxTurns, maxSeconds, token budgets, and maxSubagentDepth per workspace.',
      },
      {
        title: 'Context compaction and hooks',
        detail: 'Compact long conversations automatically and run pre/post hooks around every tool call.',
      },
    ],
    codeTitle: 'workspace-agent-config.json',
    code: `{
  "workspace": "enterprise-data-analyst",
  "harness": "semoss_native",
  "modelEngine": "anthropic-claude-sonnet",
  "limits": {
    "maxTurns": 15,
    "maxSeconds": 180,
    "maxSubagentDepth": 2
  },
  "approvals": { "requireForWrites": true },
  "attachedEngines": ["warehouse-pg", "policy-vectors"],
  "skills": ["sql-audit", "executive-pptx"]
}`,
  },
  {
    id: 'mcp',
    tab: 'Native MCP tools',
    icon: Plug,
    headline: 'Expose any Pixel reactor, Python script, or database as an MCP tool',
    summary:
      'SEMOSS natively implements the Model Context Protocol (MCP). Declarative manifests (py_mcp.json and pixel_mcp.json) turn backend logic and enterprise data into plug-and-play tools with deferred loading and rich UI hints.',
    bullets: [
      {
        title: 'Pixel and Python MCP manifests',
        detail: 'Publish backend reactors and Python drivers as typed MCP tools without custom glue code.',
      },
      {
        title: 'Deferred loading and _meta options',
        detail: 'Keep agent context lean by loading tool schemas on demand and declaring execution modes.',
      },
      {
        title: 'Universal client interoperability',
        detail: 'Use the same governed tools inside SEMOSS Playground, CLI, VS Code, or external MCP clients.',
      },
    ],
    codeTitle: 'py_mcp.json',
    code: `{
  "tools": [
    {
      "name": "forecast_arr_cohort",
      "description": "Run cohort retention forecast on governed CRM frame",
      "inputSchema": {
        "type": "object",
        "properties": {
          "region": { "type": "string" },
          "quarters": { "type": "integer", "default": 4 }
        },
        "required": ["region"]
      },
      "_meta": { "executionMode": "sandbox", "deferred": true }
    }
  ]
}`,
  },
  {
    id: 'sandbox',
    tab: 'OpenShell sandbox',
    icon: Container,
    headline: 'Execute agent-generated code safely in per-session containers',
    summary:
      'Let agents write and run Python data pipelines, build charts, or generate presentations without risking host compromise. The OpenShell executor sandbox isolates every session with controlled write-back and per-space permissions.',
    bullets: [
      {
        title: 'Per-session isolation',
        detail: 'Configurable jail policies control exactly what child processes can see and inherit.',
      },
      {
        title: 'Controlled write-back pipeline',
        detail: 'Automatic change detection syncs approved artifacts back to the workspace safely.',
      },
      {
        title: 'Project reactor sandbox',
        detail: 'Custom Java reactors in user projects run under verified sandbox rules.',
      },
    ],
    codeTitle: 'sandbox-runtime-policy.yaml',
    code: `executor:
  driver: openshell
  isolation: per-session-container
  network: restricted-egress
  writeBack:
    enabled: true
    changeDetection: diff-verified
    spacePermissions:
      workspace: read-write
      sharedCatalog: read-only`,
  },
  {
    id: 'skills',
    tab: 'Agent skills',
    icon: BookOpenCheck,
    headline: 'Package repeatable institutional workflows into discoverable skills',
    summary:
      'Author project-backed Agent Skills containing instructions, scripts, and validation workflows (like automated PowerPoint visual inspection). Agents discover, stage, and load skills dynamically only when needed.',
    bullets: [
      {
        title: 'Project-backed and versioned',
        detail: 'Manage skills like code inside SEMOSS projects with team-wide RBAC sharing.',
      },
      {
        title: 'Dynamic staging and loading',
        detail: 'Attach skills to workspaces so agents pull specialized workflows on demand.',
      },
      {
        title: 'Multi-step quality loops',
        detail: 'Combine authoring agents with reviewer workflows for verified deliverables.',
      },
    ],
    codeTitle: 'skills/quarterly-review/SKILL.md',
    code: `---
name: quarterly-review
description: Build executive decks grounded in live CRM + ERP frames
---
1. Query approved Database Engines via MCP tools.
2. Validate metrics against Finance Policy Vector Engine.
3. Generate slides in OpenShell sandbox and run visual inspection.
4. Return artifact + source citations to the Room.`,
  },
];

export function AgentsMcpSection() {
  const [activeId, setActiveId] = useState<string>('harness');
  const active = pillars.find((p) => p.id === activeId) ?? pillars[0];

  return (
    <section id="agents" className="border-b border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
              Built for autonomous agents: harness, MCP, sandboxes, and skills
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
              Move beyond single-turn chat wrappers. SEMOSS provides a complete execution runtime
              for tool-calling agents grounded in enterprise data.
            </p>
          </div>
          <a
            href="https://github.com/SEMOSS/Semoss/tree/dev/docs/agents"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
          >
            <span>Read the agents documentation</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>

        <div
          className="mt-10 flex flex-wrap gap-2 border-b border-[var(--border)] pb-3"
          role="tablist"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            const isSelected = pillar.id === active.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(pillar.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'bg-[var(--surface-hover)] text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`}
                  strokeWidth={1.5}
                />
                <span>{pillar.tab}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h3 className="font-display text-xl font-medium text-[var(--ink)]">
              {active.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {active.summary}
            </p>

            <dl className="mt-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {active.bullets.map((bullet) => (
                <div key={bullet.title} className="py-4">
                  <dt className="text-sm font-medium text-[var(--ink)]">{bullet.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {bullet.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="surface-panel overflow-hidden rounded-xl lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-4 py-3">
              <span className="font-mono text-xs text-[var(--ink-secondary)]">
                {active.codeTitle}
              </span>
              <span className="font-mono text-xs text-[var(--ink-muted)]">Native runtime</span>
            </div>
            <pre className="overflow-x-auto bg-[var(--bg)] p-5 font-mono text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
              <code>{active.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
