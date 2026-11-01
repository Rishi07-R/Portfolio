import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, FolderGit2, Send, FileDown, Code, Compass } from 'lucide-react';
import Scene3D from './Scene3D';
import ResumeModal from './ResumeModal';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 80;
      const elPosition = el.getBoundingClientRect().top;
      const offsetPos = elPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPos, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-hidden bg-grid-pattern font-sans"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[350px] bg-gradient-to-tr from-violet-600/15 via-purple-600/10 to-cyan-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-violet-600/15 blur-[90px] rounded-full pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-900/80 border border-violet-500/30 text-xs font-mono text-slate-300 mb-6 shadow-lg shadow-violet-950/20 backdrop-blur-md"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span className="tracking-wider uppercase text-[11px] font-semibold text-cyan-300">
                HELLO, I'M
              </span>
            </motion.div>

            {/* Main Name Heading (Space Grotesk, elegant, non-stretched) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="font-heading font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight leading-[1.05]">
                Rishi <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-300">
                  Preetham
                </span>
              </h1>
            </motion.div>

            {/* Professional Title (Inter / Space Grotesk) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-4 flex items-center gap-2 sm:gap-3 flex-wrap justify-center lg:justify-start"
            >
              <span className="font-sans text-sm sm:text-base md:text-lg font-medium text-slate-200">
                Developer.
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>
              <span className="font-sans text-sm sm:text-base md:text-lg font-medium text-violet-300">
                Creator.
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              <span className="font-sans text-sm sm:text-base md:text-lg font-medium text-cyan-300">
                Problem Solver.
              </span>
            </motion.div>

            {/* Introduction paragraph (Inter) */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 text-slate-300 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed font-normal"
            >
              {personalInfo.heroSubtext}
            </motion.p>

            {/* Location & Academic Note (JetBrains Mono) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-4 flex items-center gap-3 text-xs font-mono text-slate-400"
            >
              <div className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                <span>Bengaluru, Karnataka, India</span>
              </div>
              <span>•</span>
              <span className="text-violet-400">REVA University</span>
            </motion.div>

            {/* Action Buttons (Inter) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              {/* Explore My Work */}
              <button
                onClick={() => scrollToSection('projects')}
                className="group relative px-6 py-3 rounded-xl font-medium text-sm text-white overflow-hidden shadow-lg shadow-violet-950/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <span className="relative z-10 flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4" />
                  Explore My Work
                </span>
              </button>

              {/* Let's Connect */}
              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 rounded-xl font-medium text-sm text-slate-200 bg-dark-900/90 hover:bg-dark-850 border border-violet-500/30 hover:border-cyan-400/50 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-md flex items-center gap-2 group"
              >
                <Send className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                <span>Let's Connect</span>
              </button>

              {/* Download Resume */}
              <button
                onClick={() => setResumeOpen(true)}
                className="px-5 py-3 rounded-xl font-medium text-xs sm:text-sm text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-violet-400/40 transition-all duration-300 flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 text-violet-400" />
                <span>Download Resume</span>
              </button>
            </motion.div>
          </div>

          {/* Right 3D Interactive Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[500px]">
              {/* Backglow backdrop */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600/25 via-purple-500/20 to-cyan-500/20 blur-3xl pointer-events-none transform -translate-y-4"></div>
              
              <Scene3D />

              {/* Interactive badge overlay */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-dark-900/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-400 flex items-center gap-2 pointer-events-none">
                <Sparkles className="w-3 h-3 text-cyan-400 animate-spin-slow" />
                <span>Interactive 3D Core • Drag to Rotate</span>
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
          ease: 'easeInOut'
        }}
        onClick={() => scrollToSection('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group z-10"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 group-hover:text-cyan-400 transition-colors">
          Scroll Down
        </span>
        <div className="w-5 h-8 rounded-full border border-violet-500/30 group-hover:border-cyan-400/50 flex justify-center pt-1.5 transition-colors">
          <div className="w-1 h-2 rounded-full bg-gradient-to-b from-cyan-400 to-violet-500 animate-bounce"></div>
        </div>
      </motion.div>

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
