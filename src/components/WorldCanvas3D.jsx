import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';

// Spatial landmarks positioned along a vertical 3D descent
export const LANDMARKS = [
  { id: 'home', label: '01. Quantum Core', pos: [2.1, 0.1, 0], cam: [0, 0.1, 7.2], color: '#A78BFA' },
  { id: 'about', label: '02. Identity Halo', pos: [-2.8, -7.0, -1.2], cam: [-0.4, -7.0, 6.2], color: '#7DD3FC' },
  { id: 'skills', label: '03. Skill Constellation', pos: [2.7, -14.2, -1.0], cam: [0.3, -14.2, 6.5], color: '#A78BFA' },
  { id: 'projects', label: '04. Project Monoliths', pos: [-2.4, -21.8, -1.2], cam: [-0.2, -21.8, 6.8], color: '#7DD3FC' },
  { id: 'journey', label: '05. Ascension Helix', pos: [2.3, -29.5, -1.0], cam: [0.2, -29.5, 6.6], color: '#C4B5FD' },
  { id: 'contact', label: '06. Convergence Portal', pos: [0, -37.0, -1.2], cam: [0, -37.0, 6.8], color: '#7DD3FC' },
];

// 01. Hero Quantum Core with orbiting satellites and interactive drag rotation
function QuantumCore({ position, heroSpinRef, exploreMode, onSelectLandmark }) {
  const outerRef = useRef();
  const midRef = useRef();
  const innerRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Apply smooth drag inertia from hero interactive stage
    if (heroSpinRef?.current) {
      heroSpinRef.current.rx += heroSpinRef.current.vx;
      heroSpinRef.current.ry += heroSpinRef.current.vy;
      heroSpinRef.current.vx *= 0.94;
      heroSpinRef.current.vy *= 0.94;
    }

    const spinX = heroSpinRef?.current?.rx || 0;
    const spinY = heroSpinRef?.current?.ry || 0;

    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.14 + spinX;
      outerRef.current.rotation.y = t * 0.2 + spinY;
    }
    if (midRef.current) {
      midRef.current.rotation.x = -t * 0.18 + spinX * 0.6;
      midRef.current.rotation.z = t * 0.16 + spinY * 0.6;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.35 + spinY * 0.8;
      innerRef.current.rotation.x = Math.sin(t * 0.5) * 0.25 + spinX * 0.8;
      const pulse = 1 + Math.sin(t * 2.0) * 0.055;
      innerRef.current.scale.setScalar(pulse);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.45) * 0.18 + spinX * 0.3;
      ring1Ref.current.rotation.y = t * 0.35 + spinY * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -Math.PI / 4 + Math.cos(t * 0.35) * 0.18 - spinX * 0.25;
      ring2Ref.current.rotation.y = -t * 0.28 + spinY * 0.25;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = t * 0.22;
      ring3Ref.current.rotation.x = Math.PI / 2.2 + Math.sin(t * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.45}>
      <group position={position}>
        {/* Outer icosahedron wireframe */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[2.1, 1]} />
          <meshStandardMaterial
            color="#A78BFA"
            wireframe
            transparent
            opacity={0.48}
            roughness={0.25}
            metalness={0.8}
            emissive="#6D28D9"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Middle counter-rotating dodecahedron */}
        <mesh ref={midRef}>
          <dodecahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial
            color="#C4B5FD"
            wireframe
            transparent
            opacity={0.28}
            emissive="#8B5CF6"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Inner glowing plasma crystal */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial
            color="#7DD3FC"
            roughness={0.15}
            metalness={0.75}
            emissive="#0284C7"
            emissiveIntensity={0.65}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* Orbital Gyro Ring 1 + Satellite */}
        <group ref={ring1Ref}>
          <mesh>
            <torusGeometry args={[2.65, 0.018, 16, 100]} />
            <meshStandardMaterial color="#7DD3FC" emissive="#38BDF8" emissiveIntensity={0.55} transparent opacity={0.8} />
          </mesh>
          <mesh position={[2.65, 0, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color="#BAE6FD" emissive="#7DD3FC" emissiveIntensity={1.2} />
          </mesh>
        </group>

        {/* Orbital Gyro Ring 2 + Satellite */}
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[3.05, 0.016, 16, 100]} />
            <meshStandardMaterial color="#A78BFA" emissive="#8B5CF6" emissiveIntensity={0.5} transparent opacity={0.75} />
          </mesh>
          <mesh position={[-3.05, 0, 0]}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial color="#DDD6FE" emissive="#A78BFA" emissiveIntensity={1.2} />
          </mesh>
        </group>

        {/* Outer Fine Ring 3 */}
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[3.45, 0.01, 12, 120]} />
            <meshStandardMaterial color="#7DD3FC" emissive="#0EA5E9" emissiveIntensity={0.35} transparent opacity={0.38} />
          </mesh>
        </group>

        {exploreMode && (
          <Html position={[0, 3.85, 0]} center distanceFactor={10}>
            <button
              onClick={() => onSelectLandmark('home')}
              className="px-3 py-1 rounded-full bg-[#151C2E]/90 border border-[#A78BFA]/50 text-[11px] font-mono text-[#F1F5F9] whitespace-nowrap shadow-lg backdrop-blur-md hover:border-[#7DD3FC] transition-colors"
            >
              01. Quantum Core
            </button>
          </Html>
        )}
      </group>
    </Float>
  );
}

