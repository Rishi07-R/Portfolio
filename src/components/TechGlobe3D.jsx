import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles, Move3d } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export default function TechGlobe3D() {
  const containerRef = useRef(null);
  const rotationRef = useRef({ rx: 0.25, ry: 0, vx: 0.0015, vy: 0.005 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const [hovered, setHovered] = useState(null);
  const [nodesState, setNodesState] = useState([]);

  const basePoints = useMemo(() => {
    const allSkills = skillsData.flatMap((cat) =>
      cat.skills.map((s) => ({ ...s, category: cat.category }))
    );
    const total = allSkills.length;
    return allSkills.map((skill, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        ...skill,
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
      };
    });
  }, []);

  useEffect(() => {
    let frameId;
    const radius = 128;

    const animate = () => {
      const rot = rotationRef.current;
      if (!dragRef.current.active) {
        rot.ry += rot.vy;
        rot.rx += rot.vx;
        // Gently settle back toward smooth idle spin speed
        rot.vx += (0.0008 - rot.vx) * 0.02;
        rot.vy += (0.0045 - rot.vy) * 0.02;
      }

      const cosX = Math.cos(rot.rx);
      const sinX = Math.sin(rot.rx);
      const cosY = Math.cos(rot.ry);
      const sinY = Math.sin(rot.ry);

      const projected = basePoints.map((pt) => {
        // Rotate around Y
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.z * cosY + pt.x * sinY;
        // Rotate around X
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + pt.y * sinX;

        const depth = (z2 + 1) / 2; // 0 (back) -> 1 (front)
        const scale = 0.72 + depth * 0.45;
        const opacity = 0.3 + depth * 0.7;

        return {
          ...pt,
          px: x1 * radius,
          py: y2 * radius,
          pz: z2,
          scale,
          opacity,
        };
      });

      setNodesState(projected);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [basePoints]);

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    rotationRef.current.ry += dx * 0.008;
    rotationRef.current.rx -= dy * 0.008;
    rotationRef.current.vy = dx * 0.0025;
    rotationRef.current.vx = -dy * 0.0025;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="mb-12 rounded-3xl p-6 sm:p-8 bg-[#151C2E]/75 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/30 overflow-hidden relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left info readout */}
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2438] border border-white/10 text-[11px] font-mono text-[#7DD3FC]">
            <Move3d className="w-3.5 h-3.5 text-[#A78BFA]" />
            <span>INTERACTIVE 3D SKILL SPHERE</span>
          </div>

          <h3 className="font-heading font-bold text-2xl text-[#F1F5F9] tracking-tight">
            Drag &amp; Spin My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7DD3FC]">
              Tech Orbit.
            </span>
          </h3>

          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            Grab the 3D sphere to inspect the languages, frameworks, and tools powering my projects—or hover any node for details.
          </p>

          {/* Active / Hovered Skill Inspector */}
          <div className="p-4 rounded-2xl bg-[#0B1020]/80 border border-white/10 min-h-[82px] flex flex-col justify-center">
            {hovered ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading font-bold text-base text-[#F1F5F9]">
                    {hovered.name}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#1B2438] text-[#7DD3FC] border border-white/10">
                    {hovered.category}
                  </span>
                </div>
                <p className="text-xs font-mono text-[#A78BFA] mt-1">{hovered.tag}</p>
              </>
            ) : (
              <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                <Sparkles className="w-4 h-4 text-[#7DD3FC] shrink-0" />
                <span>Hover a floating skill node to inspect its role.</span>
              </div>
            )}
          </div>
        </div>

        {/* Right 3D Sphere Stage */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="lg:col-span-7 relative h-[320px] sm:h-[340px] flex items-center justify-center select-none touch-none cursor-grab active:cursor-grabbing"
        >
          {/* Ambient orbital halo */}
          <div className="absolute w-64 h-64 rounded-full border border-dashed border-[#A78BFA]/20 pointer-events-none animate-spin-very-slow" />
          <div className="absolute w-48 h-48 rounded-full border border-[#7DD3FC]/15 pointer-events-none" />
          <div className="absolute w-40 h-40 rounded-full bg-gradient-to-tr from-[#A78BFA]/15 to-[#7DD3FC]/15 blur-2xl pointer-events-none" />

          {/* Projected 3D Skill Pills */}
          <div className="relative w-0 h-0">
            {nodesState.map((node) => {
              const isSelected = hovered?.name === node.name;
              return (
                <button
                  key={node.name}
                  type="button"
                  onMouseEnter={() => setHovered(node)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(node)}
                  style={{
                    transform: `translate3d(${node.px}px, ${node.py}px, 0) translate(-50%, -50%) scale(${
                      isSelected ? node.scale * 1.16 : node.scale
                    })`,
                    opacity: isSelected ? 1 : node.opacity,
                    zIndex: Math.round((node.pz + 1) * 50) + (isSelected ? 30 : 0),
                  }}
                  className={`absolute px-3 py-1.5 rounded-xl font-mono text-xs whitespace-nowrap transition-colors border shadow-lg backdrop-blur-md ${
                    isSelected
                      ? 'bg-[#1B2438] text-white border-[#7DD3FC] shadow-[#7DD3FC]/25'
                      : 'bg-[#151C2E]/90 text-[#F1F5F9] border-white/10 hover:border-[#A78BFA]/60'
                  }`}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full mr-1.5 align-middle"
                    style={{ backgroundColor: node.color || '#7DD3FC' }}
                  />
                  {node.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
