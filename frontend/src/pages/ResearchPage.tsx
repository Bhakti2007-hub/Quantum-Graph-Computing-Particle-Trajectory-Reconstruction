import React from 'react';
import { ExternalLink, AlertTriangle } from 'lucide-react';
import { TechnicalFooter } from '../components/layout/TechnicalFooter';

const ROADMAP_PHASES = [
  { phase: '01', name: 'Foundation & Design System', state: 'Active', detail: 'FastAPI shell, Royal Toxic instrument UI, 3D detector geometry preview.' },
  { phase: '02', name: 'Dataset Ingestion & Validation', state: 'Planned', detail: 'TrackML-compatible CSV/JSON loader, schema checks, truth-label isolation.' },
  { phase: '03', name: 'Graph Construction', state: 'Planned', detail: 'Layer-ordered spatial proximity edges, geometric filtering, topology stats.' },
  { phase: '04', name: 'Classical Baseline', state: 'Planned', detail: 'scikit-learn edge classification with Precision, Recall, F1, ROC-AUC, efficiency.' },
  { phase: '05', name: 'Hybrid Quantum Engine', state: 'Planned', detail: 'Small-scale PennyLane parameterized circuit with configurable qubits and depth.' },
  { phase: '06', name: 'Experiment Registry', state: 'Planned', detail: 'SQLite run history, reproducible seeds, parameter logging, export.' },
  { phase: '07', name: 'Comparisons & Plots', state: 'Planned', detail: 'Side-by-side classical vs. hybrid evaluation on equivalent splits.' },
  { phase: '08', name: 'Tests & Performance', state: 'Planned', detail: 'Automated backend/frontend tests and runtime profiling.' },
  { phase: '09', name: 'Documentation & Polish', state: 'Planned', detail: 'Reproducibility package, architecture docs, honest limitations.' },
];

export const ResearchPage: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col bg-toxic-black">
      <article className="flex-1 max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        {/* Editorial header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-toxic-border">
          <div className="lg:col-span-8">
            <p className="tech-label text-toxic-parrot">Research Notes · Background &amp; Methodology</p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-toxic-text leading-tight">
              Graph-Based Particle Tracking &amp; Quantum Exploration
            </h1>
            <p className="mt-4 text-base text-toxic-muted leading-relaxed max-w-2xl">
              An independent educational and experimental implementation inspired by research
              published by CERN&apos;s Quantum Technology Initiative. This platform investigates
              how charged-particle trajectory reconstruction maps naturally onto edge classification
              over geometric graphs.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end gap-3 font-mono text-xs">
            <a
              href="https://quantum.web.cern.ch/quantum-graph-neural-networks/"
              target="_blank"
              rel="noreferrer"
              className="border border-toxic-border bg-toxic-deep/70 p-4 hover:border-toxic-parrot transition-colors flex items-start justify-between gap-3"
            >
              <div>
                <p className="text-toxic-acid uppercase tracking-[0.12em] text-[0.65rem]">
                  Primary Reference
                </p>
                <p className="mt-1 text-toxic-text">CERN Quantum Technology Initiative</p>
                <p className="mt-0.5 text-toxic-muted break-all">
                  quantum.web.cern.ch/quantum-graph-neural-networks/
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-toxic-parrot shrink-0 mt-0.5" />
            </a>
          </div>
        </header>

        {/* Scientific stance banner */}
        <div className="my-10 border-l-2 border-toxic-acid bg-toxic-dark/90 border-y border-r border-y-toxic-border border-r-toxic-border p-5 flex items-start gap-3.5">
          <AlertTriangle className="w-5 h-5 text-toxic-acid shrink-0 mt-0.5" />
          <div className="text-sm leading-relaxed text-toxic-text">
            <strong className="font-display font-semibold text-toxic-acid">
              Scientific Honesty Statement:
            </strong>{' '}
            QG-TRACK is not officially affiliated with CERN and does not claim quantum advantage.
            All quantum-classical experiments implemented in later phases run on small,
            documented feature subsets suitable for classical statevector simulation—not full
            LHC collision events.
          </div>
        </div>

        {/* Two-column editorial methodology */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-12 border-b border-toxic-border">
          <section>
            <h2 className="font-display text-xl font-semibold text-toxic-text">
              Problem Formulation
            </h2>
            <p className="mt-3 text-sm text-toxic-muted leading-relaxed">
              High-energy collisions produce thousands of 3D detector measurements (hits) across
              concentric silicon barrels and forward endcaps. Reconstructing curved particle
              trajectories requires deciding which pairs of hits originate from the same particle:
            </p>
            <ul className="mt-4 space-y-2 font-mono text-xs text-toxic-text">
              <li className="border-l border-toxic-parrot pl-3">
                <span className="text-toxic-parrot">Nodes V</span> — Detector hits (x, y, z, layer, volume)
              </li>
              <li className="border-l border-toxic-acid pl-3">
                <span className="text-toxic-acid">Edges E</span> — Layer-ordered candidate hit connections
              </li>
              <li className="border-l border-toxic-violet pl-3">
                <span className="text-toxic-muted">Labels y</span> — True same-particle link (isolated from features)
              </li>
              <li className="border-l border-toxic-border pl-3">
                <span className="text-toxic-muted">Output</span> — Reconstructed connected trajectory paths
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-toxic-text">
              Planned Evaluation Trade-offs
            </h2>
            <p className="mt-3 text-sm text-toxic-muted leading-relaxed">
              Starting in Phases 4 and 5, classical and hybrid quantum-classical models will be
              compared under identical data splits and random seeds while documenting simulator
              constraints honestly:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-toxic-muted list-disc list-inside">
              <li>Precision, Recall, F1 score, and ROC-AUC on edge classification.</li>
              <li>Reconstruction efficiency and fake-track rate where meaningful.</li>
              <li>Training stability, wall-clock simulation cost, and barren-plateau risks.</li>
              <li>Explicit qubit count and circuit depth scaling limits.</li>
            </ul>
          </section>
        </div>

        {/* Nine-phase development ledger */}
        <section className="pt-12">
          <p className="tech-label text-toxic-parrot">Strict Phase Roadmap</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-toxic-text mb-6">
            Incremental Engineering Plan
          </h2>
          <div className="divide-y divide-toxic-border/70 border-y border-toxic-border">
            {ROADMAP_PHASES.map((item) => (
              <div
                key={item.phase}
                className="py-3.5 grid grid-cols-12 gap-3 items-baseline text-sm"
              >
                <span className="col-span-2 sm:col-span-1 font-mono text-xs text-toxic-acid">
                  P{item.phase}
                </span>
                <span className="col-span-7 sm:col-span-4 font-display font-medium text-toxic-text">
                  {item.name}
                </span>
                <span className="col-span-3 sm:col-span-2 font-mono text-[0.7rem] uppercase tracking-[0.1em]">
                  <span
                    className={
                      item.state === 'Active' ? 'text-toxic-parrot' : 'text-toxic-muted/70'
                    }
                  >
                    {item.state}
                  </span>
                </span>
                <span className="col-span-12 sm:col-span-5 text-xs text-toxic-muted">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </section>
      </article>

      <TechnicalFooter />
    </div>
  );
};
