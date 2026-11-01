import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-dark-950 border-t border-white/5 pt-16 pb-12 overflow-hidden text-slate-400 font-sans">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-violet-600/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/5 items-start">
          
          {/* Brand & Monogram column */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600/20 to-cyan-500/20 border border-violet-500/30 shadow-md shadow-violet-900/30">
                <span className="font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 text-sm">
                  {personalInfo.monogram}
                </span>
              </div>
              <span className="font-heading font-semibold text-lg text-white tracking-tight">
                {personalInfo.name}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed font-normal">
              Computer Science & Engineering student specializing in AI & ML, software development, and modern web applications. Based in Bengaluru, Karnataka, India.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-dark-900 border border-white/10 hover:border-violet-500/40 hover:text-white flex items-center justify-center transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-dark-900 border border-white/10 hover:border-cyan-500/40 hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn Profile (Placeholder)"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="w-9 h-9 rounded-xl bg-dark-900 border border-white/10 hover:border-violet-500/40 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Email Direct (Placeholder)"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation column */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-semibold mb-4">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-400 hover:text-cyan-300 transition-colors py-1 flex items-center gap-1.5 font-normal"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Back to top & Academic summary */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between space-y-4">
            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-xl bg-dark-900 hover:bg-dark-850 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-slate-300 hover:text-white transition-all flex items-center gap-2 group w-fit"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-cyan-400" />
            </button>

            <div className="text-xs font-mono text-slate-500 md:text-right">
              <div>REVA University • NMIT Alumni</div>
              <div className="text-[11px] text-slate-400 mt-1">Bengaluru, Karnataka, India</div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Crafted with</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 font-semibold">React, Three.js & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
