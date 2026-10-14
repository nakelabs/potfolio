import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { WhatIBuild } from './components/WhatIBuild';
import { TechnicalToolkit } from './components/TechnicalToolkit';
import { Experience } from './components/Experience';
import { AdditionalWork } from './components/AdditionalWork';
import { AboutSection } from './components/AboutSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { CaseStudyView } from './components/CaseStudyView';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';
import { projects } from './data/portfolioData';

export default function App() {
  const [currentCaseStudy, setCurrentCaseStudy] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  // Sync with browser hash for smooth navigation
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#case-study-')) {
        const id = hash.replace('#case-study-', '');
        const found = projects.find((p) => p.id === id);
        if (found) setCurrentCaseStudy(found);
      } else if (currentCaseStudy && !hash.startsWith('#case-study-')) {
        setCurrentCaseStudy(null);
      }
    };

    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const openCaseStudy = (project) => {
    setCurrentCaseStudy(project);
    window.location.hash = `case-study-${project.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeCaseStudy = () => {
    setCurrentCaseStudy(null);
    window.location.hash = 'work';
  };

  const nextCaseStudy = () => {
    if (!currentCaseStudy) return;
    const currentIndex = projects.findIndex((p) => p.id === currentCaseStudy.id);
    const nextIndex = (currentIndex + 1) % projects.length;
    openCaseStudy(projects[nextIndex]);
  };

  // If a case study is currently open, render the dedicated Case Study View
  if (currentCaseStudy) {
    return (
      <div className="min-h-screen bg-[#7d7d6f] text-[#F5F5F0] selection:bg-[#E08226] selection:text-white relative">
        <CaseStudyView
          project={currentCaseStudy}
          onBack={closeCaseStudy}
          onNext={nextCaseStudy}
        />

        {resumeOpen && (
          <ResumeModal onClose={() => setResumeOpen(false)} />
        )}

        {contactOpen && (
          <ContactModal onClose={() => setContactOpen(false)} />
        )}
      </div>
    );
  }

  // Default: Main Portfolio Page
  return (
    <div className="min-h-screen bg-[#7d7d6f] text-[#F5F5F0] selection:bg-[#E08226] selection:text-white relative">
      {/* Subtle paper grain overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.035] z-40"
        style={{
          backgroundImage: `radial-gradient(#F5F5F0 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Main Navigation Header */}
      <Header
        onOpenContact={() => setContactOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Page Flow matching screenshot hierarchy */}
      <main className="relative z-10">
        <Hero
          onOpenContact={() => setContactOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <SelectedWork
          onSelectProject={openCaseStudy}
        />

        <WhatIBuild />

        <TechnicalToolkit />

        <Experience />

        <AdditionalWork />

        <AboutSection
          onOpenResume={() => setResumeOpen(true)}
        />

        <CtaBanner
          onOpenContact={() => setContactOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      {resumeOpen && (
        <ResumeModal
          onClose={() => setResumeOpen(false)}
        />
      )}

      {contactOpen && (
        <ContactModal
          onClose={() => setContactOpen(false)}
        />
      )}
    </div>
  );
}
