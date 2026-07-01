"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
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
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            Experience
          </h2>
        )}
        <div className="space-y-4">
          {items.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
        {showMoreButton && experiences.length > (limit ?? 0) && (
          <div className="mt-8 flex justify-center">
            <Link href="/experience">
              <Button>
                Show more
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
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
    <div className="rounded-xl border border-foreground/10 bg-foreground/5 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left hover:bg-foreground/10 transition-colors"
      >
        <div className="flex items-center gap-4 min-w-0">
          {experience.logo ? (
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-foreground/10">
              <Image
                src={experience.logo}
                alt={experience.company}
                width={48}
                height={48}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="w-12 h-12 rounded-full bg-foreground/10 flex items-center justify-center shrink-0 text-foreground/60 font-bold text-lg">
              {experience.company.charAt(0)}
            </div>
          )}
          <div className="min-w-0">
            <p className="font-semibold text-foreground truncate flex items-center gap-1">
              {experience.company}
              {isOpen ? (
                <ChevronUp className="w-4 h-4 text-foreground/60 shrink-0" aria-hidden />
              ) : (
                <ChevronDown className="w-4 h-4 text-foreground/60 shrink-0" aria-hidden />
              )}
            </p>
            <p className="text-sm text-foreground/60 truncate">
              {experience.role}
            </p>
          </div>
        </div>
        <div className="hidden sm:block text-right shrink-0">
          <p className="text-sm font-medium text-foreground/70">
            {experience.dates}
          </p>
          {experience.location && (
            <p className="text-xs text-foreground/50">{experience.location}</p>
          )}
        </div>
      </button>
      {isOpen && (
        <div id={panelId} role="region" className="border-t border-foreground/10 p-4 sm:p-5 space-y-6">
          <div className="sm:hidden">
            <p className="text-sm font-medium text-foreground/70">
              {experience.dates}
            </p>
            {experience.location && (
              <p className="text-xs text-foreground/50">{experience.location}</p>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-3">
              Tools & Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((tech) => (
                <TechTag key={tech.name} tech={tech} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-3">
              Key Contributions
            </p>
            <ul className="space-y-2">
              {experience.contributions.map((item, i) => (
                <li key={i} className="text-sm text-foreground/70 flex gap-2">
                  <span className="text-foreground/40 mt-0.5">•</span>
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
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-foreground/10 border border-foreground/15 text-sm font-medium">
      {Icon ? (
        <Icon className="w-4 h-4 shrink-0" aria-hidden />
      ) : tech.image ? (
        <Image
          src={tech.image}
          alt={tech.name}
          width={16}
          height={16}
          className="w-4 h-4 shrink-0 object-contain"
          aria-hidden
        />
      ) : null}
      {tech.name}
    </span>
  );
}