// 02. About Holographic Identity Halo
function IdentityHalo({ position, exploreMode, onSelectLandmark }) {
  const knotRef = useRef();
  const haloRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.2;
      knotRef.current.rotation.y = t * 0.28;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z = -t * 0.22;
      haloRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;
    }
  });

  return (
    <Float speed={1.1} floatIntensity={0.4}>
      <group position={position}>
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[1.15, 0.24, 110, 16, 2, 3]} />
          <meshStandardMaterial
            color="#7DD3FC"
            wireframe
            transparent
            opacity={0.38}
            emissive="#0284C7"
            emissiveIntensity={0.4}
          />
        </mesh>
        <mesh ref={haloRef}>
          <torusGeometry args={[2.25, 0.02, 16, 100]} />
          <meshStandardMaterial color="#A78BFA" emissive="#A78BFA" emissiveIntensity={0.5} transparent opacity={0.65} />
        </mesh>
        {exploreMode && (
          <Html position={[0, 2.7, 0]} center distanceFactor={10}>
            <button
              onClick={() => onSelectLandmark('about')}
              className="px-3 py-1 rounded-full bg-[#151C2E]/90 border border-[#7DD3FC]/50 text-[11px] font-mono text-[#F1F5F9] whitespace-nowrap shadow-lg backdrop-blur-md hover:border-[#A78BFA] transition-colors"
            >
              02. Identity Halo
            </button>
          </Html>
        )}
      </group>
    </Float>
  );
}

// 03. Skills Neural Constellation
function SkillConstellation({ position, exploreMode, onSelectLandmark }) {
  const groupRef = useRef();

  const { nodes, lineGeo } = useMemo(() => {
    const pts = [];
    const n = 14;
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65 + (i % 3) * 0.3;
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        )
      );
    }

    const segments = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 2.25) {
          segments.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(segments, 3));
    return { nodes: pts, lineGeo: geo };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.16;
      groupRef.current.rotation.x = Math.sin(t * 0.25) * 0.2;
    }
  });

  return (
    <Float speed={1.0} floatIntensity={0.35}>
      <group position={position}>
        <group ref={groupRef}>
          <lineSegments geometry={lineGeo}>
            <lineBasicMaterial color="#A78BFA" transparent opacity={0.35} />
          </lineSegments>
          {nodes.map((pt, i) => (
            <mesh key={i} position={[pt.x, pt.y, pt.z]}>
              <octahedronGeometry args={[i % 2 === 0 ? 0.12 : 0.09, 0]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#7DD3FC' : '#A78BFA'}
                emissive={i % 2 === 0 ? '#38BDF8' : '#8B5CF6'}
                emissiveIntensity={0.85}
              />
            </mesh>
          ))}
        </group>
        {exploreMode && (
          <Html position={[0, 2.7, 0]} center distanceFactor={10}>
            <button
              onClick={() => onSelectLandmark('skills')}
              className="px-3 py-1 rounded-full bg-[#151C2E]/90 border border-[#A78BFA]/50 text-[11px] font-mono text-[#F1F5F9] whitespace-nowrap shadow-lg backdrop-blur-md hover:border-[#7DD3FC] transition-colors"
            >
              03. Skill Constellation
            </button>
          </Html>
        )}
      </group>
    </Float>
  );
}

