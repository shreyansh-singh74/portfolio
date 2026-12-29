"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";

type ProjectSidebarProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectSidebar({ project, onClose }: ProjectSidebarProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (project) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [project, handleEscape]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative ml-auto h-full w-full max-w-lg animate-slide-in overflow-y-auto border-l border-border bg-background">
        <button
          onClick={onClose}
          className="font-ui absolute right-5 top-5 z-10 text-sm text-muted transition-colors hover:text-accent-primary"
          aria-label="Close sidebar"
        >
          Close
        </button>

        {project.image && (
          <div className="relative aspect-16/10 overflow-hidden border-b border-border">
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        )}

        <div className="space-y-6 p-6">
          <h2 className="text-[clamp(2rem,1.45rem+2.5vw,3.25rem)] leading-tight text-foreground">
            {project.title}
          </h2>

          <p className="leading-[1.7] text-muted">
            {project.description}
          </p>

          <div>
            <h3 className="font-ui mb-3 text-xs uppercase tracking-[0.12em] text-muted">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-ui inline-flex items-center rounded-full bg-tag px-3 py-1 text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui border-b border-accent-primary text-sm font-medium text-accent-primary transition-colors hover:border-accent-secondary hover:text-accent-secondary"
            >
              View Source
            </Link>

            {project.liveUrl && (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui border-b border-accent-secondary text-sm font-medium text-accent-secondary transition-colors hover:border-accent-primary hover:text-accent-primary"
              >
                Live Demo
              </Link>
            )}

            {project.link && (
              <Link
                href={project.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui border-b border-accent-secondary text-sm font-medium text-accent-secondary transition-colors hover:border-accent-primary hover:text-accent-primary"
              >
                {project.link.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
