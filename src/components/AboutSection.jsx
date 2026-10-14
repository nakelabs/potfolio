import React from 'react';
import { education, interests } from '../data/portfolioData';

export function AboutSection({ onOpenResume }) {
  const quickMetrics = [
    { value: "200+", label: "Active Users on Log AI" },
    { value: "1st Place", label: "National Hackathon Winner" },
    { value: "2nd Place", label: "100+ Teams (Code for Privacy)" },
    { value: "Sub-100ms", label: "API & WebSocket Latency" },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[#F5F5F0]/15 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Key Details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-widest text-[#D4D4CE]/80">
                About
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F0] tracking-tight font-display">
                About
              </h2>
            </div>

            <div className="font-mono text-xs text-[#D4D4CE]/80 space-y-1.5 pt-2 border-t border-[#F5F5F0]/15">
              <div>Abuja, Nigeria (WAT)</div>
              <div>B.Sc Computer Science, AUST '28</div>
              <div>CompTIA Security+ Candidate</div>
            </div>
          </div>

          {/* Right Column: Scannable Narrative & Bolded Metrics */}
          <div className="lg:col-span-8 space-y-8">
            {/* Quick Metrics Bar for 5-Second Recruiter Scan */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pb-8 border-b border-[#F5F5F0]/15">
              {quickMetrics.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-black text-[#F5F5F0] font-display">
                    {item.value}
                  </div>
                  <div className="font-mono text-[11px] text-[#D4D4CE]/80 leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Narrative with bolded high-impact metrics */}
            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[#D4D4CE]">
              <p className="text-[#F5F5F0] font-normal">
                I am a <strong className="text-white font-bold">software engineer</strong> driven by the intersection of high-fidelity frontend craft, scalable backend architecture, and <strong className="text-white font-bold">uncompromising software security</strong>. I build digital systems designed to stay fast, intuitive, and structurally resilient under high-concurrency loads.
              </p>

              <p>
                My background spans startup founding at <strong className="text-white font-bold">Salesfunnel</strong>, where I lead frontend engineering and <strong className="text-white font-bold">sub-100ms FastAPI microservice integration</strong>, to independently delivering client web platforms at Belsoft Systems. I also built and operate <strong className="text-white font-bold">Log AI</strong>, an active AI SaaS platform currently supporting <strong className="text-[#E08226] font-bold">200+ active users</strong> in automating technical documentation.
              </p>

              <p>
                Under extreme hackathon constraints, I have repeatedly shipped functional, secure products that won top national podiums: winning <strong className="text-white font-bold">1st Place National Champions</strong> at the Nigeria at 66 Hackathon, <strong className="text-white font-bold">2nd Place (out of 100+ teams)</strong> at ISACA's Code for Privacy Hackathon, and an international sustainable engineering award personally presented by <strong className="text-white font-bold">WTO Director-General Dr. Ngozi Okonjo-Iweala</strong>.
              </p>

              <p>
                Currently pursuing a Bachelor of Science in Computer Science at the <strong className="text-white font-bold">African University of Science and Technology (AUST '28)</strong> while completing my <strong className="text-white font-bold">CompTIA Security+</strong> certification, I ground everyday production code in rigorous computer science fundamentals, from distributed systems to cryptographic protocols.
              </p>
            </div>

            {/* Education & Interests Row */}
            <div className="pt-6 border-t border-[#F5F5F0]/15 grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs text-[#D4D4CE]">
              <div className="space-y-1.5">
                <div className="text-white font-bold uppercase tracking-wider">
                  Education & Honors
                </div>
                <div className="text-[#F5F5F0] font-semibold">{education.institution}</div>
                <div className="text-[#D4D4CE]/90">{education.degree} ({education.period})</div>
                <div className="text-[#D4D4CE]/70 text-[11px]">Member, AUST Inspire Entrepreneurship</div>
              </div>

              <div className="space-y-1.5">
                <div className="text-white font-bold uppercase tracking-wider">
                  Interests
                </div>
                <div>{interests.join('  /  ')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