// 04. Floating Project Monolith Shards
function ProjectMonoliths({ position, exploreMode, onSelectLandmark }) {
  const groupRef = useRef();

  const shards = useMemo(
    () => [
      { pos: [0, 0.6, 0], rot: [0.3, 0.4, 0], scale: [0.7, 1.35, 0.35], color: '#7DD3FC' },
      { pos: [-1.45, -0.35, 0.4], rot: [-0.2, 0.8, 0.2], scale: [0.55, 1.05, 0.3], color: '#A78BFA' },
      { pos: [1.45, -0.25, -0.3], rot: [0.4, -0.5, -0.2], scale: [0.55, 1.1, 0.3], color: '#C4B5FD' },
      { pos: [0.1, -1.25, 0.6], rot: [0.1, 0.2, 0.4], scale: [0.48, 0.85, 0.28], color: '#38BDF8' },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.35 + t * 0.08;
    }
  });

  return (
    <Float speed={1.1} floatIntensity={0.4}>
      <group position={position}>
        <group ref={groupRef}>
          {shards.map((s, idx) => (
            <group key={idx} position={s.pos} rotation={s.rot}>
              <mesh scale={s.scale}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial
                  color={s.color}
                  transparent
                  opacity={0.22}
                  roughness={0.1}
                  metalness={0.8}
                  emissive={s.color}
                  emissiveIntensity={0.3}
                />
              </mesh>
              <mesh scale={s.scale}>
                <boxGeometry args={[1.03, 1.03, 1.03]} />
                <meshBasicMaterial color={s.color} wireframe transparent opacity={0.55} />
              </mesh>
            </group>
          ))}
        </group>
        {exploreMode && (
          <Html position={[0, 2.5, 0]} center distanceFactor={10}>
            <button
              onClick={() => onSelectLandmark('projects')}
              className="px-3 py-1 rounded-full bg-[#151C2E]/90 border border-[#7DD3FC]/50 text-[11px] font-mono text-[#F1F5F9] whitespace-nowrap shadow-lg backdrop-blur-md hover:border-[#A78BFA] transition-colors"
            >
              04. Project Monoliths
            </button>
          </Html>
        )}
      </group>
    </Float>
  );
}

// 05. Timeline Ascension Helix
function AscensionHelix({ position, exploreMode, onSelectLandmark }) {
  const helixRef = useRef();

  const { tube1, tube2, rungs } = useMemo(() => {
    const pts1 = [];
    const pts2 = [];
    const rungNodes = [];
    const steps = 42;
    for (let i = 0; i <= steps; i++) {
      const ratio = i / steps;
      const y = (ratio - 0.5) * 4.8;
      const angle = ratio * Math.PI * 3.2;
      const r = 1.05;
      pts1.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
      pts2.push(new THREE.Vector3(Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r));
      if (i % 6 === 0) {
        rungNodes.push({
          a: [Math.cos(angle) * r, y, Math.sin(angle) * r],
          b: [Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r],
        });
      }
    }
    const c1 = new THREE.CatmullRomCurve3(pts1);
    const c2 = new THREE.CatmullRomCurve3(pts2);
    return {
      tube1: new THREE.TubeGeometry(c1, 64, 0.028, 8, false),
      tube2: new THREE.TubeGeometry(c2, 64, 0.028, 8, false),
      rungs: rungNodes,
    };
  }, []);

  useFrame((state) => {
    if (helixRef.current) {
      helixRef.current.rotation.y = state.clock.getElapsedTime() * 0.22;
    }
  });

  return (
    <group position={position}>
      <group ref={helixRef}>
        <mesh geometry={tube1}>
          <meshStandardMaterial color="#A78BFA" emissive="#8B5CF6" emissiveIntensity={0.6} transparent opacity={0.75} />
        </mesh>
        <mesh geometry={tube2}>
          <meshStandardMaterial color="#7DD3FC" emissive="#38BDF8" emissiveIntensity={0.6} transparent opacity={0.75} />
        </mesh>
        {rungs.map((r, i) => (
          <group key={i}>
            <mesh position={r.a}>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshStandardMaterial color="#DDD6FE" emissive="#A78BFA" emissiveIntensity={1} />
            </mesh>
            <mesh position={r.b}>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshStandardMaterial color="#BAE6FD" emissive="#7DD3FC" emissiveIntensity={1} />
            </mesh>
          </group>
        ))}
      </group>
      {exploreMode && (
        <Html position={[0, 3.0, 0]} center distanceFactor={10}>
          <button
            onClick={() => onSelectLandmark('journey')}
            className="px-3 py-1 rounded-full bg-[#151C2E]/90 border border-[#C4B5FD]/50 text-[11px] font-mono text-[#F1F5F9] whitespace-nowrap shadow-lg backdrop-blur-md hover:border-[#7DD3FC] transition-colors"
          >
            05. Ascension Helix
          </button>
        </Html>
      )}
    </group>
  );
}

