import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TechnicalFooter } from '../components/layout/TechnicalFooter';

export type BlueprintVariant = 'events' | 'graph' | 'quantum' | 'experiments' | 'results';

interface BlueprintConfig {
  phase: number;
  eyebrow: string;
  title: string;
  summary: string;
  specs: { label: string; value: string }[];
  deliverables: string[];
  accentNote: string;
}

const BLUEPRINTS: Record<BlueprintVariant, BlueprintConfig> = {
  events: {
    phase: 2,
    eyebrow: 'Event Explorer · Scheduled Phase 2',
    title: 'TrackML Dataset Ingestion & Hit Validation',
    summary:
      'Dedicated browser for validated TrackML-compatible CSV/JSON events, coordinate normalization, integrity diagnostics, and strict isolation between input features and truth particle labels.',
    specs: [
      { label: 'Formats', value: 'TrackML CSV · Structured JSON · Built-in Mini Set' },
      { label: 'Leakage Guard', value: 'Truth IDs separated from feature vectors' },
      { label: 'Validation', value: 'Schema, dtype, NaN, duplicate & range checks' },
    ],
    deliverables: [
      'REST upload, listing, and event inspection endpoints',
      'Detector volume/layer hit filtering table',
      'Explicit integrity reports (no silent row dropping)',
    ],
    accentNote: 'No placeholder events or fake hit rows are displayed during Phase 1.',
  },
  graph: {
    phase: 3,
    eyebrow: 'Graph Reconstruction · Scheduled Phase 3',
    title: 'Configurable Hit-to-Graph Construction Pipeline',
    summary:
      'Converts detector spacepoints into a directed, layer-ordered geometric graph using NumPy, SciPy, and NetworkX—exposing real density, degree distributions, connected components, and build timing.',
    specs: [
      { label: 'Nodes', value: 'Detector hits (x, y, z, layer_id, volume_id)' },
      { label: 'Edges', value: 'Proximity + layer-order + angular compatibility' },
      { label: 'Engine', value: 'NumPy · SciPy · NetworkX' },
    ],
    deliverables: [
      'Interactive edge-cut parameter controls linked to Observatory',
      'Graph topology summary computed live per selected event',
      'Candidate-edge recall and purity diagnostics on labelled sets',
    ],
    accentNote: 'Graph metrics will be computed strictly from ingested event data in Phase 3.',
  },
  quantum: {
    phase: 5,
    eyebrow: 'Quantum Laboratory · Scheduled Phase 5',
    title: 'Hybrid Quantum-Classical Edge Classifier',
    summary:
      'An honest, small-scale PennyLane variational circuit experiment operating on a documented compact feature subset—exploring angle encoding, entangling layers, expectation measurements, and simulator bottlenecks.',
    specs: [
      { label: 'Framework', value: 'PennyLane (differentiable QNode)' },
      { label: 'Scale', value: 'Configurable small qubit count (simulator-bound)' },
      { label: 'Output', value: '⟨Z⟩ expectation values → classical linear head' },
    ],
    deliverables: [
      'Animated gate-by-gate circuit diagram synced to real execution',
      'Feature encoding & depth configuration controls',
      'Documented runtime & barren-plateau limitations',
    ],
    accentNote:
      'Below is a purely conceptual architectural diagram of a 4-qubit variational circuit—not live execution output.',
  },
  experiments: {
    phase: 6,
    eyebrow: 'Experiment Studio · Scheduled Phase 6',
    title: 'Reproducible Experiment Execution & SQLite Registry',
    summary:
      'Configures and executes classical baseline and hybrid quantum runs asynchronously so heavy computations never block the interface, recording full metadata and random seeds in SQLite.',
    specs: [
      { label: 'Storage', value: 'SQLAlchemy + SQLite (PostgreSQL-ready)' },
      { label: 'Execution', value: 'Background jobs with status polling' },
      { label: 'Export', value: 'JSON / CSV reproducibility bundles' },
    ],
    deliverables: [
      'Model, dataset split, and hyperparameter form',
      'Persistent experiment history ledger',
      'Fixed random-seed provenance on every run',
    ],
    accentNote: 'No fabricated experiment history is seeded in Phase 1.',
  },
  results: {
    phase: 7,
    eyebrow: 'Results & Comparison · Scheduled Phase 7',
    title: 'Classical vs. Hybrid Quantum Evaluation Matrix',
    summary:
      'Side-by-side scientific evaluation of completed runs under identical data splits—reporting Precision, Recall, F1, ROC-AUC, reconstruction efficiency, fake-track rate, and execution duration.',
    specs: [
      { label: 'Baseline', value: 'scikit-learn graph edge classifier (Phase 4)' },
      { label: 'Quantum', value: 'PennyLane hybrid model (Phase 5)' },
      { label: 'Stance', value: 'Evidence-only comparison; no hype claims' },
    ],
    deliverables: [
      'Progressive Recharts training & ROC curves from real runs',
      'Wall-clock runtime & scaling breakdown',
      'Automated limitations annotation per experiment pair',
    ],
    accentNote: 'Charts remain intentionally empty until real Phase 4–5 runs complete.',
  },
};

