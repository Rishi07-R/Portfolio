import React from 'react';
import { 
  HeartHandshake, 
  Users, 
  DollarSign, 
  ArrowUpRight, 
  Calendar, 
  Sparkles, 
  Ticket, 
  Trophy, 
  Database, 
  ShieldCheck, 
  BookOpen, 
  Search,
  ExternalLink
} from 'lucide-react';

export default function ProjectMockup({ id, title }) {
  if (id === '01') {
    // Donation Management System Mockup
    return (
      <div className="w-full h-full min-h-[300px] sm:min-h-[360px] bg-dark-950/90 rounded-2xl p-4 sm:p-6 border border-emerald-500/20 flex flex-col justify-between overflow-hidden relative group">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 blur-3xl pointer-events-none"></div>

        {/* Browser / App Header bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
            <span className="text-[11px] font-mono text-slate-400 ml-2">donation-system.vercel.app</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Supabase Live
          </span>
        </div>

        {/* Dashboard Top Stats */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          <div className="bg-dark-900/90 p-2.5 rounded-xl border border-white/5">
            <span className="text-[10px] font-mono text-slate-400 block">Total Donors</span>
            <span className="text-base sm:text-lg font-bold text-white font-mono">1,248</span>
          </div>
          <div className="bg-dark-900/90 p-2.5 rounded-xl border border-white/5">
            <span className="text-[10px] font-mono text-slate-400 block">Fund Raised</span>
            <span className="text-base sm:text-lg font-bold text-emerald-400 font-mono">₹4,82,500</span>
          </div>
          <div className="bg-dark-900/90 p-2.5 rounded-xl border border-white/5">
            <span className="text-[10px] font-mono text-slate-400 block">Active Drives</span>
            <span className="text-base sm:text-lg font-bold text-cyan-400 font-mono">12 Active</span>
          </div>
        </div>

        {/* Mini Table UI */}
        <div className="bg-dark-900/80 rounded-xl border border-white/5 p-3 flex-1 flex flex-col justify-center">
          <div className="flex justify-between items-center text-[11px] text-slate-400 pb-2 border-b border-white/5 font-mono">
            <span>Recent Contributions</span>
            <span className="text-emerald-400">Live Feed</span>
          </div>
          <div className="space-y-2 mt-2">
            {[
              { name: 'Community Care Relief', amount: '₹5,000', status: 'Verified' },
              { name: 'Rural Education Drive', amount: '₹12,500', status: 'Verified' },
              { name: 'Healthcare Support Fund', amount: '₹2,500', status: 'Verified' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1 px-2 rounded-lg bg-white/[0.02]">
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-slate-200 font-medium truncate max-w-[140px] sm:max-w-none">{item.name}</span>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-slate-300 font-semibold">{item.amount}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 hidden sm:inline-block">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bar */}
        <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Auth & Admin Management Module</span>
          <span className="text-emerald-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            View Live App <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    );
  }

  if (id === '02') {
    // SkillSwap Mockup
    return (
      <div className="w-full h-full min-h-[300px] sm:min-h-[360px] bg-dark-950/90 rounded-2xl p-4 sm:p-6 border border-violet-500/20 flex flex-col justify-between overflow-hidden relative group">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-violet-600/15 blur-3xl pointer-events-none"></div>

        {/* Browser / App Header bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
            <span className="text-[11px] font-mono text-slate-400 ml-2">skillswap.network</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" /> Google Antigravity
          </span>
        </div>

        {/* Exchange Match Cards */}
        <div className="space-y-2.5 flex-1 flex flex-col justify-center">
          <div className="p-3 rounded-xl bg-dark-900/90 border border-violet-500/30 shadow-md">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="text-violet-300 font-semibold flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> Peer Exchange Match
              </span>
              <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/5">
                Active Discovery
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="bg-dark-950/70 p-2 rounded-lg border border-white/5">
                <span className="text-[9px] text-slate-500 block uppercase">Teaches</span>
                <span className="text-cyan-300 font-semibold truncate block">Python & ML Basics</span>
              </div>
              <div className="bg-dark-950/70 p-2 rounded-lg border border-white/5">
                <span className="text-[9px] text-slate-500 block uppercase">Wants to Learn</span>
                <span className="text-violet-300 font-semibold truncate block">React & UI Design</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-dark-900/70 border border-white/5">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-slate-300 font-medium">Community Knowledge Pool</span>
              <span className="text-[10px] text-cyan-400 font-mono">100% Reciprocal</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20 font-mono">
                Web Development
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                Data Science
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 font-mono">
                UI / UX Design
              </span>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Auth & Supabase Integration (Planned)</span>
          <span className="text-violet-400">Concept Architecture</span>
        </div>
      </div>
    );
  }

  // Project 03: IPL Ticket Booking System
  return (
    <div className="w-full h-full min-h-[300px] sm:min-h-[360px] bg-dark-950/90 rounded-2xl p-4 sm:p-6 border border-cyan-500/20 flex flex-col justify-between overflow-hidden relative group">
      {/* Ambient Top Glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/15 blur-3xl pointer-events-none"></div>

      {/* Browser / App Header bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
          <span className="text-[11px] font-mono text-slate-400 ml-2">ipl-ticketing.dev</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1">
          <Trophy className="w-3 h-3 text-amber-400" /> IPL Match Center
        </span>
      </div>

      {/* Match Banner & Seating preview */}
      <div className="space-y-3 flex-1 flex flex-col justify-center">
        {/* Match Header */}
        <div className="p-3 rounded-xl bg-gradient-to-r from-blue-950/60 via-dark-900 to-amber-950/60 border border-cyan-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-400 flex items-center justify-center font-black text-xs text-blue-200">
              CSK
            </div>
            <span className="text-xs font-mono font-bold text-slate-300">VS</span>
            <div className="w-8 h-8 rounded-lg bg-red-600/30 border border-red-400 flex items-center justify-center font-black text-xs text-red-200">
              RCB
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-cyan-300 block">Chinnaswamy Stadium</span>
            <span className="text-[11px] font-bold text-white">Bengaluru, KA</span>
          </div>
        </div>

        {/* Stadium Stand Selector Mockup */}
        <div className="bg-dark-900/90 p-3 rounded-xl border border-white/5">
          <div className="flex justify-between items-center text-[11px] text-slate-400 mb-2 font-mono">
            <span>Stadium Tier Selection</span>
            <span className="text-cyan-400">Available</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
              <span className="block text-[9px] text-slate-400 uppercase">Pavilion</span>
              <span className="font-bold">₹2,500</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 text-slate-300">
              <span className="block text-[9px] text-slate-400 uppercase">East Stand</span>
              <span className="font-bold">₹1,200</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 text-slate-300">
              <span className="block text-[9px] text-slate-400 uppercase">VIP Box</span>
              <span className="font-bold">₹5,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Node.js • React • Supabase Structure</span>
        <span className="text-cyan-400 flex items-center gap-1">
          <Ticket className="w-3 h-3" /> Booking Prototype
        </span>
      </div>
    </div>
  );
}
