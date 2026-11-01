import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  GraduationCap, 
  Code2, 
  Cpu, 
  Compass, 
  Sparkles, 
  Terminal, 
  Layers, 
  Flame,
  CheckCircle2,
  Camera
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#0B1020] overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#A78BFA]/8 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#7DD3FC]/8 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151C2E] border border-white/10 text-[#A78BFA] text-xs font-mono mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#7DD3FC]" />
            <span>DISCOVER MY STORY</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F1F5F9] tracking-tight"
          >
            Beyond the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7DD3FC]">Code.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#94A3B8] text-sm sm:text-base max-w-2xl mt-4 leading-relaxed font-normal"
          >
            A blend of academic rigor, self-directed exploration, and a passion for engineering functional software.
          </motion.p>
        </div>

        {/* Main Grid: Profile Visuals + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Profile Card / Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-md rounded-3xl p-1 bg-gradient-to-b from-[#A78BFA]/20 via-white/5 to-[#7DD3FC]/20 shadow-2xl shadow-black/40">
              <div className="relative w-full rounded-[22px] bg-[#151C2E] backdrop-blur-xl p-6 sm:p-8 flex flex-col items-center overflow-hidden border border-white/10">
                
                {/* Futuristic Photo Placeholder Area */}
                <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-2xl p-1 bg-gradient-to-tr from-[#A78BFA]/20 via-white/5 to-[#7DD3FC]/20 group">
                  <div className="w-full h-full rounded-[14px] bg-[#0B1020] border border-white/10 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                    {/* Corner Reticles */}
                    <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#A78BFA]"></span>
                    <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#7DD3FC]"></span>
                    <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#7DD3FC]"></span>
                    <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#A78BFA]"></span>

                    {/* Monogram Silhouette (Space Grotesk) */}
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#A78BFA]/15 to-[#7DD3FC]/15 border border-white/10 flex items-center justify-center shadow-inner mb-3">
                      <span className="font-heading font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7DD3FC]">
                        RP
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1B2438] border border-white/10 text-[10px] font-mono text-[#A78BFA] mb-1">
                      <Camera className="w-3 h-3 text-[#7DD3FC]" />
                      <span>Profile Photograph</span>
                    </div>
                    <span className="text-[11px] text-[#94A3B8] font-mono">
                      Reserved Placeholder Area
                    </span>
                  </div>
                </div>

                {/* Identity beneath photo */}
                <div className="text-center mt-6">
                  <h3 className="font-heading font-bold text-xl text-[#F1F5F9]">
                    {personalInfo.name}
                  </h3>
                  <p className="text-xs font-mono text-[#7DD3FC] mt-1">
                    {personalInfo.title}
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-2 flex items-center justify-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-[#A78BFA]" />
                    <span>{personalInfo.location}</span>
                  </p>
                </div>

                {/* Quick Info Grid (JetBrains Mono labels) */}
                <div className="w-full mt-6 grid grid-cols-2 gap-2 pt-6 border-t border-white/10 text-left">
                  <div className="bg-[#1B2438] p-3 rounded-xl border border-white/[0.06]">
                    <span className="text-[10px] uppercase font-mono text-[#94A3B8] block">Degree</span>
                    <span className="text-xs font-semibold text-[#F1F5F9]">B.Tech (AI & ML)</span>
                  </div>
                  <div className="bg-[#1B2438] p-3 rounded-xl border border-white/[0.06]">
                    <span className="text-[10px] uppercase font-mono text-[#94A3B8] block">Institution</span>
                    <span className="text-xs font-semibold text-[#F1F5F9]">REVA University</span>
                  </div>
                  <div className="bg-[#1B2438] p-3 rounded-xl border border-white/[0.06]">
                    <span className="text-[10px] uppercase font-mono text-[#94A3B8] block">Foundation</span>
                    <span className="text-xs font-semibold text-[#F1F5F9]">NMIT (Diploma CSE)</span>
                  </div>
                  <div className="bg-[#1B2438] p-3 rounded-xl border border-white/[0.06]">
                    <span className="text-[10px] uppercase font-mono text-[#94A3B8] block">Specialization</span>
                    <span className="text-xs font-semibold text-[#7DD3FC]">Software & Web</span>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Narrative & Interests */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            {/* Direct Prompt Introduction (Inter) */}
            <div className="bg-[#151C2E] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 relative shadow-lg shadow-black/20">
              <div className="absolute top-4 right-4 text-white/5">
                <Terminal className="w-12 h-12" />
              </div>
              <h3 className="font-heading font-bold text-lg sm:text-xl text-[#F1F5F9] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#A78BFA]"></span>
                The Journey & Mindset
              </h3>
              
              <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed font-normal">
                I'm Rishi Preetham, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. My journey started with a Diploma in Computer Science and Engineering, and I'm currently pursuing my B.Tech at REVA University.
              </p>
              
              <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed font-normal">
                I'm passionate about software development, programming, web technologies, and exploring innovative ideas. I enjoy building practical applications, learning new technologies, and improving my problem-solving skills through hands-on development.
              </p>
            </div>

            {/* Interest Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Technical Interests */}
              <div className="bg-[#151C2E] rounded-2xl p-5 border border-white/10 shadow-md">
                <div className="w-10 h-10 rounded-xl bg-[#1B2438] border border-white/10 flex items-center justify-center text-[#A78BFA] mb-3">
                  <Cpu className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-[#F1F5F9] text-base mb-1.5">
                  Technical Interests
                </h4>
                <ul className="text-xs text-[#94A3B8] space-y-2 font-normal">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0 mt-0.5" />
                    <span>Artificial Intelligence & Machine Learning foundations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0 mt-0.5" />
                    <span>Algorithms, procedural logic & C/Python scripting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0 mt-0.5" />
                    <span>Modern cloud architectures & Supabase integration</span>
                  </li>
                </ul>
              </div>

              {/* Software Development Interests */}
              <div className="bg-[#151C2E] rounded-2xl p-5 border border-white/10 shadow-md">
                <div className="w-10 h-10 rounded-xl bg-[#1B2438] border border-white/10 flex items-center justify-center text-[#7DD3FC] mb-3">
                  <Code2 className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-[#F1F5F9] text-base mb-1.5">
                  Software Development
                </h4>
                <ul className="text-xs text-[#94A3B8] space-y-2 font-normal">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A78BFA] shrink-0 mt-0.5" />
                    <span>Dynamic, responsive frontends with React & Vite</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A78BFA] shrink-0 mt-0.5" />
                    <span>Component design systems and intuitive user interfaces</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A78BFA] shrink-0 mt-0.5" />
                    <span>Transforming conceptual workflows into working software</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Academic Journey Highlight Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#151C2E] via-[#1B2438] to-[#151C2E] border border-white/10 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#1B2438] border border-white/10 flex items-center justify-center text-[#A78BFA]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F1F5F9]">Continuous Educational Evolution</div>
                  <div className="text-[11px] text-[#94A3B8] font-mono">Diploma in CSE (NMIT) ➔ B.Tech in AI & ML (REVA)</div>
                </div>
              </div>
              <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-[#1B2438] border border-white/10 text-[#7DD3FC]">
                Bengaluru, India
              </span>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
