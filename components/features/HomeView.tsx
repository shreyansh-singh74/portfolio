"use client";

import Link from "next/link";
import { useState } from "react";
import { featuredProjects } from "@/lib/data/projects";
import { experiences } from "@/lib/data/experience";
import { CONTACT_EMAIL, PROFILE_FACTS, SOCIAL_LINKS } from "@/constants";
import type { Project } from "@/types";
import { DitherWordmark } from "./DitherWordmark";
import { ExpandedWindow, renderProjectScene } from "./ProjectScenes";
import { CopyMailButton } from "@/components/common/CopyMailButton";

export function HomeView() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <div className="bg-background">
      {/* 00 / HERO — Florian-inspired giant dithered wordmark + direct positioning */}
      <section className="border-b border-border pb-14 pt-10 sm:pb-20 sm:pt-14">
        <div className="editorial-wrap">
          <div className="arrive mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="section-index inline-flex items-center gap-2">
              <span className="caret-dot inline-block h-2 w-2 shrink-0 rounded-full bg-foreground" aria-hidden />
              <span>Software &amp; Backend Engineer · Mumbai</span>
            </span>
            <span className="section-index">B.E. IT · TCET &apos;27</span>
          </div>

          <div className="arrive arrive-delay-1">
            <DitherWordmark />
          </div>

          <div className="arrive arrive-delay-2 mt-8 grid gap-6 border-t border-border pt-7 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end">
            <div>
              <p className="text-[clamp(1.25rem,1.05rem+0.9vw,1.8rem)] font-medium leading-[1.28] tracking-[-0.02em] text-foreground">
                I build C++ engines, backends, and AI systems.
              </p>
              <p className="mt-3 max-w-[54ch] text-[15.5px] leading-relaxed text-muted">
                Final-year IT student shipping production APIs, search engines from scratch, and acoustic speech pipelines. Previously interned at Enpointe Global and Karma Niyati.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link href="/projects" className="btn-primary-swiss">
                View all projects
              </Link>
              <a
                href="/resume.pdf"
                download="Shreyansh_Singh_Resume.pdf"
                className="btn-secondary-swiss"
              >
                Resume PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / SELECTED WORK — Interactive specimen cards + ExpandedWindow */}
      <section className="border-b border-border py-16 sm:py-22" aria-labelledby="work-heading">
        <div className="editorial-wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="section-index mb-2">01 / Selected work</div>
              <h2
                id="work-heading"
                className="text-[clamp(1.65rem,1.35rem+1vw,2.25rem)] font-bold tracking-[-0.025em] text-foreground"
              >
                Built to measure, not just demo
              </h2>
            </div>
            <Link href="/projects" className="sweep-link font-mono-meta text-xs uppercase tracking-[0.06em]">
              All 12 projects →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setActive(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(project);
                  }
                }}
                className="specimen-card group flex cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-accent-primary"
                aria-label={`Inspect ${project.title}`}
              >
                <div className="aspect-[16/10] w-full border-b border-border">
                  {renderProjectScene(project.id)}
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-accent-primary">
                        {project.title}
                      </h3>
                      <span className="font-mono-meta shrink-0 text-[11px] text-subtle">
                        {project.category} · {project.year}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="font-mono-meta text-[11px] text-subtle">
                      {project.metrics?.[0]
                        ? `${project.metrics[0].label}: ${project.metrics[0].value}`
                        : project.status}
                    </span>
                    <span className="font-mono-meta text-xs font-medium text-foreground transition-colors group-hover:text-accent-primary">
                      Inspect →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / EXPERIENCE — Lean ruled editorial rows */}
      <section className="border-b border-border py-16 sm:py-20" aria-labelledby="exp-heading">
        <div className="editorial-wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="section-index mb-2">02 / Experience</div>
              <h2
                id="exp-heading"
                className="text-[clamp(1.65rem,1.35rem+1vw,2.25rem)] font-bold tracking-[-0.025em] text-foreground"
              >
                Shipping in production
              </h2>
            </div>
            <Link href="/experience" className="sweep-link font-mono-meta text-xs uppercase tracking-[0.06em]">
              Full timeline →
            </Link>
          </div>

          <div className="border-t border-border">
            {experiences.map((exp) => (
              <Link
                key={exp.id}
                href="/experience"
                className="group grid gap-2 border-b border-border py-5 transition-colors hover:bg-paper-2/70 sm:grid-cols-[180px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 sm:px-3"
              >
                <span className="font-mono-meta text-xs text-subtle">
                  {exp.dates}
                </span>
                <div>
                  <div className="text-[16px] font-semibold text-foreground group-hover:text-accent-primary">
                    {exp.company}{" "}
                    <span className="font-normal text-muted">— {exp.role}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {exp.contributions[0]}
                  </p>
                </div>
                <span className="font-mono-meta hidden text-xs text-subtle group-hover:text-accent-primary sm:inline">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / SNAPSHOT — Crisp factual track record strip */}
      <section className="border-b border-border bg-paper-2/50 py-14 sm:py-18" aria-labelledby="facts-heading">
        <div className="editorial-wrap">
          <div className="section-index mb-6" id="facts-heading">
            03 / Track record
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE_FACTS.map((fact) => (
              <div key={fact.label} className="border-t-2 border-border-strong pt-3.5">
                <div className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-subtle">
                  {fact.label}
                </div>
                {fact.href ? (
                  <a
                    href={fact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sweep-link mt-1.5 text-[15px] font-semibold leading-snug text-foreground"
                  >
                    {fact.value}
                  </a>
                ) : (
                  <div className="mt-1.5 text-[15px] font-semibold leading-snug text-foreground">
                    {fact.value}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / CONTACT — Direct, calm closing band */}
      <section className="py-16 sm:py-22" aria-labelledby="contact-heading">
        <div className="editorial-wrap">
          <div className="section-index mb-3">04 / Contact</div>
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                id="contact-heading"
                className="max-w-[18ch] text-[clamp(1.85rem,1.4rem+1.6vw,2.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-foreground"
              >
                Open for SDE-1 &amp; backend roles.
              </h2>
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="sweep-link font-mono-meta text-sm font-medium text-accent-primary"
                >
                  {CONTACT_EMAIL}
                </a>
                <CopyMailButton email={CONTACT_EMAIL} />
              </div>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-nav-link"
                >
                  {link.name} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ExpandedWindow project={active} onClose={() => setActive(null)} />
    </div>
  );
}
