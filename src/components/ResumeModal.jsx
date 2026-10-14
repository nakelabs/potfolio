import React, { useEffect, useState } from 'react';
import { X, Printer, Download, Copy, Check, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo, workExperience, projects, awardsAndAccomplishments, education, certifications, technicalToolkit } from '../data/portfolioData';

export function ResumeModal({ onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const handlePrint = () => {
    window.print();
  };

  const copyCvText = () => {
    const text = `
EKAN AKPAN
Software Engineer
Abuja, Nigeria | ${personalInfo.phone} | ${personalInfo.email}
LinkedIn: ${personalInfo.linkedin} | GitHub: ${personalInfo.github}

PROFESSIONAL SUMMARY
${personalInfo.summary}

TECHNICAL SKILLS
- Languages & Frameworks: JavaScript, TypeScript, React, Next.js, React Native, Python, Java
- Backend & APIs: FastAPI, Spring Boot, Node.js, RESTful API design, authentication and authorization flows
- Cloud & Infrastructure: AWS (Lambda, DynamoDB, Amplify, API Gateway), Git/GitHub, Expo, Linux
- Security-Aware Development: Secure authentication design, AES-256 encryption, zero-knowledge privacy protocols, network security fundamentals (CompTIA Security+ in progress)
- Tools: VS Code, Cursor, Figma

WORK EXPERIENCE
1. Salesfunnel (Startup) | Lagos, Nigeria
   Core Engineer / Co-Founder | February 2026 - Present (Contract)
   - Co-founded a B2B sales automation startup and lead frontend engineering, architecting a modular, mobile-first React frontend with high-performance state management to streamline lead management and CRM integration.
   - Build and integrate FastAPI backend endpoints for authentication, complex data relationships, and real-time business analytics.
   - Shape technical roadmap and security protocols.

2. Belsoft Systems | Abuja, Nigeria
   Frontend Developer Intern | January 2025 - January 2026
   - Independently architected and deployed 2 client websites end to end, from wireframing through production, following professional coding standards and senior-led code review.
   - Optimized frontend architecture in React to improve site speed and scalability across client-facing platforms.
   - Translated complex UI/UX designs into production-ready code while applying front-end security best practices.

AWARDS & ACCOMPLISHMENTS
- 1st Place, Nigeria at 66 Hackathon, hosted by DE Global Ambassadors
- 2nd Place (100+ teams), Code for Privacy Hackathon, hosted by ISACA
- Top 5 Finisher, AI Infrastructure Hackathon
- 2nd Place (International), Global Climate Action Challenge, presented by Dr. Ngozi Okonjo-Iweala, DG of WTO.

EDUCATION
African University of Science and Technology (AUST) | Abuja, Nigeria
Bachelor of Science in Computer Science | Expected October 2028
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-[#1e1e1b] text-[#F5F5F0] w-full max-w-4xl max-h-[94vh] overflow-y-auto rounded-2xl border border-white/20 shadow-2xl relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#141412]/95 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase font-bold text-[#E08226]">Curriculum Vitae</span>
            <span className="text-xs text-[#D4D4CE]/60 hidden sm:inline">• Ekan Akpan (Updated 2026)</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-white flex items-center gap-1.5 transition-colors"
              title="Print CV"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              onClick={copyCvText}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-white flex items-center gap-1.5 transition-colors"
              title="Copy plain text CV"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? "Copied" : "Copy Text"}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#D4D4CE] hover:text-white transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Body */}
        <div className="p-6 sm:p-10 space-y-8 bg-[#1e1e1b] text-[#F5F5F0] font-sans selection:bg-[#E08226] selection:text-white">
          {/* Header */}
          <div className="border-b border-white/15 pb-6 space-y-2">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase font-display">
              {personalInfo.name}
            </h1>
            <p className="text-base sm:text-lg text-[#E08226] font-semibold">
              Software Engineer
            </p>
            <div className="flex flex-wrap gap-y-1 gap-x-4 text-xs font-mono text-[#D4D4CE] pt-1">
              <span>{personalInfo.location}</span>
              <span>•</span>
              <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="hover:underline">{personalInfo.phone}</a>
              <span>•</span>
              <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
              <span>•</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:underline">linkedin.com/in/ekanakpan</a>
              <span>•</span>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:underline">github.com/nakelabs</a>
            </div>
          </div>

          {/* Professional Summary */}
          <section className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#E08226] font-bold">
              Professional Summary
            </h2>
            <p className="text-sm text-[#D4D4CE] leading-relaxed">
              {personalInfo.summary}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#E08226] font-bold">
              Technical Skills
            </h2>
            <div className="space-y-2 text-xs sm:text-sm text-[#D4D4CE]">
              <p><strong className="text-white">Languages & Frameworks:</strong> JavaScript, TypeScript, React, Next.js, React Native, Python, Java</p>
              <p><strong className="text-white">Backend & APIs:</strong> FastAPI, Spring Boot, Node.js, RESTful API design, authentication and authorization flows</p>
              <p><strong className="text-white">Tools:</strong> VS Code, Cursor, Figma</p>
              <p><strong className="text-white">Cloud & Infrastructure:</strong> AWS (Lambda, DynamoDB, Amplify, API Gateway), Git/GitHub, Expo, Linux</p>
              <p><strong className="text-white">Security-Aware Development:</strong> Secure authentication design, AES-256 encryption, zero-knowledge privacy protocols, network security fundamentals (CompTIA Security+ in progress)</p>
            </div>
          </section>

          {/* Certifications */}
          <section className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#E08226] font-bold">
              Certifications
            </h2>
            <div className="p-3 rounded bg-black/30 border border-white/10 text-xs sm:text-sm">
              <div className="font-bold text-white">CompTIA Security+ (In Progress)</div>
              <p className="text-[#D4D4CE] mt-0.5">
                Completing coursework in network security, threat and vulnerability management, and application, data, and hosting security to strengthen secure development practices.
              </p>
            </div>
          </section>

          {/* Work Experience */}
          <section className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#E08226] font-bold">
              Work Experience
            </h2>
            <div className="space-y-6">
              {workExperience.map((job) => (
                <div key={job.company} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <div>
                      <span className="font-bold text-white text-base">{job.company}</span>
                      <span className="text-xs text-[#D4D4CE]/70 ml-2">| {job.location}</span>
                    </div>
                    <span className="text-xs font-mono text-[#E08226]">{job.period}</span>
                  </div>
                  <div className="text-xs font-mono text-[#D4D4CE] font-semibold">
                    {job.role}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#D4D4CE] pl-2 border-l-2 border-white/15">
                    {job.highlights.map((h, i) => (
                      <li key={i}>• {h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#E08226] font-bold">
              Selected Projects
            </h2>
            <div className="space-y-4">
              {projects.map((p) => (
                <div key={p.title} className="p-3.5 rounded bg-black/25 border border-white/5 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                    <span className="font-bold text-white text-sm">
                      {p.title} <span className="font-mono text-xs font-normal text-[#D4D4CE]/70">| {p.stack.slice(0, 3).join(', ')}</span>
                    </span>
                    <span className="text-xs font-mono text-[#E08226]">{p.status}</span>
                  </div>
                  <p className="text-xs text-[#D4D4CE] leading-relaxed">
                    {p.overview}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Awards & Accomplishments */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#E08226] font-bold">
              Awards & Accomplishments
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D4D4CE]">
              {awardsAndAccomplishments.map((a, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#E08226] font-bold">•</span>
                  <span>
                    <strong className="text-white">{a.badge}:</strong> {a.event} ({a.organizer}): {a.summary}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Education */}
          <section className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#E08226] font-bold">
              Education
            </h2>
            <div className="text-xs sm:text-sm text-[#D4D4CE] space-y-1">
              <div className="flex justify-between font-bold text-white">
                <span>{education.institution} | {education.location}</span>
                <span className="font-mono font-normal text-xs text-[#E08226]">{education.period}</span>
              </div>
              <p className="text-white">{education.degree}</p>
              <ul className="pl-2 border-l border-white/10 space-y-0.5 pt-1 text-xs">
                {education.details.map((d, i) => (
                  <li key={i}>• {d}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Languages & Interests */}
          <section className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#E08226] font-bold">
              Languages & Interests
            </h2>
            <div className="text-xs sm:text-sm text-[#D4D4CE] space-y-1">
              <p><strong className="text-white">Languages:</strong> English (Fluent)</p>
              <p><strong className="text-white">Interests:</strong> Photography, UI/UX Design, Chess, Cybersecurity Research</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
