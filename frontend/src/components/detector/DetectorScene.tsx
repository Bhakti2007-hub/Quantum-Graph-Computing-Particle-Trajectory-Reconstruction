import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { DetectorGeometry } from './DetectorGeometry';
import { ParticleTracks } from './ParticleTracks';
import { DetectorFallback2D } from './DetectorFallback2D';
import type { DetectorLayerKey, SchematicHit, SchematicTrack } from './detectorData';

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const CameraRig: React.FC<{ resetKey: number; initialPosition: [number, number, number] }> = ({
  resetKey,
  initialPosition,
}) => {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  useEffect(() => {
    camera.position.set(initialPosition[0], initialPosition[1], initialPosition[2]);
    camera.lookAt(0, 0, 0);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [camera, initialPosition, resetKey]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={3.2}
      maxDistance={15}
      rotateSpeed={0.68}
      zoomSpeed={0.8}
    />
  );
};

export interface DetectorSceneProps {
  tracks: SchematicTrack[];
  visibleLayers: Record<DetectorLayerKey, boolean>;
  isPlaying: boolean;
  reducedMotion: boolean;
  selectedTrackId: string | null;
  selectedHitId: string | null;
  hoveredHitId: string | null;
  onSelectTrack: (trackId: string | null) => void;
  onSelectHit: (hit: SchematicHit) => void;
  onHoverHit: (hit: SchematicHit | null) => void;
  edgeReveal?: number;
  force2D?: boolean;
  interactive?: boolean;
  resetKey?: number;
  cameraPosition?: [number, number, number];
  className?: string;
}

export const DetectorScene: React.FC<DetectorSceneProps> = ({
  tracks,
  visibleLayers,
  isPlaying,
  reducedMotion,
  selectedTrackId,
  selectedHitId,
  hoveredHitId,
  onSelectTrack,
  onSelectHit,
  onHoverHit,
  edgeReveal = 1,
  force2D = false,
  interactive = true,
  resetKey = 0,
  cameraPosition = [6.1, 3.8, 6.4],
  className = '',
}) => {
  const [webglAvailable] = useState<boolean>(() => detectWebGLSupport());
  const stableCameraPos = useMemo<[number, number, number]>(
    () => [cameraPosition[0], cameraPosition[1], cameraPosition[2]],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cameraPosition[0], cameraPosition[1], cameraPosition[2]],
  );

  const fallbackNode = (
    <DetectorFallback2D
      tracks={tracks}
      visibleLayers={visibleLayers}
      selectedTrackId={selectedTrackId}
      selectedHitId={selectedHitId}
      onSelectTrack={(id) => onSelectTrack(selectedTrackId === id ? null : id)}
      onSelectHit={onSelectHit}
      onHoverHit={onHoverHit}
      edgeReveal={edgeReveal}
      className={className}
    />
  );

  if (force2D || !webglAvailable) {
    return fallbackNode;
  }

  return (
    <div className={`relative w-full h-full ${className}`}>
      <CanvasErrorBoundary fallback={fallbackNode}>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: stableCameraPos, fov: 42, near: 0.1, far: 80 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onPointerMissed={() => onSelectTrack(null)}
        >
          <ambientLight intensity={0.7} color="#F2EDF5" />
          <pointLight position={[6, 6, 8]} intensity={1.3} color="#8ED13E" distance={24} />
          <pointLight position={[-6, -4, -6]} intensity={1.1} color="#70418A" distance={24} />

          <DetectorGeometry
            visibleLayers={visibleLayers}
            isPlaying={isPlaying}
            reducedMotion={reducedMotion}
          />

          <ParticleTracks
            tracks={tracks}
            selectedTrackId={selectedTrackId}
            selectedHitId={selectedHitId}
            hoveredHitId={hoveredHitId}
            onSelectTrack={(id) => onSelectTrack(selectedTrackId === id ? null : id)}
            onSelectHit={onSelectHit}
            onHoverHit={onHoverHit}
            isPlaying={isPlaying}
            reducedMotion={reducedMotion}
            edgeReveal={edgeReveal}
          />

          {interactive && (
            <CameraRig resetKey={resetKey} initialPosition={stableCameraPos} />
          )}
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};
