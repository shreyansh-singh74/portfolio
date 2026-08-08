"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Container, Button } from "@/components/ui";
import { experiences } from "@/lib/data/experience";
import type { ExperienceItem, TechItem } from "@/types";

interface ExperienceSectionProps {
  limit?: number;
  showMoreButton?: boolean;
  hideHeading?: boolean;
}

export function ExperienceSection({
  limit,
  showMoreButton = false,
  hideHeading = false,
}: ExperienceSectionProps) {
  const items = limit ? experiences.slice(0, limit) : experiences;

  return (
    <section className="py-8">
      <Container>
        {!hideHeading && (
          <h2 className="mb-6 text-[clamp(1.75rem,1.35rem+2vw,3rem)] text-foreground">
            Experience
          </h2>
        )}
        <div className="border-b border-border">
          {items.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
        {showMoreButton && experiences.length > (limit ?? 0) && (
          <div className="mt-8">
            <Link href="/experience">
              <Button variant="ghost">Show more experience →</Button>
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}

function ExperienceCard({ experience }: { experience: ExperienceItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `exp-panel-${experience.id}`;

  return (
    <div className="border-t border-border">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full py-5 text-left transition-colors hover:text-accent-primary"
      >
        <div className="flex items-start justify-between gap-5">
          <div className="flex min-w-0 items-start gap-4">
            {experience.logo ? (
              <div className="mt-1 h-10 w-10 shrink-0 overflow-hidden border border-border bg-tag">
                <Image
                  src={experience.logo}
                  alt={experience.company}
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div className="font-ui mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-tag text-sm font-semibold text-muted">
                {experience.company.charAt(0)}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-[clamp(1.05rem,0.98rem+0.35vw,1.25rem)] text-foreground">
                {experience.company}
              </p>
              <p className="font-ui mt-1 text-sm text-muted">
                {experience.role}
              </p>
              <p className="font-ui mt-2 text-xs text-muted sm:hidden">
                {experience.dates}
                {experience.location ? ` · ${experience.location}` : ""}
              </p>
            </div>
          </div>
          <div className="hidden shrink-0 text-right sm:block">
            <p className="font-ui text-sm text-muted">{experience.dates}</p>
            {experience.location && (
              <p className="font-ui text-xs text-muted">{experience.location}</p>
            )}
          </div>
          <span className="font-ui shrink-0 text-sm text-accent-secondary" aria-hidden>
            {isOpen ? "−" : "+"}
          </span>
        </div>
      </button>
      {isOpen && (
        <div id={panelId} role="region" className="space-y-6 pb-6">
          <div>
            <p className="font-ui mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Tools & Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((tech) => (
                <TechTag key={tech.name} tech={tech} />
              ))}
            </div>
          </div>
          <div>
            <p className="font-ui mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Key Contributions
            </p>
            <ul className="space-y-2">
              {experience.contributions.map((item, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span className="mt-0.5 text-accent-secondary">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function TechTag({ tech }: { tech: TechItem }) {
  const Icon = tech.icon;
  return (
    <span className="font-ui inline-flex items-center gap-2 rounded-full bg-tag px-3 py-1 text-xs text-muted">
      {Icon ? (
        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
      ) : tech.image ? (
        <Image
          src={tech.image}
          alt={tech.name}
          width={16}
          height={16}
          className="h-3.5 w-3.5 shrink-0 object-contain"
          aria-hidden
        />
      ) : null}
      {tech.name}
    </span>
  );
}
