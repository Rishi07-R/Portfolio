import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Animated geometric core with Midnight Luxury palette (Muted Lavender & Soft Blue)
function FuturisticCore({ mouse }) {
  const meshRef = useRef();
  const innerRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Elegant subtle floating & rotation
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.12 + mouse.current[1] * 0.3;
      meshRef.current.rotation.y = time * 0.18 + mouse.current[0] * 0.3;
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = -time * 0.15;
      innerRef.current.rotation.y = -time * 0.22;
      const scale = 1 + Math.sin(time * 1.5) * 0.04;
      innerRef.current.scale.set(scale, scale, scale);
    }

    if (ringRef1.current) {
      ringRef1.current.rotation.x = Math.PI / 3 + Math.sin(time * 0.4) * 0.15;
      ringRef1.current.rotation.y = time * 0.3;
    }

    if (ringRef2.current) {
      ringRef2.current.rotation.x = -Math.PI / 4 + Math.cos(time * 0.35) * 0.15;
      ringRef2.current.rotation.y = -time * 0.22;
    }
  });

  return (
    <group>
      {/* Outer elegant icosahedron wireframe (Muted Lavender) */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshStandardMaterial
          color="#A78BFA"
          wireframe
          transparent
          opacity={0.45}
          roughness={0.3}
          metalness={0.7}
          emissive="#6D28D9"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Inner glowing faceted core (Soft Blue) */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#7DD3FC"
          wireframe={false}
          roughness={0.2}
          metalness={0.6}
          emissive="#0284C7"
          emissiveIntensity={0.3}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Orbital tech ring 1 (Soft Blue) */}
      <mesh ref={ringRef1}>
        <torusGeometry args={[2.8, 0.016, 16, 100]} />
        <meshStandardMaterial
          color="#7DD3FC"
          emissive="#38BDF8"
          emissiveIntensity={0.4}
          roughness={0.2}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Orbital tech ring 2 (Muted Lavender) */}
      <mesh ref={ringRef2}>
        <torusGeometry args={[3.2, 0.018, 16, 100]} />
        <meshStandardMaterial
          color="#A78BFA"
          emissive="#8B5CF6"
          emissiveIntensity={0.4}
          roughness={0.2}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  );
}

// Minimal, elegant particle field
function ParticleField({ count = 90 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const colorLavender = new THREE.Color('#A78BFA'); // Muted Lavender
    const colorSoftBlue = new THREE.Color('#7DD3FC'); // Soft Blue

    for (let i = 0; i < count; i++) {
      const radius = 3.6 + Math.random() * 4.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      // Subtle blend between lavender and soft blue
      const mixedColor = colorLavender.clone().lerp(colorSoftBlue, Math.random());
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.025;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.015) * 0.08;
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
        size={0.045}
        vertexColors
        transparent
        opacity={0.45}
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
      <div className="absolute inset-0 rounded-full border border-[#A78BFA]/30 animate-spin-very-slow shadow-[0_0_30px_rgba(167,139,250,0.15)]"></div>
      <div className="absolute inset-4 rounded-full border border-[#7DD3FC]/30 animate-pulse-slow"></div>
      
      {/* Inner glowing core */}
      <div className="relative w-40 h-40 rounded-full bg-gradient-to-tr from-[#151C2E] via-[#1B2438] to-[#151C2E] backdrop-blur-md border border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(125,211,252,0.15)]">
        <div className="w-24 h-24 rounded-full border border-dashed border-[#7DD3FC]/40 animate-spin" style={{ animationDuration: '18s' }}></div>
        <div className="absolute font-heading font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7DD3FC]">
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
        <ambientLight intensity={0.5} />
        {/* Soft Lavender key light */}
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#A78BFA" />
        {/* Soft Blue rim light */}
        <pointLight position={[-5, -4, -3]} intensity={1.8} color="#7DD3FC" />
        {/* Gentle center light */}
        <spotLight position={[0, 6, 2]} angle={0.6} penumbra={0.9} intensity={1} color="#F1F5F9" />

        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.5}>
          <FuturisticCore mouse={mouse} />
        </Float>

        <ParticleField count={90} />
      </Canvas>
    </div>
  );
}