/** Conceptual SVG schematic strictly for the Phase 5 Quantum Lab blueprint. */
const ConceptualCircuitDiagram: React.FC = () => {
  const wires = ['q₀  x₁', 'q₁  x₂', 'q₂  x₃', 'q₃  x₄'];
  const ys = [46, 98, 150, 202];
  return (
    <div className="border border-toxic-border bg-toxic-dark p-4 overflow-x-auto">
      <div className="flex items-center justify-between mb-3 font-mono text-[0.68rem] text-toxic-muted">
        <span className="uppercase tracking-[0.12em] text-toxic-acid">
          Conceptual 4-Qubit QGNN Ansatz Schematic
        </span>
        <span>Illustrative Only · Executed in Phase 5</span>
      </div>
      <svg viewBox="0 0 760 248" className="w-full min-w-[600px] h-auto">
        {ys.map((y, idx) => (
          <g key={wires[idx]}>
            <line x1="88" y1={y} x2="670" y2={y} stroke="#4A3853" strokeWidth="1.5" />
            <text x="16" y={y + 4} fill="#B9A9BF" fontSize="12" fontFamily="IBM Plex Mono">
              {wires[idx]}
            </text>
            {/* Encoding RY gate */}
            <rect x="115" y={y - 16} width="54" height="32" fill="#382044" stroke="#8ED13E" strokeWidth="1.4" />
            <text x="142" y={y + 4} textAnchor="middle" fill="#8ED13E" fontSize="11" fontFamily="IBM Plex Mono">
              RY(x)
            </text>
            {/* Variational RX/RZ */}
            <rect x="210" y={y - 16} width="58" height="32" fill="#30213A" stroke="#E2EF52" strokeWidth="1.4" />
            <text x="239" y={y + 4} textAnchor="middle" fill="#E2EF52" fontSize="11" fontFamily="IBM Plex Mono">
              U(θ₁)
            </text>
            {/* Second variational layer */}
            <rect x="445" y={y - 16} width="58" height="32" fill="#30213A" stroke="#70418A" strokeWidth="1.4" />
            <text x="474" y={y + 4} textAnchor="middle" fill="#F2EDF5" fontSize="11" fontFamily="IBM Plex Mono">
              U(θ₂)
            </text>
            {/* Measurement */}
            <rect x="612" y={y - 16} width="52" height="32" fill="#17101D" stroke="#8ED13E" strokeWidth="1.4" />
            <text x="638" y={y + 4} textAnchor="middle" fill="#8ED13E" fontSize="11" fontFamily="IBM Plex Mono">
              ⟨Z⟩
            </text>
          </g>
        ))}

        {/* Entangling CNOT ring */}
        {[
          [320, ys[0], ys[1]],
          [355, ys[1], ys[2]],
          [390, ys[2], ys[3]],
          [550, ys[0], ys[2]],
        ].map(([x, y1, y2], i) => (
          <g key={i}>
            <line x1={x} y1={y1} x2={x} y2={y2} stroke="#E2EF52" strokeWidth="1.6" />
            <circle cx={x} cy={y1} r="4.5" fill="#E2EF52" />
            <circle cx={x} cy={y2} r="9" fill="#17101D" stroke="#E2EF52" strokeWidth="1.6" />
            <line x1={x - 6} y1={y2} x2={x + 6} y2={y2} stroke="#E2EF52" strokeWidth="1.4" />
            <line x1={x} y1={y2 - 6} x2={x} y2={y2 + 6} stroke="#E2EF52" strokeWidth="1.4" />
          </g>
        ))}

        {/* Classical output arrow */}
        <text x="688" y="120" fill="#B9A9BF" fontSize="10" fontFamily="IBM Plex Mono">
          σ(w·z+b)
        </text>
        <text x="688" y="138" fill="#E2EF52" fontSize="10" fontFamily="IBM Plex Mono">
          p(edge)
        </text>
      </svg>
    </div>
  );
};

