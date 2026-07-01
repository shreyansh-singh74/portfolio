"use client";

import Image from "next/image";
import Link from "next/link";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { PageHeader } from "@/components/common";
import { cn } from "@/lib/utils";
import { projects } from "@/lib";

// ── Browser Mockup ───────────────────────────────────────────────────────────
function BrowserMockup({ src, alt, slug }: { src: string; alt: string; slug: string }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-foreground/10 bg-foreground/5 shadow-2xl shadow-foreground/5">
      {/* Traffic lights + URL bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-background/80 backdrop-blur-sm border-b border-foreground/10">
        <span className="w-3 h-3 rounded-full bg-foreground/20 shrink-0" />
        <span className="w-3 h-3 rounded-full bg-foreground/20 shrink-0" />
        <span className="w-3 h-3 rounded-full bg-foreground/20 shrink-0" />
        <span className="ml-auto text-[11px] text-foreground/50 font-mono tracking-wide">
          {slug}.app
        </span>
      </div>

      {/* Screenshot */}
      <div className="relative aspect-16/10 overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>
  );
}

// ── Tech Tag ─────────────────────────────────────────────────────────────────
function TechTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1 text-[11px] font-mono uppercase tracking-wider border border-foreground/10 text-foreground/60 bg-foreground/5 rounded-sm">
      {label}
    </span>
  );
}

// ── Projects Page ─────────────────────────────────────────────────────────────
export default function ProjectsPage() {
  const total = String(projects.length).padStart(2, "0");

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="w-full mx-auto px-4 sm:px-8 lg:px-12 max-w-6xl">
        <PageHeader eyebrow="02 — Projects" title="Projects" />

        {/* ── Project List ── */}
        <div>
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const counter = String(index + 1).padStart(2, "0");
            const slug = project.title.toLowerCase().replace(/\s+/g, "");

            return (
              <div key={project.id} className="border-t border-foreground/10 py-14 md:py-20">
                <div
                  className={cn(
                    "flex flex-col gap-10 md:gap-16 items-center",
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  )}
                >
                  {/* ── Info Column ── */}
                  <div className="flex-1 min-w-0 space-y-5">
                    <p className="text-xs font-mono uppercase tracking-wider text-foreground/50">
                      {counter} / {total}
                    </p>

                    <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground leading-tight">
                      {project.title}
                    </h2>

                    <p className="text-sm md:text-base text-foreground/70 leading-relaxed max-w-md">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.technologies.map((tech) => (
                        <TechTag key={tech} label={tech} />
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      {project.liveUrl && (
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-foreground text-background font-semibold px-5 py-2.5 rounded-full text-sm transition-opacity hover:opacity-85"
                        >
                          <FiExternalLink className="w-4 h-4" aria-hidden />
                          View Live
                        </Link>
                      )}
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-foreground/15 text-foreground font-semibold px-5 py-2.5 rounded-full text-sm transition-colors hover:bg-foreground/5"
                      >
                        <FiGithub className="w-4 h-4" aria-hidden />
                        GitHub
                      </Link>
                    </div>
                  </div>

                  {/* ── Browser Mockup Column ── */}
                  <div className="flex-1 w-full">
                    <BrowserMockup src={project.image} alt={project.title} slug={slug} />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Bottom rule */}
          <div className="border-t border-foreground/10" />
        </div>
      </div>
    </div>
  );
}
