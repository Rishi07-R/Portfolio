import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  MapPin, 
  CheckCircle2
} from 'lucide-react';
import { educationData } from '../data/portfolioData';
import Card3D from './Card3D';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 bg-[#0E1426]/35 overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-[#A78BFA]/8 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#7DD3FC]/8 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151C2E] border border-white/10 text-[#7DD3FC] text-xs font-mono mb-3"
          >
            <GraduationCap className="w-3.5 h-3.5 text-[#7DD3FC]" />
            <span>FORMAL FOUNDATION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F1F5F9] tracking-tight"
          >
            My Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7DD3FC]">Journey.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#94A3B8] text-sm sm:text-base max-w-xl mt-4 leading-relaxed font-normal"
          >
            Rigorous technical programs advancing from foundational computer science into artificial intelligence and machine learning.
          </motion.p>
        </div>

        {/* Vertical Academic Timeline */}
        <div className="relative">
          {/* Vertical Glowing Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#7DD3FC]/40 via-[#A78BFA]/30 to-transparent"></div>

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
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#0B1020] border-2 border-[#7DD3FC] shadow-[0_0_15px_rgba(125,211,252,0.3)] flex items-center justify-center z-20">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#7DD3FC] animate-pulse"></div>
                  </div>

                  {/* Card Container (full width on mobile, half width alternating on desktop) */}
                  <div className={`w-full sm:w-[calc(50%-40px)] pl-12 sm:pl-0 ${
                    isEven ? 'sm:mr-auto sm:text-right' : 'sm:ml-auto sm:text-left'
                  }`}>
                    <Card3D intensity={6} className="rounded-3xl">
                      <div className="relative rounded-3xl p-6 sm:p-8 bg-[#151C2E]/85 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl shadow-black/25 group">
                      
                      {/* Top Status & Badge */}
                      <div className={`flex items-center gap-2 mb-3 flex-wrap ${
                        isEven ? 'sm:justify-end' : 'sm:justify-start'
                      }`}>
                        <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#1B2438] border border-white/10 text-[#7DD3FC] font-medium">
                          {item.badge}
                        </span>
                        <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#1B2438] border border-white/10 text-emerald-400">
                          {item.status}
                        </span>
                      </div>

                      {/* Institution Name */}
                      <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F1F5F9] tracking-tight group-hover:text-[#7DD3FC] transition-colors">
                        {item.institution}
                      </h3>

                      {/* Qualification & Specialization */}
                      <div className="mt-2 text-sm font-semibold text-[#A78BFA] font-sans">
                        {item.qualification}
                      </div>
                      <div className="text-xs sm:text-sm text-[#94A3B8] font-normal mt-0.5">
                        {item.specialization}
                      </div>

                      {/* Location */}
                      <div className={`flex items-center gap-1.5 text-xs text-[#94A3B8] mt-2 font-mono ${
                        isEven ? 'sm:justify-end' : 'sm:justify-start'
                      }`}>
                        <MapPin className="w-3.5 h-3.5 text-[#A78BFA]" />
                        <span>{item.location}</span>
                      </div>

                      {/* Description */}
                      <p className="mt-4 text-xs sm:text-sm text-[#94A3B8] leading-relaxed font-normal">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <div className={`mt-5 pt-4 border-t border-white/[0.06] flex flex-col gap-2 ${
                        isEven ? 'sm:items-end' : 'sm:items-start'
                      }`}>
                        {item.highlights.map((hl, hIdx) => (
                          <div key={hIdx} className={`flex items-start gap-2 text-xs text-[#94A3B8] font-normal ${
                            isEven ? 'sm:flex-row-reverse sm:text-right' : 'text-left'
                          }`}>
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>

                      </div>
                    </Card3D>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Academic integrity note */}
        <div className="mt-14 text-center">
          <p className="text-[11px] font-mono text-[#94A3B8]">
            * Official transcript details and syllabus records strictly verified without fabrication.
          </p>
        </div>

      </div>
    </section>
  );
}
