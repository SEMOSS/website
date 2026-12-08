import { useEffect, useState } from 'react';

type TeamKey = 'developers' | 'ciso' | 'business';

const teams: {
  id: TeamKey;
  label: string;
  mobileLabel: string;
  roleVerb: string;
  rails: number[];
  summary: string;
}[] = [
  {
    id: 'developers',
    label: 'Developers & Builders',
    mobileLabel: 'Developers',
    roleVerb: 'Connect & build',
    rails: [1, 2, 3],
    summary:
      'Connect LLMs, databases, and SharePoint; build custom apps, MCP/A2A tools, and reusable skills.',
  },
  {
    id: 'ciso',
    label: 'CISOs & Enterprise IT',
    mobileLabel: 'CISOs & IT',
    roleVerb: 'Govern everything',
    rails: [0, 1, 2, 3],
    summary:
      'Enforce SSO/RBAC, policy guardrails, secret redaction, spend caps, and audit logs across the entire platform.',
  },
  {
    id: 'business',
    label: 'Business Users',
    mobileLabel: 'Business',
    roleVerb: 'Run & scale',
    rails: [0, 1, 3],
    summary:
      'Use governed AI assistants, shared team apps, and scheduled routines with human-in-the-loop approvals.',
  },
];

const rails = [
  { label: 'Governed AI Playground', meta: 'Shared workspaces' },
  { label: 'Automated Routines', meta: 'Schedules · Approvals' },
  { label: 'Live Enterprise Data', meta: 'Databases · SharePoint · Teams' },
  { label: 'Custom Apps & Skills', meta: 'Apps · MCP · A2A' },
];

export function PlatformMatrix() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // Calm 4.5s reading pace
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % teams.length);
    }, 4500);
    return () => clearInterval(id);
  }, [paused]);

  const current = teams[activeIdx];

  return (
    <div
      className="w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Mobile Stacked Interactive View (< 640px) — single-row 3-col segmented control */}
      <div className="space-y-4 sm:hidden">
        <div
          className="grid grid-cols-3 gap-1 rounded-full border border-[var(--line)] bg-[var(--surface-subtle)] p-1"
          role="tablist"
          aria-label="Role on SEMOSS"
        >
          {teams.map((team, tIdx) => {
            const isSelected = tIdx === activeIdx;
            return (
              <button
                key={team.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveIdx(tIdx);
                  setPaused(true);
                }}
                className={`rounded-full px-2 py-2 text-center text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[var(--ink)] text-white shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {team.mobileLabel}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          {rails.map((rail, rIdx) => {
            const highlighted = current.rails.includes(rIdx);
            const isCiso = current.id === 'ciso';
            return (
              <div
                key={rail.label}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 transition-colors ${
                  highlighted
                    ? isCiso
                      ? 'border-[var(--ok)] bg-[var(--ok-soft)]'
                      : 'border-[var(--brand)] bg-[var(--brand-soft)]'
                    : 'border-[var(--line)] bg-[var(--canvas)] opacity-60'
                }`}
              >
                <span className="text-sm font-semibold text-[var(--ink)]">{rail.label}</span>
                <span
                  className={`text-xs font-medium ${
                    highlighted
                      ? isCiso
                        ? 'text-[var(--ok)]'
                        : 'text-[var(--brand)]'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {rail.meta}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop Horizontal Matrix (>= 640px) */}
      <svg
        viewBox="0 0 620 264"
        className="hidden h-auto w-full sm:block"
        role="img"
        aria-label="How developers, security leaders, and business users share the SEMOSS platform"
      >
        <g fontFamily="DM Sans, -apple-system, sans-serif">
          <text x="12" y="20" fontSize="11" fontWeight="600" fill="#64748B">
            Role on SEMOSS
          </text>
          <text x="256" y="20" fontSize="11" fontWeight="600" fill="#1D7BF2">
            Shared platform layer
          </text>
        </g>

        {/* Clean light-up paths (no frantic dots) */}
        {teams.map((team, tIdx) => {
          const y1 = 68 + tIdx * 72;
          const isTeamActive = tIdx === activeIdx;
          const strokeColor =
            team.id === 'ciso' && isTeamActive
              ? '#047857'
              : isTeamActive
                ? '#1D7BF2'
                : '#E2E8F0';
          return team.rails.map((rIdx) => {
            const y2 = 56 + rIdx * 58;
            return (
              <path
                key={`${team.id}-${rIdx}`}
                d={`M188 ${y1} C222 ${y1}, 222 ${y2}, 256 ${y2}`}
                fill="none"
                stroke={strokeColor}
                strokeWidth={isTeamActive ? 2 : 1.2}
                style={{ transition: 'stroke 300ms ease, stroke-width 300ms ease' }}
              />
            );
          });
        })}

        {/* Left Team Buttons */}
        {teams.map((team, tIdx) => {
          const y = 44 + tIdx * 72;
          const isSelected = tIdx === activeIdx;
          return (
            <g
              key={team.id}
              onClick={() => {
                setActiveIdx(tIdx);
                setPaused(true);
              }}
              style={{ cursor: 'pointer' }}
              fontFamily="DM Sans, -apple-system, sans-serif"
            >
              <rect
                x="12"
                y={y}
                width="176"
                height="48"
                rx="8"
                fill={isSelected ? '#0F172A' : '#FAFBFD'}
                stroke={isSelected ? '#0F172A' : '#E2E8F0'}
                strokeWidth="1.2"
                style={{ transition: 'all 250ms ease' }}
              />
              <text
                x="26"
                y={y + 21}
                fontSize="12"
                fontWeight="600"
                fill={isSelected ? '#FFFFFF' : '#0F172A'}
              >
                {team.label}
              </text>
              <text
                x="26"
                y={y + 37}
                fontSize="10.5"
                fill={isSelected ? '#93C5FD' : '#64748B'}
              >
                {team.roleVerb}
              </text>
            </g>
          );
        })}

        {/* Right Platform Rails */}
        {rails.map((rail, rIdx) => {
          const y = 34 + rIdx * 58;
          const highlighted = current.rails.includes(rIdx);
          const isCiso = current.id === 'ciso';
          return (
            <g key={rail.label} fontFamily="DM Sans, -apple-system, sans-serif">
              <rect
                x="256"
                y={y}
                width="352"
                height="44"
                rx="8"
                fill={
                  highlighted
                    ? isCiso
                      ? '#ECFDF5'
                      : '#EFF6FF'
                    : '#FAFBFD'
                }
                stroke={
                  highlighted
                    ? isCiso
                      ? '#047857'
                      : '#1D7BF2'
                    : '#E2E8F0'
                }
                strokeWidth={highlighted ? 1.5 : 1.2}
                style={{ transition: 'all 300ms ease' }}
              />
              <text
                x="272"
                y={y + 26}
                fontSize="12.5"
                fontWeight="600"
                fill={highlighted ? '#0F172A' : '#64748B'}
              >
                {rail.label}
              </text>
              <text
                x="592"
                y={y + 26}
                textAnchor="end"
                fontSize="10.5"
                fill={highlighted ? (isCiso ? '#047857' : '#1D7BF2') : '#94A3B8'}
              >
                {rail.meta}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-3 border-t border-[var(--line)] pt-3 text-xs text-[var(--ink-secondary)]">
        <span className="font-semibold text-[var(--ink)]">{current.label}:</span> {current.summary}
      </p>
    </div>
  );
}
