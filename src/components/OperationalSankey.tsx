import { useEffect, useState } from 'react';

interface FlowStory {
  id: number;
  inputTitle: string;
  inputSub: string;
  runtimeGate: string;
  outputTitle: string;
  outputSub: string;
  caption: string;
}

const flows: FlowStory[] = [
  {
    id: 0,
    inputTitle: 'Ad-hoc prompts',
    inputSub: 'Personal chat tabs',
    runtimeGate: 'SSO, RBAC & Policy Guardrails',
    outputTitle: 'Shared assistants',
    outputSub: 'Grounded in company docs',
    caption: 'Personal prompts become permissioned team assistants with policy guardrails enforced.',
  },
  {
    id: 1,
    inputTitle: 'Spreadsheets & docs',
    inputSub: 'Local CSVs & SharePoint',
    runtimeGate: 'Live Data Federation & Spend Caps',
    outputTitle: 'Audited team apps',
    outputSub: 'Zero duplicate data silos',
    caption: 'Static files connect live to SharePoint, CRM, and SQL warehouses under team spend caps.',
  },
  {
    id: 2,
    inputTitle: 'One-off scripts',
    inputSub: 'Unshared Python tools',
    runtimeGate: 'OpenShell Sandbox & MCP / A2A',
    outputTitle: 'Automated routines',
    outputSub: 'Scheduled & auditable',
    caption: 'Local scripts are packaged as governed MCP tools and scheduled routines with full audit lineage.',
  },
];

const paths = [
  { idx: 0, inD: 'M216 74 C272 74, 286 122, 336 122', outD: 'M484 122 C534 122, 548 74, 604 74' },
  { idx: 1, inD: 'M216 154 C272 154, 286 154, 336 154', outD: 'M484 154 C534 154, 548 154, 604 154' },
  { idx: 2, inD: 'M216 234 C272 234, 286 186, 336 186', outD: 'M484 186 C534 186, 548 234, 604 234' },
];

