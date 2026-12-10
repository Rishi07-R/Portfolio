import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FolderGit2, Send, FileDown, Compass, Move3d } from 'lucide-react';
import ResumeModal from './ResumeModal';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ heroSpinRef, onEnter3D }) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isDraggingCore, setIsDraggingCore] = useState(false);
  const dragLast = useRef({ x: 0, y: 0 });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 80;
      const elPosition = el.getBoundingClientRect().top;
      const offsetPos = elPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPos, behavior: 'smooth' });
    }
  };

  const handlePointerDown = (e) => {
    setIsDraggingCore(true);
    dragLast.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingCore || !heroSpinRef?.current) return;
    const dx = e.clientX - dragLast.current.x;
    const dy = e.clientY - dragLast.current.y;
    dragLast.current = { x: e.clientX, y: e.clientY };

    heroSpinRef.current.vy = dx * 0.012;
    heroSpinRef.current.vx = dy * 0.012;
    heroSpinRef.current.ry += dx * 0.008;
    heroSpinRef.current.rx += dy * 0.008;
  };

  const handlePointerUp = () => {
    setIsDraggingCore(false);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-hidden bg-grid-pattern font-sans"
    >
      {/* Subtle ambient vignette so text stays ultra-crisp over the 3D cosmos */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[350px] bg-[#0B1020]/55 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151C2E]/85 border border-white/10 text-xs font-mono text-[#94A3B8] mb-6 shadow-lg shadow-black/20 backdrop-blur-md"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7DD3FC] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7DD3FC]"></span>
              </span>
              <span className="tracking-wider uppercase text-[11px] font-semibold text-[#7DD3FC]">
                HELLO, I'M
              </span>
            </motion.div>

            {/* Main Name Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="font-heading font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F1F5F9] tracking-tight leading-[1.05] drop-shadow-[0_4px_24px_rgba(11,16,32,0.85)]">
                Rishi <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] via-[#C4B5FD] to-[#7DD3FC]">
                  Preetham
                </span>
              </h1>
            </motion.div>

            {/* Professional Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-4 flex items-center gap-2 sm:gap-3 flex-wrap justify-center lg:justify-start"
            >
              <span className="font-sans text-sm sm:text-base md:text-lg font-medium text-[#F1F5F9]">
                Developer.
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]"></span>
              <span className="font-sans text-sm sm:text-base md:text-lg font-medium text-[#A78BFA]">
                Creator.
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#7DD3FC]"></span>
              <span className="font-sans text-sm sm:text-base md:text-lg font-medium text-[#7DD3FC]">
                Problem Solver.
              </span>
            </motion.div>

            {/* Introduction paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 text-[#94A3B8] text-sm sm:text-base md:text-lg max-w-xl leading-relaxed font-normal"
            >
              {personalInfo.heroSubtext}
            </motion.p>

            {/* Location & Academic Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-4 flex items-center gap-3 text-xs font-mono text-[#94A3B8]"
            >
              <div className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#7DD3FC]" />
                <span>{personalInfo.location}</span>
              </div>
              <span>•</span>
              <span className="text-[#A78BFA]">REVA University</span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5"
            >
              <button
                onClick={() => scrollToSection('projects')}
                className="group relative px-6 py-3 rounded-xl font-medium text-sm text-white overflow-hidden shadow-lg shadow-[#A78BFA]/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-[#A78BFA] to-[#818CF8] hover:from-[#9677FA] hover:to-[#6366F1]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4" />
                  Explore My Work
                </span>
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 rounded-xl font-medium text-sm text-[#F1F5F9] bg-[#151C2E]/85 hover:bg-[#1B2438] backdrop-blur-md border border-white/10 hover:border-[#7DD3FC]/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-md flex items-center gap-2 group"
              >
                <Send className="w-4 h-4 text-[#7DD3FC] group-hover:translate-x-0.5 transition-transform" />
                <span>Let's Connect</span>
              </button>

              <button
                onClick={() => setResumeOpen(true)}
                className="px-5 py-3 rounded-xl font-medium text-xs sm:text-sm text-[#94A3B8] hover:text-[#F1F5F9] bg-[#151C2E]/70 hover:bg-[#1B2438] backdrop-blur-md border border-white/10 hover:border-[#A78BFA]/40 transition-all duration-300 flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 text-[#A78BFA]" />
                <span>Resume</span>
              </button>

              <button
                onClick={onEnter3D}
                className="px-4 py-3 rounded-xl font-mono text-xs text-[#7DD3FC] hover:text-white bg-[#151C2E]/75 hover:bg-[#1B2438] backdrop-blur-md border border-[#7DD3FC]/30 hover:border-[#7DD3FC] transition-all duration-300 flex items-center gap-2 shadow-md shadow-[#7DD3FC]/10"
              >
                <Move3d className="w-4 h-4" />
                <span>3D Free-Roam</span>
              </button>
            </motion.div>
          </div>

          {/* Right Transparent Interactive 3D Stage over WorldCanvas3D Quantum Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative w-full max-w-[480px] h-[360px] sm:h-[440px] lg:h-[500px] rounded-3xl select-none touch-none flex items-end justify-center pb-4 transition-colors ${
                isDraggingCore ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* Subtle holographic HUD reticles framing the 3D Quantum Core */}
              <span className="absolute top-4 left-4 w-5 h-5 border-t border-l border-[#A78BFA]/35 rounded-tl-lg pointer-events-none" />
              <span className="absolute top-4 right-4 w-5 h-5 border-t border-r border-[#7DD3FC]/35 rounded-tr-lg pointer-events-none" />
              <span className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#7DD3FC]/35 rounded-bl-lg pointer-events-none" />
              <span className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#A78BFA]/35 rounded-br-lg pointer-events-none" />

              {/* Interactive Controls Pill */}
              <div className="px-4 py-1.5 rounded-full bg-[#151C2E]/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-[#94A3B8] flex items-center gap-2 shadow-md">
                <Sparkles className="w-3 h-3 text-[#7DD3FC] animate-spin-very-slow" />
                <span>Drag to Spin 3D Core</span>
                <span className="text-white/20">|</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnter3D?.();
                  }}
                  className="text-[#7DD3FC] hover:text-white underline decoration-[#7DD3FC]/40 underline-offset-2 transition-colors"
                >
                  Free-Roam
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        onClick={() => scrollToSection('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group z-10"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#94A3B8] group-hover:text-[#7DD3FC] transition-colors">
          Scroll to Fly
        </span>
        <div className="w-5 h-8 rounded-full border border-white/10 group-hover:border-[#7DD3FC]/40 flex justify-center pt-1.5 transition-colors">
          <div className="w-1 h-2 rounded-full bg-gradient-to-b from-[#7DD3FC] to-[#A78BFA] animate-bounce"></div>
        </div>
      </motion.div>

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
