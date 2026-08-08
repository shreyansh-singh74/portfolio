"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui";
import { featuredProjects } from "@/lib";
import { ProjectSidebar } from "./ProjectSidebar";
import type { Project } from "@/types";

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <section className="py-8">
        <Container>
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-[clamp(1.75rem,1.35rem+2vw,3rem)] text-foreground">
              Projects
            </h2>
            <Link
              href="/projects"
              className="font-ui text-sm font-medium text-accent-primary transition-colors hover:text-accent-secondary"
            >
              View all →
            </Link>
          </div>

          <div className="border-b border-border">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group w-full border-t border-border py-5 text-left transition-colors hover:text-accent-primary"
              >
                <p className="font-ui mb-2 text-xs text-accent-secondary">✦ Featured project</p>
                <h3 className="text-[clamp(1.15rem,1.02rem+0.7vw,1.55rem)] text-foreground transition-colors group-hover:text-accent-primary">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              </button>
            ))}
          </div>
        </Container>
      </section>

      <ProjectSidebar
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
