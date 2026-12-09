import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, Layers, MapPin, Sparkles, Terminal } from 'lucide-react';
import { ArchitecturalHeroBackground } from '../components/shared/ArchitecturalHeroBackground';
import { ProjectCard } from '../components/shared/ProjectCard';
import { portfolioProfile, projectsData } from '../data/portfolioData';
import { ProjectData } from '../types';

interface HomePageProps {
  onOpenCaseStudy: (projectId: ProjectData['id']) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenCaseStudy }) => {
  const projectsScrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollProjectsLeft, setCanScrollProjectsLeft] = useState(false);
  const [canScrollProjectsRight, setCanScrollProjectsRight] = useState(false);

  const scrollProjects = (direction: -1 | 1) => {
    const scroller = projectsScrollerRef.current;
    const firstCard = scroller?.firstElementChild as HTMLElement | null;
    if (!scroller || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(scroller).columnGap) || 0;
    scroller.scrollBy({ left: direction * (firstCard.offsetWidth + gap), behavior: 'smooth' });
  };

  const previewProjects = (direction: -1 | 1) => {
    projectsScrollerRef.current?.scrollBy({ left: direction * 96, behavior: 'smooth' });
  };

  useEffect(() => {
    const scroller = projectsScrollerRef.current;
    if (!scroller) return;

    const updateScrollHint = () => {
      setCanScrollProjectsLeft(scroller.scrollLeft > 1);
      setCanScrollProjectsRight(scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1);
    };

    updateScrollHint();
    scroller.addEventListener('scroll', updateScrollHint, { passive: true });
    const resizeObserver = new ResizeObserver(updateScrollHint);
    resizeObserver.observe(scroller);

    return () => {
      scroller.removeEventListener('scroll', updateScrollHint);
      resizeObserver.disconnect();
    };
  }, []);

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
        {/* Architectural motion background layer */}
        <ArchitecturalHeroBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          {/* Top Label & Location Tag */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-8 sm:mb-12 font-mono text-xs text-neutral-400 [text-shadow:0_1px_12px_rgba(10,10,10,0.85),0_1px_3px_rgba(10,10,10,0.7)]">
            <span className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{portfolioProfile.location}</span>
            </span>
            <span className="text-neutral-400 uppercase tracking-wider">{portfolioProfile.subheadline}</span>
          </div>

          {/* Main Statement Display */}
          <div className="max-w-4xl mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[68px] font-semibold text-white tracking-tight leading-[1.08] mb-8 [text-shadow:0_2px_22px_rgba(10,10,10,0.78),0_1px_6px_rgba(10,10,10,0.55)]">
              {portfolioProfile.headline}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="px-3 py-1 rounded-md bg-[#1e1e1e]/95 border border-[#525252] text-white font-semibold tracking-wide shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                {portfolioProfile.name.toUpperCase()}
              </span>
              <span className="text-neutral-500">/</span>
              <span className="px-3 py-1 rounded-md bg-[#141414]/95 border border-[#383838] text-neutral-200 shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                {portfolioProfile.role}
              </span>
              <span className="px-3 py-1 rounded-md bg-[#141414]/95 border border-[#383838] text-neutral-200 shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                Front-End Developer
              </span>
              <span className="px-3 py-1 rounded-md bg-[#141414]/95 border border-[#383838] text-neutral-200 shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                Quality Assurance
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
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12 pt-6 border-t border-[#181818] flex flex-col sm:flex-row sm:items-center justify-between font-mono text-xs text-neutral-400 gap-2 [text-shadow:0_1px_12px_rgba(10,10,10,0.85),0_1px_3px_rgba(10,10,10,0.7)]">
          <span>Interaction Design • Frontend Engineering • Systems Thinking</span>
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
              Four detailed case studies highlighting design decisions, systems architecture, and workflow streamlining.
            </p>
          </div>

          {/* Project Cards Horizontal Rail */}
          <div className="group/rail relative">
            <div
              ref={projectsScrollerRef}
              id="selected-projects-scroll"
              role="region"
              aria-label="Scrollable project case studies"
              tabIndex={0}
              className="flex snap-x snap-mandatory gap-6 sm:gap-8 overflow-x-auto overscroll-x-contain pb-6 pr-10 scroll-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400"
            >
            {projectsData.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={onOpenCaseStudy}
                index={idx}
                className="snap-start flex-[0_0_86%] sm:flex-[0_0_68%] lg:flex-[0_0_48%] xl:flex-[0_0_32%]"
              />
            ))}
            </div>
            <div className={`absolute inset-y-0 left-0 z-20 w-20 sm:w-24 ${canScrollProjectsLeft ? 'pointer-events-auto' : 'pointer-events-none'}`}>
              <div aria-hidden="true" className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/95 via-[#0a0a0a]/65 to-transparent blur-[2px] transition-opacity duration-200 ${canScrollProjectsLeft ? 'opacity-100' : 'opacity-0'}`} />
              <button
                type="button"
                aria-label="Scroll to the previous project"
                aria-controls="selected-projects-scroll"
                disabled={!canScrollProjectsLeft}
                onMouseEnter={() => previewProjects(-1)}
                onClick={() => scrollProjects(-1)}
                className="group/left relative flex h-full w-full items-center justify-start pl-4 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#626262] bg-[#111111]/85 shadow-2xl backdrop-blur-sm opacity-0 transition-opacity duration-200 group-hover/left:opacity-100 group-focus-visible/left:opacity-100">
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>
            </div>
            <div className={`absolute inset-y-0 right-0 z-20 w-20 sm:w-24 ${canScrollProjectsRight ? 'pointer-events-auto' : 'pointer-events-none'}`}>
              <div aria-hidden="true" className={`pointer-events-none absolute inset-0 bg-gradient-to-l from-[#0a0a0a]/95 via-[#0a0a0a]/65 to-transparent blur-[2px] transition-opacity duration-200 ${canScrollProjectsRight ? 'opacity-100' : 'opacity-0'}`} />
              <button
                type="button"
                aria-label="Scroll to the next project"
                aria-controls="selected-projects-scroll"
                disabled={!canScrollProjectsRight}
                onMouseEnter={() => previewProjects(1)}
                onClick={() => scrollProjects(1)}
                className="group/right relative flex h-full w-full items-center justify-end pr-4 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#626262] bg-[#111111]/85 shadow-2xl backdrop-blur-sm opacity-0 transition-opacity duration-200 group-hover/right:opacity-100 group-focus-visible/right:opacity-100">
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>
            </div>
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
          <div className="pb-16 border-b border-[#1f1f1f]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-10">
              <div>
                <div className="font-mono text-xl sm:text-2xl text-neutral-300 font-bold mb-1.5">
                  [01] who am i?
                </div>
                <p className="font-mono text-xs text-neutral-500 uppercase tracking-wider">
                  Background &amp; Philosophy
                </p>
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                Profile Overview
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: Editorial Bio Panel */}
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#121212] border border-[#222222] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#202020] mb-6">
                    <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                      Introduction
                    </span>
                    <span className="font-mono text-xs text-neutral-500">
                      01 / BIO
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-6">
                    {portfolioProfile.bioHeadline}
                  </h3>

                  <div className="space-y-4 text-base text-neutral-300 leading-relaxed font-sans">
                    {portfolioProfile.bioParagraphs.map((paragraph, index) => (
                      <p key={index} className={index === 0 ? 'text-neutral-200' : 'text-neutral-400'}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#202020] flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-neutral-500">
                  <span>SYSTEMS • INTERNAL TOOLS • WORKFLOWS</span>
                  <span>QUEZON CITY BASED</span>
                </div>
              </div>

              {/* Right: Guiding Principle + Practice Spec Card */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {/* Core Philosophy Callout Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#141414] border border-[#262626] flex-1 flex flex-col">
                  <div className="flex items-center justify-between pb-4 border-b border-[#222222] mb-6">
                    <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                      Guiding Principle
                    </span>
                    <span className="w-2 h-2 rounded-full bg-neutral-500" aria-hidden="true" />
                  </div>

                  <blockquote className="text-lg sm:text-xl text-white font-medium leading-snug tracking-tight italic">
                    "The best screens start long before pixels: with workflows, structure, and information that makes sense before it looks good."
                  </blockquote>
                </div>

                {/* Practice & Role Spec Card */}
                <div className="p-6 rounded-2xl bg-[#121212] border border-[#222222]">
                  <div className="font-mono text-xs uppercase tracking-wider text-neutral-400 pb-3.5 border-b border-[#202020] mb-3">
                    Practice &amp; Roles
                  </div>

                  <dl className="divide-y divide-[#1c1c1c] text-xs sm:text-sm">
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="font-mono text-xs text-neutral-500 uppercase tracking-wider">Focus</dt>
                      <dd className="text-neutral-200 text-right">Systems &amp; Internal Tools</dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="font-mono text-xs text-neutral-500 uppercase tracking-wider">Disciplines</dt>
                      <dd className="text-neutral-200 text-right">UI/UX, Front-End, QA</dd>
                    </div>
                    <div className="pt-2.5 flex items-center justify-between gap-4">
                      <dt className="font-mono text-xs text-neutral-500 uppercase tracking-wider">Approach</dt>
                      <dd className="text-neutral-200 text-right">Workflow-First Structure</dd>
                    </div>
                  </dl>
                </div>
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
            <p className="text-sm text-neutral-400 w-full text-justify mb-8">
              Industry-standard design tools and systems methodology used daily for research, wireframing, component architecture, and interactive prototyping.
            </p>

            {/* Framer SVG Banner + Added Toolkit Icons */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#141414] border border-[#242424] overflow-x-auto">
              <div className="flex items-center justify-center gap-[30px] min-w-max mx-auto">
                <img
                  src="https://framerusercontent.com/images/q3ggrHt9sb9dFZVNtn54Wu6kg.svg?width=692&height=54"
                  alt="Eve Regoris Design Toolkit: Figma, FigJam, Notion, Miro, and Product Tools"
                  className="h-12 w-auto max-w-none shrink-0 object-contain opacity-90 hover:opacity-100 transition-opacity"
                />

                {/* GitHub */}
                <div
                  title="GitHub"
                  aria-label="GitHub"
                  className="w-[50px] h-[47px] rounded-[5px] bg-white flex items-center justify-center shrink-0 opacity-90 hover:opacity-100 transition-opacity"
                >
                  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#373737" aria-hidden="true">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </div>

                {/* ShareX */}
                <div
                  title="ShareX"
                  aria-label="ShareX"
                  className="w-[50px] h-[47px] rounded-[5px] bg-white flex items-center justify-center shrink-0 opacity-90 hover:opacity-100 transition-opacity"
                >
                  <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
                    <g transform="rotate(-35 16 16)">
                      <path
                        d="M16 2.5A13.5 13.5 0 0 0 16 29.5A6.75 6.75 0 0 0 16 16A6.75 6.75 0 0 1 16 2.5Z"
                        fill="#373737"
                      />
                      <path
                        d="M16 29.5A13.5 13.5 0 0 0 16 2.5A6.75 6.75 0 0 0 16 16A6.75 6.75 0 0 1 16 29.5Z"
                        fill="#8D8D8D"
                      />
                      <path
                        d="M16 2.5A6.75 6.75 0 0 1 16 16A6.75 6.75 0 0 0 16 29.5"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <circle cx="16" cy="16" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
                    </g>
                  </svg>
                </div>

                {/* TypeScript */}
                <div
                  title="TypeScript"
                  aria-label="TypeScript"
                  className="w-[50px] h-[47px] rounded-[5px] bg-white flex items-center justify-center shrink-0 opacity-90 hover:opacity-100 transition-opacity"
                >
                  <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none" aria-hidden="true">
                    <rect x="2" y="2" width="28" height="28" rx="3.5" fill="#373737" />
                    <path d="M10.5 16.5H19.5V18.8H16.2V27.2H13.8V18.8H10.5V16.5Z" fill="#FFFFFF" />
                    <path
                      d="M27.3 18.9C26.7 18.4 25.8 18.1 24.8 18.1C23.5 18.1 22.9 18.6 22.9 19.3C22.9 20.1 23.6 20.4 25 21C26.9 21.8 27.8 22.7 27.8 24.4C27.8 26.4 26.2 27.5 23.8 27.5C22.4 27.5 21.1 27.1 20.3 26.5V24.1C21.2 24.8 22.4 25.3 23.6 25.3C24.8 25.3 25.4 24.8 25.4 24.1C25.4 23.3 24.8 23 23.3 22.4C21.5 21.6 20.5 20.7 20.5 19.1C20.5 17.3 22 16.2 24.3 16.2C25.5 16.2 26.5 16.4 27.3 16.8V18.9Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Clean badges list for accessibility */}
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-mono text-neutral-400 justify-center">
              {['Figma', 'FigJam', 'Notion', 'Miro', 'GitHub', 'ShareX', 'TypeScript', 'Design Systems', 'Information Architecture', 'User Testing', 'Component Libraries'].map(tool => (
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
