import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles({ count = 1200 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    
    const cyan = new THREE.Color('#00f2fe');
    const blue = new THREE.Color('#4facfe');
    const purple = new THREE.Color('#7f00ff');

    for (let i = 0; i < count; i++) {
      // Distribute randomly in space
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;

      // Color interpolate between cyan, blue, purple
      const r = Math.random();
      let mixedColor;
      if (r < 0.33) {
        mixedColor = cyan.clone().lerp(blue, Math.random());
      } else if (r < 0.66) {
        mixedColor = blue.clone().lerp(purple, Math.random());
      } else {
        mixedColor = purple.clone().lerp(cyan, Math.random());
      }
      
      cols[i * 3] = mixedColor.r;
      cols[i * 3 + 1] = mixedColor.g;
      cols[i * 3 + 2] = mixedColor.b;
    }
    return [pos, cols];
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Rotate the particle cloud slowly
    pointsRef.current.rotation.y = time * 0.03;
    pointsRef.current.rotation.x = time * 0.01;

    // Smoothly drag points towards cursor
    const targetX = state.mouse.x * 0.8;
    const targetY = state.mouse.y * 0.8;
    pointsRef.current.position.x += (targetX - pointsRef.current.position.x) * 0.05;
    pointsRef.current.position.y += (targetY - pointsRef.current.position.y) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#02000a] overflow-hidden pointer-events-none">
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      {/* Radial Hover Glow Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(127,0,255,0.05)_0%,rgba(0,0,0,0)_70%)]" />
      
      <Canvas 
        camera={{ position: [0, 0, 6], fof: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
