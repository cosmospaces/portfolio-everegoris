import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectData } from '../../types';

interface ProjectCardProps {
  project: ProjectData;
  onOpenCaseStudy: (id: ProjectData['id']) => void;
  index: number;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy, index, className = '' }) => {
  return (
    <a
      id={`project-card-${project.id}`}
      href={`#${project.id}`}
      onClick={() => onOpenCaseStudy(project.id)}
      className={`group cursor-pointer rounded-2xl bg-[#121212] border border-[#222222] hover:border-neutral-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-300 overflow-hidden transition-colors duration-300 flex flex-col justify-between ${className}`}
    >
      {/* Project Image Container */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-[#181818] border-b border-[#202020]">
        <img
          src={project.thumbnail}
          alt={`Preview of ${project.title}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 hover:grayscale-0 transition-all duration-500 ease-out group-hover:scale-[1.03]"
        />
        {/* Subtle dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity pointer-events-none" />

        {/* Floating Tag Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-[#0a0a0a]/80 text-neutral-300 backdrop-blur-xs border border-[#2a2a2a]">
            {project.categoryTag}
          </span>
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-[#0a0a0a]/80 text-neutral-400 backdrop-blur-xs border border-[#2a2a2a]">
            {project.toolsTag}
          </span>
        </div>

        <div className="absolute top-4 right-4">
          <span className="px-2 py-1 rounded-md text-[11px] font-mono bg-[#0a0a0a]/80 text-neutral-400 backdrop-blur-xs border border-[#2a2a2a]">
            {project.year}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 sm:p-7 flex flex-col justify-between grow">
        <div>
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight group-hover:text-neutral-200 transition-colors">
              {project.title}
            </h3>
            <div className="w-8 h-8 rounded-full bg-[#1c1c1c] border border-[#2a2a2a] flex items-center justify-center text-neutral-400 transition-colors shrink-0">
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>

          <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3 mb-6">
            {project.shortDescription}
          </p>
        </div>

        {/* Footer Meta Details */}
        <div className="pt-4 border-t border-[#1e1e1e] flex items-center justify-between font-mono text-xs text-neutral-400">
          <span>{project.metadata.focus}</span>
          <span className="text-neutral-300 group-hover:text-white group-hover:underline flex items-center gap-1 transition-colors">
            view case study &rarr;
          </span>
        </div>
      </div>
    </a>
  );
};
