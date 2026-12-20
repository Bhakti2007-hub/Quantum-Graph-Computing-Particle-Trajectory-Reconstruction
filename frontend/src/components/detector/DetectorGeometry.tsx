import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { DetectorLayerKey } from './detectorData';

interface DetectorGeometryProps {
  visibleLayers: Record<DetectorLayerKey, boolean>;
  isPlaying: boolean;
  reducedMotion: boolean;
}

interface BarrelRingProps {
  radius: number;
  length: number;
  count: number;
  tileSize: [number, number, number];
  color: string;
  opacity: number;
  ringColor: string;
  ringOpacity: number;
  speed: number;
  isPlaying: boolean;
  reducedMotion: boolean;
}

/**
 * Instanced cylindrical silicon tracking layer representing a detector barrel.
 * Uses a single InstancedMesh draw call for sensor modules for high FPS.
 */
const BarrelRing: React.FC<BarrelRingProps> = ({
  radius,
  length,
  count,
  tileSize,
  color,
  opacity,
  ringColor,
  ringOpacity,
  speed,
  isPlaying,
  reducedMotion,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const zRings = 3;
  const totalInstances = count * zRings;

  const boxGeom = useMemo(
    () => new THREE.BoxGeometry(tileSize[0], tileSize[1], tileSize[2]),
    [tileSize],
  );

  const ringGeom = useMemo(() => new THREE.TorusGeometry(radius, 0.012, 8, 96), [radius]);

  useEffect(() => {
    return () => {
      boxGeom.dispose();
      ringGeom.dispose();
    };
  }, [boxGeom, ringGeom]);

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    let idx = 0;

    for (let zi = 0; zi < zRings; zi++) {
      const zOffset = (zi / (zRings - 1) - 0.5) * (length * 0.72);
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2;
        dummy.position.set(radius * Math.cos(theta), radius * Math.sin(theta), zOffset);
        dummy.rotation.set(0, 0, theta);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx++, dummy.matrix);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, length, radius]);

  useFrame((_state, delta) => {
    if (!isPlaying || reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.z += speed * Math.min(delta, 0.05);
  });

  const ringZPositions = useMemo(
    () => [-length * 0.48, -length * 0.16, length * 0.16, length * 0.48],
    [length],
  );

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={instancedRef}
        args={[boxGeom, undefined, totalInstances]}
        frustumCulled={false}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.18}
          transparent
          opacity={opacity}
          roughness={0.45}
          metalness={0.4}
          depthWrite={false}
        />
      </instancedMesh>

      {ringZPositions.map((zPos, i) => (
        <mesh key={i} geometry={ringGeom} position={[0, 0, zPos]}>
          <meshBasicMaterial color={ringColor} transparent opacity={ringOpacity} />
        </mesh>
      ))}
    </group>
  );
};

