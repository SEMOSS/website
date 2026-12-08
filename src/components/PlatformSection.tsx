import { AppWindow, Database, MessageSquare, RefreshCw } from 'lucide-react';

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
      'Schedule recurring executive briefs, trigger from Microsoft 365 and GitHub events, and enforce human-in-the-loop approvals before actions execute.',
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
    <section id="platform" className="border-t border-[var(--line)] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <h2 className="font-semibold text-[var(--ink)]">
              One platform, four core capabilities
            </h2>
            <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
              Connect security teams, business users, and developers on a single open-source
              foundation—without duplicating sensitive data or stitching together five separate
              vendors.
            </p>
          </div>
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <img
              src="./images/platform-connected.jpg"
              alt="Three interconnected architectural nodes representing CISOs, business users, and developers"
              className="w-full max-w-md rounded-xl mix-blend-multiply"
              loading="lazy"
            />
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
