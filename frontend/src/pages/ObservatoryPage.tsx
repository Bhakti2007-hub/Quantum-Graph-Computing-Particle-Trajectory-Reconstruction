import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Box,
  Grid,
  Info,
  Crosshair,
} from 'lucide-react';
import { DetectorScene } from '../components/detector/DetectorScene';
import {
  DETECTOR_LAYERS,
  SCHEMATIC_PREVIEW_FRAMES,
  type DetectorLayerKey,
  type SchematicHit,
} from '../components/detector/detectorData';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const ObservatoryPage: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [force2D, setForce2D] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [edgeReveal, setEdgeReveal] = useState(1);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const [selectedHit, setSelectedHit] = useState<SchematicHit | null>(null);
  const [hoveredHit, setHoveredHit] = useState<SchematicHit | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [layersOpen, setLayersOpen] = useState(true);

  const [visibleLayers, setVisibleLayers] = useState<Record<DetectorLayerKey, boolean>>({
    pixel: true,
    shortStrip: true,
    longStrip: true,
    endcaps: true,
    cage: true,
  });

  const frame = SCHEMATIC_PREVIEW_FRAMES[frameIndex];

  // Brief progressive reveal on event/frame change
  useEffect(() => {
    if (reducedMotion) {
      setEdgeReveal(1);
      return;
    }
    setEdgeReveal(0.18);
    const start = performance.now();
    let rafId = 0;
    const duration = 700;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setEdgeReveal(0.18 + eased * 0.82);
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [frameIndex, reducedMotion]);

  const selectedTrack = useMemo(
    () => frame.tracks.find((t) => t.id === selectedTrackId) ?? null,
    [frame.tracks, selectedTrackId],
  );

  const activeHit = hoveredHit ?? selectedHit;

  const toggleLayer = (key: DetectorLayerKey) => {
    setVisibleLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectFrame = (idx: number) => {
    setFrameIndex(idx);
    setSelectedTrackId(null);
    setSelectedHit(null);
    setHoveredHit(null);
  };

  return (
    <div className="flex-1 flex flex-col bg-toxic-black min-h-[calc(100vh-3.5rem)]">
      {/* Main observatory stage: 65–70% viewport area + compact side inspector */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[600px] lg:h-[calc(100vh-8.5rem)]">
        {/* Interactive Detector Viewport */}
        <section className="relative lg:col-span-9 min-h-[460px] lg:min-h-0 bg-toxic-black overflow-hidden border-b lg:border-b-0 lg:border-r border-toxic-border">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-instrument-grid bg-grid-sm opacity-20 pointer-events-none"
          />

          <DetectorScene
            tracks={frame.tracks}
            visibleLayers={visibleLayers}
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
            force2D={force2D}
            resetKey={resetKey}
            cameraPosition={[6.2, 3.9, 6.4]}
          />

          {/* Top-left floating instrument label */}
          <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2 pointer-events-none">
            <div className="instrument-panel px-3 py-1.5 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-toxic-acid" />
              <span className="font-mono text-[0.72rem] text-toxic-text font-medium">
                {frame.label}: {frame.subtitle}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 border border-toxic-violet/70 bg-toxic-deep/85 font-mono text-[0.65rem] text-toxic-muted uppercase tracking-[0.1em]">
              <Info className="w-3 h-3 text-toxic-acid" />
              Geometry Preview · Not TrackML
            </div>
          </div>

          {/* Top-right floating viewport controls */}
          <div className="absolute top-4 right-4 z-10 flex flex-wrap justify-end gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              title={isPlaying ? 'Pause detector animation' : 'Resume detector animation'}
              className="instrument-panel px-2.5 py-1.5 inline-flex items-center gap-1.5 text-xs font-mono text-toxic-text hover:border-toxic-parrot transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-toxic-acid" /> : <Play className="w-3.5 h-3.5 text-toxic-parrot" />}
              <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => setForce2D((prev) => !prev)}
              title="Toggle 2D transverse projection / 3D detector"
              className={`instrument-panel px-2.5 py-1.5 inline-flex items-center gap-1.5 text-xs font-mono transition-colors ${
                force2D
                  ? 'border-toxic-acid text-toxic-acid bg-toxic-elevated'
                  : 'text-toxic-text hover:border-toxic-parrot'
              }`}
            >
              {force2D ? <Box className="w-3.5 h-3.5" /> : <Grid className="w-3.5 h-3.5" />}
              <span>{force2D ? '3D View' : '2D r–φ'}</span>
            </button>
            <button
              type="button"
              onClick={() => setResetKey((k) => k + 1)}
              title="Reset camera angle"
              className="instrument-panel px-2.5 py-1.5 inline-flex items-center gap-1.5 text-xs font-mono text-toxic-text hover:border-toxic-parrot transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

          {/* Bottom-left floating layer controls */}
          <div className="absolute bottom-4 left-4 z-10 w-60 max-w-[calc(100%-2rem)]">
            <div className="instrument-panel">
              <button
                type="button"
                onClick={() => setLayersOpen((o) => !o)}
                className="w-full px-3 py-2 flex items-center justify-between text-xs font-mono text-toxic-text hover:text-toxic-acid transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-toxic-parrot" />
                  Detector Layers
                </span>
                {layersOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
              </button>
              <AnimatePresence initial={false}>
                {layersOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden border-t border-toxic-border/70"
                  >
                    <div className="p-2 space-y-1">
                      {DETECTOR_LAYERS.map((layer) => {
                        const active = visibleLayers[layer.key];
                        return (
                          <button
                            key={layer.key}
                            type="button"
                            onClick={() => toggleLayer(layer.key)}
                            className={`w-full px-2 py-1.5 flex items-center justify-between text-[0.72rem] font-mono transition-colors ${
                              active
                                ? 'bg-toxic-elevated/80 text-toxic-text'
                                : 'text-toxic-muted/50 hover:text-toxic-muted'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className="w-2 h-2 rounded-full border border-toxic-black"
                                style={{
                                  backgroundColor: active ? layer.color : 'transparent',
                                  borderColor: layer.color,
                                }}
                              />
                              {layer.label}
                            </span>
                            <span className="text-[0.62rem] uppercase">
                              {active ? 'ON' : 'OFF'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom-right floating track growth scrubber */}
          <div className="hidden sm:flex absolute bottom-4 right-4 z-10 instrument-panel px-3.5 py-2 items-center gap-3">
            <label
              htmlFor="edge-reveal-range"
              className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-toxic-muted whitespace-nowrap"
            >
              Path Build
            </label>
            <input
              id="edge-reveal-range"
              type="range"
              min={0.1}
              max={1}
              step={0.02}
              value={edgeReveal}
              onChange={(e) => setEdgeReveal(Number(e.target.value))}
              className="w-28 accent-toxic-parrot cursor-pointer"
            />
            <span className="font-mono text-[0.7rem] text-toxic-acid w-9 text-right">
              {Math.round(edgeReveal * 100)}%
            </span>
          </div>
        </section>

        {/* Right compact particle & hit inspector */}
        <aside className="lg:col-span-3 bg-toxic-dark flex flex-col overflow-y-auto">
          <div className="p-4 border-b border-toxic-border">
            <p className="tech-label text-toxic-parrot">Inspector</p>
            <h1 className="mt-1 font-display text-lg font-semibold text-toxic-text">
              Particle Observatory
            </h1>
            <p className="mt-1 text-xs text-toxic-muted leading-relaxed">
              Interactive cylindrical detector geometry. Select any helix trajectory or silicon hit
              marker to inspect schematic coordinates.
            </p>
          </div>

          {/* Active Hit Readout */}
          <div className="p-4 border-b border-toxic-border">
            <div className="flex items-center justify-between mb-2">
              <span className="tech-label text-toxic-muted">Selected Node</span>
              <Crosshair className="w-3.5 h-3.5 text-toxic-acid" />
            </div>
            {activeHit ? (
              <div className="corner-ticks border border-toxic-border bg-toxic-black/70 p-3 font-mono text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-toxic-muted">ID</span>
                  <span className="text-toxic-acid font-medium">{activeHit.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-toxic-muted">Layer</span>
                  <span className="text-toxic-text">{activeHit.layerKey} (L{activeHit.layerIndex})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-toxic-muted">x, y, z</span>
                  <span className="text-toxic-text">
                    {activeHit.x.toFixed(2)}, {activeHit.y.toFixed(2)}, {activeHit.z.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-toxic-muted">r, φ</span>
                  <span className="text-toxic-parrot">
                    {activeHit.r.toFixed(2)}, {activeHit.phi.toFixed(3)} rad
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs font-mono text-toxic-muted/75 border border-dashed border-toxic-border p-3">
                Hover or click a detector hit node in the viewport.
              </p>
            )}
          </div>

          {/* Selected Track Readout */}
          <div className="p-4 border-b border-toxic-border">
            <div className="flex items-center justify-between mb-2">
              <span className="tech-label text-toxic-muted">Helix Trajectory</span>
              {selectedTrackId && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTrackId(null);
                    setSelectedHit(null);
                  }}
                  className="font-mono text-[0.65rem] text-toxic-acid hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
            {selectedTrack ? (
              <div className="border border-toxic-border bg-toxic-elevated/60 p-3 font-mono text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-toxic-muted">Track ID</span>
                  <span className="text-toxic-parrot">{selectedTrack.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-toxic-muted">Curvature</span>
                  <span className="text-toxic-text">{selectedTrack.curvatureLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-toxic-muted">Azimuth φ₀</span>
                  <span className="text-toxic-text">{selectedTrack.azimuthRad} rad</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-toxic-muted">Pitch dz/dr</span>
                  <span className="text-toxic-text">{selectedTrack.pitchZ}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-toxic-muted">Layer Hits</span>
                  <span className="text-toxic-acid">{selectedTrack.hits.length}</span>
                </div>
              </div>
            ) : (
              <div className="max-h-40 overflow-y-auto divide-y divide-toxic-border/50 border border-toxic-border/70">
                {frame.tracks.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrackId(track.id)}
                    className="w-full px-3 py-1.5 flex items-center justify-between text-xs font-mono hover:bg-toxic-elevated/60 transition-colors text-left"
                  >
                    <span className="flex items-center gap-2 text-toxic-text">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: track.color }}
                      />
                      {track.id}
                    </span>
                    <span className="text-toxic-muted text-[0.68rem]">
                      q={track.charge > 0 ? '+1' : '-1'}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Geometry Summary (strictly schematic counts) */}
          <div className="p-4 text-xs font-mono space-y-2 mt-auto">
            <div className="flex justify-between text-toxic-muted">
              <span>Preview Helices</span>
              <span className="text-toxic-text">{frame.tracks.length}</span>
            </div>
            <div className="flex justify-between text-toxic-muted">
              <span>Schematic Hit Markers</span>
              <span className="text-toxic-text">{frame.allHits.length}</span>
            </div>
            <div className="flex justify-between text-toxic-muted">
              <span>Data Source</span>
              <span className="text-toxic-acid">Phase 1 Geometry</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Horizontal Schematic Timeline + Expandable Analysis Drawer */}
      <div className="border-t border-toxic-border bg-toxic-deep/90">
        <div className="max-w-[1680px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            <span className="tech-label text-toxic-muted mr-1 shrink-0">Preview Set</span>
            {SCHEMATIC_PREVIEW_FRAMES.map((item, idx) => {
              const active = idx === frameIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectFrame(idx)}
                  className={`px-3 py-1.5 font-mono text-xs border transition-colors whitespace-nowrap ${
                    active
                      ? 'border-toxic-acid bg-toxic-elevated text-toxic-acid'
                      : 'border-toxic-border bg-toxic-black/50 text-toxic-muted hover:text-toxic-text hover:border-toxic-violet'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen((d) => !d)}
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-toxic-border bg-toxic-black/60 font-mono text-xs text-toxic-text hover:border-toxic-parrot transition-colors"
          >
            <span>Geometry Notes</span>
            {drawerOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>

        <AnimatePresence>
          {drawerOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-toxic-border bg-toxic-black"
            >
              <div className="max-w-[1680px] mx-auto px-4 lg:px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                <div>
                  <p className="tech-label text-toxic-parrot mb-1.5">What Is Rendered Now</p>
                  <p className="text-toxic-muted leading-relaxed">
                    Deterministic helical curves generated purely on the client using a seeded
                    PRNG to verify detector barrel layering, instanced rendering, hit selection,
                    and 2D SVG fallback before TrackML ingestion is wired in Phase 2.
                  </p>
                </div>
                <div>
                  <p className="tech-label text-toxic-acid mb-1.5">Concentric Layer Spec</p>
                  <ul className="space-y-1 font-mono text-toxic-muted">
                    <li>Pixel Barrel: r = 1.15 u (20×3 modules)</li>
                    <li>Short Strip: r = 2.15 u (28×3 modules)</li>
                    <li>Long Strip: r = 3.25 u (36×3 modules)</li>
                  </ul>
                </div>
                <div>
                  <p className="tech-label text-toxic-muted mb-1.5">Upcoming Phases</p>
                  <p className="text-toxic-muted leading-relaxed">
                    Phase 2 replaces schematic previews with validated TrackML-compatible CSV/JSON
                    events. Phase 3 overlays real NetworkX candidate edges and graph topology
                    metrics inside this exact observatory stage.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
