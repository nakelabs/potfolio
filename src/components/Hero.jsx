import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';

export function Hero({ onOpenContact, onOpenResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section className="pt-32 sm:pt-40 pb-16 sm:pb-24 border-b border-[#F5F5F0]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category label */}
        <div className="pb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D4D4CE]/80 font-medium">
            Software Engineer & Security-Conscious Builder
          </span>
        </div>

        {/* Massive Stacked Name Headline */}
        <div className="mt-2 mb-4">
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black text-[#F5F5F0] tracking-[-0.05em] leading-[0.92] select-none font-display">
            Ekan
            <br />
            Akpan
          </h1>
        </div>

        {/* Subtitle */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F5F0] tracking-tight">
            Software Engineer
          </h2>
        </div>

        {/* Editorial Bio & Links */}
        <div className="max-w-3xl space-y-6">
          <p className="text-base sm:text-lg text-[#F5F5F0] leading-relaxed font-normal">
            Software engineer specializing in React, Next.js, and Python/FastAPI, with experience shipping production-grade, security-conscious applications across health-tech, sustainability, digital privacy, and B2B sales platforms. Currently co-founding and leading frontend engineering for a B2B sales automation startup, building on a 12-month internship delivering client websites end to end.
          </p>

          <p className="text-sm sm:text-base text-[#D4D4CE] leading-relaxed">
            Multiple hackathon wins and podium finishes, including a 1st-place national win and a 2nd-place finish among 100+ teams, demonstrate the ability to design and ship secure, functional products in sprints as short as 12 hours. Pursuing CompTIA Security+ to deepen expertise in secure coding and vulnerability management.
          </p>

          {/* Minimalist Editorial Links Row */}
          <div className="pt-4 flex flex-wrap items-center gap-y-3 gap-x-6 font-mono text-xs uppercase tracking-wider text-[#D4D4CE]">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F5F0] hover:text-[#E08226] font-bold transition-colors flex items-center gap-1"
            >
              <span>RESUME</span>
              <span>↗</span>
            </a>

            <button
              onClick={copyEmail}
              className="text-[#F5F5F0] hover:text-[#E08226] font-bold transition-colors flex items-center gap-1"
            >
              <span>{copiedEmail ? 'COPIED EMAIL!' : 'EMAIL'}</span>
              <span>↗</span>
            </button>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F5F0] hover:text-[#E08226] font-bold transition-colors flex items-center gap-1"
            >
              <span>GITHUB</span>
              <span>↗</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F5F0] hover:text-[#E08226] font-bold transition-colors flex items-center gap-1"
            >
              <span>LINKEDIN</span>
              <span>↗</span>
            </a>

            <span className="text-[#D4D4CE]/60 hidden sm:inline">|</span>

            <span className="text-[#D4D4CE]/80 font-normal">
              ABUJA, NIGERIA
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
