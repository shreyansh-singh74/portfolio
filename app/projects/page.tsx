'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects, type Project } from '@/lib/projects';

const ITEMS_PER_PAGE = 2;

export default function ProjectsPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProjects = projects.slice(startIndex, endIndex);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-12">
          Projects
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {currentProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="p-2 rounded-full bg-background border border-foreground/20 hover:bg-foreground/5 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>

          <div className="px-4 py-2 rounded-lg bg-foreground/5 border border-foreground/20 font-medium text-foreground">
            {currentPage} / {totalPages}
          </div>

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="p-2 rounded-full bg-background border border-foreground/20 hover:bg-foreground/5 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            aria-label="Next page"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative rounded-xl border border-foreground/10 bg-background overflow-hidden hover:border-foreground/20 transition-all duration-300">
      {/* Preview Image */}
      <div className="relative aspect-4/3 overflow-hidden bg-linear-to-br from-foreground/5 to-foreground/10">
        <div className={`absolute inset-0 bg-linear-to-br ${project.bgColor} opacity-60`} />
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover mix-blend-overlay"
        />

        {/* Live Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 bg-background/90 backdrop-blur-sm border border-foreground/20 rounded-lg text-sm font-medium hover:bg-background transition-all"
          >
            <span className="text-foreground/80">Live</span>
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 bg-background/90 backdrop-blur-sm border border-foreground/20 rounded-lg hover:bg-background transition-all"
            aria-label="View on GitHub"
          >
            <Image
              src="/tools/github.svg"
              alt="GitHub"
              width={16}
              height={16}
              className="w-4 h-4 opacity-80 object-contain"
            />
          </a>
        </div>

        {/* Online Status Indicator */}
        <div className="absolute top-4 right-4">
          <div className="relative">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-3">
          {project.title}
        </h3>

        <p className="text-foreground/70 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-foreground/5 border border-foreground/10 rounded-md text-xs font-medium text-foreground/80 hover:bg-foreground/10 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
