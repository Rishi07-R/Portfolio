import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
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
    <footer className="relative bg-[#070A14]/85 backdrop-blur-xl border-t border-white/[0.06] pt-16 pb-12 overflow-hidden text-[#94A3B8] font-sans">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#A78BFA]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/[0.06] items-start">
          
          {/* Brand & Monogram column */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#A78BFA]/15 to-[#7DD3FC]/15 border border-white/10 shadow-md">
                <span className="font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7DD3FC] text-sm">
                  {personalInfo.monogram}
                </span>
              </div>
              <span className="font-heading font-semibold text-lg text-[#F1F5F9] tracking-tight">
                {personalInfo.name}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#94A3B8] max-w-sm leading-relaxed font-normal">
              Computer Science & Engineering student specializing in AI & ML, software development, and modern web applications. Based in Bengaluru, Karnataka, India.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#151C2E] border border-white/10 hover:border-white/20 text-[#94A3B8] hover:text-[#F1F5F9] flex items-center justify-center transition-colors shadow-sm"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4 text-[#A78BFA]" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#151C2E] border border-white/10 hover:border-white/20 text-[#94A3B8] hover:text-[#F1F5F9] flex items-center justify-center transition-colors shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 text-[#7DD3FC]" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="w-9 h-9 rounded-xl bg-[#151C2E] border border-white/10 hover:border-white/20 text-[#94A3B8] hover:text-[#F1F5F9] flex items-center justify-center transition-colors shadow-sm"
                aria-label="Email Rishi Preetham"
              >
                <Mail className="w-4 h-4 text-[#A78BFA]" />
              </a>
            </div>
          </div>

          {/* Quick Navigation column */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9] font-semibold mb-4">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-[#94A3B8] hover:text-[#7DD3FC] transition-colors py-1 flex items-center gap-1.5 font-normal"
                >
                  <span className="w-1 h-1 rounded-full bg-white/20"></span>
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Back to top & Academic summary */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between space-y-4">
            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-xl bg-[#151C2E] hover:bg-[#1B2438] border border-white/10 hover:border-[#7DD3FC]/40 text-xs font-mono text-[#94A3B8] hover:text-[#F1F5F9] transition-all flex items-center gap-2 group w-fit shadow-sm"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-[#7DD3FC]" />
            </button>

            <div className="text-xs font-mono text-[#94A3B8] md:text-right">
              <div>REVA University • NMIT Alumni</div>
              <div className="text-[11px] text-[#94A3B8] mt-1">Bengaluru, Karnataka, India</div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#94A3B8] font-mono gap-4">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Crafted with</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7DD3FC] font-semibold">React, Three.js & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
