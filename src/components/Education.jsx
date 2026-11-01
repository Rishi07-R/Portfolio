import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Sparkles, 
  MapPin, 
  Calendar, 
  BookOpen, 
  CheckCircle2, 
  Cpu, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 bg-dark-900 overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-violet-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono mb-3"
          >
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span>FORMAL FOUNDATION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight"
          >
            My Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400">Journey.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base max-w-xl mt-4 leading-relaxed font-normal"
          >
            Rigorous technical programs advancing from foundational computer science into artificial intelligence and machine learning.
          </motion.p>
        </div>

        {/* Vertical Academic Timeline */}
        <div className="relative">
          {/* Vertical Glowing Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-violet-500 to-transparent"></div>

          <div className="space-y-12 sm:space-y-16">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, delay: index * 0.2 }}
                  className="relative flex flex-col sm:flex-row items-start"
                >
                  {/* Timeline Central Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-dark-950 border-2 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.5)] flex items-center justify-center z-20">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-300 animate-pulse"></div>
                  </div>

                  {/* Card Container (full width on mobile, half width alternating on desktop) */}
                  <div className={`w-full sm:w-[calc(50%-40px)] pl-12 sm:pl-0 ${
                    isEven ? 'sm:mr-auto sm:text-right' : 'sm:ml-auto sm:text-left'
                  }`}>
                    <div className="relative rounded-3xl p-6 sm:p-8 bg-dark-950/80 backdrop-blur-xl border border-white/5 hover:border-violet-500/30 transition-all duration-300 shadow-xl group">
                      
                      {/* Top Status & Badge */}
                      <div className={`flex items-center gap-2 mb-3 flex-wrap ${
                        isEven ? 'sm:justify-end' : 'sm:justify-start'
                      }`}>
                        <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-medium">
                          {item.badge}
                        </span>
                        <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                          {item.status}
                        </span>
                      </div>

                      {/* Institution Name */}
                      <h3 className="font-heading font-bold text-xl sm:text-2xl text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                        {item.institution}
                      </h3>

                      {/* Qualification & Specialization */}
                      <div className="mt-2 text-sm font-semibold text-violet-300 font-sans">
                        {item.qualification}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-300 font-normal mt-0.5">
                        {item.specialization}
                      </div>

                      {/* Location */}
                      <div className={`flex items-center gap-1.5 text-xs text-slate-400 mt-2 font-mono ${
                        isEven ? 'sm:justify-end' : 'sm:justify-start'
                      }`}>
                        <MapPin className="w-3.5 h-3.5 text-violet-400" />
                        <span>{item.location}</span>
                      </div>

                      {/* Description */}
                      <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <div className={`mt-5 pt-4 border-t border-white/5 flex flex-col gap-2 ${
                        isEven ? 'sm:items-end' : 'sm:items-start'
                      }`}>
                        {item.highlights.map((hl, hIdx) => (
                          <div key={hIdx} className={`flex items-start gap-2 text-xs text-slate-300 font-normal ${
                            isEven ? 'sm:flex-row-reverse sm:text-right' : 'text-left'
                          }`}>
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Academic integrity note */}
        <div className="mt-14 text-center">
          <p className="text-[11px] font-mono text-slate-400">
            * Official transcript details and syllabus records strictly verified without fabrication.
          </p>
        </div>

      </div>
    </section>
  );
}