interface ModuleBlueprintPageProps {
  variant: BlueprintVariant;
}

export const ModuleBlueprintPage: React.FC<ModuleBlueprintPageProps> = ({ variant }) => {
  const cfg = BLUEPRINTS[variant];

  return (
    <div className="flex-1 flex flex-col bg-toxic-black">
      <div className="flex-1 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-10">
        {/* Distinct header layout per variant */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-toxic-border">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 border border-toxic-violet bg-toxic-deep/70 tech-label text-toxic-acid">
              {cfg.eyebrow}
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-toxic-text leading-tight">
              {cfg.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-toxic-muted leading-relaxed max-w-2xl">
              {cfg.summary}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="font-mono text-xs text-toxic-muted border border-toxic-border bg-toxic-dark px-4 py-3">
              <span className="text-toxic-parrot">TARGET BUILD</span>
              <p className="mt-1 text-lg font-display font-semibold text-toxic-text">
                Phase 0{cfg.phase} / 09
              </p>
            </div>
          </div>
        </header>

        {/* Variant-specific conceptual visual on Quantum Lab */}
        {variant === 'quantum' && <ConceptualCircuitDiagram />}

        {/* Variant-specific horizontal pipeline flow on Graph */}
        {variant === 'graph' && (
          <div className="border border-toxic-border bg-toxic-dark p-5 overflow-x-auto">
            <p className="tech-label text-toxic-parrot mb-4">Planned Graph Construction Flow</p>
            <div className="flex items-center gap-3 min-w-[640px] font-mono text-xs">
              {[
                { step: '01', name: 'Validated Hits', sub: 'r, φ, z, layer' },
                { step: '02', name: 'Layer Pairing', sub: 'Δlayer = 1..2' },
                { step: '03', name: 'Kinematic Cuts', sub: 'Δφ, z₀, slope' },
                { step: '04', name: 'NetworkX Graph', sub: 'G = (V, E)' },
                { step: '05', name: 'Observatory Overlay', sub: '3D inspection' },
              ].map((node, i, arr) => (
                <React.Fragment key={node.step}>
                  <div className="flex-1 border border-toxic-border bg-toxic-elevated/60 p-3.5">
                    <span className="text-toxic-acid text-[0.65rem]">{node.step}</span>
                    <p className="mt-1 text-toxic-text font-medium">{node.name}</p>
                    <p className="mt-0.5 text-toxic-muted text-[0.68rem]">{node.sub}</p>
                  </div>
                  {i < arr.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-toxic-parrot shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Specification Ledger */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 divide-y divide-toxic-border/70 border-y border-toxic-border">
            {cfg.specs.map((spec) => (
              <div key={spec.label} className="py-4 grid grid-cols-12 gap-4 items-baseline">
                <span className="col-span-4 tech-label text-toxic-muted">{spec.label}</span>
                <span className="col-span-8 font-mono text-xs sm:text-sm text-toxic-text">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          <div className="md:col-span-5 border border-toxic-border bg-toxic-dark p-5 space-y-3">
            <p className="tech-label text-toxic-parrot">Phase {cfg.phase} Deliverables</p>
            <ul className="space-y-2 text-sm text-toxic-text">
              {cfg.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-toxic-acid mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="pt-3 border-t border-toxic-border/70 font-mono text-[0.7rem] text-toxic-muted leading-relaxed">
              {cfg.accentNote}
            </p>
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/observatory"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-toxic-parrot text-toxic-black font-display font-semibold text-sm hover:bg-toxic-acid transition-colors"
          >
            Return to Observatory
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/docs"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-toxic-border bg-toxic-deep/70 text-toxic-text font-display text-sm hover:border-toxic-acid transition-colors"
          >
            Inspect Live API Status
          </Link>
        </div>
      </div>

      <TechnicalFooter />
    </div>
  );
};
