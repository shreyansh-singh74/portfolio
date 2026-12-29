"use client";

import { useState } from "react";
import type { Project } from "@/types";
import { ExpandedWindow, renderProjectScene } from "./ProjectScenes";

const CATEGORIES = ["All", "Systems", "AI & Voice", "Web", "Open Source"] as const;

export function ProjectsCatalog({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);

  const visible =
    category === "All"
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <>
      <div
        className="mb-2 flex flex-wrap items-center gap-x-6 gap-y-3 pb-4"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {CATEGORIES.map((cat) => {
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.category === cat).length;
          const selected = category === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setCategory(cat)}
              className="pixel-nav-link"
              aria-current={selected ? "page" : undefined}
            >
              {cat}{" "}
              <span className="ml-1.5 text-[10.5px] text-subtle">
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Ruled editorial directory */}
      <div className="border-t border-border">
        {visible.map((project, idx) => {
          const scene = renderProjectScene(project.id);
          return (
            <article
              key={project.id}
              onClick={() => setActive(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${project.title}`}
              className="group grid cursor-pointer gap-6 border-b border-border py-8 transition-colors hover:bg-paper-2/50 md:grid-cols-[56px_minmax(0,1fr)_auto] md:items-start md:px-3"
            >
              <div className="font-mono-meta text-xs text-subtle">
                {String(idx + 1).padStart(2, "0")}
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="text-xl font-bold tracking-tight text-foreground group-hover:underline decoration-foreground/40 underline-offset-4 sm:text-2xl">
                    {project.title}
                  </h2>
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-subtle">
                    {project.category} · {project.year}
                  </span>
                  {project.status && (
                    <span className="rounded bg-tag px-2 py-0.5 font-mono-meta text-[10.5px] text-muted">
                      {project.status}
                    </span>
                  )}
                </div>

                <p className="max-w-[66ch] text-[15px] leading-relaxed text-muted">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.slice(0, 6).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-surface px-2 py-0.5 font-mono-meta text-[11px] text-muted"
                    >
                      {t}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="px-1 py-0.5 font-mono-meta text-[11px] text-subtle">
                      +{project.technologies.length - 6}
                    </span>
                  )}
                </div>

                {scene && (
                  <div className="mt-4 max-w-md overflow-hidden rounded-xl border border-border">
                    {scene}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-2">
                <span className="font-mono-meta text-xs font-medium text-foreground">
                  Inspect →
                </span>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="sweep-link font-mono-meta text-[11.5px] text-muted"
                  >
                    Live ↗
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="sweep-link font-mono-meta text-[11.5px] text-muted"
                >
                  Code ↗
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <ExpandedWindow project={active} onClose={() => setActive(null)} />
    </>
  );
}
