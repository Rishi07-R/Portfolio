import React from 'react';
import { motion } from 'framer-motion';
import { 
  Milestone, 
  Sparkles, 
  GraduationCap, 
  Cpu, 
  Code, 
  Layout, 
  Database, 
  Trophy, 
  Flame
} from 'lucide-react';
import { journeyMilestones } from '../data/portfolioData';
import Card3D from './Card3D';

// Map icon string to Lucide component
const MilestoneIcon = ({ name, className = "w-5 h-5" }) => {
  switch (name) {
    case 'GraduationCap': return <GraduationCap className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'Code': return <Code className={className} />;
    case 'Layout': return <Layout className={className} />;
    case 'Database': return <Database className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Trophy': return <Trophy className={className} />;
    default: return <Milestone className={className} />;
  }
};

export default function Journey() {
  return (
    <section id="journey" className="relative py-24 sm:py-32 bg-[#0B1020]/35 overflow-hidden font-sans">
      {/* Background ambient gradient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#A78BFA]/8 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#7DD3FC]/8 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#151C2E] border border-white/10 text-[#A78BFA] text-xs font-mono mb-3"
          >
            <Flame className="w-3.5 h-3.5 text-[#7DD3FC]" />
            <span>PROGRESSION & MILESTONES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F1F5F9] tracking-tight"
          >
            My Journey <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] via-[#C4B5FD] to-[#7DD3FC]">So Far.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#94A3B8] text-sm sm:text-base max-w-xl mt-4 leading-relaxed font-normal"
          >
            A continuous trajectory of learning, building practical software, and pushing into emerging artificial intelligence.
          </motion.p>
        </div>

        {/* Milestone Steps Timeline */}
        <div className="relative">
          {/* Subtle connecting spine on desktop */}
          <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2 bg-gradient-to-b from-[#A78BFA]/30 via-[#7DD3FC]/30 to-transparent"></div>

          <div className="space-y-8 sm:space-y-10">
            {journeyMilestones.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative flex flex-col lg:flex-row items-center"
                >
                  {/* Step node on center spine */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-2xl bg-[#1B2438] border border-white/10 shadow-lg shadow-black/30 items-center justify-center z-10 text-[#7DD3FC] group-hover:scale-110 transition-transform">
                    <MilestoneIcon name={item.icon} className="w-4 h-4 text-[#7DD3FC]" />
                  </div>

                  {/* Card Container */}
                  <div className={`w-full lg:w-[calc(50%-48px)] ${
                    isEven ? 'lg:mr-auto' : 'lg:ml-auto'
                  }`}>
                    <Card3D intensity={6} className="rounded-2xl">
                      <div className="rounded-2xl p-5 sm:p-6 bg-[#151C2E]/85 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl shadow-black/25 group">
                      
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="lg:hidden w-8 h-8 rounded-xl bg-[#1B2438] border border-white/10 flex items-center justify-center text-[#7DD3FC]">
                            <MilestoneIcon name={item.icon} className="w-4 h-4" />
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#1B2438] text-[#A78BFA] border border-white/10 font-medium">
                            {item.type}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-[#94A3B8]">
                          Milestone 0{item.id}
                        </span>
                      </div>

                      <h3 className="font-heading font-bold text-lg sm:text-xl text-[#F1F5F9] tracking-tight group-hover:text-[#7DD3FC] transition-colors">
                        {item.title}
                      </h3>

                      <div className="text-xs font-mono text-[#A78BFA] mt-1 mb-2">
                        {item.institution}
                      </div>

                      <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed font-normal">
                        {item.description}
                      </p>

                      </div>
                    </Card3D>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Future Vision Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#151C2E] border border-white/10 text-xs text-[#94A3B8] font-mono">
            <Sparkles className="w-4 h-4 text-[#7DD3FC] animate-pulse" />
            <span>Currently focused on advancing AI & ML architectures and building impactful web platforms.</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
