import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Send, 
  Github, 
  Linkedin, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Copy, 
  Check, 
  Compass, 
  ArrowUpRight,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

// Authentic stylized Gmail icon
const GmailIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4Z" fill="#EA4335" fillOpacity="0.2"/>
    <path d="M4 6L12 12L20 6" stroke="#EA4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="3" y="5" width="18" height="14" rx="2" stroke="#EA4335" strokeWidth="2"/>
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject cannot be empty';
    if (!formData.message.trim()) {
      errs.message = 'Please type a message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const constructGmailUrl = () => {
    const to = encodeURIComponent(personalInfo.email);
    const su = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const bodyText = `Hi Rishi,\n\n${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`;
    const body = encodeURIComponent(bodyText);
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${body}`;
  };

  const constructMailtoUrl = () => {
    const su = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const bodyText = `Hi Rishi,\n\n${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`;
    const body = encodeURIComponent(bodyText);
    return `mailto:${personalInfo.email}?subject=${su}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');

    const gmailUrl = constructGmailUrl();

    // Trigger confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ea4335', '#8b5cf6', '#06b6d4', '#ffffff']
      });
    } catch (err) {}

    // Open Gmail Compose directly in a new browser tab
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setStatus('success');
    }, 600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setStatus('idle');
  };

  const currentGmailUrl = constructGmailUrl();
  const currentMailtoUrl = constructMailtoUrl();

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-dark-950 overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-violet-600/15 to-cyan-500/15 blur-[150px] rounded-full pointer-events-none -z-10" />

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
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>START A CONVERSATION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight"
          >
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-cyan-300">Together.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 text-sm sm:text-base max-w-xl mt-4 font-normal leading-relaxed"
          >
            "Have an interesting idea or exciting opportunity? I'd love to connect and explore what we can create."
          </motion.p>
        </div>

        {/* Contact Grid: Info & Links (Left) + Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct channels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Status Card */}
            <div className="rounded-3xl p-6 sm:p-8 bg-dark-900/80 backdrop-blur-xl border border-white/5 relative overflow-hidden shadow-xl">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                  Open for Collaborations
                </span>
              </div>
              <h3 className="font-heading font-bold text-xl sm:text-2xl text-white mb-2">
                Let's discuss tech, projects, or creative engineering.
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal mb-6">
                Based in Bengaluru, India. Whether you want to discuss AI/ML projects, web platforms, or explore ideas, feel free to reach out.
              </p>

              {/* Direct email display with copy button */}
              <div className="p-3.5 rounded-2xl bg-dark-950/90 border border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div className="truncate">
                    <span className="text-[10px] uppercase font-mono text-slate-500 block">Direct Email</span>
                    <span className="text-xs sm:text-sm text-slate-200 font-mono truncate block">
                      {personalInfo.email}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-mono transition-colors shrink-0 flex items-center gap-1"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 text-[11px]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-dark-900/60 hover:bg-dark-850/80 border border-white/5 hover:border-violet-500/40 transition-all duration-300 group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                    <Github className="w-5 h-5 text-violet-300" />
                  </div>
                  <div>
                    <span className="font-heading font-semibold text-sm text-white block">GitHub</span>
                    <span className="text-[11px] font-mono text-slate-400">@Rishi07-R</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-dark-900/60 hover:bg-dark-850/80 border border-white/5 hover:border-cyan-500/40 transition-all duration-300 group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                    <Linkedin className="w-5 h-5 text-cyan-300" />
                  </div>
                  <div>
                    <span className="font-heading font-semibold text-sm text-white block">LinkedIn</span>
                    <span className="text-[11px] font-mono text-slate-400">rishi-preetham-46b632314</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form with Gmail Integration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl p-6 sm:p-8 lg:p-10 bg-dark-900/90 backdrop-blur-2xl border border-violet-500/20 shadow-2xl shadow-violet-950/30">
              
              <div className="mb-6 pb-4 border-b border-white/10 flex justify-between items-center">
                <div>
                  <h3 className="font-heading font-bold text-xl text-white">Send a Message</h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">Directly connected to {personalInfo.email}</p>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/20 flex items-center gap-1.5">
                  <GmailIcon className="w-3.5 h-3.5 text-rose-400" />
                  Gmail Integrated
                </span>
              </div>

              {status === 'success' ? (
                <div className="py-10 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-950/40">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading font-bold text-2xl text-white">Gmail Compose Opened!</h4>
                  <p className="text-sm text-slate-300 max-w-md font-normal leading-relaxed">
                    A Gmail composition tab has been launched with your message pre-filled for <strong className="text-cyan-300 font-medium">{personalInfo.email}</strong>.
                  </p>
                  <p className="text-xs text-slate-400 font-mono">
                    If your browser prevented the popup from opening automatically, use the buttons below:
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3 justify-center">
                    <a
                      href={currentGmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl font-medium text-xs bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white shadow-md shadow-rose-950/40 flex items-center gap-2"
                    >
                      <GmailIcon className="w-4 h-4" /> Open in Gmail
                    </a>
                    <a
                      href={currentMailtoUrl}
                      className="px-5 py-2.5 rounded-xl font-medium text-xs bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 flex items-center gap-1.5 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-cyan-400" /> Default Mail Client
                    </a>
                    <button
                      onClick={resetForm}
                      className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white transition-colors"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-sans font-medium text-slate-300 mb-1.5">
                        Your Name <span className="text-violet-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Alex Morgan"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-950/80 border text-sm text-white placeholder-slate-600 focus:outline-none transition-all ${
                          errors.name
                            ? 'border-rose-500/60 focus:border-rose-500 ring-1 ring-rose-500/20'
                            : 'border-white/10 focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-sans font-medium text-slate-300 mb-1.5">
                        Your Email Address <span className="text-violet-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="alex@domain.com"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-950/80 border text-sm text-white placeholder-slate-600 focus:outline-none transition-all ${
                          errors.email
                            ? 'border-rose-500/60 focus:border-rose-500 ring-1 ring-rose-500/20'
                            : 'border-white/10 focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-sans font-medium text-slate-300 mb-1.5">
                      Subject <span className="text-violet-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Inquiry / Tech Collaboration"
                      className={`w-full px-4 py-3 rounded-xl bg-dark-950/80 border text-sm text-white placeholder-slate-600 focus:outline-none transition-all ${
                        errors.subject
                          ? 'border-rose-500/60 focus:border-rose-500 ring-1 ring-rose-500/20'
                          : 'border-white/10 focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono">
                        <AlertCircle className="w-3 h-3" /> {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-sans font-medium text-slate-300 mb-1.5">
                      Message <span className="text-violet-400">*</span>
                    </label>
                    <textarea
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details about what you'd like to build or discuss..."
                      className={`w-full px-4 py-3 rounded-xl bg-dark-950/80 border text-sm text-white placeholder-slate-600 focus:outline-none transition-all resize-none ${
                        errors.message
                          ? 'border-rose-500/60 focus:border-rose-500 ring-1 ring-rose-500/20'
                          : 'border-white/10 focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button with Gmail Integration */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-3.5 px-6 rounded-xl font-medium text-sm bg-gradient-to-r from-red-600 via-rose-600 to-violet-600 hover:from-red-500 hover:to-violet-500 text-white shadow-xl shadow-rose-950/40 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 group"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                          <span>Launching Gmail...</span>
                        </>
                      ) : (
                        <>
                          <GmailIcon className="w-4 h-4 text-white" />
                          <span>Send Message via Gmail</span>
                          <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-slate-400 font-mono text-center mt-2">
                      Pre-fills directly to {personalInfo.email}
                    </p>
                  </div>
                </form>
              )}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
