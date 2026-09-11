import React from 'react';
import { ArrowDownRight, Layers, Sparkles, Terminal } from 'lucide-react';
import { ProjectCard } from '../components/shared/ProjectCard';
import { portfolioProfile, projectsData } from '../data/portfolioData';
import { ProjectData } from '../types';

interface HomePageProps {
  onOpenCaseStudy: (projectId: ProjectData['id']) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenCaseStudy }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[82vh] flex flex-col justify-between pt-16 sm:pt-24 pb-16 border-b border-[#1f1f1f] overflow-hidden">
        {/* Subtle grid background pattern */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '48px 48px'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          {/* Top Label & Location Tag */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-8 sm:mb-12 font-mono text-xs text-neutral-400">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{portfolioProfile.location}</span>
            </span>
            <span className="text-neutral-400 uppercase tracking-wider">{portfolioProfile.subheadline}</span>
          </div>

          {/* Main Statement Display */}
          <div className="max-w-4xl mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[68px] font-semibold text-white tracking-tight leading-[1.08] mb-8">
              {portfolioProfile.headline}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
              <span className="px-3 py-1 rounded-md bg-[#161616] border border-[#262626] text-neutral-300">
                {portfolioProfile.name.toUpperCase()}
              </span>
              <span className="text-neutral-600">/</span>
              <span className="px-3 py-1 rounded-md bg-[#161616] border border-[#262626] text-neutral-300">
                {portfolioProfile.role}
              </span>
              <span className="text-neutral-600">/</span>
              <span className="text-neutral-400">
                Complex Workflows & Product Systems
              </span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToSection('works')}
              className="px-6 py-3.5 rounded-xl bg-white text-neutral-900 font-semibold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-all flex items-center gap-2 shadow-lg hover:shadow-white/10"
            >
              <span>Explore Selected Works</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3.5 rounded-xl bg-[#141414] border border-[#2a2a2a] text-neutral-300 font-mono text-xs tracking-wider uppercase hover:border-neutral-500 hover:text-white transition-all"
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* Hero bottom ticker info */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12 pt-6 border-t border-[#181818] flex flex-col sm:flex-row sm:items-center justify-between font-mono text-xs text-neutral-400 gap-2">
          <span>Systems Architecture • Interaction Patterns • Digital Tools</span>
          <span className="text-neutral-400">Scroll down to explore case studies</span>
        </div>
      </section>

      {/* Selected Works Section */}
      <section id="works" className="py-20 sm:py-28 border-b border-[#1f1f1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2 font-mono text-xs text-neutral-400 uppercase tracking-widest">
                <span>[ SELECTED WORKS ]</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight">
                Featured Case Studies
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-md font-sans">
              Three detailed case studies highlighting design decisions, systems architecture, and workflow streamlining.
            </p>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {projectsData.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={onOpenCaseStudy}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-28 border-b border-[#1f1f1f] bg-[#0c0c0c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* About Section Header */}
          <div className="mb-14">
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 block mb-2">
              ABOUT SECTION
            </span>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              Design approach grounded in organizational context
            </h2>
          </div>

          {/* [01] Who Am I */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-[#1f1f1f]">
            {/* Left section label */}
            <div className="lg:col-span-4">
              <div className="font-mono text-2xl sm:text-3xl text-neutral-200 font-bold mb-3 tracking-tight">
                [01] who am i?
              </div>
              <p className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
                Background &amp; Philosophy
              </p>
            </div>

            {/* Right: Bio Text */}
            <div className="lg:col-span-8">
              <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-6">
                {portfolioProfile.bioHeadline}
              </h3>

              <div className="space-y-5 text-base sm:text-lg text-neutral-300 leading-relaxed font-sans">
                {portfolioProfile.bioParagraphs.map((paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Core Philosophy Callout Box */}
              <div className="mt-8 p-6 rounded-xl bg-[#141414] border border-[#242424]">
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-400 mb-2">
                  Guiding Principle
                </p>
                <blockquote className="text-base text-white font-medium italic">
                  "The best screens start long before pixels: with workflows, structure, and information that makes sense before it looks good."
                </blockquote>
              </div>
            </div>
          </div>

          {/* [02] Focus Areas */}
          <div className="py-16 border-b border-[#1f1f1f]">
            <div className="font-mono text-xl sm:text-2xl text-neutral-300 font-bold mb-10">
              [02] focus areas
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {portfolioProfile.focusAreas.map(area => (
                <div
                  key={area.number}
                  className="p-6 sm:p-7 rounded-2xl bg-[#121212] border border-[#222222] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-[#202020] mb-5">
                      <span className="text-xs font-mono text-neutral-400">{area.number}</span>
                      <span className="w-2 h-2 rounded-full bg-neutral-600" />
                    </div>

                    <h4 className="text-xl font-semibold text-white capitalize mb-4">
                      {area.title}
                    </h4>

                    <ul className="space-y-2.5">
                      {area.items.map((item, i) => (
                        <li key={i} className="text-xs sm:text-sm text-neutral-400 flex items-start gap-2">
                          <span className="text-neutral-600 font-mono select-none">→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* [03] Toolkit */}
          <div className="pt-16">
            <div className="font-mono text-xl sm:text-2xl text-neutral-300 font-bold mb-6">
              [03] toolkit
            </div>
            <p className="text-sm text-neutral-400 max-w-xl mb-8">
              Industry-standard design tools and systems methodology used daily for research, wireframing, component architecture, and interactive prototyping.
            </p>

            {/* Framer SVG Banner from actual site */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#141414] border border-[#242424] flex items-center justify-center overflow-x-auto">
              <img
                src="https://framerusercontent.com/images/q3ggrHt9sb9dFZVNtn54Wu6kg.svg?width=692&height=54"
                alt="Eve Regoris Design Toolkit: Figma, FigJam, Notion, Miro, and Product Tools"
                className="max-h-12 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Clean badges list for accessibility */}
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-mono text-neutral-400 justify-center">
              {['Figma', 'FigJam', 'Notion', 'Miro', 'Design Systems', 'Information Architecture', 'User Testing', 'Component Libraries'].map(tool => (
                <span key={tool} className="px-3 py-1 rounded bg-[#161616] border border-[#252525] text-neutral-300">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
