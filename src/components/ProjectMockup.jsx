import React from 'react';
import { 
  HeartHandshake, 
  ArrowUpRight, 
  Sparkles, 
  Ticket, 
  Trophy, 
  ShieldCheck, 
  BookOpen
} from 'lucide-react';

export default function ProjectMockup({ id, liveUrl }) {
  if (id === '01') {
    // Donation Management System Mockup
    return (
      <div className="w-full h-full min-h-[300px] sm:min-h-[360px] bg-[#0E1426] rounded-2xl p-4 sm:p-6 border border-white/10 flex flex-col justify-between overflow-hidden relative group">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#7DD3FC]/10 blur-3xl pointer-events-none"></div>

        {/* Browser / App Header bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
            <span className="text-[11px] font-mono text-[#94A3B8] ml-2">donation-system.vercel.app</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1B2438] text-[#7DD3FC] border border-white/10 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Supabase Live
          </span>
        </div>

        {/* Dashboard Top Stats */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          <div className="bg-[#151C2E] p-2.5 rounded-xl border border-white/[0.06]">
            <span className="text-[10px] font-mono text-[#94A3B8] block">Total Donors</span>
            <span className="text-base sm:text-lg font-bold text-[#F1F5F9] font-mono">1,248</span>
          </div>
          <div className="bg-[#151C2E] p-2.5 rounded-xl border border-white/[0.06]">
            <span className="text-[10px] font-mono text-[#94A3B8] block">Fund Raised</span>
            <span className="text-base sm:text-lg font-bold text-[#A78BFA] font-mono">₹4,82,500</span>
          </div>
          <div className="bg-[#151C2E] p-2.5 rounded-xl border border-white/[0.06]">
            <span className="text-[10px] font-mono text-[#94A3B8] block">Active Drives</span>
            <span className="text-base sm:text-lg font-bold text-[#7DD3FC] font-mono">12 Active</span>
          </div>
        </div>

        {/* Mini Table UI */}
        <div className="bg-[#151C2E] rounded-xl border border-white/[0.06] p-3 flex-1 flex flex-col justify-center">
          <div className="flex justify-between items-center text-[11px] text-[#94A3B8] pb-2 border-b border-white/5 font-mono">
            <span>Recent Contributions</span>
            <span className="text-[#7DD3FC]">Live Feed</span>
          </div>
          <div className="space-y-2 mt-2">
            {[
              { name: 'Community Care Relief', amount: '₹5,000', status: 'Verified' },
              { name: 'Rural Education Drive', amount: '₹12,500', status: 'Verified' },
              { name: 'Healthcare Support Fund', amount: '₹2,500', status: 'Verified' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1 px-2 rounded-lg bg-[#1B2438]">
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-3.5 h-3.5 text-[#7DD3FC]" />
                  <span className="text-[#F1F5F9] font-medium truncate max-w-[140px] sm:max-w-none">{item.name}</span>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-[#A78BFA] font-semibold">{item.amount}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#151C2E] text-[#7DD3FC] border border-white/10 hidden sm:inline-block">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Bar */}
        <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
          <span>Auth & Admin Management Module</span>
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7DD3FC] hover:text-[#BAE6FD] flex items-center gap-1 group-hover:translate-x-1 transition-all"
            >
              View Live App <ArrowUpRight className="w-3 h-3" />
            </a>
          ) : (
            <span className="text-[#7DD3FC] flex items-center gap-1">
              Live App
            </span>
          )}
        </div>
      </div>
    );
  }

  if (id === '02') {
    // SkillSwap Mockup
    return (
      <div className="w-full h-full min-h-[300px] sm:min-h-[360px] bg-[#0E1426] rounded-2xl p-4 sm:p-6 border border-white/10 flex flex-col justify-between overflow-hidden relative group">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#A78BFA]/10 blur-3xl pointer-events-none"></div>

        {/* Browser / App Header bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
            <span className="text-[11px] font-mono text-[#94A3B8] ml-2">skillswap.network</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1B2438] text-[#A78BFA] border border-white/10 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#7DD3FC]" /> Google Antigravity
          </span>
        </div>

        {/* Exchange Match Cards */}
        <div className="space-y-2.5 flex-1 flex flex-col justify-center">
          <div className="p-3 rounded-xl bg-[#151C2E] border border-white/10 shadow-md">
            <div className="flex justify-between items-center text-xs mb-1.5">
              <span className="text-[#A78BFA] font-semibold flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#7DD3FC]" /> Peer Exchange Match
              </span>
              <span className="text-[10px] font-mono text-[#94A3B8] px-2 py-0.5 rounded bg-[#1B2438]">
                Active Discovery
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="bg-[#1B2438] p-2 rounded-lg border border-white/[0.06]">
                <span className="text-[9px] text-[#94A3B8] block uppercase">Teaches</span>
                <span className="text-[#7DD3FC] font-semibold truncate block">Python & ML Basics</span>
              </div>
              <div className="bg-[#1B2438] p-2 rounded-lg border border-white/[0.06]">
                <span className="text-[9px] text-[#94A3B8] block uppercase">Wants to Learn</span>
                <span className="text-[#A78BFA] font-semibold truncate block">React & UI Design</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#151C2E] border border-white/[0.06]">
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="text-[#F1F5F9] font-medium">Community Knowledge Pool</span>
              <span className="text-[10px] text-[#7DD3FC] font-mono">100% Reciprocal</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1B2438] text-[#A78BFA] border border-white/10 font-mono">
                Web Development
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1B2438] text-[#7DD3FC] border border-white/10 font-mono">
                Data Science
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1B2438] text-[#A78BFA] border border-white/10 font-mono">
                UI / UX Design
              </span>
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
          <span>Auth & Supabase Integration (Planned)</span>
          <span className="text-[#A78BFA]">Concept Architecture</span>
        </div>
      </div>
    );
  }

  // Project 03: IPL Ticket Booking System
  return (
    <div className="w-full h-full min-h-[300px] sm:min-h-[360px] bg-[#0E1426] rounded-2xl p-4 sm:p-6 border border-white/10 flex flex-col justify-between overflow-hidden relative group">
      {/* Ambient Top Glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#7DD3FC]/10 blur-3xl pointer-events-none"></div>

      {/* Browser / App Header bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
          <span className="text-[11px] font-mono text-[#94A3B8] ml-2">ipl-ticketing.dev</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1B2438] text-[#7DD3FC] border border-white/10 flex items-center gap-1">
          <Trophy className="w-3 h-3 text-amber-400" /> IPL Match Center
        </span>
      </div>

      {/* Match Banner & Seating preview */}
      <div className="space-y-3 flex-1 flex flex-col justify-center">
        {/* Match Header */}
        <div className="p-3 rounded-xl bg-[#151C2E] border border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-400 flex items-center justify-center font-black text-xs text-blue-200">
              CSK
            </div>
            <span className="text-xs font-mono font-bold text-[#94A3B8]">VS</span>
            <div className="w-8 h-8 rounded-lg bg-red-600/30 border border-red-400 flex items-center justify-center font-black text-xs text-red-200">
              RCB
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-[#7DD3FC] block">Chinnaswamy Stadium</span>
            <span className="text-[11px] font-bold text-[#F1F5F9]">Bengaluru, KA</span>
          </div>
        </div>

        {/* Stadium Stand Selector Mockup */}
        <div className="bg-[#151C2E] p-3 rounded-xl border border-white/[0.06]">
          <div className="flex justify-between items-center text-[11px] text-[#94A3B8] mb-2 font-mono">
            <span>Stadium Tier Selection</span>
            <span className="text-[#7DD3FC]">Available</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
            <div className="p-2 rounded-lg bg-[#1B2438] border border-white/10 text-[#7DD3FC]">
              <span className="block text-[9px] text-[#94A3B8] uppercase">Pavilion</span>
              <span className="font-bold">₹2,500</span>
            </div>
            <div className="p-2 rounded-lg bg-[#1B2438] border border-white/[0.06] text-[#F1F5F9]">
              <span className="block text-[9px] text-[#94A3B8] uppercase">East Stand</span>
              <span className="font-bold">₹1,200</span>
            </div>
            <div className="p-2 rounded-lg bg-[#1B2438] border border-white/[0.06] text-[#A78BFA]">
              <span className="block text-[9px] text-[#94A3B8] uppercase">VIP Box</span>
              <span className="font-bold">₹5,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
        <span>Node.js • React • Supabase Structure</span>
        <span className="text-[#7DD3FC] flex items-center gap-1">
          <Ticket className="w-3 h-3" /> Booking Prototype
        </span>
      </div>
    </div>
  );
}
