import React from 'react';
import { Lock } from 'lucide-react';

export function ProjectFrame({ project }) {
  return (
    <div className="w-full bg-[#181816] rounded-xl overflow-hidden border border-[#F5F5F0]/20 shadow-2xl text-left select-none group transition-all duration-300 hover:border-[#E08226]/50">
      {/* Authentic macOS / Clean Browser Chrome Topbar */}
      <div className="px-4 py-3 bg-[#1e1e1b] border-b border-white/10 flex items-center justify-between text-xs">
        {/* Mac Traffic Lights & Navigation */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/50 shadow-inner" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/50 shadow-inner" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]/50 shadow-inner" />
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[#D4D4CE]/40 font-mono text-xs pl-2">
            <span className="hover:text-white transition-colors cursor-default">‹</span>
            <span className="hover:text-white transition-colors cursor-default">›</span>
            <span className="text-[10px] hover:text-white transition-colors cursor-default">⟳</span>
          </div>
        </div>

        {/* Center URL Bar with SSL Padlock */}
        <div className="flex-1 max-w-xs sm:max-w-md mx-2 sm:mx-4">
          <div className="bg-[#141412] border border-white/10 rounded-full px-3 py-1 flex items-center justify-center gap-2 text-[11px] font-mono text-[#D4D4CE]">
            <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="truncate text-[#F5F5F0]/90">
              https://{project.urlDisplay}
            </span>
          </div>
        </div>

        {/* Right side spacer to keep the address bar perfectly centered */}
        <div className="w-16 hidden sm:block" />
      </div>

      {/* Main Viewport Stage: Clean, Full-Bleed Realistic Browser Canvas */}
      <div className="relative bg-[#121210] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-auto max-h-[640px] object-cover object-top block"
          loading="lazy"
        />
      </div>
    </div>
  );
}
