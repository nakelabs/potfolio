import React, { useState, useEffect } from 'react';
import { X, Mail, Phone, ExternalLink, Check, Copy, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export function ContactModal({ onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Full-Time Engineering Role',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [sent, setSent] = useState(false);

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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Open directly in Gmail with prefilled info (prevents Outlook takeover)
  const handleSubmitGmail = (e) => {
    e.preventDefault();
    const subject = `[Engineering Inquiry: ${formData.topic}] from ${formData.name || 'Anonymous'}`;
    const body = `Hi Ekan,

My Name: ${formData.name}
My Email: ${formData.email}
Inquiry Topic: ${formData.topic}

Message:
${formData.message}

---
Sent via Ekan Akpan Portfolio Contact`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      personalInfo.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  // Fallback for native mailto client
  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(`[Engineering Inquiry: ${formData.topic}] from ${formData.name || 'Anonymous'}`);
    const body = encodeURIComponent(
      `Hi Ekan,\n\nName: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\nMessage:\n${formData.message}\n`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-[#757567] text-[#F5F5F0] w-full max-w-xl border border-[#F5F5F0]/25 shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="px-6 py-4 bg-[#6c6c5e] border-b border-[#F5F5F0]/15 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D4D4CE]">
            <span className="w-2 h-2 rounded-full bg-[#E08226]" />
            <span className="font-semibold text-[#F5F5F0]">Contact / Direct Inquiry</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#D4D4CE] hover:text-white transition-colors"
            aria-label="Close contact dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Editorial Headline */}
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F0] tracking-tight font-display">
              Let's build something enduring.
            </h2>
            <p className="text-sm text-[#D4D4CE] leading-relaxed">
              Open to software engineering roles, high-concurrency systems, and technical collaboration.
            </p>
          </div>

          {/* Quick Contact Chips matching taupe aesthetic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="p-2.5 bg-[#6d6d60] border border-[#F5F5F0]/20 hover:border-[#E08226] flex items-center justify-between transition-colors text-left group"
              title="Click to copy email address"
            >
              <div className="flex items-center gap-2 truncate">
                <Mail className="w-3.5 h-3.5 text-[#E08226] shrink-0" />
                <span className="truncate text-[#F5F5F0]">{personalInfo.email}</span>
              </div>
              <span className={`text-[10px] shrink-0 font-semibold uppercase tracking-wider ${
                copiedEmail ? 'text-emerald-400' : 'text-[#D4D4CE]/80 group-hover:text-[#E08226]'
              }`}>
                {copiedEmail ? '✓ Copied' : 'Copy'}
              </span>
            </button>

            <a
              href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
              className="p-2.5 bg-[#6d6d60] border border-[#F5F5F0]/20 hover:border-[#38BDF8] flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-2 truncate">
                <Phone className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                <span className="truncate text-[#F5F5F0]">{personalInfo.phone}</span>
              </div>
              <span className="text-[10px] text-[#D4D4CE]/80 uppercase tracking-wider">
                Call
              </span>
            </a>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmitGmail} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-[#D4D4CE] uppercase text-[10px] tracking-wider mb-1 font-semibold">
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Alex Morgan"
                className="w-full px-3.5 py-2.5 bg-[#6d6d60] border border-[#F5F5F0]/20 text-[#F5F5F0] placeholder-[#D4D4CE]/50 focus:outline-none focus:border-[#E08226] font-sans text-sm transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#D4D4CE] uppercase text-[10px] tracking-wider mb-1 font-semibold">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full px-3.5 py-2.5 bg-[#6d6d60] border border-[#F5F5F0]/20 text-[#F5F5F0] placeholder-[#D4D4CE]/50 focus:outline-none focus:border-[#E08226] font-sans text-sm transition-colors"
                />
              </div>

              <div>
                <label className="block text-[#D4D4CE] uppercase text-[10px] tracking-wider mb-1 font-semibold">
                  Inquiry Type
                </label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#6d6d60] border border-[#F5F5F0]/20 text-[#F5F5F0] focus:outline-none focus:border-[#E08226] font-sans text-sm transition-colors"
                >
                  <option value="Full-Time Engineering Role" className="bg-[#6d6d60] text-white">Full-Time Engineering Role</option>
                  <option value="Contract / Freelance Project" className="bg-[#6d6d60] text-white">Contract / Freelance Project</option>
                  <option value="Startup Co-Founding / Advisory" className="bg-[#6d6d60] text-white">Startup Co-Founding / Advisory</option>
                  <option value="Technical Collaboration" className="bg-[#6d6d60] text-white">Technical Collaboration</option>
                  <option value="General Conversation" className="bg-[#6d6d60] text-white">General Conversation</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[#D4D4CE] uppercase text-[10px] tracking-wider mb-1 font-semibold">
                Message
              </label>
              <textarea
                required
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your project, timeline, or open opportunity..."
                className="w-full px-3.5 py-2.5 bg-[#6d6d60] border border-[#F5F5F0]/20 text-[#F5F5F0] placeholder-[#D4D4CE]/50 focus:outline-none focus:border-[#E08226] font-sans text-sm leading-relaxed transition-colors resize-none"
              />
            </div>

            {/* Primary Action Button: Open & Prefill in Gmail */}
            <div className="pt-1">
              <button
                type="submit"
                className="w-full py-3.5 bg-[#1c1c1a] hover:bg-black text-[#F5F5F0] hover:text-[#E08226] font-bold uppercase tracking-wider text-xs transition-colors border border-[#F5F5F0]/25 flex items-center justify-center gap-2 shadow-sm"
              >
                {sent ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Gmail Composer Opened!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#E08226]" />
                    <span>Compose & Send in Gmail ↗</span>
                  </>
                )}
              </button>
            </div>

            {/* Sub-bar: Fallback mail client */}
            <div className="flex items-center justify-between text-[11px] text-[#D4D4CE]/70 pt-1">
              <span>Opens Gmail in a new tab with details filled</span>
              <button
                type="button"
                onClick={handleMailtoFallback}
                className="hover:text-[#F5F5F0] underline transition-colors"
                title="Open in your default mail app"
              >
                Default mail app (mailto) ↗
              </button>
            </div>
          </form>

          {/* Socials & Location */}
          <div className="pt-4 border-t border-[#F5F5F0]/15 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#D4D4CE]">
            <div className="flex items-center gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[#E08226]" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>LinkedIn</span>
              </a>
            </div>

            <span className="text-[#D4D4CE]/70 text-[11px]">
              Abuja, Nigeria • WAT
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
