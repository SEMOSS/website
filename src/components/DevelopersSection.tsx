import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const dockerCommand = `git clone https://github.com/SEMOSS/Semoss.git
cd Semoss/docker-compose-examples
docker network create semoss-net
docker compose -f semoss-with-postgres.yml up -d`;

const repos = [
  { name: 'SEMOSS/Semoss', url: 'https://github.com/SEMOSS/Semoss' },
  { name: 'SEMOSS/Monolith', url: 'https://github.com/SEMOSS/Monolith' },
  { name: 'SEMOSS/semoss-ui', url: 'https://github.com/SEMOSS/semoss-ui' },
  { name: 'SEMOSS/SEMOSS-deployment', url: 'https://github.com/SEMOSS/SEMOSS-deployment' },
];

export function DevelopersSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(dockerCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="developers" className="bg-[var(--dark-bg)] py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="font-semibold text-white">Open source without compromise</h2>
            <p className="text-base leading-relaxed text-slate-300">
              Apache 2.0 licensed with zero vendor lock-in. Expose enterprise tools via REST, MCP,
              and A2A, and deploy in 60 seconds with Docker Compose or scale on Kubernetes.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[var(--dark-line)] bg-[var(--dark-surface)] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-400 hover:text-white"
                >
                  {repo.name}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[var(--dark-line)] bg-[var(--dark-surface)]">
              <div className="flex items-center justify-between border-b border-[var(--dark-line)] px-4 py-3">
                <span className="text-xs font-medium text-slate-400">
                  60-second Docker Compose quickstart
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" strokeWidth={1.5} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-100 sm:text-[13px]">
                <code>{dockerCommand}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
