import React, { useState } from 'react';
import { Menu, X, ArrowLeft } from 'lucide-react';
import { ProjectData } from '../../types';

type HeaderView = 'home' | ProjectData['id'];

interface HeaderProps {
  currentView: HeaderView;
  onNavigate: (view: HeaderView, sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (currentView !== 'home') {
      onNavigate('home', sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1f1f1f] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand / Back to Home */}
        <div className="flex items-center gap-4">
          {currentView !== 'home' ? (
            <button
              onClick={() => onNavigate('home', 'works')}
              className="group flex items-center gap-2 text-xs font-mono tracking-wider text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>BACK TO WORKS</span>
            </button>
          ) : (
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Stephanie Eve Regoris — scroll to top"
              className="text-left group flex items-center cursor-pointer"
            >
              <span className="relative inline-flex h-8 w-16 items-center justify-center overflow-hidden">
                <img
                  src="/assets/aistudio/AdobeExpressPhotos_d9549b8d5cab4912aa811f3cd09145e6_CopyEdited_e9b8a3c1.png"
                  alt="ser."
                  className="h-40 w-40 max-w-none shrink-0 object-contain mix-blend-screen transition-opacity group-hover:opacity-80"
                />
              </span>
            </button>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 font-mono text-xs tracking-wider uppercase">
          <button
            onClick={() => handleNavClick('works')}
            className="text-neutral-400 hover:text-white transition-colors cursor-pointer py-1"
          >
            Works
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="text-neutral-400 hover:text-white transition-colors cursor-pointer py-1"
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="text-neutral-400 hover:text-white transition-colors cursor-pointer py-1"
          >
            Contact
          </button>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded text-neutral-400 hover:text-white hover:bg-[#1a1a1a]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#222] bg-[#0e0e0e] px-4 py-4 space-y-3 font-mono text-xs tracking-wider uppercase animate-fadeIn">
          <button
            onClick={() => handleNavClick('works')}
            className="block w-full text-left py-2 text-neutral-300 hover:text-white"
          >
            Works
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="block w-full text-left py-2 text-neutral-300 hover:text-white"
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="block w-full text-left py-2 text-neutral-300 hover:text-white"
          >
            Contact
          </button>
        </div>
      )}
    </header>
  );
};
