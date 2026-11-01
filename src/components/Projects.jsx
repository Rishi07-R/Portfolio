import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Layers, 
  Info,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { projectsData, otherRepositories } from '../data/portfolioData';
import ProjectMockup from './ProjectMockup';

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-dark-950 overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-[550px] h-[550px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300 text-xs font-mono mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>FEATURED WORK</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight"
          >
            Things I've <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-300">Built.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base max-w-2xl mt-4 leading-relaxed font-normal"
          >
            A showcase of web applications, cloud-integrated architectures, and innovative concepts engineered with modern tools.
          </motion.p>
        </div>

        {/* Asymmetric Project Showcase List */}
        <div className="space-y-20 sm:space-y-28">
          {projectsData.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Background Glass Card Wrapper */}
                <div className="relative rounded-3xl p-6 sm:p-8 lg:p-10 bg-dark-900/60 backdrop-blur-2xl border border-white/5 hover:border-violet-500/30 transition-all duration-500 shadow-2xl shadow-black/60">
                  
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isReversed ? 'lg:grid-flow-dense' : ''
                  }`}>

                    {/* Content Column */}
                    <div className={`lg:col-span-6 flex flex-col ${
                      isReversed ? 'lg:col-start-7' : ''
                    }`}>
                      
                      {/* Project Meta / Index */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="font-heading font-bold text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 tracking-tight">
                          {project.id}
                        </span>
                        <div className="h-4 w-px bg-white/20"></div>
                        <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                          {project.category}
                        </span>
                        <span className="ml-auto text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300">
                          {project.status}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-violet-400 mt-1 mb-3">
                        {project.subtitle}
                      </p>

                      {/* Main Description */}
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                        {project.description}
                      </p>

                      {/* Feature Bullet Points */}
                      <div className="bg-dark-950/70 p-4 rounded-2xl border border-white/5 mb-6">
                        <span className="text-[11px] font-mono uppercase text-slate-400 font-semibold block mb-2.5">
                          Key Capabilities & Architecture
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                          {project.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                              <span className="leading-snug">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Development Note if available */}
                      {project.developmentNote && (
                        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-xs text-violet-300 mb-6 font-mono">
                          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>{project.developmentNote}</span>
                        </div>
                      )}

                      {/* Technology Stack Tags */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-slate-300 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Links: Kept strictly separate */}
                      <div className="flex flex-wrap items-center gap-3">
                        {/* Live Demo Button (if available) */}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg shadow-emerald-950/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                          >
                            <span>Live Website</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}

                        {/* GitHub Repository Button (Opens in new tab, manual URL) */}
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm bg-dark-950 hover:bg-dark-850 text-slate-200 border border-white/10 hover:border-violet-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                          >
                            <Github className="w-4 h-4 text-violet-400" />
                            <span>GitHub Repository</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono text-slate-500 bg-white/[0.02] border border-white/5">
                            <Github className="w-4 h-4" />
                            <span>Repository Pending</span>
                          </span>
                        )}
                      </div>

                    </div>

                    {/* Preview / Mockup Column */}
                    <div className={`lg:col-span-6 relative ${
                      isReversed ? 'lg:col-start-1' : ''
                    }`}>
                      <div className="relative rounded-2xl p-1 bg-gradient-to-tr from-white/10 via-transparent to-white/5">
                        <ProjectMockup id={project.id} title={project.title} />
                      </div>
                    </div>

                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Other Public Repositories Grid */}
        <div className="mt-24 sm:mt-32">
          <div className="flex flex-col items-center text-center mb-12">
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Other Public <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">Repositories</span>
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl mt-2 font-normal">
              Additional machine learning models, AI systems, and web projects from my GitHub profile.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherRepositories.map((repo, idx) => (
              <motion.div
                key={repo.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl p-6 bg-dark-900/60 backdrop-blur-xl border border-white/5 hover:border-violet-500/30 transition-all duration-300 flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                      <Github className="w-4 h-4" />
                    </div>
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-cyan-300 transition-colors p-1"
                      aria-label={`View ${repo.title} on GitHub`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  <h4 className="font-heading font-bold text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors tracking-tight">
                    {repo.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed mt-2 mb-4">
                    {repo.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5 mb-4">
                    {repo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-slate-400 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-xs font-medium bg-white/[0.03] hover:bg-white/[0.08] text-slate-200 hover:text-white border border-white/10 hover:border-violet-500/30 transition-all"
                  >
                    <Github className="w-3.5 h-3.5 text-violet-400" />
                    <span>View Repository</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* GitHub Profile Banner */}
          <div className="mt-10 text-center">
            <a
              href="https://github.com/Rishi07-R"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-dark-900 border border-white/10 hover:border-cyan-400/40 transition-all shadow-md group"
            >
              <Github className="w-4 h-4 text-cyan-400" />
              <span>Explore all repositories on @Rishi07-R</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
