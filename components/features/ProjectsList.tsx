"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProjectSidebar } from "./ProjectSidebar";
import type { Project } from "@/types";

function BrowserMockup({
  src,
  alt,
  slug,
}: {
  src: string;
  alt: string;
  slug: string;
}) {
  return (
    <div className="overflow-hidden border border-border bg-tag">
      <div className="border-b border-border px-3 py-2">
        <span className="font-ui text-[10px] uppercase tracking-[0.12em] text-muted">
          {slug}.app
        </span>
      </div>
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>
    </div>
  );
}

export function ProjectsList({
  projects,
  total,
}: {
  projects: Project[];
  total: string;
}) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <div>
        {projects.map((project, index) => {
          const counter = String(index + 1).padStart(2, "0");
          const slug = project.title.toLowerCase().replace(/\s+/g, "");

          return (
            <div
              key={project.id}
              className="border-t border-border py-8 sm:py-12"
            >
              <div className="flex flex-col gap-6">
                <div
                  className="group min-w-0 cursor-pointer space-y-3"
                  onClick={() => setSelectedProject(project)}
                >
                  <p className="font-ui text-xs tracking-[0.12em] text-accent-secondary">
                    {counter} / {total}
                  </p>

                  <h2 className="text-[clamp(1.75rem,1.35rem+2vw,3rem)] leading-tight text-foreground transition-colors group-hover:text-accent-primary">
                    {project.title}
                  </h2>

                  <p className="max-w-[62ch] text-[clamp(1rem,0.96rem+0.25vw,1.12rem)] leading-[1.7] text-muted">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-ui border-b border-accent-primary text-sm font-medium text-accent-primary transition-colors hover:border-accent-secondary hover:text-accent-secondary"
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub
                    </Link>

                    {project.liveUrl && (
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-ui border-b border-accent-secondary text-sm font-medium text-accent-secondary transition-colors hover:border-accent-primary hover:text-accent-primary"
                        onClick={(e) => e.stopPropagation()}
                      >
                        View Live
                      </Link>
                    )}

                    {project.link && (
                      <Link
                        href={project.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-ui border-b border-accent-secondary text-sm font-medium text-accent-secondary transition-colors hover:border-accent-primary hover:text-accent-primary"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.link.label}
                      </Link>
                    )}
                  </div>
                </div>

                {project.image && (
                  <div
                    className="w-full cursor-pointer transition-opacity hover:opacity-85"
                    onClick={() => setSelectedProject(project)}
                  >
                    <BrowserMockup
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      slug={slug}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div className="border-t border-border" />
      </div>

      <ProjectSidebar
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
