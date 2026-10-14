import React from 'react';
import { technicalToolkit } from '../data/portfolioData';

export function TechnicalToolkit() {
  return (
    <section id="toolkit" className="py-20 sm:py-28 border-b border-[#F5F5F0]/15 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#F5F5F0]/15">
          <div className="font-mono text-xs uppercase tracking-widest text-[#D4D4CE]/80 pb-2">
            Technical toolkit
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F0] tracking-tight font-display">
            Technical toolkit
          </h2>
        </div>

        {/* 4 Clean Columns matching original layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
          {technicalToolkit.map((group) => (
            <div
              key={group.category}
              className="space-y-4 pt-4 border-t border-[#F5F5F0]/20"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-[#F5F5F0]">
                {group.category}
              </h3>

              <div className="space-y-2 pt-1 font-mono text-xs text-[#D4D4CE] leading-relaxed">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="hover:text-white transition-colors">
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Security Specialization Footnote */}
        <div className="pt-12 mt-12 border-t border-[#F5F5F0]/15 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 font-mono text-xs">
          <div className="text-[#D4D4CE]">
            <strong className="text-white">CERTIFICATION:</strong> CompTIA Security+ (In Progress): Coursework in network defense, cryptographic primitives, and secure SDLC.
          </div>
          <span className="text-[#E08226] font-semibold shrink-0">
            SECURITY-FIRST ARCHITECTURE
          </span>
        </div>
      </div>
    </section>
  );
}
