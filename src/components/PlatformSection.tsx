import { AppWindow, Database, MessageSquare, RefreshCw } from 'lucide-react';
import { PlatformMatrix } from './PlatformMatrix';

const capabilities = [
  {
    icon: MessageSquare,
    title: 'Governed AI Playground & Assistants',
    description:
      'Replace unmanaged consumer AI tools with shared workspaces grounded in company knowledge, complete with role-based permissions and model routing.',
  },
  {
    icon: RefreshCw,
    title: 'Automated Workflows & Team Routines',
    description:
      'Schedule recurring executive briefs, trigger from Microsoft 365 and enterprise events, and enforce human-in-the-loop approvals before actions execute.',
  },
  {
    icon: Database,
    title: 'Live Enterprise Data & Knowledge Access',
    description:
      'Federate warehouses, SharePoint, Teams, and cloud storage live without duplicating sensitive corporate data into external vector silos.',
  },
  {
    icon: AppWindow,
    title: 'Custom Business Apps & Reusable Skills',
    description:
      'Package internal workflows into shareable applications and reusable agent skills that any department can adopt safely.',
  },
];

export function PlatformSection() {
  return (
    <section id="platform" className="border-t border-[var(--line)] bg-[var(--canvas)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <h2 className="font-semibold text-[var(--ink)]">
              One platform, from models to business apps
            </h2>
            <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
              Developers connect data and build apps, security teams govern everything in one place,
              and business users scale shared workflows—without duplicating sensitive data or
              stitching together disconnected tools.
            </p>
          </div>
          <div className="lg:col-span-7">
            <PlatformMatrix />
          </div>
        </div>

        {/* Clean Ruled 2x2 Architectural Grid */}
        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] md:grid-cols-2">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className={`p-8 ${idx < 2 ? 'border-b border-[var(--line)]' : ''} ${
                  idx === 2 ? 'border-b border-[var(--line)] md:border-b-0' : ''
                } ${idx % 2 === 0 ? 'md:border-r md:border-[var(--line)]' : ''}`}
              >
                <Icon className="mb-3 h-5 w-5 text-[var(--ink-secondary)]" strokeWidth={1.5} />
                <h3 className="text-lg font-semibold text-[var(--ink)]">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
