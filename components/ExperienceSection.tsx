"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { experiences, type ExperienceItem, type TechItem } from "@/lib/experience";

type ExperienceSectionProps = {
  limit?: number;
  showMoreButton?: boolean;
};

export default function ExperienceSection({
  limit,
  showMoreButton = false,
}: ExperienceSectionProps) {
  const items = limit ? experiences.slice(0, limit) : experiences;

  return (
    <section className="py-16">
      <div className="w-full max-w-[832px] sm:max-w-[832px] md:max-w-2xl lg:max-w-[832px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
          Experience
        </h2>
        <div className="space-y-4">
          {items.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
        {showMoreButton && experiences.length > (limit ?? 0) && (
          <div className="mt-8 flex justify-center">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 hover:border-foreground/30 rounded-lg font-medium transition-all duration-200"
            >
              Show more
              <ChevronDown className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function ExperienceCard({ experience }: { experience: ExperienceItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-xl border border-foreground/10 bg-foreground/5 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left hover:bg-foreground/5 transition-colors"
      >
        <div className="flex items-center gap-4 min-w-0">
          {experience.logo ? (
            <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-foreground/10">
              <Image
                src={experience.logo}
                alt={experience.company}
                width={48}
                height={48}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="w-12 h-12 rounded-lg bg-foreground/10 flex items-center justify-center shrink-0 text-foreground/50 font-bold text-lg">
              {experience.company.charAt(0)}
            </div>
          )}
          <div className="min-w-0">
            <p className="font-semibold text-foreground truncate">
              {experience.company}
            </p>
            <p className="text-sm text-foreground/60 truncate">{experience.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-foreground/70">
              {experience.dates}
            </p>
            {experience.location && (
              <p className="text-xs text-foreground/50">{experience.location}</p>
            )}
          </div>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-foreground/60" />
          ) : (
            <ChevronDown className="w-5 h-5 text-foreground/60" />
          )}
        </div>
      </button>
      {isOpen && (
        <div className="border-t border-foreground/10 p-4 sm:p-5 space-y-6">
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
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-foreground/10 border border-foreground/20 text-sm font-medium">
      {tech.image ? (
        <Image
          src={tech.image}
          alt={tech.name}
          width={16}
          height={16}
          className="w-4 h-4 shrink-0 object-contain"
        />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0 text-foreground/70" />
      ) : null}
      {tech.name}
    </span>
  );
}
