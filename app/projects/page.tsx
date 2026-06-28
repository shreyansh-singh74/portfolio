"use client";

import Image from "next/image";
import Link from "next/link";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { dancing } from "@/fonts";
import { cn } from "@/lib/utils";
import { projects } from "@/lib";

// ── Browser Mockup ───────────────────────────────────────────────────────────
function BrowserMockup({
  src,
  alt,
  slug,
  bgColor,
}: {
  src: string;
  alt: string;
  slug: string;
  bgColor: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl overflow-hidden border border-foreground/10 shadow-2xl shadow-foreground/5",
        `bg-linear-to-br ${bgColor}`
      )}
    >
      {/* Traffic lights + URL bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-background/80 backdrop-blur-sm border-b border-foreground/10">
        <span className="w-3 h-3 rounded-full bg-red-400/80 shrink-0" />
        <span className="w-3 h-3 rounded-full bg-yellow-400/80 shrink-0" />
        <span className="w-3 h-3 rounded-full bg-green-400/80 shrink-0" />
        <span className="ml-auto text-[11px] text-foreground/30 font-mono tracking-wide">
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
        {/* Subtle gradient overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-black/10 to-transparent" />
      </div>
    </div>
  );
}

// ── Tech Tag ─────────────────────────────────────────────────────────────────
function TechTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] border border-foreground/15 text-foreground/50 bg-foreground/5 rounded-sm hover:border-foreground/30 hover:text-foreground/70 transition-colors cursor-default">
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

        {/* ── Page Header ── */}
        <div className="text-center mb-20 md:mb-28">
          <p
            className={cn(
              dancing.className,
              "text-orange-400 text-2xl md:text-3xl mb-5 tracking-wide"
            )}
          >
            code. ship. repeat.
          </p>
          <h1 className="leading-[0.9] text-[clamp(3rem,10vw,7rem)] font-black tracking-tight text-foreground uppercase">
            MY{" "}
            <span className="font-serif italic font-light text-foreground/25 normal-case">
              Projects
            </span>
          </h1>
        </div>

        {/* ── Project List ── */}
        <div>
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const counter = String(index + 1).padStart(2, "0");
            const slug = project.title.toLowerCase().replace(/\s+/g, "");

            return (
              <div
                key={project.id}
                className="border-t border-foreground/10 py-14 md:py-20"
              >
                <div
                  className={cn(
                    "flex flex-col gap-10 md:gap-16 items-center",
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  )}
                >
                  {/* ── Info Column ── */}
                  <div className="flex-1 min-w-0 space-y-5">
                    {/* Counter */}
                    <p className="text-sm font-mono text-foreground/30 tracking-widest">
                      {counter} / {total}
                    </p>

                    {/* Title */}
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                      {project.title}
                    </h2>

                    {/* Description */}
                    <p className="text-foreground/55 leading-relaxed text-base md:text-[1.05rem] max-w-md">
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.technologies.map((tech) => (
                        <TechTag key={tech} label={tech} />
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      {project.liveUrl && (
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors shadow-sm"
                        >
                          <FiExternalLink className="w-4 h-4" />
                          View Live
                        </Link>
                      )}
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-foreground text-background font-semibold px-5 py-2.5 rounded-full text-sm transition-colors hover:bg-foreground/85 shadow-sm"
                      >
                        <FiGithub className="w-4 h-4" />
                        GitHub
                      </Link>
                    </div>
                  </div>

                  {/* ── Browser Mockup Column ── */}
                  <div className="flex-1 w-full">
                    <BrowserMockup
                      src={project.image}
                      alt={project.title}
                      slug={slug}
                      bgColor={project.bgColor}
                    />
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
