import React from 'react';

export function CaseStudyDiagram({ type }) {
  if (type === 'salesfunnel') {
    return (
      <div className="w-full p-6 sm:p-8 rounded-lg bg-[#727264]/40 border border-[#F5F5F0]/15 overflow-x-auto select-none">
        <div className="min-w-[620px] flex items-center justify-between gap-3 text-xs font-mono">
          {/* Node 1 */}
          <div className="px-4 py-3 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
            Inbound Leads & Channels
          </div>

          <div className="text-[#F5F5F0]/60 font-bold">→</div>

          {/* Node 2: split */}
          <div className="flex flex-col gap-3">
            <div className="px-3.5 py-2.5 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
              Mobile-First React Client
            </div>
            <div className="px-3.5 py-2.5 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
              Sales Pipeline Admin
            </div>
          </div>

          <div className="text-[#F5F5F0]/60 font-bold">→</div>

          {/* Node 3 */}
          <div className="px-4 py-3 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-48">
            FastAPI Analytics Gateway
          </div>

          <div className="text-[#F5F5F0]/60 font-bold">→</div>

          {/* Node 4 */}
          <div className="px-4 py-3 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
            PostgreSQL CRM Pipeline
          </div>
        </div>
      </div>
    );
  }

  if (type === 'nigeria') {
    return (
      <div className="w-full p-6 sm:p-8 rounded-lg bg-[#727264]/40 border border-[#F5F5F0]/15 overflow-x-auto select-none">
        <div className="min-w-[620px] flex items-center justify-between gap-3 text-xs font-mono">
          {/* Node 1 */}
          <div className="px-4 py-3 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
            Live Audience (4.8k+)
          </div>

          <div className="text-[#F5F5F0]/60 font-bold">→</div>

          {/* Node 2: split */}
          <div className="flex flex-col gap-3">
            <div className="px-3.5 py-2.5 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
              Talent Voting Stream
            </div>
            <div className="px-3.5 py-2.5 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
              Cultural Trivia Sessions
            </div>
          </div>

          <div className="text-[#F5F5F0]/60 font-bold">→</div>

          {/* Node 3 */}
          <div className="px-4 py-3 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-48">
            FastAPI WebSocket Pool
          </div>

          <div className="text-[#F5F5F0]/60 font-bold">→</div>

          {/* Node 4 */}
          <div className="px-4 py-3 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
            Live National Leaderboard
          </div>
        </div>
      </div>
    );
  }

  // Log AI default
  return (
    <div className="w-full p-6 sm:p-8 rounded-lg bg-[#727264]/40 border border-[#F5F5F0]/15 overflow-x-auto select-none">
      <div className="min-w-[620px] flex items-center justify-between gap-3 text-xs font-mono">
        {/* Node 1 */}
        <div className="px-4 py-3 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
          Student Raw Activity Notes
        </div>

        <div className="text-[#F5F5F0]/60 font-bold">→</div>

        {/* Node 2: split */}
        <div className="flex flex-col gap-3">
          <div className="px-3.5 py-2.5 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
            SIWES Extraction Engine
          </div>
          <div className="px-3.5 py-2.5 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
            Supervisor Rubric Rules
          </div>
        </div>

        <div className="text-[#F5F5F0]/60 font-bold">→</div>

        {/* Node 3 */}
        <div className="px-4 py-3 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-48">
          FastAPI AI Stream Layer
        </div>

        <div className="text-[#F5F5F0]/60 font-bold">→</div>

        {/* Node 4 */}
        <div className="px-4 py-3 rounded bg-[#878779] border border-black/20 text-[#1c1c1a] font-semibold text-center shadow-sm w-44">
          Verified SIWES Reports & Slides
        </div>
      </div>
    </div>
  );
}