// 06. Contact Convergence Portal
function ConvergencePortal({ position, exploreMode, onSelectLandmark }) {
  const r1 = useRef();
  const r2 = useRef();
  const core = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (r1.current) {
      r1.current.rotation.z = t * 0.35;
      r1.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
    if (r2.current) {
      r2.current.rotation.z = -t * 0.28;
      r2.current.rotation.y = Math.cos(t * 0.35) * 0.25;
    }
    if (core.current) {
      const s = 1 + Math.sin(t * 2.2) * 0.1;
      core.current.scale.setScalar(s);
    }
  });

  return (
    <Float speed={1.0} floatIntensity={0.3}>
      <group position={position}>
        <mesh ref={r1}>
          <torusGeometry args={[2.1, 0.025, 16, 100]} />
          <meshStandardMaterial color="#7DD3FC" emissive="#38BDF8" emissiveIntensity={0.65} transparent opacity={0.75} />
        </mesh>
        <mesh ref={r2}>
          <torusGeometry args={[1.55, 0.022, 16, 100]} />
          <meshStandardMaterial color="#A78BFA" emissive="#8B5CF6" emissiveIntensity={0.65} transparent opacity={0.75} />
        </mesh>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial color="#BAE6FD" emissive="#7DD3FC" emissiveIntensity={0.8} wireframe transparent opacity={0.8} />
        </mesh>
        {exploreMode && (
          <Html position={[0, 2.7, 0]} center distanceFactor={10}>
            <button
              onClick={() => onSelectLandmark('contact')}
              className="px-3 py-1 rounded-full bg-[#151C2E]/90 border border-[#7DD3FC]/50 text-[11px] font-mono text-[#F1F5F9] whitespace-nowrap shadow-lg backdrop-blur-md hover:border-[#A78BFA] transition-colors"
            >
              06. Convergence Portal
            </button>
          </Html>
        )}
      </group>
    </Float>
  );
}

// Deep 3D Starfield spanning the entire scroll cosmos
function CosmicField({ count = 650 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cLav = new THREE.Color('#A78BFA');
    const cBlue = new THREE.Color('#7DD3FC');
    const cWhite = new THREE.Color('#E2E8F0');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 34;
      pos[i * 3 + 1] = 8 - Math.random() * 54;
      pos[i * 3 + 2] = -18 + Math.random() * 20;

      const r = Math.random();
      const chosen = r < 0.42 ? cLav : r < 0.84 ? cBlue : cWhite;
      col[i * 3] = chosen.r;
      col[i * 3 + 1] = chosen.g;
      col[i * 3 + 2] = chosen.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.03) * 0.06;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        vertexColors
        transparent
        opacity={0.62}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

// Scroll-choreographed Camera Rig & Explore Mode Controller
function CameraRig({ mouseRef, exploreMode, activeCameraPreset, onPresetSettled }) {
  const { camera, size } = useThree();
  const controlsRef = useRef();
  const targetPos = useRef(new THREE.Vector3(0, 0.1, 7.2));
  const targetLook = useRef(new THREE.Vector3(0, 0.1, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0.1, 0));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (exploreMode) {
      if (activeCameraPreset && controlsRef.current) {
        const lm = LANDMARKS.find((l) => l.id === activeCameraPreset);
        if (lm) {
          const desiredCam = new THREE.Vector3(...lm.cam);
          const desiredTarget = new THREE.Vector3(...lm.pos);
          camera.position.lerp(desiredCam, dt * 3.5);
          controlsRef.current.target.lerp(desiredTarget, dt * 3.5);
          controlsRef.current.update();
          if (camera.position.distanceTo(desiredCam) < 0.08) {
            onPresetSettled?.();
          }
        }
      }
      return;
    }

    // Normal Scroll-Driven Choreography
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);

    const isCompact = size.width < 1024;
    const baseY = -progress * 37.0;
    const parallaxX = (mouseRef.current?.[0] || 0) * (isCompact ? 0.2 : 0.45);
    const parallaxY = (mouseRef.current?.[1] || 0) * (isCompact ? 0.15 : 0.35);

    // Subtle sinusoidal horizontal camera drift along the 3D spine
    const driftX = Math.sin(progress * Math.PI * 3.5) * (isCompact ? 0.25 : 0.85);
    const zoomZ = isCompact ? 8.8 : 7.1 + Math.sin(progress * Math.PI * 2) * 0.55;

    targetPos.current.set(driftX + parallaxX, baseY + parallaxY, zoomZ);
    targetLook.current.set(driftX * 0.4, baseY, 0);

    camera.position.lerp(targetPos.current, 1 - Math.exp(-5.5 * dt));
    currentLook.current.lerp(targetLook.current, 1 - Math.exp(-5.5 * dt));
    camera.lookAt(currentLook.current);
  });

  if (exploreMode) {
    return (
      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.06}
        minDistance={2.8}
        maxDistance={24}
        enablePan
      />
    );
  }

  return null;
}

