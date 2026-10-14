import React from 'react';
import { awardsAndAccomplishments } from '../data/portfolioData';

export function AdditionalWork() {
  return (
    <section id="awards" className="py-20 sm:py-28 border-b border-[#F5F5F0]/15 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#F5F5F0]/15">
          <div className="font-mono text-xs uppercase tracking-widest text-[#D4D4CE]/80 pb-2">
            Additional work
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F0] tracking-tight font-display">
            Additional work
          </h2>
        </div>

        {/* Minimalist Tabular List matching screenshot */}
        <div className="divide-y divide-[#F5F5F0]/15 pt-2">
          {awardsAndAccomplishments.map((item) => (
            <div
              key={item.title}
              className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              {/* Left Column: Event & Award */}
              <div className="md:col-span-4 space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F0]">
                  {item.event}
                </h3>
                <div className="font-mono text-xs text-[#E08226] font-medium">
                  {item.badge}
                </div>
              </div>

              {/* Middle Column: Summary */}
              <div className="md:col-span-6 text-sm text-[#D4D4CE] leading-relaxed">
                {item.summary}
              </div>

              {/* Right Column: Year */}
              <div className="md:col-span-2 text-left md:text-right font-mono text-xs text-[#D4D4CE]/80">
                {item.year}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
