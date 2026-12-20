import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, BookOpen, Pause, Play } from 'lucide-react';
import { DetectorScene } from '../components/detector/DetectorScene';
import {
  SCHEMATIC_PREVIEW_FRAMES,
  type DetectorLayerKey,
  type SchematicHit,
} from '../components/detector/detectorData';
import { TechnicalFooter } from '../components/layout/TechnicalFooter';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ConnectionState, HealthResponse } from '../types/api';

interface LandingPageProps {
  apiState: ConnectionState;
  health: HealthResponse | null;
  latencyMs: number | null;
}

const DEFAULT_LAYERS: Record<DetectorLayerKey, boolean> = {
  pixel: true,
  shortStrip: true,
  longStrip: true,
  endcaps: true,
  cage: true,
};

export const LandingPage: React.FC<LandingPageProps> = ({
  apiState,
  health,
  latencyMs,
}) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const [selectedHit, setSelectedHit] = useState<SchematicHit | null>(null);
  const [hoveredHit, setHoveredHit] = useState<SchematicHit | null>(null);
  const [edgeReveal, setEdgeReveal] = useState(reducedMotion ? 1 : 0.08);

  const previewFrame = useMemo(() => SCHEMATIC_PREVIEW_FRAMES[0], []);

  // GSAP entrance timeline for editorial elements + progressive track reveal
  useEffect(() => {
    if (reducedMotion) {
      setEdgeReveal(1);
      return;
    }

    const revealState = { value: 0.08 };
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-stagger]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to(revealState, {
        value: 1,
        duration: 2.1,
        ease: 'power2.out',
        onUpdate: () => setEdgeReveal(revealState.value),
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const activeHit = hoveredHit ?? selectedHit;

  return (
    <div ref={heroRef} className="flex-1 flex flex-col">
      {/* Full-screen asymmetric observatory entrance */}
      <section className="relative min-h-[calc(100vh-3.5rem)] w-full overflow-hidden flex flex-col lg:flex-row bg-toxic-black">
        {/* Subtle technical grid substrate */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-instrument-grid bg-grid-md opacity-30 pointer-events-none"
        />

        {/* Right / Background interactive 3D detector viewport */}
        <div className="absolute inset-0 lg:left-[34%] lg:right-0 lg:inset-y-0 z-0">
          <DetectorScene
            tracks={previewFrame.tracks}
            visibleLayers={DEFAULT_LAYERS}
            isPlaying={isPlaying}
            reducedMotion={reducedMotion}
            selectedTrackId={selectedTrackId}
            selectedHitId={selectedHit?.id ?? null}
            hoveredHitId={hoveredHit?.id ?? null}
            onSelectTrack={(id) => {
              setSelectedTrackId(id);
              if (!id) setSelectedHit(null);
            }}
            onSelectHit={(hit) => {
              setSelectedHit(hit);
              setSelectedTrackId(hit.trackId);
            }}
            onHoverHit={setHoveredHit}
            edgeReveal={edgeReveal}
            cameraPosition={[5.6, 3.3, 6.2]}
          />

          {/* Directional readability veil strictly on the left edge using Toxic Black */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-gradient-to-r from-toxic-black via-toxic-black/75 to-transparent lg:via-toxic-black/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 pointer-events-none bg-gradient-to-t from-toxic-black to-transparent"
          />
        </div>

        {/* Asymmetric left typographic composition */}
        <div className="relative z-10 w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 flex flex-col justify-between pointer-events-none">
          {/* Top research identification strip */}
          <div
            data-hero-stagger
            className="flex flex-wrap items-center gap-3 pointer-events-auto"
          >
            <span className="inline-flex items-center gap-2 px-2.5 py-1 border border-toxic-border bg-toxic-dark/90 tech-label text-toxic-parrot">
              <span className="w-1.5 h-1.5 rounded-full bg-toxic-parrot" />
              CERN-Inspired Independent Research
            </span>
            <span className="tech-label text-toxic-muted">
              Phase 01 / Foundation
            </span>
          </div>

          {/* Core title block */}
          <div className="max-w-2xl my-12 lg:my-0 pointer-events-auto">
            <h1
              data-hero-stagger
              className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-bold leading-[1.04] text-toxic-text tracking-[-0.03em]"
            >
              Quantum Graph Computing{' '}
              <span className="text-toxic-muted font-medium">for</span>{' '}
              <span className="text-toxic-acid">Particle Trajectory</span>{' '}
              Reconstruction
            </h1>

            <p
              data-hero-stagger
              className="mt-5 text-[0.98rem] sm:text-[1.05rem] leading-relaxed text-toxic-muted max-w-xl"
            >
              An experimental particle observatory mapping silicon detector hits to graphs—built
              to benchmark classical edge-classification baselines against small-scale hybrid
              quantum-classical circuits.
            </p>

            {/* Primary CTAs */}
            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/observatory"
                className="group inline-flex items-center gap-2.5 px-5 py-3 bg-toxic-parrot text-toxic-black font-display font-semibold text-sm tracking-wide hover:bg-toxic-acid transition-colors shadow-parrot"
              >
                Open Observatory
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/research"
                className="inline-flex items-center gap-2.5 px-5 py-3 border border-toxic-border bg-toxic-deep/75 text-toxic-text font-display font-medium text-sm tracking-wide hover:border-toxic-acid hover:text-toxic-acid transition-colors"
              >
                <BookOpen className="w-4 h-4 text-toxic-acid" />
                Explore Research
              </Link>
            </div>

            {/* Live Phase 1 telemetry strip (strictly factual runtime state) */}
            <div
              data-hero-stagger
              className="mt-10 pt-5 border-t border-toxic-border/80 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 max-w-xl"
            >
              <div>
                <p className="tech-label text-toxic-muted/80">FastAPI Status</p>
                <p className="mt-1 font-mono text-sm font-medium flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      apiState === 'connected'
                        ? 'bg-toxic-parrot'
                        : apiState === 'checking'
                          ? 'bg-toxic-acid animate-pulse'
                          : 'bg-toxic-error'
                    }`}
                  />
                  <span className="text-toxic-text">
                    {apiState === 'connected'
                      ? `Connected${latencyMs !== null ? ` · ${latencyMs}ms` : ''}`
                      : apiState === 'checking'
                        ? 'Connecting...'
                        : 'Offline'}
                  </span>
                </p>
              </div>
              <div>
                <p className="tech-label text-toxic-muted/80">Active Phase</p>
                <p className="mt-1 font-mono text-sm text-toxic-acid">
                  {health ? `v${health.version} · P1` : 'v0.1.0 · P1'}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="tech-label text-toxic-muted/80">Viewport Source</p>
                <p className="mt-1 font-mono text-sm text-toxic-text">
                  Schematic Helix Preview
                </p>
              </div>
            </div>
          </div>

          {/* Bottom-row floating micro-controls & coordinate readout */}
          <div
            data-hero-stagger
            className="flex flex-wrap items-end justify-between gap-4 pointer-events-auto"
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-toxic-border bg-toxic-dark/90 text-xs font-mono text-toxic-text hover:border-toxic-parrot transition-colors"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-toxic-acid" />
                    Pause Geometry
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-toxic-parrot" />
                    Resume Geometry
                  </>
                )}
              </button>
              <span className="hidden sm:inline font-mono text-[0.68rem] text-toxic-muted/80 px-2">
                Drag to orbit · Scroll to zoom · Click track or hit
              </span>
            </div>

            {activeHit ? (
              <div className="instrument-panel corner-ticks px-3.5 py-2 font-mono text-[0.72rem] flex items-center gap-4">
                <span className="text-toxic-acid font-medium">{activeHit.id}</span>
                <span className="text-toxic-muted">
                  r={activeHit.r.toFixed(2)} φ={activeHit.phi.toFixed(2)} z={activeHit.z.toFixed(2)}
                </span>
              </div>
            ) : (
              <div className="font-mono text-[0.68rem] text-toxic-muted/75 border-l-2 border-toxic-violet pl-3 max-w-xs">
                Illustrative detector geometry preview only. TrackML ingestion arrives in Phase 2.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Compact editorial architecture strip (distinct non-card horizontal rhythm) */}
      <section className="border-t border-toxic-border bg-toxic-dark">
        <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <p className="tech-label text-toxic-parrot">Graph Formulation</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-toxic-text">
              From silicon hits to candidate particle paths
            </h2>
          </div>
          <div className="md:col-span-8 divide-y divide-toxic-border/70 border-t border-b border-toxic-border/70 font-mono text-xs sm:text-[0.8rem]">
            <div className="py-3.5 grid grid-cols-12 gap-3 items-baseline">
              <span className="col-span-3 sm:col-span-2 text-toxic-acid">NODES</span>
              <span className="col-span-9 sm:col-span-10 font-sans text-sm text-toxic-text">
                Detector spacepoints <code className="text-toxic-muted font-mono text-xs">(x, y, z, layer_id, volume_id)</code> kept strictly separate from truth particle labels.
              </span>
            </div>
            <div className="py-3.5 grid grid-cols-12 gap-3 items-baseline">
              <span className="col-span-3 sm:col-span-2 text-toxic-parrot">EDGES</span>
              <span className="col-span-9 sm:col-span-10 font-sans text-sm text-toxic-text">
                Layer-ordered candidate segments filtered by geometric proximity and kinematic constraints (Phase 3).
              </span>
            </div>
            <div className="py-3.5 grid grid-cols-12 gap-3 items-baseline">
              <span className="col-span-3 sm:col-span-2 text-toxic-muted">LEARNING</span>
              <span className="col-span-9 sm:col-span-10 font-sans text-sm text-toxic-text">
                Honest comparison between a classical edge-classification baseline (Phase 4) and a small-scale PennyLane hybrid circuit (Phase 5).
              </span>
            </div>
          </div>
        </div>
      </section>

      <TechnicalFooter />
    </div>
  );
};
