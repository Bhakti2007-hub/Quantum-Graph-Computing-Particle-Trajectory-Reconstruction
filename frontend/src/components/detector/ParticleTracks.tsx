import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SchematicHit, SchematicTrack } from './detectorData';

interface ParticleTracksProps {
  tracks: SchematicTrack[];
  selectedTrackId: string | null;
  selectedHitId: string | null;
  hoveredHitId: string | null;
  onSelectTrack: (trackId: string) => void;
  onSelectHit: (hit: SchematicHit) => void;
  onHoverHit: (hit: SchematicHit | null) => void;
  isPlaying: boolean;
  reducedMotion: boolean;
  edgeReveal: number; // 0.0 to 1.0
  showPulses?: boolean;
}

interface SingleTrackProps {
  track: SchematicTrack;
  isSelected: boolean;
  dimmed: boolean;
  selectedHitId: string | null;
  hoveredHitId: string | null;
  onSelectTrack: (trackId: string) => void;
  onSelectHit: (hit: SchematicHit) => void;
  onHoverHit: (hit: SchematicHit | null) => void;
  isPlaying: boolean;
  reducedMotion: boolean;
  edgeReveal: number;
  showPulses: boolean;
  pulseOffset: number;
}

const SingleTrack: React.FC<SingleTrackProps> = ({
  track,
  isSelected,
  dimmed,
  selectedHitId,
  hoveredHitId,
  onSelectTrack,
  onSelectHit,
  onHoverHit,
  isPlaying,
  reducedMotion,
  edgeReveal,
  showPulses,
  pulseOffset,
}) => {
  const pulseRef = useRef<THREE.Mesh>(null);
  const progressRef = useRef(pulseOffset);

  const curve = useMemo(() => {
    const vectors = track.points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    return new THREE.CatmullRomCurve3(vectors);
  }, [track.points]);

  const fullLineGeom = useMemo(() => {
    const sampled = curve.getPoints(56);
    return new THREE.BufferGeometry().setFromPoints(sampled);
  }, [curve]);

  const drawCount = Math.max(2, Math.floor(57 * Math.min(1, Math.max(0.04, edgeReveal))));

  useEffect(() => {
    fullLineGeom.setDrawRange(0, drawCount);
  }, [fullLineGeom, drawCount]);

  useEffect(() => {
    return () => {
      fullLineGeom.dispose();
    };
  }, [fullLineGeom]);

  const tubeGeom = useMemo(() => {
    if (!isSelected) return null;
    return new THREE.TubeGeometry(curve, 48, 0.028, 6, false);
  }, [curve, isSelected]);

  useEffect(() => {
    return () => {
      tubeGeom?.dispose();
    };
  }, [tubeGeom]);

  const tmpPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((_state, delta) => {
    if (!showPulses || !pulseRef.current) return;
    if (isPlaying && !reducedMotion) {
      progressRef.current = (progressRef.current + Math.min(delta, 0.05) * 0.34) % 1;
    }
    const effectiveT = Math.min(progressRef.current, Math.max(0.02, edgeReveal));
    curve.getPointAt(effectiveT, tmpPos);
    pulseRef.current.position.copy(tmpPos);
  });

  const lineColor = isSelected ? '#E2EF52' : track.color;
  const lineOpacity = isSelected ? 1 : dimmed ? 0.2 : 0.78;

  return (
    <group>
      {/* Primary trajectory line */}
      <lineSegments
        geometry={fullLineGeom}
        onClick={(e) => {
          e.stopPropagation();
          onSelectTrack(track.id);
        }}
      >
        <lineBasicMaterial color={lineColor} transparent opacity={lineOpacity} />
      </lineSegments>

      {/* Highlighted tube for the currently selected trajectory */}
      {isSelected && tubeGeom && (
        <mesh geometry={tubeGeom}>
          <meshBasicMaterial color="#E2EF52" transparent opacity={0.85} />
        </mesh>
      )}

      {/* Animated particle pulse along the trajectory */}
      {showPulses && (
        <mesh ref={pulseRef}>
          <sphereGeometry args={[isSelected ? 0.075 : 0.048, 12, 12]} />
          <meshBasicMaterial
            color={isSelected ? '#E2EF52' : track.accent === 'parrot' ? '#8ED13E' : '#F2EDF5'}
            transparent
            opacity={dimmed ? 0.25 : 0.95}
          />
        </mesh>
      )}

      {/* Detector hit nodes (graph nodes preview) */}
      {track.hits.map((hit, idx) => {
        const threshold = (idx + 1) / (track.hits.length + 0.5);
        if (edgeReveal < threshold) return null;

        const isHitSelected = selectedHitId === hit.id;
        const isHitHovered = hoveredHitId === hit.id;
        const nodeColor = isHitSelected
          ? '#E2EF52'
          : isHitHovered
            ? '#F2EDF5'
            : isSelected
              ? '#8ED13E'
              : track.accent === 'parrot'
                ? '#8ED13E'
                : track.accent === 'acid'
                  ? '#E2EF52'
                  : '#B9A9BF';

        const radius = isHitSelected ? 0.11 : isHitHovered ? 0.095 : isSelected ? 0.078 : 0.056;

        return (
          <mesh
            key={hit.id}
            position={[hit.x, hit.y, hit.z]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectHit(hit);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHoverHit(hit);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              onHoverHit(null);
              document.body.style.cursor = 'auto';
            }}
          >
            <sphereGeometry args={[radius, 12, 12]} />
            <meshBasicMaterial
              color={nodeColor}
              transparent
              opacity={dimmed && !isHitHovered && !isHitSelected ? 0.28 : 1}
            />
          </mesh>
        );
      })}
    </group>
  );
};

export const ParticleTracks: React.FC<ParticleTracksProps> = ({
  tracks,
  selectedTrackId,
  selectedHitId,
  hoveredHitId,
  onSelectTrack,
  onSelectHit,
  onHoverHit,
  isPlaying,
  reducedMotion,
  edgeReveal,
  showPulses = true,
}) => {
  return (
    <group>
      {tracks.map((track, idx) => (
        <SingleTrack
          key={track.id}
          track={track}
          isSelected={selectedTrackId === track.id}
          dimmed={selectedTrackId !== null && selectedTrackId !== track.id}
          selectedHitId={selectedHitId}
          hoveredHitId={hoveredHitId}
          onSelectTrack={onSelectTrack}
          onSelectHit={onSelectHit}
          onHoverHit={onHoverHit}
          isPlaying={isPlaying}
          reducedMotion={reducedMotion}
          edgeReveal={edgeReveal}
          showPulses={showPulses}
          pulseOffset={(idx * 0.13) % 1}
        />
      ))}
    </group>
  );
};
