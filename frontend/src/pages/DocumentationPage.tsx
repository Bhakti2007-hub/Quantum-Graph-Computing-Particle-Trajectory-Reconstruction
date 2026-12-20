import React from 'react';
import { ExternalLink, RefreshCw, Terminal, CheckCircle2, Clock } from 'lucide-react';
import { API_DOCS_URL } from '../services/apiClient';
import { TechnicalFooter } from '../components/layout/TechnicalFooter';
import type { ConnectionState, HealthResponse, SystemInfoResponse } from '../types/api';

interface DocumentationPageProps {
  apiState: ConnectionState;
  health: HealthResponse | null;
  systemInfo: SystemInfoResponse | null;
  error: string | null;
  latencyMs: number | null;
  onRefresh: () => void;
}

export const DocumentationPage: React.FC<DocumentationPageProps> = ({
  apiState,
  health,
  systemInfo,
  error,
  latencyMs,
  onRefresh,
}) => {
  return (
    <div className="flex-1 flex flex-col bg-toxic-black">
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-12 space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-toxic-border">
          <div>
            <p className="tech-label text-toxic-parrot">System Specification · Phase 1</p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-toxic-text">
              Architecture &amp; Runtime Documentation
            </h1>
            <p className="mt-2 text-sm text-toxic-muted max-w-2xl">
              Live diagnostic readouts queried directly from the FastAPI backend alongside local
              PowerShell startup commands.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onRefresh}
              className="inline-flex items-center gap-2 px-3.5 py-2 border border-toxic-border bg-toxic-deep text-xs font-mono text-toxic-text hover:border-toxic-parrot transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Re-probe API
            </button>
            <a
              href={API_DOCS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-toxic-parrot text-toxic-black text-xs font-mono font-semibold hover:bg-toxic-acid transition-colors"
            >
              Open Swagger /docs
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Live FastAPI Inspection Ledger */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <p className="tech-label text-toxic-acid">Live Backend Connection</p>
            <div className="border border-toxic-border bg-toxic-dark p-5 font-mono text-xs space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-toxic-border/70">
                <span className="text-toxic-muted">Endpoint</span>
                <span className="text-toxic-text">/api/v1/health</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-toxic-muted">Status</span>
                <span
                  className={
                    apiState === 'connected'
                      ? 'text-toxic-parrot'
                      : apiState === 'checking'
                        ? 'text-toxic-acid'
                        : 'text-toxic-error'
                  }
                >
                  {apiState.toUpperCase()}
                  {latencyMs !== null ? ` (${latencyMs} ms)` : ''}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-toxic-muted">Service</span>
                <span className="text-toxic-text">{health?.service ?? '—'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-toxic-muted">Version</span>
                <span className="text-toxic-text">{health?.version ?? '—'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-toxic-muted">Python</span>
                <span className="text-toxic-text">{systemInfo?.python_version ?? '—'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-toxic-muted">Platform</span>
                <span className="text-toxic-text">{systemInfo?.platform ?? '—'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-toxic-muted">Uptime</span>
                <span className="text-toxic-acid">
                  {health ? `${health.uptime_seconds.toFixed(1)} s` : '—'}
                </span>
              </div>
              {error && (
                <p className="pt-2 border-t border-toxic-border/70 text-toxic-error leading-relaxed">
                  {error}
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="tech-label text-toxic-acid">Detected Scientific Package Readiness</p>
            <div className="border border-toxic-border bg-toxic-dark p-5">
              {systemInfo ? (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                    {Object.entries(systemInfo.scientific_packages_installed).map(
                      ([pkg, installed]) => (
                        <div
                          key={pkg}
                          className={`px-3 py-2 border flex items-center justify-between ${
                            installed
                              ? 'border-toxic-parrot/60 bg-toxic-elevated/50 text-toxic-parrot'
                              : 'border-toxic-border/70 bg-toxic-black/50 text-toxic-muted'
                          }`}
                        >
                          <span>{pkg}</span>
                          <span className="text-[0.65rem] uppercase">
                            {installed ? 'YES' : 'P2+'}
                          </span>
                        </div>
                      ),
                    )}
                  </div>
                  <p className="mt-4 text-xs text-toxic-muted leading-relaxed">
                    {systemInfo.scientific_notice}
                  </p>
                </>
              ) : (
                <p className="font-mono text-xs text-toxic-muted">
                  Start the FastAPI backend to inspect live Python package availability.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Backend Module Status Table */}
        {systemInfo && (
          <section className="space-y-4">
            <p className="tech-label text-toxic-parrot">Backend Module Registry</p>
            <div className="border border-toxic-border divide-y divide-toxic-border/70">
              {systemInfo.modules.map((mod) => (
                <div
                  key={mod.id}
                  className="p-4 bg-toxic-dark/70 grid grid-cols-12 gap-3 items-start text-xs"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-toxic-acid">
                    P{mod.phase}
                  </span>
                  <span className="col-span-10 sm:col-span-4 font-display font-medium text-sm text-toxic-text flex items-center gap-2">
                    {mod.status === 'active' ? (
                      <CheckCircle2 className="w-4 h-4 text-toxic-parrot shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-toxic-muted shrink-0" />
                    )}
                    {mod.name}
                  </span>
                  <span className="col-span-12 sm:col-span-7 text-toxic-muted leading-relaxed">
                    {mod.description}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PowerShell Run Instructions */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-toxic-border bg-toxic-dark p-5">
            <div className="flex items-center gap-2 mb-3 text-toxic-parrot font-mono text-xs">
              <Terminal className="w-4 h-4" />
              Backend (PowerShell)
            </div>
            <pre className="p-3.5 bg-toxic-black border border-toxic-border/80 font-mono text-[0.74rem] text-toxic-text overflow-x-auto leading-relaxed">
{`cd backend
.\\.venv\\Scripts\\python.exe -m uvicorn app.main:app --reload --port 8000`}
            </pre>
          </div>
          <div className="border border-toxic-border bg-toxic-dark p-5">
            <div className="flex items-center gap-2 mb-3 text-toxic-acid font-mono text-xs">
              <Terminal className="w-4 h-4" />
              Frontend (PowerShell)
            </div>
            <pre className="p-3.5 bg-toxic-black border border-toxic-border/80 font-mono text-[0.74rem] text-toxic-text overflow-x-auto leading-relaxed">
{`cd frontend
npm run dev`}
            </pre>
          </div>
        </section>
      </div>

      <TechnicalFooter />
    </div>
  );
};
