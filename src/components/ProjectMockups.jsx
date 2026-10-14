import React, { useState } from 'react';
import { 
  Sparkles, CheckCircle, ShieldCheck, Zap, Activity, Users, 
  Terminal, Lock, ArrowUpRight, Copy, Check, Radio, Play, Cpu,
  Database, RefreshCw, BarChart3, Layers
} from 'lucide-react';

export function ProjectMockup({ type, accentColor = "#E08226" }) {
  if (type === 'logai') {
    return (
      <div className="w-full bg-[#1e1e1b] rounded-xl overflow-hidden border border-[#F5F5F0]/15 shadow-sm text-left select-none">
        {/* Browser Topbar */}
        <div className="px-4 py-3 bg-[#171715] border-b border-white/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block opacity-80" />
            <span className="ml-3 font-mono text-[#D4D4CE]/60 text-[11px] hidden sm:inline">logai.online/app/dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-[#E08226]/20 text-[#E08226] text-[10px] font-mono font-semibold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E08226] animate-pulse" />
              Live SaaS (200+ Users)
            </span>
          </div>
        </div>

        {/* Mockup Body */}
        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 bg-gradient-to-b from-[#22221f] to-[#1a1a18]">
          {/* Left panel: Log input & generator */}
          <div className="md:col-span-5 bg-[#292925] p-4 rounded-lg border border-white/5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <span className="text-xs font-mono text-[#D4D4CE] uppercase tracking-wider">SIWES Entry Assistant</span>
                <span className="text-[11px] font-mono text-[#E08226]">AI Prompt Engine</span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="text-[11px] text-[#D4D4CE]/70 font-mono">Raw Daily Activity Notes:</div>
                <div className="bg-[#1c1c19] p-2.5 rounded text-[11px] text-[#F5F5F0] font-mono leading-relaxed border border-white/5">
                  "Assisted senior engineer with configuring FastAPI routers for JWT auth, wrote PyTest unit tests for user token validation, and resolved CORS preflight headers."
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-[#D4D4CE]/80">
                <span className="font-mono text-[11px]">Format: Technical Report</span>
                <span className="text-[11px] text-green-400 font-mono">● Ready to synthesize</span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-[#F5F5F0]">
                <Sparkles className="w-3.5 h-3.5 text-[#E08226]" />
                <span className="font-semibold text-[11px]">AI Log Generator</span>
              </div>
              <span className="text-[10px] font-mono bg-white/10 px-2 py-0.5 rounded text-[#D4D4CE]">v2.4 Production</span>
            </div>
          </div>

          {/* Right panel: Synthesized output */}
          <div className="md:col-span-7 bg-[#1c1c19] p-4 rounded-lg border border-white/5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-[#F5F5F0] font-semibold">Standardized SIWES Entry #47</span>
                  <span className="px-1.5 py-0.5 text-[9px] bg-green-900/40 text-green-300 rounded border border-green-700/40 font-mono">APPROVED FORMAT</span>
                </div>
                <span className="text-[11px] font-mono text-[#D4D4CE]/60">Week 14, Day 3</span>
              </div>
              <div className="mt-3 text-xs text-[#D4D4CE] space-y-2 leading-relaxed">
                <p className="text-[12px] text-[#F5F5F0] font-medium">Objective: Secure API Authentication & Test Coverage</p>
                <div className="text-[11px] space-y-1.5 pl-2 border-l-2 border-[#E08226]">
                  <p>• Architected and modularized RESTful route handlers in FastAPI using OAuth2 password bearer schemes with cryptographically secure salted SHA-256 tokens.</p>
                  <p>• Executed automated regression suites via PyTest, achieving 94% branch coverage across authentication middleware pipelines.</p>
                  <p>• Mitigated cross-origin resource sharing anomalies on client preflight handshakes.</p>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="px-2 py-0.5 bg-white/5 rounded text-[10px] font-mono text-[#D4D4CE]">PDF Ready</span>
                <span className="px-2 py-0.5 bg-white/5 rounded text-[10px] font-mono text-[#D4D4CE]">Defense Slides</span>
              </div>
              <span className="text-[11px] font-mono text-[#E08226] font-medium">Saved to Cloud Vault →</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'campusev') {
    return (
      <div className="w-full bg-[#181d24] rounded-xl overflow-hidden border border-[#38BDF8]/20 shadow-sm text-left select-none">
        {/* Browser Topbar */}
        <div className="px-4 py-3 bg-[#11161d] border-b border-white/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block opacity-80" />
            <span className="ml-3 font-mono text-[#D4D4CE]/60 text-[11px] hidden sm:inline">campusev.internal/analytics/telemetry</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-[#38BDF8]/20 text-[#38BDF8] text-[10px] font-mono font-semibold uppercase tracking-wider flex items-center gap-1">
              <Activity className="w-3 h-3 animate-pulse" />
              AWS Lambda • DynamoDB Real-Time
            </span>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="p-4 sm:p-6 bg-gradient-to-b from-[#1b222d] to-[#121720] space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#212b38] p-3 rounded-lg border border-white/5">
              <div className="text-[10px] font-mono text-[#38BDF8] uppercase">Campus Readiness</div>
              <div className="text-xl font-bold text-white mt-1">87.4%</div>
              <div className="text-[10px] text-green-400 font-mono mt-0.5">Optimal Grid Feasibility</div>
            </div>
            <div className="bg-[#212b38] p-3 rounded-lg border border-white/5">
              <div className="text-[10px] font-mono text-[#D4D4CE] uppercase">Simulated Fleet</div>
              <div className="text-xl font-bold text-white mt-1">142 EVs</div>
              <div className="text-[10px] text-[#D4D4CE]/60 font-mono mt-0.5">Daily Campus Transit</div>
            </div>
            <div className="bg-[#212b38] p-3 rounded-lg border border-white/5">
              <div className="text-[10px] font-mono text-[#D4D4CE] uppercase">Peak Load Demand</div>
              <div className="text-xl font-bold text-white mt-1">380 kW</div>
              <div className="text-[10px] text-amber-400 font-mono mt-0.5">12:30 PM Peak Bay Strain</div>
            </div>
            <div className="bg-[#212b38] p-3 rounded-lg border border-white/5">
              <div className="text-[10px] font-mono text-[#38BDF8] uppercase">Lambda Latency</div>
              <div className="text-xl font-bold text-[#38BDF8] mt-1">19 ms</div>
              <div className="text-[10px] text-[#D4D4CE]/60 font-mono mt-0.5">DynamoDB Read Units: 45/s</div>
            </div>
          </div>

          {/* Interactive Simulation Map Preview */}
          <div className="bg-[#151c26] p-4 rounded-lg border border-white/5">
            <div className="flex items-center justify-between pb-2 border-b border-white/5 text-xs">
              <div className="flex items-center gap-2">
                <Database className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span className="font-mono text-white font-medium">Charging Bay Cluster Grid (AUST Campus Model)</span>
              </div>
              <span className="text-[10px] font-mono text-[#38BDF8]">Telemetry Stream Active</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3">
              {[
                { name: "Hub A - Senate", status: "Occupied (8/8)", load: "98%", color: "text-amber-400" },
                { name: "Hub B - Eng Complex", status: "Available (5/10)", load: "50%", color: "text-green-400" },
                { name: "Hub C - Hostels", status: "Available (9/12)", load: "25%", color: "text-green-400" },
                { name: "Hub D - Tech Center", status: "Fast Charging (6/6)", load: "100%", color: "text-amber-400" },
                { name: "Hub E - Main Gate", status: "Available (4/4)", load: "0%", color: "text-green-400" },
                { name: "Hub F - Sports", status: "Maintenance", load: "N/A", color: "text-[#D4D4CE]/50" },
              ].map((hub, i) => (
                <div key={i} className="bg-[#1d2633] p-2.5 rounded border border-white/5 text-[10px] font-mono">
                  <div className="text-white font-medium truncate">{hub.name}</div>
                  <div className={`mt-1 font-semibold ${hub.color}`}>{hub.load}</div>
                  <div className="text-[#D4D4CE]/60 text-[9px] truncate">{hub.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'dataghost') {
    return (
      <div className="w-full bg-[#161614] rounded-xl overflow-hidden border border-[#E08226]/30 shadow-sm text-left select-none">
        {/* Browser Topbar */}
        <div className="px-4 py-3 bg-[#111110] border-b border-white/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block opacity-80" />
            <span className="ml-3 font-mono text-[#D4D4CE]/60 text-[11px] hidden sm:inline">dataghost.vault/secure-handshake</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-[#E08226]/20 text-[#E08226] text-[10px] font-mono font-semibold uppercase tracking-wider flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Zero-Knowledge AES-256 Vault
            </span>
          </div>
        </div>

        {/* Cryptographic Content */}
        <div className="p-4 sm:p-6 bg-gradient-to-b from-[#1c1c19] to-[#121210] space-y-4">
          <div className="bg-[#242420] p-4 rounded-lg border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E08226]" />
                <span className="text-sm font-semibold text-white">Client-Side Cipher Protocol</span>
                <span className="px-2 py-0.5 text-[9px] bg-[#E08226]/20 text-[#E08226] rounded font-mono font-bold">ZERO SERVER KNOWLEDGE</span>
              </div>
              <p className="text-xs text-[#D4D4CE]/80 mt-1">
                Data is encrypted locally with AES-256-GCM before transport. Server stores only sealed ciphertext blocks.
              </p>
            </div>
            <div className="px-3 py-1.5 bg-[#171714] rounded border border-white/10 font-mono text-[10px] text-green-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
              Heartbeat Status: Verified (Day 12/90)
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-[#1a1a17] p-3 rounded-lg border border-white/5 space-y-2">
              <div className="text-[10px] font-mono text-[#E08226] uppercase">Inheritance Shards</div>
              <div className="font-mono text-xs text-white">3-of-5 Multi-Sig Required</div>
              <div className="text-[10px] text-[#D4D4CE]/60">Shamir Secret Key Splitting active across designated beneficiaries.</div>
            </div>
            <div className="bg-[#1a1a17] p-3 rounded-lg border border-white/5 space-y-2">
              <div className="text-[10px] font-mono text-[#E08226] uppercase">Encrypted Assets</div>
              <div className="font-mono text-xs text-white">14 Digital Assets Sealed</div>
              <div className="text-[10px] text-[#D4D4CE]/60">Cryptographic seeds, land title scans, master password vault.</div>
            </div>
            <div className="bg-[#1a1a17] p-3 rounded-lg border border-white/5 space-y-2">
              <div className="text-[10px] font-mono text-[#E08226] uppercase">ISACA Recognition</div>
              <div className="font-mono text-xs text-white font-bold">2nd Place National Winner</div>
              <div className="text-[10px] text-[#D4D4CE]/60">Code for Privacy Hackathon among 100+ competing engineering teams.</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'checkmed') {
    return (
      <div className="w-full bg-[#151c1c] rounded-xl overflow-hidden border border-[#38BDF8]/20 shadow-sm text-left select-none">
        {/* Topbar */}
        <div className="px-4 py-3 bg-[#0e1414] border-b border-white/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block opacity-80" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block opacity-80" />
            <span className="ml-3 font-mono text-[#D4D4CE]/60 text-[11px] hidden sm:inline">checkmed.health.ng/verify</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-[#38BDF8]/20 text-[#38BDF8] text-[10px] font-mono font-semibold uppercase tracking-wider">
              FastAPI Verification Gateway
            </span>
          </div>
        </div>

        {/* CheckMed Body */}
        <div className="p-4 sm:p-6 bg-gradient-to-b from-[#182323] to-[#0f1717] space-y-4">
          <div className="bg-[#1d2c2c] p-4 rounded-lg border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">GENUINE PHARMACEUTICAL VERIFIED</span>
                  <span className="px-2 py-0.5 bg-emerald-950 text-emerald-300 text-[9px] rounded font-mono font-bold">NAFDAC VALID</span>
                </div>
                <div className="text-xs text-[#D4D4CE]/80 font-mono mt-0.5">
                  Artemether + Lumefantrine 20/120mg • Batch #NG-92841-A
                </div>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-[#38BDF8]">Response Time: 0.14s</span>
              <div className="text-[11px] text-[#D4D4CE]/70">Checked against National Registry</div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#141e1e] p-2.5 rounded border border-white/5 text-[11px] font-mono">
              <span className="text-[#38BDF8] block text-[9px]">MANUFACTURER</span>
              <span className="text-white font-medium">Swiss Pharma Nigeria</span>
            </div>
            <div className="bg-[#141e1e] p-2.5 rounded border border-white/5 text-[11px] font-mono">
              <span className="text-[#38BDF8] block text-[9px]">EXPIRY DATE</span>
              <span className="text-white font-medium">November 2028</span>
            </div>
            <div className="bg-[#141e1e] p-2.5 rounded border border-white/5 text-[11px] font-mono">
              <span className="text-[#38BDF8] block text-[9px]">SCRATCH PIN SCAN</span>
              <span className="text-green-400 font-medium">1st Time Verification</span>
            </div>
            <div className="bg-[#141e1e] p-2.5 rounded border border-white/5 text-[11px] font-mono">
              <span className="text-[#38BDF8] block text-[9px]">TAMPER HAZARD</span>
              <span className="text-emerald-400 font-medium">Zero Red Flags</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Nigeria Celebrates
  return (
    <div className="w-full bg-[#1b1915] rounded-xl overflow-hidden border border-[#E08226]/20 shadow-sm text-left select-none">
      {/* Topbar */}
      <div className="px-4 py-3 bg-[#13110d] border-b border-white/10 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block opacity-80" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block opacity-80" />
          <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block opacity-80" />
          <span className="ml-3 font-mono text-[#D4D4CE]/60 text-[11px] hidden sm:inline">nigeriacelebrates.ng/live/arena</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-red-600/30 text-red-300 text-[10px] font-mono font-semibold uppercase tracking-wider flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            Live Arena • 4,820 Online
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-6 bg-gradient-to-b from-[#211e19] to-[#14120e] space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 bg-[#2a2620] p-4 rounded-lg border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-[#E08226] font-semibold">ROUND 04 / 10: NATIONAL CULTURAL HERITAGE</span>
              <span className="px-2 py-0.5 bg-amber-500/20 text-[#E08226] rounded font-mono font-bold">04s REMAINING</span>
            </div>
            <p className="text-sm font-semibold text-white">
              Which ancient kingdom was celebrated globally for the exquisite 13th-century lost-wax bronze casting technique?
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2 rounded bg-[#1e1b16] border border-emerald-500/40 text-xs font-mono text-emerald-300 flex items-center justify-between">
                <span>A. Kingdom of Benin</span>
                <span className="text-[10px]">78% voted</span>
              </div>
              <div className="p-2 rounded bg-[#1e1b16] border border-white/5 text-xs font-mono text-[#D4D4CE]/60">
                <span>B. Oyo Empire</span>
              </div>
              <div className="p-2 rounded bg-[#1e1b16] border border-white/5 text-xs font-mono text-[#D4D4CE]/60">
                <span>C. Kanem-Bornu</span>
              </div>
              <div className="p-2 rounded bg-[#1e1b16] border border-white/5 text-xs font-mono text-[#D4D4CE]/60">
                <span>D. Nri Kingdom</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 bg-[#23201a] p-3 rounded-lg border border-white/5 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono text-[#E08226] uppercase pb-2 border-b border-white/5">
                FastAPI WebSocket Live Rank
              </div>
              <div className="mt-2 space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-white font-medium">
                  <span>1. Chidi_AUST</span>
                  <span className="text-[#E08226]">3,420 pts</span>
                </div>
                <div className="flex justify-between text-[#D4D4CE]/80">
                  <span>2. Fatima_K</span>
                  <span>3,210 pts</span>
                </div>
                <div className="flex justify-between text-[#D4D4CE]/80">
                  <span>3. Tunde_Dev</span>
                  <span>3,090 pts</span>
                </div>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-white/5 text-[10px] font-mono text-green-400">
              ● 1st Place National Winner (DE Global)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
