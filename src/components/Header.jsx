import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export function Header({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);

      // Keep navbar visible if mobile drawer is currently open
      if (mobileMenuOpen) {
        setVisible(true);
        return;
      }

      // Always visible at the very top of the page
      if (currentScrollY <= 20) {
        setVisible(true);
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
        return;
      }

      // User is actively scrolling: disappear immediately
      setVisible(false);

      // Clear previous timeout and schedule navbar reappearance when scrolling ceases
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      // When not scrolling (scroll paused/stopped for 250ms), appear smoothly
      scrollTimeoutRef.current = setTimeout(() => {
        setVisible(true);
      }, 250);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      } ${
        scrolled
          ? 'bg-[#7d7d6f]/95 backdrop-blur-md border-b border-[#F5F5F0]/15 py-4 shadow-sm'
          : 'bg-transparent py-6 border-b border-[#F5F5F0]/10'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#"
          className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#F5F5F0] hover:text-white transition-colors"
        >
          {personalInfo.name}
        </a>

        {/* Desktop Nav: reduced clean links with direct PDF resume */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-wider text-[#D4D4CE]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#F5F5F0] transition-colors"
            >
              {link.label}
            </a>
          ))}

          {/* Direct Resume PDF Link */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5F5F0] transition-colors flex items-center gap-1 font-semibold"
            title="Open CV PDF in new tab"
          >
            <span>Resume</span>
            <span>↗</span>
          </a>

          {/* Contact */}
          <button
            onClick={onOpenContact}
            className="text-[#F5F5F0] hover:text-[#E08226] font-bold transition-colors"
          >
            Contact
          </button>
        </nav>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-4">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[#F5F5F0] uppercase font-bold"
          >
            Resume ↗
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 text-[#F5F5F0]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#727263] border-b border-white/15 px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3 font-mono text-xs uppercase tracking-wider text-[#D4D4CE]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#F5F5F0] hover:text-[#E08226]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 text-[#F5F5F0] hover:text-[#E08226] flex items-center gap-1 font-semibold"
            >
              <span>Resume (PDF)</span>
              <span>↗</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="text-left py-1 text-[#F5F5F0] hover:text-[#E08226] font-bold"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
