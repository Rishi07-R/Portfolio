import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, CheckCircle2, ExternalLink, GraduationCap, Code2, Briefcase } from 'lucide-react';
import { personalInfo, educationData, skillsData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Generate a printable/downloadable version or trigger file download
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto font-sans">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-dark-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#151C2E] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 z-10 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] bg-[#1B2438]/80 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#151C2E] border border-white/10 flex items-center justify-center text-[#A78BFA]">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-[#F1F5F9] text-base">Curriculum Vitae</h3>
                <p className="text-xs text-[#94A3B8] font-mono">{personalInfo.name} • Developer Profile</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium bg-gradient-to-r from-[#A78BFA] to-[#818CF8] hover:from-[#9677FA] hover:to-[#6366F1] text-white transition-all shadow-md shadow-[#A78BFA]/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-[#F1F5F9] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-[#94A3B8] text-sm">
            {/* Top Identity */}
            <div className="border-b border-white/[0.06] pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="font-heading font-bold text-2xl text-[#F1F5F9] tracking-tight">
                  {personalInfo.name}
                </h1>
                <p className="text-[#7DD3FC] font-medium text-sm mt-0.5">{personalInfo.title}</p>
                <p className="text-[#94A3B8] text-xs mt-1">{personalInfo.location}</p>
              </div>
              <div className="text-xs font-mono text-[#94A3B8] space-y-1 bg-[#0B1020] p-3 rounded-xl border border-white/[0.06]">
                <div>Email: <a href={`mailto:${personalInfo.email}`} className="text-[#7DD3FC] hover:underline">{personalInfo.email}</a></div>
                <div>LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-[#7DD3FC] hover:underline">linkedin.com/in/rishi-preetham-46b632314</a></div>
                <div>GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-[#A78BFA] hover:underline">{personalInfo.github}</a></div>
                <div>Status: <span className="text-emerald-400">Available for Opportunities</span></div>
              </div>
            </div>

            {/* Profile summary */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-semibold mb-2 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Professional Summary
              </h4>
              <p className="text-[#94A3B8] leading-relaxed text-xs sm:text-sm bg-[#1B2438] p-4 rounded-xl border border-white/[0.06] font-normal">
                {personalInfo.shortIntro}
              </p>
            </div>

            {/* Education */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#7DD3FC] font-semibold mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Academic Background
              </h4>
              <div className="space-y-3">
                {educationData.map((edu) => (
                  <div key={edu.id} className="p-3.5 rounded-xl bg-[#1B2438] border border-white/[0.06] hover:border-white/15 transition-colors">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-1">
                      <span className="font-heading font-semibold text-[#F1F5F9] text-sm">{edu.qualification} — {edu.specialization}</span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#151C2E] text-[#A78BFA] border border-white/10 w-fit mt-1 sm:mt-0">
                        {edu.status}
                      </span>
                    </div>
                    <div className="text-xs text-[#94A3B8] font-normal">{edu.institution} • {edu.location}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-semibold mb-3 flex items-center gap-2">
                <Code2 className="w-4 h-4" /> Technical Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skillsData.map((cat) => (
                  <div key={cat.category} className="p-3 rounded-xl bg-[#1B2438] border border-white/[0.06]">
                    <div className="text-xs font-medium text-[#F1F5F9] mb-1.5">{cat.category}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((s) => (
                        <span key={s.name} className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#0B1020] text-[#94A3B8] border border-white/10">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
