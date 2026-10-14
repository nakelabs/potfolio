import React from 'react';

export function CtaBanner({ onOpenContact }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#878779] p-8 sm:p-12 lg:p-16 border border-[#F5F5F0]/25 shadow-sm">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1c1c1a] tracking-tight leading-[1.08] font-display">
              Have a system that needs to work properly?
            </h2>

            <p className="text-sm sm:text-base text-[#2e2e28] leading-relaxed max-w-xl">
              I'm currently open to software engineering roles, high-concurrency systems, and technical collaboration.
            </p>

            <div className="pt-4">
              <button
                onClick={onOpenContact}
                className="px-6 py-3 rounded-full bg-[#1c1c1a] hover:bg-black text-[#F5F5F0] font-mono text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm inline-flex items-center gap-2"
              >
                <span>Get in touch</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
