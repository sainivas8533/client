'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function LiquidGoldRippleSurface() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(6.8, 6.8, 96, 96), []);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.getElapsedTime();
    const pos = geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      const wave =
        Math.sin(dist * 4.2 - t * 2.8) * Math.exp(-dist * 0.45) * 0.25 +
        Math.sin(x * 1.5 + t * 0.9) * Math.cos(y * 1.4 - t * 0.65) * 0.05;
      pos.setZ(i, wave);
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      rotation={[-Math.PI / 2.2, 0, 0]}
      position={[0, -0.35, 0]}
    >
      <meshPhysicalMaterial
        color="#d89112"
        emissive="#6d3a03"
        emissiveIntensity={0.38}
        roughness={0.07}
        metalness={0.45}
        clearcoat={1}
        clearcoatRoughness={0.04}
        envMapIntensity={1.7}
      />
    </mesh>
  );
}

export default function InteractiveBottleViewer() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 1.35, 4.9], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <ambientLight intensity={0.42} color="#fff2d0" />
        <directionalLight position={[4, 6, 4]} intensity={2.4} color="#ffe3a3" />
        <pointLight position={[0, 1.2, 2.2]} intensity={2.0} color="#f5bd3c" distance={8} />

        <Environment resolution={256} frames={1}>
          <Lightformer intensity={2.8} position={[4, 4, 4]} scale={[6, 6, 1]} color="#fff1cc" />
          <Lightformer intensity={2.2} position={[-5, 2, 2]} scale={[5, 8, 1]} color="#e6a630" />
          <Lightformer intensity={3.0} position={[0, 6, -3]} scale={[10, 4, 1]} color="#ffe9b0" />
        </Environment>

        <LiquidGoldRippleSurface />
        <Sparkles
          count={48}
          scale={[5.5, 4.0, 3.5]}
          size={2.0}
          speed={0.28}
          color="#f7e2a0"
          opacity={0.55}
        />
      </Canvas>
    </div>
  );
}
