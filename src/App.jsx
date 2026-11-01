import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial loading sequence
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0B1020] text-[#F1F5F9] selection:bg-[#A78BFA]/20 selection:text-[#7DD3FC] font-sans">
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

      {/* Floating Glass Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Journey />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
