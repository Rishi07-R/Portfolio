import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Move3d } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Journey', href: '#journey' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onEnter3D }) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));

      // Section active detection
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollTo = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pt-4 pb-2 pointer-events-none transition-all duration-300 font-sans">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`relative overflow-hidden pointer-events-auto w-full max-w-6xl mx-auto rounded-2xl transition-all duration-300 px-4 sm:px-6 py-3 flex items-center justify-between border ${
          scrolled
            ? 'bg-[#0B1020]/85 backdrop-blur-xl border-white/[0.08] shadow-2xl shadow-black/50 ring-1 ring-white/5'
            : 'bg-[#0B1020]/45 backdrop-blur-md border-white/[0.08]'
        }`}
      >
        {/* Scroll Progress Bar */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#A78BFA] via-[#C4B5FD] to-[#7DD3FC] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
        {/* Brand Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#home');
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#A78BFA]/15 to-[#7DD3FC]/15 border border-white/10 group-hover:border-[#7DD3FC]/40 transition-all duration-300 shadow-lg shadow-black/30">
            <span className="font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7DD3FC] text-sm">
              {personalInfo.monogram}
            </span>
            <div className="absolute inset-0 rounded-xl bg-[#A78BFA]/10 opacity-0 group-hover:opacity-100 transition-opacity blur-sm" />
          </div>

          <div className="flex flex-col">
            <span className="font-heading font-semibold text-sm tracking-tight text-[#F1F5F9] group-hover:text-[#7DD3FC] transition-colors">
              {personalInfo.name}
            </span>
            <span className="text-[10px] tracking-wider uppercase text-[#94A3B8] flex items-center gap-1 font-mono">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Portfolio
            </span>
          </div>
        </a>

        {/* Desktop Nav Items (Inter) */}
        <div className="hidden md:flex items-center gap-1 bg-[#151C2E]/70 p-1.5 rounded-xl border border-white/[0.06]">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <button
                key={item.name}
                onClick={() => scrollTo(item.href)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium tracking-normal transition-all duration-200 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#A78BFA]/20 via-[#A78BFA]/15 to-[#7DD3FC]/15 border border-[#A78BFA]/30 shadow-sm shadow-[#A78BFA]/10"
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Action Button & Mobile Toggle (Inter) */}
        <div className="flex items-center gap-2.5">
          {onEnter3D && (
            <button
              onClick={onEnter3D}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-[#7DD3FC] hover:text-white bg-[#151C2E]/80 hover:bg-[#1B2438] border border-[#7DD3FC]/30 hover:border-[#7DD3FC]/60 transition-all duration-300"
              title="Enter interactive 3D space view"
            >
              <Move3d className="w-3.5 h-3.5" />
              <span>3D</span>
            </button>
          )}
          <button
            onClick={() => scrollTo('#contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-gradient-to-r from-[#A78BFA] to-[#818CF8] hover:from-[#9677FA] hover:to-[#6366F1] text-white shadow-lg shadow-[#A78BFA]/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-[#F1F5F9] border border-white/10 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#7DD3FC]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute top-20 left-4 right-4 max-w-lg mx-auto bg-[#151C2E]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 shadow-2xl shadow-black/80 md:hidden z-50"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <button
                    key={item.name}
                    onClick={() => scrollTo(item.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left ${
                      isActive
                        ? 'bg-[#1B2438] text-white border border-[#A78BFA]/30'
                        : 'text-[#94A3B8] hover:bg-white/5 hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#7DD3FC]"></span>}
                  </button>
                );
              })}

              <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
                {onEnter3D && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onEnter3D();
                    }}
                    className="w-full py-2.5 rounded-xl text-center text-sm font-mono bg-[#1B2438] text-[#7DD3FC] border border-[#7DD3FC]/30 flex items-center justify-center gap-2"
                  >
                    <Move3d className="w-4 h-4" />
                    <span>Explore 3D Space</span>
                  </button>
                )}
                <button
                  onClick={() => scrollTo('#contact')}
                  className="w-full py-2.5 rounded-xl text-center text-sm font-medium bg-gradient-to-r from-[#A78BFA] to-[#818CF8] text-white shadow-md shadow-[#A78BFA]/20"
                >
                  Let's Connect
                </button>
                <div className="text-center text-xs text-[#94A3B8] font-mono py-1">
                  Bengaluru, Karnataka, India
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
