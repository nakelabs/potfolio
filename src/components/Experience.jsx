import React from 'react';
import { workExperience } from '../data/portfolioData';

function FormattedText({ text }) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={index} className="text-[#F5F5F0] font-bold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 border-b border-[#F5F5F0]/15 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#F5F5F0]/15">
          <div className="font-mono text-xs uppercase tracking-widest text-[#D4D4CE]/80 pb-2">
            Experience
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F0] tracking-tight font-display">
            Experience
          </h2>
        </div>

        {/* Minimalist Editorial Timeline */}
        <div className="divide-y divide-[#F5F5F0]/15">
          {workExperience.map((exp) => (
            <div
              key={exp.company}
              className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Dates & Location */}
              <div className="md:col-span-4 space-y-1 font-mono text-xs text-[#D4D4CE]">
                <div className="text-[#F5F5F0] font-bold text-sm">
                  {exp.period}
                </div>
                <div>{exp.location}</div>
                <div className="text-[#D4D4CE]/70">{exp.contractType}</div>
              </div>

              {/* Right Column: Company, Role & Bullet Points */}
              <div className="md:col-span-8 space-y-4">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F0]">
                    {exp.company}
                  </h3>
                  <div className="text-base text-[#D4D4CE] font-medium mt-0.5">
                    {exp.role}
                  </div>
                </div>

                <ul className="space-y-3 text-sm sm:text-base text-[#D4D4CE] leading-relaxed">
                  {exp.highlights.map((point, pIndex) => (
                    <li key={pIndex} className="flex items-start gap-3">
                      <span className="text-[#E08226] mt-1 shrink-0 font-bold">•</span>
                      <span className="text-[#D4D4CE]">
                        <FormattedText text={point} />
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Clean Stack Line */}
                <div className="pt-2 font-mono text-xs text-[#D4D4CE]/80">
                  {exp.tech.join('  /  ')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
