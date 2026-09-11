import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Layers, Maximize2, X, Sparkles } from 'lucide-react';
import { ProjectData } from '../types';
import { projectsData } from '../data/portfolioData';
import { ClinicInteractiveDemo } from '../components/interactive/ClinicInteractiveDemo';
import { MaintenanceInteractiveDemo } from '../components/interactive/MaintenanceInteractiveDemo';
import { StudentServicesInteractiveDemo } from '../components/interactive/StudentServicesInteractiveDemo';

interface CaseStudyPageProps {
  projectId: ProjectData['id'];
  onNavigateProject: (id: ProjectData['id']) => void;
  onBackToWorks: () => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  projectId,
  onNavigateProject,
  onBackToWorks,
}) => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string; desc: string } | null>(null);

  const projectIndex = projectsData.findIndex(p => p.id === projectId);
  const project = projectsData[projectIndex] || projectsData[0];

  const prevProject = projectsData[(projectIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  // Scroll to top when project changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [projectId]);

  return (
    <div className="w-full bg-[#0a0a0a] font-sans pb-24">
      {/* Top Breadcrumb & Quick Back Navigation */}
      <div className="border-b border-[#1f1f1f] bg-[#0d0d0d]/80 backdrop-blur-xs sticky top-16 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between font-mono text-xs text-neutral-400">
          <div className="flex items-center gap-2 truncate">
            <button
              onClick={onBackToWorks}
              className="hover:text-white transition-colors cursor-pointer"
            >
              WORKS
            </button>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-white truncate">{project.title}</span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={() => onNavigateProject(prevProject.id)}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" />
              <span className="hidden sm:inline">PREV</span>
            </button>
            <span className="text-neutral-600">|</span>
            <button
              onClick={() => onNavigateProject(nextProject.id)}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <span className="hidden sm:inline">NEXT</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Case Study Header / Hero */}
      <header className="pt-12 sm:pt-16 pb-12 sm:pb-16 border-b border-[#1f1f1f]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-4 font-mono text-xs text-neutral-400">
            <span className="px-2.5 py-1 rounded bg-[#181818] border border-[#2a2a2a] uppercase text-neutral-300">
              {project.categoryTag}
            </span>
            <span className="px-2.5 py-1 rounded bg-[#181818] border border-[#2a2a2a] uppercase text-neutral-400">
              {project.toolsTag}
            </span>
            <span className="text-neutral-500">•</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-tight mb-4">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-neutral-300 font-medium max-w-3xl mb-8">
            {project.subtitle}
          </p>

          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-3xl mb-12">
            {project.heroDescription}
          </p>

          {/* Metadata Grid (from actual Framer case studies) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-[#121212] border border-[#222222]">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                DURATION
              </span>
              <span className="text-sm sm:text-base font-semibold text-white font-mono">
                {project.metadata.duration}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                MADE IN
              </span>
              <span className="text-sm sm:text-base font-semibold text-white font-mono">
                {project.metadata.madeIn}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                ROLE
              </span>
              <span className="text-sm sm:text-base font-semibold text-white font-mono">
                {project.metadata.role}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                FOCUS
              </span>
              <span className="text-sm sm:text-base font-semibold text-white font-mono">
                {project.metadata.focus}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image Showcase */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-2xl overflow-hidden border border-[#242424] bg-[#141414] shadow-2xl">
          <img
            src={project.heroImage}
            alt={`${project.title} interface hero overview`}
            className="w-full h-auto object-cover object-center"
          />
        </div>
      </div>

      {/* Narrative Body Grid */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        {/* Context & Problem (2 Column on Desktop) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
          {/* Context */}
          <div className="p-7 rounded-2xl bg-[#121212] border border-[#222222] flex flex-col justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 flex items-center gap-2">
                <span>Context.</span>
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed mb-4">
                {project.context.overview}
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
                {project.context.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-neutral-500 font-mono mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Problem */}
          <div className="p-7 rounded-2xl bg-[#121212] border border-[#222222] flex flex-col justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 flex items-center gap-2">
                <span>Problem.</span>
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed mb-4">
                {project.problem.overview}
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
                {project.problem.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-rose-400/80 font-mono mt-0.5">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.problem.summary && (
              <div className="mt-6 pt-4 border-t border-[#222] text-xs font-mono text-neutral-300 italic">
                {project.problem.summary}
              </div>
            )}
          </div>
        </section>

        {/* Solution & Process */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Solution */}
          <div className="p-7 rounded-2xl bg-[#121212] border border-[#222222]">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">
              Solution.
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed mb-4">
              {project.solution.overview}
            </p>
            <ul className="space-y-3 text-xs sm:text-sm text-neutral-400">
              {project.solution.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Process */}
          <div className="p-7 rounded-2xl bg-[#121212] border border-[#222222]">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">
              Process.
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed mb-4">
              {project.process.overview}
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
              {project.process.steps.map((st, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-neutral-500 font-mono text-xs">{`0${i + 1}`}</span>
                  <span>{st}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Key Design Decisions */}
        <section className="p-8 rounded-2xl bg-[#121212] border border-[#222222]">
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 block mb-1">
              UX ARCHITECTURE
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              Decisions.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.decisions.map((dec, i) => (
              <div key={i} className="p-5 rounded-xl bg-[#161616] border border-[#262626]">
                <h3 className="text-base font-semibold text-white mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span>{dec.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                  {dec.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE PROTOTYPE SECTION */}
        <section id="interactive-prototype" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 uppercase tracking-widest mb-1">
                <Sparkles className="w-3.5 h-3.5 text-neutral-300" />
                <span>INTERACTIVE PROTOTYPE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Experience the Interface UX
              </h2>
            </div>
            <p className="text-xs font-mono text-neutral-400 max-w-sm">
              Live functional simulation demonstrating the UX logic, state changes, and workflows described above.
            </p>
          </div>

          {/* Mount specific interactive simulation */}
          {project.id === 'clinic' && <ClinicInteractiveDemo />}
          {project.id === 'maintenance' && <MaintenanceInteractiveDemo />}
          {project.id === 'studentservice' && <StudentServicesInteractiveDemo />}
        </section>

        {/* Results & Reflections */}
        {project.resultsAndReflections && project.resultsAndReflections.length > 0 && (
          <section className="p-8 rounded-2xl bg-[#121212] border border-[#222222]">
            <div className="mb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 block mb-1">
                EVALUATION & LEARNINGS
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Results & Reflections.
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed font-sans">
              {project.resultsAndReflections.map((ref, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#161616] border border-[#242424]">
                  <p>{ref}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Final Designs Gallery Showcase */}
        <section className="space-y-6">
          <div className="mb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 block mb-1">
              HIGH-FIDELITY FIGMA SCREENS
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              Final Designs.
            </h2>
          </div>

          <div className="space-y-10">
            {project.finalDesigns.map((design, idx) => (
              <figure
                key={idx}
                className="rounded-2xl overflow-hidden border border-[#242424] bg-[#141414] shadow-xl group"
              >
                <div className="relative overflow-hidden bg-[#101010] cursor-pointer" onClick={() => setSelectedImage({ src: design.image, title: design.title, desc: design.description })}>
                  <img
                    src={design.image}
                    alt={design.title}
                    loading="lazy"
                    className="w-full h-auto object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                  <div className="absolute top-4 right-4 p-2 rounded-lg bg-[#0a0a0a]/80 text-neutral-300 border border-[#2a2a2a] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <figcaption className="p-6 border-t border-[#222222] bg-[#121212]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-mono text-neutral-500">0{idx + 1}</span>
                    <h3 className="text-base font-semibold text-white">{design.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {design.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Previous / Next Project Navigation Bar */}
        <nav className="pt-12 border-t border-[#1f1f1f] grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigateProject(prevProject.id)}
            className="p-6 rounded-2xl bg-[#121212] border border-[#222222] hover:border-neutral-500 text-left transition-all group flex flex-col justify-between"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 mb-2">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>PREVIOUS PROJECT</span>
            </div>
            <p className="text-lg font-semibold text-white group-hover:text-neutral-200">
              {prevProject.title}
            </p>
          </button>

          <button
            onClick={() => onNavigateProject(nextProject.id)}
            className="p-6 rounded-2xl bg-[#121212] border border-[#222222] hover:border-neutral-500 text-right transition-all group flex flex-col justify-between"
          >
            <div className="flex items-center justify-end gap-2 text-xs font-mono text-neutral-400 mb-2">
              <span>NEXT PROJECT</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
            <p className="text-lg font-semibold text-white group-hover:text-neutral-200">
              {nextProject.title}
            </p>
          </button>
        </nav>
      </main>

      {/* Fullscreen Lightbox Modal for Final Design Screenshots */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-[#222] text-white hover:bg-[#333] transition-colors"
            aria-label="Close image modal"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[85vh] overflow-auto rounded-xl border border-[#333] bg-[#111]" onClick={e => e.stopPropagation()}>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-auto object-contain max-h-[75vh]"
            />
            <div className="p-4 border-t border-[#222] bg-[#161616]">
              <h4 className="text-sm font-semibold text-white">{selectedImage.title}</h4>
              <p className="text-xs text-neutral-400 mt-1">{selectedImage.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
