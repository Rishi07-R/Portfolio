import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, X, ArrowDownRight, Move3d } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import WorldCanvas3D, { LANDMARKS } from './components/WorldCanvas3D';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [exploreMode, setExploreMode] = useState(false);
  const [activeCameraPreset, setActiveCameraPreset] = useState('home');
  const [focusedLandmark, setFocusedLandmark] = useState('home');
  const heroSpinRef = useRef({ vx: 0, vy: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 750);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!exploreMode) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setExploreMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [exploreMode]);

  const enterExploreMode = (initialLandmark = 'home') => {
    setFocusedLandmark(initialLandmark);
    setActiveCameraPreset(initialLandmark);
    setExploreMode(true);
  };

  const jumpToSectionFrom3D = (sectionId) => {
    setExploreMode(false);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        const navOffset = 80;
        const offsetPos = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
        window.scrollTo({ top: offsetPos, behavior: 'smooth' });
      }
    }, 120);
  };

  return (
    <div className="relative min-h-screen bg-[#0B1020] text-[#F1F5F9] selection:bg-[#A78BFA]/25 selection:text-[#7DD3FC] font-sans">
      {/* Persistent Full-Viewport 3D WebGL Universe */}
      <WorldCanvas3D
        heroSpinRef={heroSpinRef}
        exploreMode={exploreMode}
        activeCameraPreset={activeCameraPreset}
        onPresetSettled={() => setActiveCameraPreset(null)}
        onSelectLandmark={(id) => {
          setFocusedLandmark(id);
          setActiveCameraPreset(id);
        }}
      />

      {/* Noise Texture Overlay */}
      <div className="noise-overlay pointer-events-none" />

      {/* Custom Desktop Cursor */}
      <CustomCursor />

      {/* Initial Entrance Splash Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1020]"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-[#151C2E] border border-white/10 shadow-xl shadow-black/40">
                <span className="font-heading font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7DD3FC] animate-pulse">
                  RP
                </span>
                <div className="absolute inset-0 rounded-2xl border border-[#7DD3FC]/20 animate-ping opacity-20"></div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7DD3FC] animate-bounce"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4B5FD] animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Explore Mode HUD Overlay */}
      <AnimatePresence>
        {exploreMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 pointer-events-none flex flex-col justify-between p-4 sm:p-6"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3">
              <div className="pointer-events-auto inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#151C2E]/85 backdrop-blur-xl border border-white/15 shadow-xl text-xs font-mono text-[#F1F5F9]">
                <Move3d className="w-4 h-4 text-[#7DD3FC]" />
                <span>3D Space Explorer</span>
                <span className="hidden sm:inline text-[#94A3B8]">• Drag to Orbit • Scroll to Zoom • Right-Drag to Pan</span>
              </div>

              <button
                onClick={() => setExploreMode(false)}
                className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#151C2E]/90 hover:bg-[#1B2438] backdrop-blur-xl border border-[#A78BFA]/40 hover:border-[#7DD3FC] text-xs font-medium text-[#F1F5F9] shadow-xl transition-all"
              >
                <X className="w-4 h-4 text-[#7DD3FC]" />
                <span>Exit 3D View</span>
              </button>
            </div>

            {/* Bottom Landmark Teleport Dock */}
            <div className="flex flex-col items-center gap-2.5">
              <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 p-2 rounded-2xl bg-[#151C2E]/85 backdrop-blur-xl border border-white/15 shadow-2xl max-w-full">
                {LANDMARKS.map((lm) => {
                  const isActive = focusedLandmark === lm.id;
                  return (
                    <button
                      key={lm.id}
                      onClick={() => {
                        setFocusedLandmark(lm.id);
                        setActiveCameraPreset(lm.id);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-mono transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-[#A78BFA]/30 to-[#7DD3FC]/25 text-white border border-[#7DD3FC]/50'
                          : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-white/5'
                      }`}
                    >
                      {lm.label}
                    </button>
                  );
                })}
                <div className="h-5 w-px bg-white/10 mx-1 hidden sm:block" />
                <button
                  onClick={() => jumpToSectionFrom3D(focusedLandmark)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[11px] font-medium bg-gradient-to-r from-[#A78BFA] to-[#818CF8] text-white shadow-md hover:brightness-110 transition-all"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Open Section</span>
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Glass Navbar */}
      <div className={`transition-opacity duration-500 ${exploreMode ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <Navbar onEnter3D={() => enterExploreMode('home')} />
      </div>

      {/* Main Content Sections */}
      <main
        className={`relative z-10 flex flex-col transition-all duration-500 ${
          exploreMode ? 'opacity-0 pointer-events-none scale-[0.98]' : 'opacity-100 scale-100'
        }`}
      >
        <Hero heroSpinRef={heroSpinRef} onEnter3D={() => enterExploreMode('home')} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Journey />
        <Contact />
      </main>

      {/* Footer */}
      <div className={`relative z-10 transition-opacity duration-500 ${exploreMode ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <Footer />
      </div>
    </div>
  );
}
