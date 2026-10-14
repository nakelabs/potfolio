import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockups';
import { ProjectFrame } from './ProjectFrame';

export function SelectedWork({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'saas', label: 'SaaS & Platforms' },
    { id: 'hackathons', label: 'National Hackathons' },
  ];

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'saas') return project.id === 'log-ai' || project.id === 'salesfunnel';
    if (filter === 'hackathons') return project.id === 'nigeria-celebrates';
    return true;
  });

  return (
    <section id="work" className="py-20 sm:py-28 border-b border-[#F5F5F0]/15 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#F5F5F0]/15">
          <div className="font-mono text-xs uppercase tracking-widest text-[#D4D4CE]/80 pb-2">
            Selected Work
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F5F5F0] tracking-tight font-display">
              Selected Work
            </h2>
            <p className="max-w-md text-sm text-[#D4D4CE] leading-relaxed">
              A selection of production systems, AI workflows, and security-first architectures engineered end to end.
            </p>
          </div>
        </div>

        {/* Minimalist Filter Navigation */}
        <div className="pt-6 pb-12 flex items-center gap-6 font-mono text-xs uppercase tracking-wider text-[#D4D4CE]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`transition-colors py-1 relative ${
                filter === cat.id
                  ? 'text-[#F5F5F0] font-bold border-b-2 border-[#E08226]'
                  : 'text-[#D4D4CE]/70 hover:text-[#F5F5F0]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects List */}
        <div className="space-y-24 sm:space-y-32">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="space-y-6"
            >
              {/* Project Header Line */}
              <div className="space-y-1">
                <div className="font-mono text-xs text-[#D4D4CE]/80 uppercase tracking-widest">
                  {project.category}
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F0] tracking-tight">
                    {project.title}
                  </h3>
                  {project.url !== '#' && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-semibold text-[#D4D4CE] hover:text-[#E08226] hover:underline underline-offset-4 flex items-center gap-1 transition-colors"
                    >
                      <span>{project.urlDisplay}</span>
                      <span>↗</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Clean Mockup Display */}
              <div 
                onClick={() => onSelectProject(project)}
                className="cursor-pointer transition-opacity duration-200 hover:opacity-95"
                title="Click to view deep dive case study"
              >
                <ProjectFrame project={project} />
              </div>

              {/* Two-Column Editorial Details (Matching Image 1) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
                {/* Left Column: PROBLEM & Action Links */}
                <div className="md:col-span-8 space-y-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80 mb-2 font-medium">
                      PROBLEM
                    </div>
                    <p className="text-sm sm:text-base text-[#F5F5F0] leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>

                  {/* Clean Links matching original */}
                  <div className="pt-2 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-wider">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="font-bold text-[#F5F5F0] hover:text-[#E08226] transition-colors flex items-center gap-2 group"
                    >
                      <span>READ THE {project.title.toUpperCase()} CASE STUDY</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>

                    {project.url !== '#' && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#F5F5F0] hover:text-[#E08226] transition-colors flex items-center gap-1.5 group"
                      >
                        <span>VISIT SITE</span>
                        <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: ROLE & STACK */}
                <div className="md:col-span-4 space-y-5">
                  {/* ROLE */}
                  <div className="pt-1 border-t border-[#F5F5F0]/20 space-y-1">
                    <div className="font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80 font-medium">
                      ROLE
                    </div>
                    <div className="text-sm sm:text-base font-normal text-[#F5F5F0]">
                      {project.role}
                    </div>
                  </div>

                  {/* STACK */}
                  <div className="pt-3 border-t border-[#F5F5F0]/20 space-y-1">
                    <div className="font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80 font-medium">
                      STACK
                    </div>
                    <div className="font-mono text-xs text-[#F5F5F0] tracking-wide leading-relaxed">
                      {project.stack.join('  /  ')}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
