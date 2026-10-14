import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { CaseStudyDiagram } from './CaseStudyDiagram';

export function CaseStudyView({ project, onBack, onNext }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project]);

  if (!project || !project.caseStudy) return null;

  const { caseStudy } = project;

  return (
    <div className="min-h-screen bg-[#7d7d6f] text-[#F5F5F0] selection:bg-[#E08226] selection:text-white">
      {/* Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#7d7d6f]/95 backdrop-blur-md border-b border-[#F5F5F0]/15 py-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-sm font-extrabold uppercase tracking-wider text-[#F5F5F0] hover:text-white flex items-center gap-2 group"
          >
            <span>{personalInfo.name}</span>
          </button>

          <button
            onClick={onBack}
            className="font-mono text-xs uppercase tracking-wider text-[#D4D4CE] hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to selected work</span>
          </button>
        </div>
      </header>

      {/* Main Case Study Article */}
      <article className="pt-32 sm:pt-40 pb-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Case Study Header & Hero */}
        <section className="space-y-6">
          <div className="font-mono text-xs uppercase tracking-widest text-[#D4D4CE]/80 font-medium">
            {caseStudy.headerCategory}
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#F5F5F0] tracking-[-0.04em] leading-tight font-display">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-[#F5F5F0] leading-relaxed max-w-3xl font-normal">
            {caseStudy.headline}
          </p>

          {/* Two-Column Metadata directly below header */}
          <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-[#F5F5F0]/15">
            <div className="space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80">
                ROLE
              </div>
              <div className="text-sm sm:text-base font-normal text-[#F5F5F0]">
                {caseStudy.role}
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80">
                STACK
              </div>
              <div className="font-mono text-xs sm:text-sm text-[#F5F5F0] tracking-wide">
                {caseStudy.stack}
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: PROBLEM */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 pt-8 border-t border-[#F5F5F0]/15 items-start">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80 font-medium pt-1">
            PROBLEM
          </div>
          <div className="md:col-span-9 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F0] tracking-tight">
              {caseStudy.problem.title}
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4CE] leading-relaxed">
              {caseStudy.problem.content}
            </p>
          </div>
        </section>

        {/* Section 2: SYSTEM MODEL */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 pt-8 border-t border-[#F5F5F0]/15 items-start">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80 font-medium pt-1">
            SYSTEM MODEL
          </div>
          <div className="md:col-span-9 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F0] tracking-tight">
              {caseStudy.systemModel.title}
            </h2>

            {/* Clean Box Diagram matching reference */}
            <CaseStudyDiagram type={caseStudy.systemModel.diagramType} />

            <p className="text-xs sm:text-sm font-mono text-[#D4D4CE]/80 leading-relaxed">
              {caseStudy.systemModel.caption}
            </p>
          </div>
        </section>

        {/* Section 3: APPROACH / COORDINATING ACCESS */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 pt-8 border-t border-[#F5F5F0]/15 items-start">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80 font-medium pt-1">
            APPROACH
          </div>
          <div className="md:col-span-9 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F0] tracking-tight">
              {caseStudy.approach.title}
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4CE] leading-relaxed">
              {caseStudy.approach.content}
            </p>
          </div>
        </section>

        {/* Full-Width Divider Line */}
        <hr className="border-t border-[#F5F5F0]/15" />

        {/* Section 4: RESPONSIBILITY / BACKEND ARCHITECTURE */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 pt-2 items-start">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80 font-medium pt-1">
            RESPONSIBILITY
          </div>
          <div className="md:col-span-9 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F0] tracking-tight">
              {caseStudy.architecture.title}
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4CE] leading-relaxed">
              {caseStudy.architecture.paragraph1}
            </p>
            <p className="text-sm sm:text-base text-[#D4D4CE] leading-relaxed">
              {caseStudy.architecture.paragraph2}
            </p>
          </div>
        </section>

        {/* Section 5: ENGINEERING DECISIONS */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 pt-8 border-t border-[#F5F5F0]/15 items-start">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80 font-medium pt-1">
            ENGINEERING DECISIONS
          </div>
          <div className="md:col-span-9 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F0] tracking-tight">
              {caseStudy.decisions.title}
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4CE] leading-relaxed">
              {caseStudy.decisions.content}
            </p>
          </div>
        </section>

        {/* Section 6: OUTCOME */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 pt-8 border-t border-[#F5F5F0]/15 items-start">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-widest text-[#D4D4CE]/80 font-medium pt-1">
            OUTCOME
          </div>
          <div className="md:col-span-9 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F0] tracking-tight">
              {caseStudy.outcome.title}
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4CE] leading-relaxed">
              {caseStudy.outcome.content}
            </p>
          </div>
        </section>

        {/* Bottom Action Bar matching user screenshot */}
        <div className="pt-12 border-t border-[#F5F5F0]/15 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider">
          <button
            onClick={onBack}
            className="px-4 py-2.5 rounded border border-[#F5F5F0]/25 text-[#F5F5F0] hover:bg-[#F5F5F0] hover:text-[#1c1c1a] transition-all flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO WORK</span>
          </button>

          <div className="flex items-center gap-4">
            <button
              onClick={onNext}
              className="px-4 py-2.5 rounded border border-[#F5F5F0]/25 text-[#F5F5F0] hover:bg-[#F5F5F0] hover:text-[#1c1c1a] transition-all flex items-center gap-2"
            >
              <span>NEXT CASE STUDY</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {project.url !== '#' && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded bg-[#1c1c1a] hover:bg-black text-[#F5F5F0] font-bold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <span>VISIT SITE</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#E08226]" />
              </a>
            )}
          </div>
        </div>
      </article>

      {/* Case Study Footer */}
      <footer className="py-8 border-t border-[#F5F5F0]/15 text-xs font-mono text-[#D4D4CE]/70 text-center">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>{personalInfo.name} : Software Engineer</span>
          <span>Abuja, Nigeria • Available for roles</span>
        </div>
      </footer>
    </div>
  );
}
