'use client';

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv * vec2(2.6, 1.7);
    float t = uTime * 0.12;

    float q = fbm(p + vec2(t, t * 0.35));
    float r = fbm(p + 2.0 * q + vec2(1.7 - t * 0.4, 9.2 + t * 0.25));
    float f = fbm(p + 1.6 * r);

    // Sunlit warm alabaster, champagne cream, and delicate honey-gold silk
    vec3 ivory = vec3(0.985, 0.965, 0.922);
    vec3 champagne = vec3(0.965, 0.922, 0.825);
    vec3 honey = vec3(0.925, 0.805, 0.525);
    vec3 sunbeam = vec3(1.0, 0.98, 0.92);

    vec3 col = mix(ivory, champagne, smoothstep(0.18, 0.72, f));
    float ribbon = smoothstep(0.42, 0.76, sin(r * 5.2 + uv.x * 3.0 + t * 1.8) * 0.5 + 0.5);
    col = mix(col, honey, ribbon * smoothstep(0.32, 0.88, f) * 0.36);
    col = mix(col, sunbeam, pow(ribbon * (1.0 - f), 2.5) * 0.3);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function ShaderPlane() {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function MoltenGoldShaderBg({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <Canvas
        dpr={[1, 1.5]}
        orthographic
        camera={{ zoom: 1, position: [0, 0, 1] }}
        gl={{ antialias: false, powerPreference: 'low-power' }}
      >
        <ShaderPlane />
      </Canvas>
    </div>
  );
}