export function OperationalSankey() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Calm 4.2s reading pace so visitors can read each workflow
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % flows.length);
    }, 4200);
    return () => clearInterval(id);
  }, [paused]);

  const current = flows[active];

  return (
    <div
      className="w-full rounded-2xl border border-[var(--line-sky)] bg-[var(--surface)] p-5 shadow-[0_14px_36px_-22px_rgba(15,23,42,0.12)] sm:p-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
        <p className="text-sm text-[var(--ink-secondary)]">
          <span className="font-medium text-[var(--ink)]">{current.inputTitle}</span>
          {' → '}
          <span className="font-medium text-[var(--brand)]">{current.runtimeGate}</span>
          {' → '}
          <span className="font-medium text-[var(--ok)]">{current.outputTitle}</span>
        </p>
        <div className="flex items-center gap-1.5">
          {flows.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setActive(f.id);
                setPaused(true);
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                active === f.id
                  ? 'bg-[var(--ink)] text-white'
                  : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              0{f.id + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Vertical Flow (< 768px) — full-size readable text & tap targets */}
      <div className="space-y-3 md:hidden">
        <div className="rounded-xl border border-[var(--brand)] bg-[var(--brand-soft)]/70 p-4">
          <div className="text-xs font-semibold text-[var(--ink-muted)]">Isolated personal AI</div>
          <div className="mt-1 font-display text-base font-semibold text-[var(--ink)]">
            {current.inputTitle}
          </div>
          <div className="text-xs text-[var(--brand)]">{current.inputSub}</div>
        </div>

        <div className="flex justify-center">
          <div className="flex h-7 w-0.5 items-center justify-center bg-[var(--brand)]/40">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--brand)]" />
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[var(--ink)] p-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="font-display text-sm font-semibold">SEMOSS Runtime</span>
            </div>
            <span className="text-xs font-medium text-emerald-400">Your Own Cloud</span>
          </div>
          <div className="mt-3 rounded-lg bg-[var(--brand)] px-3 py-2 text-center text-xs font-semibold text-white">
            {current.runtimeGate}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex h-7 w-0.5 items-center justify-center bg-[var(--ok)]/40">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--ok)]" />
          </div>
        </div>

        <div className="rounded-xl border border-[var(--ok)] bg-[var(--ok-soft)] p-4">
          <div className="text-xs font-semibold text-[var(--ink-muted)]">Governed operations</div>
          <div className="mt-1 font-display text-base font-semibold text-[var(--ink)]">
            {current.outputTitle}
          </div>
          <div className="text-xs text-[var(--ok)]">{current.outputSub}</div>
        </div>
      </div>

      {/* Desktop Horizontal Sankey (>= 768px) */}
      <svg
        viewBox="0 0 820 290"
        className="hidden h-auto w-full md:block"
        role="img"
        aria-label="Animated operational flow showing personal AI inputs passing through the SEMOSS Runtime into governed enterprise operations"
      >
        <defs>
          {paths.map((p) => (
            <g key={p.idx}>
              <path id={`sk-in-${p.idx}`} d={p.inD} />
              <path id={`sk-out-${p.idx}`} d={p.outD} />
            </g>
          ))}
        </defs>

        <g fontFamily="DM Sans, -apple-system, sans-serif">
          <text x="16" y="22" fontSize="11" fontWeight="600" fill="#64748B">
            Isolated personal AI
          </text>
          <text x="410" y="22" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1D7BF2">
            SEMOSS Runtime
          </text>
          <text x="804" y="22" textAnchor="end" fontSize="11" fontWeight="600" fill="#0F172A">
            Governed operations
          </text>
        </g>

        {/* Flow Curves + Live Traveling Packet Dots */}
        {paths.map((p) => {
          const isSelected = active === p.idx;
          return (
            <g key={p.idx}>
              <path
                d={p.inD}
                fill="none"
                stroke={isSelected ? '#1D7BF2' : '#CBD5E1'}
                strokeOpacity={isSelected ? 0.24 : 0.4}
                strokeWidth={isSelected ? 18 : 11}
                style={{ transition: 'all 240ms ease' }}
              />
              <path
                d={p.inD}
                fill="none"
                stroke={isSelected ? '#1D7BF2' : '#94A3B8'}
                strokeWidth={isSelected ? 2 : 1.2}
                strokeDasharray={isSelected ? '6 5' : '4 4'}
              />
              <path
                d={p.outD}
                fill="none"
                stroke={isSelected ? '#047857' : '#CBD5E1'}
                strokeOpacity={isSelected ? 0.22 : 0.4}
                strokeWidth={isSelected ? 18 : 11}
                style={{ transition: 'all 240ms ease' }}
              />
              <path
                d={p.outD}
                fill="none"
                stroke={isSelected ? '#047857' : '#94A3B8'}
                strokeWidth={isSelected ? 2 : 1.2}
              />

              {/* Gentle traveling packet dot ONLY on the active path */}
              {isSelected && (
                <>
                  <circle r="4" fill="#1D7BF2">
                    <animateMotion dur="1.8s" repeatCount="indefinite" begin="0s">
                      <mpath href={`#sk-in-${p.idx}`} />
                    </animateMotion>
                  </circle>
                  <circle r="4" fill="#047857">
                    <animateMotion dur="1.8s" repeatCount="indefinite" begin="0.9s">
                      <mpath href={`#sk-out-${p.idx}`} />
                    </animateMotion>
                  </circle>
                </>
              )}
            </g>
          );
        })}

        {/* Left Input Nodes */}
        {flows.map((f, idx) => {
          const y = 46 + idx * 80;
          const isSelected = active === idx;
          return (
            <g
              key={f.id}
              onClick={() => {
                setActive(idx);
                setPaused(true);
              }}
              style={{ cursor: 'pointer' }}
              fontFamily="DM Sans, -apple-system, sans-serif"
            >
              <rect
                x="16"
                y={y}
                width="200"
                height="56"
                rx="8"
                fill={isSelected ? '#EFF6FF' : '#FAFBFD'}
                stroke={isSelected ? '#1D7BF2' : '#E2E8F0'}
                strokeWidth={isSelected ? 1.8 : 1.2}
              />
              <text x="32" y={y + 24} fontSize="13" fontWeight="600" fill="#0F172A">
                {f.inputTitle}
              </text>
              <text x="32" y={y + 42} fontSize="11" fill={isSelected ? '#1D7BF2' : '#64748B'}>
                {f.inputSub}
              </text>
            </g>
          );
        })}

        {/* Center SEMOSS Runtime Spine */}
        <g fontFamily="DM Sans, -apple-system, sans-serif">
          <rect x="336" y="64" width="148" height="180" rx="12" fill="#0F172A" stroke="#1E293B" strokeWidth="1" />
          <circle cx="349" cy="91" r="3" fill="#34D399">
            <animate attributeName="opacity" values="1;0.35;1" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <text x="415" y="95" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#FFFFFF">
            SEMOSS Runtime
          </text>
          <line x1="354" y1="110" x2="466" y2="110" stroke="#243047" strokeWidth="1" />
          {[
            { idx: 0, label: 'RBAC & Guardrails', y: 136 },
            { idx: 1, label: 'Live Data & Quotas', y: 168 },
            { idx: 2, label: 'Sandbox & MCP/A2A', y: 200 },
          ].map((row) => {
            const isSelected = active === row.idx;
            return (
              <g key={row.idx}>
                <rect
                  x="348"
                  y={row.y - 16}
                  width="124"
                  height="24"
                  rx="5"
                  fill={isSelected ? '#1D7BF2' : '#131C31'}
                  style={{ transition: 'fill 200ms ease' }}
                />
                <text
                  x="410"
                  y={row.y}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight={isSelected ? '600' : '500'}
                  fill={isSelected ? '#FFFFFF' : '#94A3B8'}
                >
                  {row.label}
                </text>
              </g>
            );
          })}
          <text x="410" y="230" textAnchor="middle" fontSize="10" fill="#6EE7B7">
            Your Own Cloud · Apache 2.0
          </text>
        </g>

        {/* Right Governed Output Nodes */}
        {flows.map((f, idx) => {
          const y = 46 + idx * 80;
          const isSelected = active === idx;
          return (
            <g
              key={f.id}
              onClick={() => {
                setActive(idx);
                setPaused(true);
              }}
              style={{ cursor: 'pointer' }}
              fontFamily="DM Sans, -apple-system, sans-serif"
            >
              <rect
                x="604"
                y={y}
                width="200"
                height="56"
                rx="8"
                fill={isSelected ? '#ECFDF5' : '#FAFBFD'}
                stroke={isSelected ? '#047857' : '#E2E8F0'}
                strokeWidth={isSelected ? 1.8 : 1.2}
              />
              <text x="620" y={y + 24} fontSize="13" fontWeight="600" fill="#0F172A">
                {f.outputTitle}
              </text>
              <text x="620" y={y + 42} fontSize="11" fill={isSelected ? '#047857' : '#64748B'}>
                {f.outputSub}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-3 text-xs text-[var(--ink-muted)]">{current.caption}</p>
    </div>
  );
}
