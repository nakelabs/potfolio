import React from 'react';
import { whatIBuild } from '../data/portfolioData';

export function WhatIBuild() {
  return (
    <section id="what-i-build" className="py-20 sm:py-28 border-b border-[#F5F5F0]/15 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#F5F5F0]/15">
          <div className="font-mono text-xs uppercase tracking-widest text-[#D4D4CE]/80 pb-2">
            What I build
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F0] tracking-tight font-display">
            What I build
          </h2>
        </div>

        {/* 4-Column Minimal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
          {whatIBuild.map((item) => (
            <div
              key={item.number}
              className="space-y-4 pt-4 border-t border-[#F5F5F0]/20"
            >
              <h3 className="text-xl font-bold text-[#F5F5F0] tracking-tight">
                {item.title}
              </h3>

              <p className="text-sm text-[#D4D4CE] leading-relaxed">
                {item.description}
              </p>

              <div className="pt-2 font-mono text-xs text-[#D4D4CE]/80">
                {item.stack.join('  /  ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
