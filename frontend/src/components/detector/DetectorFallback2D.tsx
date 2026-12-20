import React from 'react';
import type { DetectorLayerKey, SchematicHit, SchematicTrack } from './detectorData';

interface DetectorFallback2DProps {
  tracks: SchematicTrack[];
  visibleLayers: Record<DetectorLayerKey, boolean>;
  selectedTrackId: string | null;
  selectedHitId: string | null;
  onSelectTrack: (trackId: string) => void;
  onSelectHit: (hit: SchematicHit) => void;
  onHoverHit: (hit: SchematicHit | null) => void;
  edgeReveal: number;
  className?: string;
}

/**
 * Interactive 2D transverse-plane (x–y / r–φ) SVG fallback for devices without
 * WebGL support, reduced-motion preferences, or explicit 2D inspection.
 */
export const DetectorFallback2D: React.FC<DetectorFallback2DProps> = ({
  tracks,
  visibleLayers,
  selectedTrackId,
  selectedHitId,
  onSelectTrack,
  onSelectHit,
  onHoverHit,
  edgeReveal,
  className = '',
}) => {
  const viewSize = 520;
  const center = viewSize / 2;
  const scale = 54;

  const toSvg = (x: number, y: number): [number, number] => [center + x * scale, center - y * scale];

  const rings: { key: DetectorLayerKey; r: number; stroke: string; dash?: string }[] = [
    { key: 'cage', r: 4.15, stroke: '#4A3853', dash: '5 5' },
    { key: 'longStrip', r: 3.25, stroke: '#70418A' },
    { key: 'shortStrip', r: 2.15, stroke: '#B9A9BF' },
    { key: 'pixel', r: 1.15, stroke: '#8ED13E' },
  ];

  return (
    <div
      className={`relative flex items-center justify-center w-full h-full bg-toxic-black ${className}`}
      role="img"
      aria-label="2D transverse plane projection of schematic particle detector"
    >
      <svg
        viewBox={`0 0 ${viewSize} ${viewSize}`}
        className="w-full h-full max-w-[620px] max-h-[620px] p-4"
      >
        {/* Crosshair axes */}
        <line x1={center} y1={16} x2={center} y2={viewSize - 16} stroke="#4A3853" strokeWidth="1" strokeDasharray="3 4" />
        <line x1={16} y1={center} x2={viewSize - 16} y2={center} stroke="#4A3853" strokeWidth="1" strokeDasharray="3 4" />

        {/* Concentric barrel layers */}
        {rings.map((ring) =>
          visibleLayers[ring.key] ? (
            <circle
              key={ring.key}
              cx={center}
              cy={center}
              r={ring.r * scale}
              fill="none"
              stroke={ring.stroke}
              strokeWidth={ring.key === 'pixel' ? 1.5 : 1}
              strokeDasharray={ring.dash}
              strokeOpacity={ring.key === 'shortStrip' ? 0.45 : 0.72}
            />
          ) : null,
        )}

        {/* Tracks */}
        {tracks.map((track) => {
          const isSelected = selectedTrackId === track.id;
          const dimmed = selectedTrackId !== null && !isSelected;
          const limit = Math.max(2, Math.floor(track.points.length * edgeReveal));
          const pathData = track.points
            .slice(0, limit)
            .map(([x, y], i) => {
              const [sx, sy] = toSvg(x, y);
              return `${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`;
            })
            .join(' ');

          return (
            <g key={track.id}>
              <path
                d={pathData}
                fill="none"
                stroke={isSelected ? '#E2EF52' : track.color}
                strokeWidth={isSelected ? 2.6 : 1.5}
                strokeOpacity={isSelected ? 1 : dimmed ? 0.2 : 0.85}
                strokeLinecap="round"
                className="cursor-pointer transition-opacity"
                onClick={() => onSelectTrack(track.id)}
              />
              {track.hits.map((hit, idx) => {
                const threshold = (idx + 1) / (track.hits.length + 0.5);
                if (edgeReveal < threshold) return null;
                const [hx, hy] = toSvg(hit.x, hit.y);
                const hitActive = selectedHitId === hit.id;
                return (
                  <circle
                    key={hit.id}
                    cx={hx}
                    cy={hy}
                    r={hitActive ? 6.2 : isSelected ? 4.8 : 3.6}
                    fill={hitActive ? '#E2EF52' : isSelected || track.accent === 'parrot' ? '#8ED13E' : '#F2EDF5'}
                    stroke="#17101D"
                    strokeWidth="1.2"
                    opacity={dimmed && !hitActive ? 0.3 : 1}
                    className="cursor-pointer"
                    onClick={() => onSelectHit(hit)}
                    onMouseEnter={() => onHoverHit(hit)}
                    onMouseLeave={() => onHoverHit(null)}
                  />
                );
              })}
            </g>
          );
        })}

        {/* Origin interaction vertex */}
        <circle cx={center} cy={center} r={4.5} fill="#E2EF52" />

        {/* Coordinate labels */}
        <text x={viewSize - 24} y={center - 8} fill="#B9A9BF" fontSize="11" fontFamily="IBM Plex Mono">
          +X
        </text>
        <text x={center + 8} y={24} fill="#B9A9BF" fontSize="11" fontFamily="IBM Plex Mono">
          +Y
        </text>
        <text x={20} y={viewSize - 18} fill="#B9A9BF" fontSize="10" fontFamily="IBM Plex Mono">
          2D r–φ Projection (Schematic)
        </text>
      </svg>
    </div>
  );
};
