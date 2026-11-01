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
          className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-dark-900 border border-violet-500/30 rounded-2xl shadow-2xl shadow-violet-950/50 z-10 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-dark-850/80 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-300">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-white text-base">Curriculum Vitae</h3>
                <p className="text-xs text-slate-400 font-mono">{personalInfo.name} • Developer Profile</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:from-violet-500 hover:to-cyan-400 transition-all shadow-md shadow-violet-900/30"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-slate-200 text-sm">
            {/* Top Identity */}
            <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="font-heading font-bold text-2xl text-white tracking-tight">
                  {personalInfo.name}
                </h1>
                <p className="text-cyan-400 font-medium text-sm mt-0.5">{personalInfo.title}</p>
                <p className="text-slate-400 text-xs mt-1">{personalInfo.location}</p>
              </div>
              <div className="text-xs font-mono text-slate-400 space-y-1 bg-dark-950/60 p-3 rounded-xl border border-white/5">
                <div>Email: <a href={`mailto:${personalInfo.email}`} className="text-cyan-400 hover:underline">{personalInfo.email}</a></div>
                <div>LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">linkedin.com/in/rishi-preetham-46b632314</a></div>
                <div>GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-violet-400 hover:underline">{personalInfo.github}</a></div>
                <div>Status: <span className="text-emerald-400">Available for Opportunities</span></div>
              </div>
            </div>

            {/* Profile summary */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-violet-400 font-semibold mb-2 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Professional Summary
              </h4>
              <p className="text-slate-300 leading-relaxed text-xs sm:text-sm bg-white/[0.02] p-4 rounded-xl border border-white/5 font-normal">
                {personalInfo.shortIntro}
              </p>
            </div>

            {/* Education */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Academic Background
              </h4>
              <div className="space-y-3">
                {educationData.map((edu) => (
                  <div key={edu.id} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-violet-500/20 transition-colors">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-1">
                      <span className="font-heading font-semibold text-white text-sm">{edu.qualification} — {edu.specialization}</span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20 w-fit mt-1 sm:mt-0">
                        {edu.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 font-normal">{edu.institution} • {edu.location}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-violet-400 font-semibold mb-3 flex items-center gap-2">
                <Code2 className="w-4 h-4" /> Technical Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skillsData.map((cat) => (
                  <div key={cat.category} className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="text-xs font-medium text-slate-300 mb-1.5">{cat.category}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((s) => (
                        <span key={s.name} className="text-[11px] font-mono px-2 py-0.5 rounded bg-dark-950 text-slate-300 border border-white/10">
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
