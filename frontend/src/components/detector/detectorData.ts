/**
 * Deterministic schematic helical geometry generator for the Phase 1
 * interactive 3D detector preview.
 *
 * IMPORTANT SCIENTIFIC NOTICE:
 * These coordinates are illustrative geometric helices in an idealized
 * solenoidal magnetic field (used strictly for rendering the Phase 1
 * observatory shell). Real TrackML dataset ingestion, validation, and
 * graph construction arrive in Phases 2 and 3.
 */

export type DetectorLayerKey = 'pixel' | 'shortStrip' | 'longStrip' | 'endcaps' | 'cage';

export interface DetectorLayerSpec {
  key: DetectorLayerKey;
  label: string;
  radius: number;
  length: number;
  segments: number;
  color: string;
  rotationSpeed: number;
  description: string;
}

export const DETECTOR_LAYERS: DetectorLayerSpec[] = [
  {
    key: 'pixel',
    label: 'Inner Pixel Barrel',
    radius: 1.15,
    length: 2.6,
    segments: 20,
    color: '#8ED13E',
    rotationSpeed: 0.09,
    description: 'High-granularity inner tracking rings closest to the interaction vertex.',
  },
  {
    key: 'shortStrip',
    label: 'Short Strip Layer',
    radius: 2.15,
    length: 3.9,
    segments: 28,
    color: '#B9A9BF',
    rotationSpeed: -0.055,
    description: 'Intermediate radial barrel sampling track curvature.',
  },
  {
    key: 'longStrip',
    label: 'Long Strip Outer',
    radius: 3.25,
    length: 5.2,
    segments: 36,
    color: '#70418A',
    rotationSpeed: 0.032,
    description: 'Outer cylindrical envelope providing long lever-arm momentum constraints.',
  },
  {
    key: 'endcaps',
    label: 'Forward Endcaps',
    radius: 3.1,
    length: 5.8,
    segments: 24,
    color: '#4A3853',
    rotationSpeed: -0.024,
    description: 'Concentric forward/backward discs capturing high-|η| trajectories.',
  },
  {
    key: 'cage',
    label: 'Solenoid Field Cage',
    radius: 4.15,
    length: 6.4,
    segments: 16,
    color: '#4A3853',
    rotationSpeed: 0.0,
    description: 'Reference cylindrical coordinate cage.',
  },
];

export interface SchematicHit {
  id: string;
  trackId: string;
  layerKey: 'pixel' | 'shortStrip' | 'longStrip' | 'endcaps';
  layerIndex: number;
  x: number;
  y: number;
  z: number;
  r: number;
  phi: number;
}

export interface SchematicTrack {
  id: string;
  label: string;
  charge: 1 | -1;
  curvatureLabel: string;
  azimuthRad: number;
  pitchZ: number;
  color: string;
  accent: 'parrot' | 'acid' | 'violet' | 'muted';
  points: [number, number, number][];
  hits: SchematicHit[];
}

export interface SchematicPreviewFrame {
  id: string;
  label: string;
  subtitle: string;
  sourceNotice: string;
  tracks: SchematicTrack[];
  allHits: SchematicHit[];
}

/** Deterministic PRNG (Mulberry32) so geometry is 100% reproducible. */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildHelixTrack(
  frameIdx: number,
  trackIdx: number,
  rng: () => number,
): SchematicTrack {
  const charge: 1 | -1 = rng() > 0.5 ? 1 : -1;
  const azimuthRad = (trackIdx / 12) * Math.PI * 2 + (rng() - 0.5) * 0.28 + frameIdx * 0.35;
  const bend = (0.14 + rng() * 0.22) * charge;
  const pitchZ = (rng() - 0.5) * 1.15;
  const maxR = 3.55;
  const steps = 48;

  const isPrimary = trackIdx % 4 === 0;
  const isSecondary = trackIdx % 4 === 1;
  const isViolet = trackIdx % 4 === 2;

  const color = isPrimary
    ? '#8ED13E'
    : isSecondary
      ? '#E2EF52'
      : isViolet
        ? '#9B68B8'
        : '#B9A9BF';
  const accent = isPrimary ? 'parrot' : isSecondary ? 'acid' : isViolet ? 'violet' : 'muted';

  const points: [number, number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = t * maxR;
    const theta = azimuthRad + bend * r * r * 0.38;
    const z = pitchZ * r * 1.32;
    const clampedZ = Math.max(-2.95, Math.min(2.95, z));
    points.push([r * Math.cos(theta), r * Math.sin(theta), clampedZ]);
  }

  const hitRadii: { radius: number; key: SchematicHit['layerKey']; index: number }[] = [
    { radius: 1.15, key: 'pixel', index: 1 },
    { radius: 2.15, key: 'shortStrip', index: 2 },
    { radius: 3.25, key: 'longStrip', index: 3 },
  ];

  const trackId = `GEO-${frameIdx + 1}-T${String(trackIdx + 1).padStart(2, '0')}`;
  const hits: SchematicHit[] = hitRadii.map((layer) => {
    const theta = azimuthRad + bend * layer.radius * layer.radius * 0.38;
    const rawZ = pitchZ * layer.radius * 1.32;
    const z = Math.max(-2.85, Math.min(2.85, rawZ));
    const layerKey = Math.abs(rawZ) > 2.55 ? 'endcaps' : layer.key;
    const x = layer.radius * Math.cos(theta);
    const y = layer.radius * Math.sin(theta);
    return {
      id: `${trackId}-L${layer.index}`,
      trackId,
      layerKey,
      layerIndex: layer.index,
      x: Number(x.toFixed(3)),
      y: Number(y.toFixed(3)),
      z: Number(z.toFixed(3)),
      r: layer.radius,
      phi: Number((((theta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)).toFixed(3)),
    };
  });

  return {
    id: trackId,
    label: `Helix ${String(trackIdx + 1).padStart(2, '0')}`,
    charge,
    curvatureLabel: charge > 0 ? 'κ > 0 (CW)' : 'κ < 0 (CCW)',
    azimuthRad: Number(azimuthRad.toFixed(3)),
    pitchZ: Number(pitchZ.toFixed(3)),
    color,
    accent,
    points,
    hits,
  };
}

export const SCHEMATIC_PREVIEW_FRAMES: SchematicPreviewFrame[] = [
  {
    id: 'preview-a',
    label: 'Schematic A',
    subtitle: 'Symmetric Solenoid Fan',
    sourceNotice: 'Illustrative geometry only — not TrackML event data.',
    tracks: [],
    allHits: [],
  },
  {
    id: 'preview-b',
    label: 'Schematic B',
    subtitle: 'High-Pitch Forward Spray',
    sourceNotice: 'Illustrative geometry only — not TrackML event data.',
    tracks: [],
    allHits: [],
  },
  {
    id: 'preview-c',
    label: 'Schematic C',
    subtitle: 'Curved Low-pT Bundle',
    sourceNotice: 'Illustrative geometry only — not TrackML event data.',
    tracks: [],
    allHits: [],
  },
  {
    id: 'preview-d',
    label: 'Schematic D',
    subtitle: 'Mixed Charge Helix Set',
    sourceNotice: 'Illustrative geometry only — not TrackML event data.',
    tracks: [],
    allHits: [],
  },
].map((meta, idx) => {
  const rng = mulberry32(4201 + idx * 97);
  const count = 10 + (idx % 2) * 2;
  const tracks = Array.from({ length: count }, (_, trackIdx) => buildHelixTrack(idx, trackIdx, rng));
  const allHits = tracks.flatMap((t) => t.hits);
  return { ...meta, tracks, allHits };
});
