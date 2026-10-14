import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2, Shield, Layers, Award, Terminal } from 'lucide-react';
import { GithubIcon } from './Icons';
import { ProjectMockup } from './ProjectMockups';

export function ProjectModal({ project, onClose }) {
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

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-[#242420] text-[#F5F5F0] w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/20 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#1c1c1a]/95 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#E08226] font-bold">{project.number}</span>
            <span className="text-xs font-mono text-[#D4D4CE] uppercase">/ {project.category}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 text-[#D4D4CE] hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-lg text-[#D4D4CE] mt-2 font-normal leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Interactive Mockup / Image Preview */}
          <div className="rounded-xl overflow-hidden border border-white/15 bg-[#141412]">
            {project.image ? (
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-auto max-h-[500px] object-cover object-top block"
              />
            ) : (
              <ProjectMockup type={project.mockupType} accentColor={project.accentColor} />
            )}
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5">
              <span className="text-[#D4D4CE]/70 block text-[10px] uppercase">My Role</span>
              <span className="text-white font-semibold mt-1 block">{project.role}</span>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5">
              <span className="text-[#D4D4CE]/70 block text-[10px] uppercase">Timeline</span>
              <span className="text-white font-semibold mt-1 block">{project.period}</span>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5">
              <span className="text-[#D4D4CE]/70 block text-[10px] uppercase">Status</span>
              <span className="text-emerald-400 font-semibold mt-1 block">{project.status}</span>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5">
              <span className="text-[#D4D4CE]/70 block text-[10px] uppercase">Award / Impact</span>
              <span className="text-[#E08226] font-semibold mt-1 block">{project.metrics.split('•')[0]}</span>
            </div>
          </div>

          {/* Narrative Breakdown */}
          <div className="space-y-6 text-sm sm:text-base text-[#D4D4CE] leading-relaxed">
            <div className="space-y-2">
              <h4 className="text-base font-bold text-white uppercase tracking-wider font-mono text-xs flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E08226]" />
                The Problem & Background
              </h4>
              <p>{project.challenge}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-base font-bold text-white uppercase tracking-wider font-mono text-xs flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                Architecture & Engineering Solution
              </h4>
              <p>{project.solution}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-base font-bold text-white uppercase tracking-wider font-mono text-xs">
                Key Technical Features & Deliverables
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                {project.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 p-2.5 rounded bg-black/25 border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-base font-bold text-white uppercase tracking-wider font-mono text-xs">
                Full Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {project.stack.map((t) => (
                  <span key={t} className="px-3 py-1 rounded bg-black/50 text-white border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.url !== '#' && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-[#E08226] hover:bg-[#c86400] text-black font-bold font-mono text-xs flex items-center gap-1.5 transition-colors"
                >
                  <span>Visit Live App</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs flex items-center gap-1.5 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Repository</span>
              </a>
            </div>

            <button
              onClick={onClose}
              className="font-mono text-xs text-[#D4D4CE] hover:text-white"
            >
              Close Window [ESC]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