export const DetectorGeometry: React.FC<DetectorGeometryProps> = ({
  visibleLayers,
  isPlaying,
  reducedMotion,
}) => {
  const endcapLeftRef = useRef<THREE.Group>(null);
  const endcapRightRef = useRef<THREE.Group>(null);

  const cageLongitudes = useMemo(() => {
    const segments = 12;
    const radius = 4.15;
    const halfLen = 3.2;
    const items: THREE.BufferGeometry[] = [];
    for (let i = 0; i < segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const x = radius * Math.cos(theta);
      const y = radius * Math.sin(theta);
      const pts = [new THREE.Vector3(x, y, -halfLen), new THREE.Vector3(x, y, halfLen)];
      items.push(new THREE.BufferGeometry().setFromPoints(pts));
    }
    return items;
  }, []);

  const beamLineGeom = useMemo(
    () =>
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, -4.4),
        new THREE.Vector3(0, 0, 4.4),
      ]),
    [],
  );

  useEffect(() => {
    return () => {
      cageLongitudes.forEach((g) => g.dispose());
      beamLineGeom.dispose();
    };
  }, [cageLongitudes, beamLineGeom]);

  useFrame((_state, delta) => {
    if (!isPlaying || reducedMotion) return;
    const step = Math.min(delta, 0.05) * 0.025;
    if (endcapLeftRef.current) endcapLeftRef.current.rotation.z -= step;
    if (endcapRightRef.current) endcapRightRef.current.rotation.z += step;
  });

  const pixelTile = useMemo<[number, number, number]>(() => [0.04, 0.14, 0.34], []);
  const shortTile = useMemo<[number, number, number]>(() => [0.04, 0.2, 0.44], []);
  const longTile = useMemo<[number, number, number]>(() => [0.04, 0.24, 0.56], []);

  return (
    <group>
      {/* Beam line & central collision vertex */}
      <lineSegments geometry={beamLineGeom}>
        <lineBasicMaterial color="#E2EF52" transparent opacity={0.28} />
      </lineSegments>
      <mesh>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshBasicMaterial color="#E2EF52" />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.24, 20, 20]} />
        <meshBasicMaterial color="#8ED13E" transparent opacity={0.18} depthWrite={false} />
      </mesh>

      {/* Inner Pixel Barrel */}
      {visibleLayers.pixel && (
        <BarrelRing
          radius={1.15}
          length={2.5}
          count={20}
          tileSize={pixelTile}
          color="#8ED13E"
          opacity={0.42}
          ringColor="#8ED13E"
          ringOpacity={0.34}
          speed={0.11}
          isPlaying={isPlaying}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Short Strip Intermediate Layer */}
      {visibleLayers.shortStrip && (
        <BarrelRing
          radius={2.15}
          length={3.8}
          count={28}
          tileSize={shortTile}
          color="#B9A9BF"
          opacity={0.22}
          ringColor="#B9A9BF"
          ringOpacity={0.2}
          speed={-0.06}
          isPlaying={isPlaying}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Long Strip Outer Barrel */}
      {visibleLayers.longStrip && (
        <BarrelRing
          radius={3.25}
          length={5.0}
          count={36}
          tileSize={longTile}
          color="#70418A"
          opacity={0.28}
          ringColor="#70418A"
          ringOpacity={0.36}
          speed={0.035}
          isPlaying={isPlaying}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Forward / Backward Endcaps */}
      {visibleLayers.endcaps && (
        <>
          <group ref={endcapLeftRef} position={[0, 0, -2.95]}>
            {[1.4, 2.2, 3.05].map((r, i) => (
              <mesh key={`ec-l-${i}`}>
                <ringGeometry args={[r - 0.14, r, 32]} />
                <meshBasicMaterial
                  color={i === 0 ? '#8ED13E' : '#70418A'}
                  transparent
                  opacity={i === 0 ? 0.18 : 0.22}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
            ))}
          </group>
          <group ref={endcapRightRef} position={[0, 0, 2.95]}>
            {[1.4, 2.2, 3.05].map((r, i) => (
              <mesh key={`ec-r-${i}`}>
                <ringGeometry args={[r - 0.14, r, 32]} />
                <meshBasicMaterial
                  color={i === 0 ? '#8ED13E' : '#70418A'}
                  transparent
                  opacity={i === 0 ? 0.18 : 0.22}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
            ))}
          </group>
        </>
      )}

      {/* Outer Reference Solenoid Field Cage */}
      {visibleLayers.cage && (
        <group>
          {[-3.2, 0, 3.2].map((z, i) => (
            <mesh key={`cage-ring-${i}`} position={[0, 0, z]}>
              <torusGeometry args={[4.15, 0.014, 6, 96]} />
              <meshBasicMaterial color="#4A3853" transparent opacity={i === 1 ? 0.45 : 0.65} />
            </mesh>
          ))}
          {cageLongitudes.map((geom, i) => (
            <lineSegments key={`cage-long-${i}`} geometry={geom}>
              <lineBasicMaterial color="#4A3853" transparent opacity={0.32} />
            </lineSegments>
          ))}
        </group>
      )}
    </group>
  );
};
