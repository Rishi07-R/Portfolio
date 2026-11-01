import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Animated geometric core with wireframe + glowing inner core + orbital rings
function FuturisticCore({ mouse }) {
  const meshRef = useRef();
  const innerRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Subtle floating & rotation
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.15 + mouse.current[1] * 0.4;
      meshRef.current.rotation.y = time * 0.25 + mouse.current[0] * 0.4;
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = -time * 0.2;
      innerRef.current.rotation.y = -time * 0.3;
      const scale = 1 + Math.sin(time * 2) * 0.05;
      innerRef.current.scale.set(scale, scale, scale);
    }

    if (ringRef1.current) {
      ringRef1.current.rotation.x = Math.PI / 3 + Math.sin(time * 0.5) * 0.2;
      ringRef1.current.rotation.y = time * 0.4;
    }

    if (ringRef2.current) {
      ringRef2.current.rotation.x = -Math.PI / 4 + Math.cos(time * 0.4) * 0.2;
      ringRef2.current.rotation.y = -time * 0.3;
    }
  });

  return (
    <group>
      {/* Outer futuristic icosahedron wireframe */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshStandardMaterial
          color="#a855f7"
          wireframe
          transparent
          opacity={0.65}
          roughness={0.2}
          metalness={0.9}
          emissive="#7c3aed"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Inner glowing faceted core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#06b6d4"
          wireframe={false}
          roughness={0.1}
          metalness={0.8}
          emissive="#06b6d4"
          emissiveIntensity={0.8}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Orbital tech ring 1 (Cyan) */}
      <mesh ref={ringRef1}>
        <torusGeometry args={[2.8, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#06b6d4"
          emissiveIntensity={1.2}
          roughness={0.1}
        />
      </mesh>

      {/* Orbital tech ring 2 (Violet) */}
      <mesh ref={ringRef2}>
        <torusGeometry args={[3.2, 0.025, 16, 100]} />
        <meshStandardMaterial
          color="#c084fc"
          emissive="#a855f7"
          emissiveIntensity={1.2}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

// Particle field surrounding the core
function ParticleField({ count = 180 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const color1 = new THREE.Color('#8b5cf6'); // Violet
    const color2 = new THREE.Color('#06b6d4'); // Cyan
    const color3 = new THREE.Color('#f472b6'); // Pink accent

    for (let i = 0; i < count; i++) {
      const radius = 3.5 + Math.random() * 5.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      // Random blend between violet and cyan
      const mixedColor = Math.random() > 0.5 ? color1.clone().lerp(color2, Math.random()) : color3;
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.04;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.02) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

// Graceful fallback if WebGL is not available or low performance
function FallbackHologram() {
  return (
    <div className="relative w-72 h-72 sm:w-88 sm:h-88 mx-auto flex items-center justify-center">
      {/* Outer pulsing ring */}
      <div className="absolute inset-0 rounded-full border border-violet-500/40 animate-spin-very-slow shadow-[0_0_50px_rgba(139,92,246,0.3)]"></div>
      <div className="absolute inset-4 rounded-full border border-cyan-400/40 animate-pulse-slow"></div>
      
      {/* Inner glowing core */}
      <div className="relative w-40 h-40 rounded-full bg-gradient-to-tr from-violet-600/30 via-cyan-500/20 to-purple-800/40 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.4)]">
        <div className="w-24 h-24 rounded-full border border-dashed border-cyan-300 animate-spin" style={{ animationDuration: '12s' }}></div>
        <div className="absolute font-display font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-300">
          RP
        </div>
      </div>
    </div>
  );
}

export default function Scene3D() {
  const mouse = useRef([0, 0]);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    // Check WebGL support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch (e) {
      setHasWebGL(false);
    }

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.current = [x, y];
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!hasWebGL) {
    return <FallbackHologram />;
  }

  return (
    <div className="w-full h-[400px] sm:h-[480px] lg:h-[540px] relative">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.6} />
        {/* Violet key light */}
        <pointLight position={[5, 5, 5]} intensity={2.5} color="#c084fc" />
        {/* Cyan rim light */}
        <pointLight position={[-5, -4, -3]} intensity={3} color="#22d3ee" />
        {/* Soft center spotlight */}
        <spotLight position={[0, 6, 2]} angle={0.6} penumbra={0.8} intensity={1.5} color="#ffffff" />

        <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.8}>
          <FuturisticCore mouse={mouse} />
        </Float>

        <ParticleField count={180} />
      </Canvas>
    </div>
  );
}
