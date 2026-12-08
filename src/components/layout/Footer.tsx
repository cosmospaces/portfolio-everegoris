import React from 'react';
import { Mail, Phone, Linkedin, Github, ArrowUp, ExternalLink } from 'lucide-react';
import { portfolioProfile } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="w-full bg-[#0a0a0a] border-t border-[#1f1f1f] pt-16 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contact Section Hero */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3">
            [ CONTACT ]
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight leading-snug mb-4">
            Let's design thoughtful systems together.
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-xl">
            Interested in complex interfaces, organizational workflows, or a chat? Drop me a line through one of these channels.
          </p>
        </div>

        {/* Contact Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <a
            href={`mailto:${portfolioProfile.contact.email}`}
            className="group p-5 rounded-xl bg-[#121212] border border-[#222222] hover:border-neutral-500 hover:bg-[#161616] transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-neutral-400 group-hover:text-white mb-6">
              <span className="text-xs font-mono uppercase tracking-wider">Email</span>
              <Mail className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm text-neutral-300 group-hover:text-white font-mono break-all line-clamp-1">
                {portfolioProfile.contact.email}
              </p>
              <span className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1">
                <span>Send direct email</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </a>

          <a
            href={portfolioProfile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-xl bg-[#121212] border border-[#222222] hover:border-neutral-500 hover:bg-[#161616] transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-neutral-400 group-hover:text-white mb-6">
              <span className="text-xs font-mono uppercase tracking-wider">LinkedIn</span>
              <Linkedin className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            </div>
            <div>
              <p className="text-sm text-neutral-300 group-hover:text-white font-mono truncate">
                {portfolioProfile.contact.linkedinDisplay}
              </p>
              <span className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1">
                <span>Connect on LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </a>

          <a
            href={portfolioProfile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-xl bg-[#121212] border border-[#222222] hover:border-neutral-500 hover:bg-[#161616] transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-neutral-400 group-hover:text-white mb-6">
              <span className="text-xs font-mono uppercase tracking-wider">GitHub</span>
              <Github className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            </div>
            <div>
              <p className="text-sm text-neutral-300 group-hover:text-white font-mono">
                {portfolioProfile.contact.githubUsername}
              </p>
              <span className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1">
                <span>View GitHub profile</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </a>

          <a
            href={portfolioProfile.contact.viber}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-xl bg-[#121212] border border-[#222222] hover:border-neutral-500 hover:bg-[#161616] transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-neutral-400 group-hover:text-white mb-6">
              <span className="text-xs font-mono uppercase tracking-wider">Viber</span>
              <Phone className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            </div>
            <div>
              <p className="text-sm text-neutral-300 group-hover:text-white font-mono">
                {portfolioProfile.contact.viberNumber}
              </p>
              <span className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1">
                <span>Message on Viber</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-neutral-400">
          <div className="flex items-center gap-4">
            <span className="text-neutral-300 font-semibold tracking-wider uppercase">STEPHANIE EVE REGORIS</span>
            <span>•</span>
            <span>QUEZON CITY BASED</span>
          </div>

          <div className="flex items-center gap-6">
            <span>© 2026 PORTFOLIO</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Scroll to top of page"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