function FallbackCosmos() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#0B1020]">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-[#A78BFA]/15 via-[#1B2438]/20 to-[#7DD3FC]/15 blur-[140px] rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#7DD3FC]/10 blur-[130px] rounded-full" />
    </div>
  );
}

export default function WorldCanvas3D({
  heroSpinRef,
  exploreMode = false,
  activeCameraPreset = null,
  onPresetSettled,
  onSelectLandmark,
}) {
  const mouseRef = useRef([0, 0]);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch {
      setHasWebGL(false);
    }

    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();

    const handleMouseMove = (e) => {
      mouseRef.current = [
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      ];
    };

    window.addEventListener('resize', checkMobile);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (!hasWebGL) {
    return <FallbackCosmos />;
  }

  const corePos = isMobile ? [0, -0.8, -0.5] : LANDMARKS[0].pos;

  return (
    <div
      className={`fixed inset-0 transition-all duration-500 ${
        exploreMode ? 'z-30 pointer-events-auto cursor-grab active:cursor-grabbing' : 'z-0 pointer-events-none'
      }`}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.1, 7.2], fov: 46, near: 0.1, far: 120 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="w-full h-full"
      >
        <fog attach="fog" args={['#0B1020', 14, 48]} />
        <ambientLight intensity={0.55} />
        <pointLight position={[6, 6, 8]} intensity={1.7} color="#A78BFA" />
        <pointLight position={[-6, -12, 6]} intensity={1.7} color="#7DD3FC" />
        <pointLight position={[5, -24, 6]} intensity={1.5} color="#A78BFA" />
        <pointLight position={[-5, -36, 6]} intensity={1.6} color="#7DD3FC" />

        <CosmicField count={isMobile ? 350 : 680} />

        <QuantumCore
          position={corePos}
          heroSpinRef={heroSpinRef}
          exploreMode={exploreMode}
          onSelectLandmark={onSelectLandmark}
        />
        <IdentityHalo
          position={isMobile ? [0, -7.0, -2.5] : LANDMARKS[1].pos}
          exploreMode={exploreMode}
          onSelectLandmark={onSelectLandmark}
        />
        <SkillConstellation
          position={isMobile ? [0, -14.2, -2.5] : LANDMARKS[2].pos}
          exploreMode={exploreMode}
          onSelectLandmark={onSelectLandmark}
        />
        <ProjectMonoliths
          position={isMobile ? [0, -21.8, -2.5] : LANDMARKS[3].pos}
          exploreMode={exploreMode}
          onSelectLandmark={onSelectLandmark}
        />
        <AscensionHelix
          position={isMobile ? [0, -29.5, -2.5] : LANDMARKS[4].pos}
          exploreMode={exploreMode}
          onSelectLandmark={onSelectLandmark}
        />
        <ConvergencePortal
          position={isMobile ? [0, -37.0, -2.5] : LANDMARKS[5].pos}
          exploreMode={exploreMode}
          onSelectLandmark={onSelectLandmark}
        />

        <CameraRig
          mouseRef={mouseRef}
          exploreMode={exploreMode}
          activeCameraPreset={activeCameraPreset}
          onPresetSettled={onPresetSettled}
        />
      </Canvas>
    </div>
  );
}
