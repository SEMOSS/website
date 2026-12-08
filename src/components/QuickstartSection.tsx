import { useState } from 'react';
import { Check, Copy, Terminal, Server, Cloud, Layers } from 'lucide-react';

interface DeployOption {
  id: string;
  label: string;
  icon: typeof Terminal;
  topology: string;
  ports: string;
  description: string;
  command: string;
}

const deployOptions: DeployOption[] = [
  {
    id: 'single',
    label: 'Single node (Docker)',
    icon: Terminal,
    topology: '1 SEMOSS node + PostgreSQL',
    ports: 'http://localhost:9090/#/',
    description:
      'Fastest way to try SEMOSS locally. Uses published container images with Python enabled and persistent Docker volumes.',
    command: `git clone https://github.com/SEMOSS/Semoss.git
cd Semoss/docker-compose-examples

docker network inspect semoss-net >/dev/null 2>&1 || docker network create semoss-net
docker compose -f semoss-with-postgres.yml up -d
docker compose -f semoss-with-postgres.yml logs -f semoss`,
  },
  {
    id: 'minio',
    label: 'Shared storage (+ MinIO)',
    icon: Layers,
    topology: '1 SEMOSS node + PostgreSQL + MinIO',
    ports: 'http://localhost:9090/#/',
    description:
      'Adds S3-compatible MinIO object storage for centralized engine, project, and workspace asset persistence.',
    command: `cd Semoss/docker-compose-examples

docker network inspect semoss-net >/dev/null 2>&1 || docker network create semoss-net
docker compose -f semoss-with-postgres-minio.yml up -d`,
  },
  {
    id: 'cluster',
    label: 'HA cluster (+ Redis)',
    icon: Server,
    topology: '2 SEMOSS nodes + PostgreSQL + MinIO + Redis',
    ports: 'Ports 9090 and 9091',
    description:
      'Multi-node local cluster demonstrating horizontal scaling with shared asset storage and Redis or ZooKeeper synchronization.',
    command: `cd Semoss/docker-compose-examples

docker network inspect semoss-net >/dev/null 2>&1 || docker network create semoss-net
docker compose -f semoss-with-postgres-minio-redis.yml up -d
docker compose -f semoss-with-postgres-minio-redis.yml logs -f semoss1 semoss2`,
  },
  {
    id: 'k8s',
    label: 'Kubernetes production',
    icon: Cloud,
    topology: 'Multi-node K8s + Cloud DB + S3/Blob + Ingress',
    ports: 'Custom domain / TLS',
    description:
      'Production-grade Kubernetes manifests, SSO configuration, Vault/secret management, and GPU remote model servers.',
    command: `git clone https://github.com/SEMOSS/SEMOSS-deployment.git
cd SEMOSS-deployment

# Follow the environment guide for your cluster (EKS / AKS / GKE / On-Prem)
ls -la`,
  },
];

export function QuickstartSection() {
  const [selectedId, setSelectedId] = useState<string>('single');
  const [copied, setCopied] = useState(false);

  const active = deployOptions.find((o) => o.id === selectedId) ?? deployOptions[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="quickstart"
      className="border-b border-[var(--border)] bg-[var(--bg-elevated)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-medium text-[var(--ink)] sm:text-4xl">
            From laptop to Kubernetes cluster, fully self-hosted
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
            Keep sensitive enterprise data and models inside your own VPC, air-gapped enclave, or
            local workstation.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="tablist">
          {deployOptions.map((opt) => {
            const Icon = opt.icon;
            const isSelected = opt.id === active.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedId(opt.id);
                  setCopied(false);
                }}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'border-[var(--border-strong)] bg-[var(--surface-hover)] text-[var(--ink)]'
                    : 'border-[var(--border)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'}`}
                  strokeWidth={1.5}
                />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        <div className="surface-panel mt-6 overflow-hidden rounded-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg)] px-5 py-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
              <span className="font-medium text-[var(--ink)]">{active.topology}</span>
              <span className="font-mono text-[var(--ink-muted)]">{active.ports}</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[var(--success)]" strokeWidth={1.5} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                  <span>Copy commands</span>
                </>
              )}
            </button>
          </div>

          <div className="p-6">
            <p className="mb-4 max-w-3xl text-sm text-[var(--ink-secondary)]">
              {active.description}
            </p>
            <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
              <code>{active.command}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
