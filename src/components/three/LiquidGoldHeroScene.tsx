'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function GoldenOilRipplePool() {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => new THREE.PlaneGeometry(7.2, 7.2, 96, 96), []);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.getElapsedTime();
    const pos = geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);

      // Concentric pouring ripples emanating from center + gentle silk drift
      const ripple =
        Math.sin(dist * 3.8 - t * 2.6) * Math.exp(-dist * 0.48) * 0.24 +
        Math.sin(x * 1.4 + t * 0.8) * Math.cos(y * 1.3 - t * 0.7) * 0.045;

      pos.setZ(i, ripple);
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      rotation={[-Math.PI / 2.25, 0, 0]}
      position={[0, -0.45, 0]}
    >
      <meshPhysicalMaterial
        color="#d99416"
        emissive="#6d3b03"
        emissiveIntensity={0.35}
        roughness={0.08}
        metalness={0.42}
        clearcoat={1}
        clearcoatRoughness={0.04}
        envMapIntensity={1.65}
      />
    </mesh>
  );
}

function PouringGoldStream() {
  const streamRef = useRef<THREE.Mesh>(null);
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.45, 2.8, -0.2),
        new THREE.Vector3(0.2, 1.5, -0.08),
        new THREE.Vector3(0.05, 0.45, 0.0),
        new THREE.Vector3(0.0, -0.5, 0.0),
      ]),
    []
  );

  const geo = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.075, 24, false), [curve]);

  useFrame((state) => {
    if (!streamRef.current) return;
    const t = state.clock.getElapsedTime();
    streamRef.current.scale.x = 1 + Math.sin(t * 5.2) * 0.08;
    streamRef.current.scale.z = 1 + Math.cos(t * 4.8) * 0.08;
  });

  return (
    <mesh ref={streamRef} geometry={geo}>
      <meshPhysicalMaterial
        color="#f5be3d"
        emissive="#a86406"
        emissiveIntensity={0.55}
        roughness={0.04}
        metalness={0.28}
        clearcoat={1}
        clearcoatRoughness={0.02}
        transparent
        opacity={0.92}
      />
    </mesh>
  );
}

export default function LiquidGoldHeroScene() {
  return (
    <div className="h-full w-full pointer-events-none">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 1.25, 5.2], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <ambientLight intensity={0.4} color="#fff1cc" />
        <directionalLight position={[4, 6, 4]} intensity={2.4} color="#ffe3a3" />
        <pointLight position={[0, 1.2, 2.2]} intensity={2.0} color="#f5bd3c" distance={8} />
        <pointLight position={[-3, 2, -2]} intensity={1.4} color="#c97d10" distance={9} />

        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2.8} position={[4, 4, 4]} scale={[6, 6, 1]} color="#fff1cc" />
          <Lightformer intensity={2.2} position={[-5, 2, 2]} scale={[5, 8, 1]} color="#e6a630" />
          <Lightformer intensity={3.0} position={[0, 6, -3]} scale={[10, 4, 1]} color="#ffe9b0" />
        </Environment>

        <GoldenOilRipplePool />
        <PouringGoldStream />

        <Sparkles
          count={56}
          scale={[6.5, 4.5, 4.0]}
          size={2.1}
          speed={0.28}
          opacity={0.55}
          color="#f7e2a0"
        />
      </Canvas>
    </div>
  );
}
