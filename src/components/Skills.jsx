import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Terminal, 
  Layers, 
  Database, 
  Wrench, 
  Code2, 
  FileCode2, 
  Binary, 
  Layout, 
  Palette, 
  Zap, 
  GitBranch, 
  Github, 
  Server
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

// Custom Tech SVGs for authentic representation
const TechIcon = ({ name, className = "w-6 h-6" }) => {
  switch (name) {
    case 'C':
      return (
        <span className="font-mono font-black text-lg text-blue-400">
          C
        </span>
      );
    case 'Python':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M11.87 2c-3.1 0-5.18.36-5.18 2.05v2.22h5.27v.74H4.55C2.86 7.01 2 8.78 2 11.23c0 2.45.92 4.1 2.55 4.1h1.53v-2.05c0-1.74 1.48-3.07 3.22-3.07h5.27c1.47 0 2.65-1.18 2.65-2.65V4.67c0-1.69-2.08-2.67-5.35-2.67zm-2.8 1.48c.45 0 .82.37.82.82 0 .45-.37.82-.82.82-.45 0-.82-.37-.82-.82 0-.45.37-.82.82-.82z" fill="#387eb8"/>
          <path d="M12.13 22c3.1 0 5.18-.36 5.18-2.05v-2.22h-5.27v-.74h7.41c1.69 0 2.55-1.77 2.55-4.22 0-2.45-.92-4.1-2.55-4.1h-1.53v2.05c0 1.74-1.48 3.07-3.22 3.07H9.47c-1.47 0-2.65 1.18-2.65 2.65v2.89c0 1.69 2.08 2.67 5.31 2.67zm2.8-1.48c-.45 0-.82-.37-.82-.82 0-.45.37-.82.82-.82.45 0 .82.37.82.82 0 .45-.37.82-.82.82z" fill="#ffe052"/>
        </svg>
      );
    case 'JavaScript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#F7DF1E"/>
          <path d="M7 17.5c.5.8 1.4 1.3 2.5 1.3 1.5 0 2.3-.8 2.3-2.5v-7.1H9.8v7.1c0 .7-.3 1-1 1-.4 0-.8-.2-1-.5l-.8.7zm8.5.2c1.3 0 2.2-.6 2.8-1.6l-1.6-.9c-.4.6-.8.9-1.2.9-.6 0-1-.3-1-.8 0-.6.4-.8 1.4-1.2 1.6-.6 2.4-1.3 2.4-2.6 0-1.4-1.1-2.4-2.6-2.4-1.3 0-2.2.6-2.8 1.7l1.5.9c.3-.6.7-.9 1.3-.9.5 0 .9.3.9.7 0 .5-.4.7-1.3 1.1-1.6.6-2.4 1.4-2.4 2.7 0 1.5 1.1 2.5 2.6 2.5z" fill="#000000"/>
        </svg>
      );
    case 'React':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.5">
          <ellipse cx="12" cy="12" rx="4" ry="11" transform="rotate(30 12 12)"/>
          <ellipse cx="12" cy="12" rx="4" ry="11" transform="rotate(90 12 12)"/>
          <ellipse cx="12" cy="12" rx="4" ry="11" transform="rotate(150 12 12)"/>
          <circle cx="12" cy="12" r="2" fill="#61DAFB"/>
        </svg>
      );
    case 'Vite':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M20.2 3.8l-8.1 16.7c-.2.4-.8.4-1 0L3.8 3.8c-.3-.5.1-1.1.7-1.1h15c.6 0 1 .6.7 1.1z" fill="url(#vite-grad)"/>
          <path d="M13.8 2.5L7.2 12.3c-.2.3.1.7.5.7h3.8l-1.9 6.5c-.2.7.7 1.1 1.2.5l6.5-9.8c.2-.3-.1-.7-.5-.7h-3.8l1.9-6.5c.2-.7-.7-1.1-1.1-.5z" fill="#FFD62E"/>
          <defs>
            <linearGradient id="vite-grad" x1="4" y1="2" x2="20" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#41D1FF"/>
              <stop offset="1" stopColor="#BD34FE"/>
            </linearGradient>
          </defs>
        </svg>
      );
    case 'Supabase':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12.8 2.3c-.5-.7-1.6-.4-1.7.5l-2.6 10.7c-.1.5.3 1 1 1h5.8l-7.1 7.2c-.6.6 0 1.6.8 1.4l11.4-8.8c.6-.4.4-1.4-.4-1.4h-5.8l3.1-8.6c.2-.7-.4-1.5-1.5-1.5l-3-.5z" fill="#3ECF8E"/>
        </svg>
      );
    case 'HTML':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M3 2l1.6 18 7.4 2 7.4-2L21 2H3zm14.3 6.6h-6.8v2.2h6.5l-.6 6.8-4.4 1.2-4.4-1.2-.3-3.4h2.2l.2 1.6 2.3.6 2.3-.6.3-2.6H7.9l-.5-6.8h10.2l-.3 2.2z" fill="#E34F26"/>
        </svg>
      );
    case 'CSS':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M3 2l1.6 18 7.4 2 7.4-2L21 2H3zm14.3 6.6h-6.8v2.2h6.5l-.6 6.8-4.4 1.2-4.4-1.2-.3-3.4h2.2l.2 1.6 2.3.6 2.3-.6.3-2.6H7.9l-.5-6.8h10.2l-.3 2.2z" fill="#1572B6"/>
        </svg>
      );
    case 'Git':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M21.6 10.9L13.1 2.4a1.8 1.8 0 00-2.5 0L8.8 4.2l3.2 3.2a2.1 2.1 0 012.7 2.7l3.1 3.1a2.1 2.1 0 11-1.3 1.3l-2.9-2.9v4.2a2.1 2.1 0 11-1.8 0V9.8a2.1 2.1 0 01-1.1-2.7L7.5 3l-5.1 5.1a1.8 1.8 0 000 2.5l8.5 8.5c.7.7 1.8.7 2.5 0l8.2-8.2c.7-.7.7-1.8 0-2.5z" fill="#F05032"/>
        </svg>
      );
    case 'GitHub':
      return <Github className={className + " text-white"} />;
    case 'Visual Studio Code':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M17.6 2.4l-9.8 8.1-4-3.1L2 8.7l4.3 3.3L2 15.3l1.8 1.3 4-3.1 9.8 8.1c.6.5 1.5.2 1.7-.6L22 4.2c.2-.8-.7-1.4-1.4-1l-3 1.2z" fill="#007ACC"/>
        </svg>
      );
    default:
      return <Code2 className={className + " text-violet-400"} />;
  }
};

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="relative py-24 sm:py-32 bg-dark-900 overflow-hidden font-sans">
      {/* Background ambient gradient lighting */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-violet-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono mb-3"
          >
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>CORE TOOLKIT & CAPABILITIES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight"
          >
            Technologies I <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">Work With.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base max-w-2xl mt-4 leading-relaxed font-normal"
          >
            Modern languages, libraries, and developer tools powering my software projects and explorations.
          </motion.p>
        </div>

        {/* 4 Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillsData.map((category, catIndex) => {
            const isVioletTheme = catIndex % 2 === 0;

            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: catIndex * 0.12 }}
                className={`group relative rounded-3xl p-6 sm:p-8 bg-dark-950/70 backdrop-blur-xl border transition-all duration-300 ${
                  isVioletTheme
                    ? 'border-violet-500/20 hover:border-violet-500/40 shadow-xl hover:shadow-violet-950/30'
                    : 'border-cyan-500/20 hover:border-cyan-500/40 shadow-xl hover:shadow-cyan-950/30'
                }`}
              >
                {/* Category Header */}
                <div className="flex items-start justify-between mb-6 pb-4 border-b border-white/5">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                        isVioletTheme ? 'bg-violet-500/10 text-violet-300 border border-violet-500/20' : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20'
                      }`}>
                        Category 0{catIndex + 1}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-white tracking-tight">
                      {category.category}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 font-normal">
                      {category.description}
                    </p>
                  </div>

                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${
                    isVioletTheme
                      ? 'bg-violet-600/15 border-violet-500/30 text-violet-300'
                      : 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
                  }`}>
                    {catIndex === 0 && <Terminal className="w-5 h-5" />}
                    {catIndex === 1 && <Layers className="w-5 h-5" />}
                    {catIndex === 2 && <Database className="w-5 h-5" />}
                    {catIndex === 3 && <Wrench className="w-5 h-5" />}
                  </div>
                </div>

                {/* Skill Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      whileHover={{ scale: 1.02 }}
                      className="p-3.5 rounded-2xl bg-dark-900/90 border border-white/5 hover:border-white/15 transition-all duration-200 flex items-center gap-3.5 group/item cursor-default"
                    >
                      <div className="w-10 h-10 rounded-xl bg-dark-950 flex items-center justify-center border border-white/10 group-hover/item:border-violet-400/40 shadow-sm shrink-0 transition-colors">
                        <TechIcon name={skill.name} className="w-5 h-5" />
                      </div>

                      <div className="flex flex-col min-w-0">
                        <span className="font-medium text-sm text-slate-100 group-hover/item:text-white transition-colors truncate">
                          {skill.name}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono truncate">
                          {skill.tag}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Subtle bottom indicator */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Standard Toolchain</span>
                  <span className="text-slate-400 font-mono">{category.skills.length} Technologies</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quality assurance banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-4 rounded-2xl bg-gradient-to-r from-dark-950 via-dark-850 to-dark-950 border border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3 text-center sm:text-left"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>Committed to clean syntax, modular component architecture, and modern best practices.</span>
          </div>
          <span className="font-mono text-slate-400 text-[11px]">No arbitrary proficiency scores • Real practical code</span>
        </motion.div>

      </div>
    </section>
  );
}
