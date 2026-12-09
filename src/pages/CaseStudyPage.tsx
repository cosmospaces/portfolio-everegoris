import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Layers, X, Sparkles } from 'lucide-react';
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
  const [selectedImage, setSelectedImage] = useState<{ images: string[]; index: number; title: string; desc: string } | null>(null);

  const projectIndex = projectsData.findIndex(p => p.id === projectId);
  const project = projectsData[projectIndex] || projectsData[0];

  const prevProject = projectsData[(projectIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  // Scroll to top when project changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [projectId]);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedImage(null);
      if (event.key === 'ArrowRight') setSelectedImage(current => current && ({ ...current, index: (current.index + 1) % current.images.length }));
      if (event.key === 'ArrowLeft') setSelectedImage(current => current && ({ ...current, index: (current.index - 1 + current.images.length) % current.images.length }));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <div className="w-full bg-[#0a0a0a] font-sans pb-24 [&_p]:text-justify">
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

          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-12">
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

        {project.walkthrough ? (
          <section id="system-walkthrough" className="space-y-6">
            <div className="w-full">
              <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 block mb-1">
                SYSTEM WALKTHROUGH
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-3">
                Explore the interface.
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                {project.walkthrough.overview}
              </p>
            </div>

            <div className="divide-y divide-[#222222] border-y border-[#222222]">
              {project.walkthrough.items.map((item, index) => (
                <article key={item.title} className="grid grid-cols-[2rem_1fr] sm:grid-cols-[3rem_1fr] gap-3 sm:gap-5 py-5 sm:py-6">
                  <span className="font-mono text-xs text-neutral-500 pt-1">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white mb-1.5">{item.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : (
        /* INTERACTIVE PROTOTYPE SECTION */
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
        )}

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
                <button
                  type="button"
                  aria-label={`View ${design.title}${design.screens?.length ? `, screen 1 of ${design.screens.length}` : ''}`}
                  className="relative block w-full overflow-hidden bg-[#101010] cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-neutral-200"
                  onClick={() => setSelectedImage({ images: design.screens?.length ? design.screens : [design.image], index: 0, title: design.title, desc: design.description })}
                >
                  <img
                    src={design.image}
                    alt={design.title}
                    loading="lazy"
                    className="w-full h-auto object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </button>

                <figcaption className="p-6 border-t border-[#222222] bg-[#121212]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-mono text-neutral-500">{String(idx + 1).padStart(2, '0')}</span>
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
        <nav aria-label="Navigate between case studies" className="pt-8 border-t border-[#1f1f1f] grid grid-cols-1 sm:grid-cols-2">
          <button
            aria-label={`Previous project: ${prevProject.title}`}
            onClick={() => onNavigateProject(prevProject.id)}
            className="group flex min-h-20 items-center gap-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 text-neutral-500 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            <span className="min-w-0">
              <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-neutral-500">Previous project</span>
              <span className="block text-base font-semibold leading-snug text-neutral-300 transition-colors group-hover:text-white sm:text-lg">{prevProject.title}</span>
            </span>
          </button>

          <button
            aria-label={`Next project: ${nextProject.title}`}
            onClick={() => onNavigateProject(nextProject.id)}
            className="group flex min-h-20 items-center justify-end gap-4 border-t border-[#242424] py-4 text-right focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300 sm:border-t-0 sm:pl-8"
          >
            <span className="min-w-0">
              <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-neutral-500">Next project</span>
              <span className="block text-base font-semibold leading-snug text-neutral-300 transition-colors group-hover:text-white sm:text-lg">{nextProject.title}</span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0 text-neutral-500 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </nav>
      </main>

      {/* Fullscreen Lightbox Modal for Final Design Screenshots */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedImage.title} screens`}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
          onTouchStart={event => { (event.currentTarget as HTMLDivElement).dataset.touchX = String(event.touches[0].clientX); }}
          onTouchEnd={event => {
            const startX = Number((event.currentTarget as HTMLDivElement).dataset.touchX);
            const delta = event.changedTouches[0].clientX - startX;
            if (Math.abs(delta) > 48 && selectedImage.images.length > 1) {
              setSelectedImage(current => current && ({ ...current, index: (current.index + (delta < 0 ? 1 : -1) + current.images.length) % current.images.length }));
            }
          }}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-[#222] text-white hover:bg-[#333] transition-colors"
            aria-label="Close image modal"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-5xl max-h-[85vh] overflow-auto rounded-xl border border-[#333] bg-[#111]" onClick={e => e.stopPropagation()}>
            <div className="relative bg-[#111]">
              <img
                src={selectedImage.images[selectedImage.index]}
                alt={`${selectedImage.title}, screen ${selectedImage.index + 1} of ${selectedImage.images.length}`}
                className="w-full h-auto object-contain max-h-[75vh]"
              />
              {selectedImage.images.length > 1 && <>
                <div className="group/left absolute inset-y-0 left-0 w-24 sm:w-36 flex items-center justify-start pl-3">
                  <button
                    type="button"
                    aria-label="Previous screen"
                    onClick={() => setSelectedImage(current => current && ({ ...current, index: (current.index - 1 + current.images.length) % current.images.length }))}
                    className="grid size-11 place-items-center rounded-full bg-[#222]/90 text-white border border-[#444] hover:bg-[#333] opacity-0 group-hover/left:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ArrowLeft className="size-5" />
                  </button>
                </div>
                <div className="group/right absolute inset-y-0 right-0 w-24 sm:w-36 flex items-center justify-end pr-3">
                  <button
                    type="button"
                    aria-label="Next screen"
                    onClick={() => setSelectedImage(current => current && ({ ...current, index: (current.index + 1) % current.images.length }))}
                    className="grid size-11 place-items-center rounded-full bg-[#222]/90 text-white border border-[#444] hover:bg-[#333] opacity-0 group-hover/right:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ArrowRight className="size-5" />
                  </button>
                </div>
              </>}
            </div>
            <div className="p-4 border-t border-[#222] bg-[#161616]">
              <div className="flex items-center justify-between gap-4">
                <h4 className="text-sm font-semibold text-white">{selectedImage.title}</h4>
                {selectedImage.images.length > 1 && <span aria-live="polite" className="shrink-0 font-mono text-xs text-neutral-400">{selectedImage.index + 1} / {selectedImage.images.length}</span>}
              </div>
              <p className="text-xs text-neutral-400 mt-1">{selectedImage.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
