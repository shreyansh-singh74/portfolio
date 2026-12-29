"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { Project, ProjectCategory } from "@/types";

type CategoryFilter = "All" | ProjectCategory;
type PastelTone = "blue" | "mint" | "apricot" | "lav";

const CATEGORY_ORDER: readonly { key: CategoryFilter; tone: PastelTone | "all" }[] = [
  { key: "All", tone: "all" },
  { key: "Systems", tone: "blue" },
  { key: "AI & Voice", tone: "mint" },
  { key: "Web", tone: "apricot" },
  { key: "Open Source", tone: "lav" },
];

const CATEGORY_TONE: Record<ProjectCategory, PastelTone> = {
  Systems: "blue",
  "AI & Voice": "mint",
  Web: "apricot",
  "Open Source": "lav",
};

const FEATURED_TONE: Record<string, PastelTone> = {
  vectorex: "blue",
  talkflow: "mint",
  sevalink: "apricot",
  fastcrud: "lav",
};

const TONE_CLASSES: Record<
  PastelTone,
  {
    pillActive: string;
    pillHover: string;
    pillCountActive: string;
    dot: string;
    tag: string;
    caseFeatured: string;
    caseSubtleHover: string;
    specShell: string;
    specHead: string;
    specDot: string;
    specTitle: string;
    specKey: string;
  }
> = {
  blue: {
    pillActive: "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    pillHover: "hover:bg-[var(--blue-bg)] hover:border-[var(--blue-border)] hover:text-[var(--blue-ink)]",
    pillCountActive: "bg-white/80 text-[var(--blue-ink)]",
    dot: "bg-[var(--blue-stroke)] border-[var(--blue-ink)]",
    tag: "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    caseFeatured:
      "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)] hover:bg-[var(--blue-deep)]",
    caseSubtleHover:
      "hover:bg-[var(--blue-bg)] hover:border-[var(--blue-border)] hover:text-[var(--blue-ink)]",
    specShell: "bg-[var(--blue-bg)] border-[var(--blue-border)]",
    specHead: "border-[var(--blue-border)]",
    specDot: "bg-[var(--blue-deep)] border-[var(--blue-ink)]",
    specTitle: "text-[var(--blue-ink)]",
    specKey: "text-[var(--blue-ink)]",
  },
  mint: {
    pillActive: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    pillHover: "hover:bg-[var(--mint-bg)] hover:border-[var(--mint-border)] hover:text-[var(--mint-ink)]",
    pillCountActive: "bg-white/80 text-[var(--mint-ink)]",
    dot: "bg-[var(--mint-stroke)] border-[var(--mint-ink)]",
    tag: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    caseFeatured:
      "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)] hover:bg-[var(--mint-deep)]",
    caseSubtleHover:
      "hover:bg-[var(--mint-bg)] hover:border-[var(--mint-border)] hover:text-[var(--mint-ink)]",
    specShell: "bg-[var(--mint-bg)] border-[var(--mint-border)]",
    specHead: "border-[var(--mint-border)]",
    specDot: "bg-[var(--mint-deep)] border-[var(--mint-ink)]",
    specTitle: "text-[var(--mint-ink)]",
    specKey: "text-[var(--mint-ink)]",
  },
  apricot: {
    pillActive: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    pillHover:
      "hover:bg-[var(--apricot-bg)] hover:border-[var(--apricot-border)] hover:text-[var(--apricot-ink)]",
    pillCountActive: "bg-white/80 text-[var(--apricot-ink)]",
    dot: "bg-[var(--apricot-stroke)] border-[var(--apricot-ink)]",
    tag: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    caseFeatured:
      "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)] hover:bg-[var(--apricot-deep)]",
    caseSubtleHover:
      "hover:bg-[var(--apricot-bg)] hover:border-[var(--apricot-border)] hover:text-[var(--apricot-ink)]",
    specShell: "bg-[var(--apricot-bg)] border-[var(--apricot-border)]",
    specHead: "border-[var(--apricot-border)]",
    specDot: "bg-[var(--apricot-deep)] border-[var(--apricot-ink)]",
    specTitle: "text-[var(--apricot-ink)]",
    specKey: "text-[var(--apricot-ink)]",
  },
  lav: {
    pillActive: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    pillHover: "hover:bg-[var(--lav-bg)] hover:border-[var(--lav-border)] hover:text-[var(--lav-ink)]",
    pillCountActive: "bg-white/80 text-[var(--lav-ink)]",
    dot: "bg-[var(--lav-stroke)] border-[var(--lav-ink)]",
    tag: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    caseFeatured:
      "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)] hover:bg-[var(--lav-deep)]",
    caseSubtleHover:
      "hover:bg-[var(--lav-bg)] hover:border-[var(--lav-border)] hover:text-[var(--lav-ink)]",
    specShell: "bg-[var(--lav-bg)] border-[var(--lav-border)]",
    specHead: "border-[var(--lav-border)]",
    specDot: "bg-[var(--lav-deep)] border-[var(--lav-ink)]",
    specTitle: "text-[var(--lav-ink)]",
    specKey: "text-[var(--lav-ink)]",
  },
};

const FALLBACK_SPECS: Record<string, { heading: string; lines: string[] }> = {
  talkflow: {
    heading: "acoustic & websocket pipeline",
    lines: [
      "stream:   16 kHz PCM16 over HMAC-authenticated FastAPI WebSockets",
      "asr:      WavLM CTC · base-plus 1.12 s (2,892 MB) vs large 3.21 s (3,607 MB)",
      "phoneme:  wav2vec2 XLS-R TIMIT + CMUDict/g2p_en + Needleman-Wunsch",
      'smoke:    caught "try zat phrase" -> ð -> z (score 89.57, gates 80/88/93)',
      "tests:    267 backend unit tests without model downloads or network",
    ],
  },
  sevalink: {
    heading: "aws ap-south-1 dispatch topology",
    lines: [
      "region:   AWS Mumbai (ap-south-1) · Lambda + API Gateway + Amplify",
      "alloc:    deterministic min-cost max-flow · CRITICAL -> HIGH -> MEDIUM",
      "guard:    DynamoDB conditional writes on versioned claim records",
      "alerts:   DynamoDB Streams -> Alerts Lambda -> Telegram Bot API",
      "data:     383 DUSIB Delhi shelter records · 11 districts · 183 mapped",
    ],
  },
  obsin: {
    heading: "local-first vault sync",
    lines: [
      "cache:    IndexedDB via Dexie · offline FlexSearch rebuild",
      "sync:     recursive Git tree · blob SHA delta download",
      "auth:     GitHub OAuth + PKCE · Vercel serverless HttpOnly cookies",
      "render:   GFM · KaTeX · [[wiki-links]] · D3 force graph",
      "build:    47 commits · MIT read-first PWA",
    ],
  },
};

function getProjectSpec(project: Project): { heading: string; lines: string[] } {
  if (project.spec) {
    return { heading: project.spec.heading, lines: project.spec.lines };
  }
  const fallback = FALLBACK_SPECS[project.id];
  if (fallback) {
    return fallback;
  }
  return {
    heading: `${project.slug} spec`,
    lines: [
      `role:     ${project.role}`,
      `status:   ${project.status}`,
      `stack:    ${project.technologies.slice(0, 5).join(" · ")}`,
    ],
  };
}

function getExternalLinks(project: Project): { label: string; url: string }[] {
  const items: { label: string; url: string }[] = [];

  if (project.id === "fastcrud" && project.link) {
    items.push({ label: project.link.label, url: project.link.url });
    items.push({ label: "GitHub", url: project.githubUrl });
    return items;
  }

  if (project.liveUrl) {
    items.push({ label: "Live app", url: project.liveUrl });
  }
  if (project.link) {
    const shortLabel =
      project.link.label === "Architecture walkthrough" ? "Architecture" : project.link.label;
    items.push({ label: shortLabel, url: project.link.url });
  }
  items.push({ label: "GitHub", url: project.githubUrl });

  return items;
}

function splitSpecLine(line: string): { prefix: string; rest: string } | null {
  const match = line.match(/^(\S+)(\s+.*)$/);
  if (!match) return null;
  return { prefix: match[1], rest: match[2] };
}

type ProjectsArchiveProps = {
  projects: Project[];
};

export function ProjectsArchive({ projects }: ProjectsArchiveProps) {
  const [activeCat, setActiveCat] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const searchRef = useRef<HTMLInputElement>(null);

  const counts = useMemo(() => {
    const map: Record<CategoryFilter, number> = {
      All: projects.length,
      Systems: 0,
      "AI & Voice": 0,
      Web: 0,
      "Open Source": 0,
    };
    for (const p of projects) {
      map[p.category] += 1;
    }
    return map;
  }, [projects]);

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (activeCat !== "All" && p.category !== activeCat) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = [
        p.title,
        p.category,
        p.year,
        p.role,
        p.status,
        p.summary,
        p.technologies.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [projects, activeCat, normalizedQuery]);

  const isFiltered = activeCat !== "All" || trimmedQuery.length > 0;

  const toggleInspect = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetFilters = () => {
    setActiveCat("All");
    setQuery("");
  };

  const clearSearch = () => {
    setQuery("");
    searchRef.current?.focus({ preventScroll: true });
  };

  const resultSummary = trimmedQuery
    ? `Showing ${filteredProjects.length} of ${projects.length} builds · “${trimmedQuery}”`
    : activeCat !== "All"
      ? `Showing ${filteredProjects.length} of ${projects.length} builds · ${activeCat}`
      : `Showing ${projects.length} of ${projects.length} builds`;

  return (
    <div className="pt-6 pb-8 sm:pt-8 sm:pb-10">
      <header className="mb-5 flex flex-col items-start gap-2.5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--blue-border)] bg-[var(--blue-bg)] py-1 pr-3 pl-2 text-[12.5px] font-semibold tracking-[-0.01em] text-[var(--blue-ink)]">
          <svg
            className="h-[18px] w-[18px] shrink-0"
            viewBox="0 0 22 22"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="M2.5 16.8V5.8c0-1.4.7-2 2-2h4.2l2 2h6.8c1.1 0 1.8.7 1.8 1.8v9.2Z"
              fill="#4986e9"
              stroke="#2c5eb8"
              strokeWidth="1.2"
            />
            <path
              d="M4.2 7.2h13.4l-.6 7.5H4.8Z"
              fill="#ffffff"
              stroke="#bdd6ff"
              strokeWidth="1"
            />
            <path
              d="M2.1 10c-.1-.7.3-1.2 1.1-1.2h15.6c.8 0 1.1.5 1 1.2l-1 6.7c-.1 1-.8 1.6-1.8 1.6H4.9c-1 0-1.7-.6-1.8-1.5Z"
              fill="#83b8ff"
              stroke="#2c5eb8"
              strokeWidth="1.2"
            />
          </svg>
          <span>Archive · {projects.length} shipped builds</span>
        </div>

        <h1 className="font-display text-[clamp(30px,4.4cqi,44px)] leading-[1.06] font-semibold tracking-[-0.035em] text-[#222222]">
          Projects
        </h1>

        <p className="max-w-[62ch] text-[14.5px] leading-[1.48] tracking-[-0.008em] text-[#575757] text-pretty sm:text-[15px]">
          Systems, voice AI, open-source patches, and web builds — inspect technical specs inline or open a deep-dive case study.
        </p>
      </header>

      <section
        aria-label="Filter and search projects"
        className="mb-2.5 rounded-2xl border border-[#e2e2e2] bg-white p-2.5 shadow-[0_2px_5px_rgba(0,0,0,0.02),0_4px_14px_-10px_rgba(0,0,0,0.08)] sm:px-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORY_ORDER.map(({ key, tone }) => {
              const pressed = activeCat === key;
              const isAll = tone === "all";
              const toneStyle = isAll ? null : TONE_CLASSES[tone];

              const buttonClasses = pressed
                ? isAll
                  ? "bg-[#222222] border-[#222222] text-white"
                  : toneStyle!.pillActive
                : isAll
                  ? "bg-[#fafafa] border-[#e4e4e7] text-[#45464f] hover:bg-[#efefef] hover:border-[#d4d4da] hover:text-[#222222]"
                  : `bg-[#fafafa] border-[#e4e4e7] text-[#45464f] ${toneStyle!.pillHover}`;

              const countClasses = pressed
                ? isAll
                  ? "bg-white/15 text-white"
                  : toneStyle!.pillCountActive
                : "bg-[#ececef] text-[#555660]";

              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setActiveCat(key)}
                  className={`pressable inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border px-2.5 py-1 text-[12.5px] font-medium tracking-[-0.01em] sm:min-h-[36px] sm:px-3 sm:text-[13px] ${buttonClasses}`}
                >
                  {!isAll && toneStyle ? (
                    <span
                      aria-hidden="true"
                      className={`h-[7px] w-[7px] shrink-0 rounded-full border-[1.3px] ${toneStyle.dot}`}
                    />
                  ) : null}
                  <span>{key}</span>
                  <span
                    className={`inline-grid h-[19px] min-w-[20px] place-items-center rounded-[6px] px-1 text-[11px] leading-none font-semibold tabular-nums transition-[background-color,color] duration-150 ease-out ${countClasses}`}
                  >
                    {counts[key]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative flex w-full min-w-0 flex-1 items-center sm:max-w-[300px] sm:basis-[220px]">
            <svg
              className="pointer-events-none absolute left-[11px] h-[15px] w-[15px] text-[#787982]"
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="8.1" cy="8.1" r="5.3" />
              <path d="m12.1 12.1 3.7 3.7" />
            </svg>
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name or tech..."
              autoComplete="off"
              spellCheck={false}
              aria-label="Filter projects by name or tech"
              className="min-h-[40px] w-full appearance-none rounded-[10px] border border-[#dfdfe4] bg-[#fafafb] py-1.5 pr-9 pl-[33px] text-[13.5px] font-normal tracking-[-0.008em] text-[#222222] transition-[border-color,background-color,box-shadow] duration-150 ease-out placeholder:text-[#7a7b84] focus:border-[#93b6f2] focus:bg-white focus:shadow-[0_0_0_3px_#ebf3ff] focus:outline-none sm:min-h-[36px]"
            />
            {query.length > 0 ? (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="pressable absolute right-1 grid h-8 w-8 place-items-center rounded-[7px] text-[#686972] hover:bg-[#ededf0] hover:text-[#222222] sm:h-[30px] sm:w-[30px]"
              >
                <svg
                  className="h-[13px] w-[13px]"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5" />
                </svg>
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <div className="mb-2 flex min-h-[36px] items-center justify-between gap-2.5 px-1">
        <span
          aria-live="polite"
          className="text-[12.8px] font-medium text-[#575757] tabular-nums"
        >
          {resultSummary}
        </span>
        {isFiltered ? (
          <button
            type="button"
            onClick={resetFilters}
            className="pressable inline-flex min-h-[36px] items-center rounded-lg border border-[#e2e2e6] bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#222222] hover:border-[#d4d4da] hover:bg-[#f3f3f5]"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      <section aria-label="Project directory" className="flex flex-col gap-2.5">
        {filteredProjects.map((project) => {
          const catTone = CATEGORY_TONE[project.category];
          const caseTone = FEATURED_TONE[project.id] ?? catTone;
          const catStyle = TONE_CLASSES[catTone];
          const caseStyle = TONE_CLASSES[caseTone];
          const specToneStyle = project.featured ? caseStyle : catStyle;
          const isOpen = Boolean(openIds[project.id]);
          const drawerId = `inspect-${project.id}`;
          const visibleTech =
            project.technologies.length <= 7
              ? project.technologies
              : project.technologies.slice(0, 7);
          const extraTechCount = project.technologies.length - visibleTech.length;
          const externalLinks = getExternalLinks(project);
          const spec = getProjectSpec(project);

          return (
            <article
              key={project.id}
              className="rounded-2xl border border-[#e2e2e2] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.02),0_4px_12px_-9px_rgba(0,0,0,0.08)] transition-[border-color,box-shadow] duration-150 ease-out hover:border-[#d5d5dc] hover:shadow-[0_3px_10px_-6px_rgba(0,0,0,0.1)] sm:px-[18px] sm:py-4"
            >
              <div className="grid gap-3.5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-x-5">
                <div className="flex min-w-0 flex-col gap-[7px]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                    <span
                      className={`inline-flex items-center rounded-full border px-[9px] py-[2.5px] text-[11.4px] leading-[1.25] font-semibold whitespace-nowrap ${catStyle.tag}`}
                    >
                      {project.category}
                    </span>
                    <span className="text-[12px] font-semibold text-[#555660] tabular-nums">
                      {project.year}
                    </span>
                    <span className="inline-flex items-center rounded-[6px] border border-[#e7e7eb] bg-[#f4f4f6] px-2 py-[2px] text-[11.4px] leading-[1.3] font-medium text-[#4a4b55]">
                      {project.status}
                    </span>
                    <span className="text-[12px] text-[#6b6b6b]">{project.role}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-[18px] leading-[1.2] font-semibold tracking-[-0.022em] text-[#222222] sm:text-[19px]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="rounded-sm transition-colors duration-150 ease-out hover:text-[#44454f]"
                      >
                        {project.title}
                      </Link>
                    </h2>
                  </div>

                  <p className="max-w-[64ch] text-[13.8px] leading-[1.46] text-[#3d3e46] text-pretty sm:text-[14.2px]">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-[5px] pt-0.5">
                    {visibleTech.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-[6px] border border-[#e7e7eb] bg-[#f5f5f7] px-2 py-[2.5px] text-[11.5px] leading-[1.28] font-medium whitespace-nowrap text-[#4a4b55]"
                      >
                        {tech}
                      </span>
                    ))}
                    {extraTechCount > 0 ? (
                      <span className="inline-flex items-center rounded-[6px] border border-dashed border-[#d9d9e0] bg-transparent px-2 py-[2.5px] text-[11.5px] leading-[1.28] font-medium whitespace-nowrap text-[#6c6d76]">
                        +{extraTechCount} more
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-col items-stretch gap-2 border-t border-[#f2f2f5] pt-2.5 md:items-end md:border-t-0 md:pt-0">
                  <div className="flex flex-wrap items-center justify-start gap-1.5 md:justify-end">
                    <Link
                      href={`/projects/${project.slug}`}
                      className={`group pressable inline-flex min-h-[40px] items-center gap-1.5 rounded-[9px] border px-3 py-1.5 text-[13px] leading-[1.2] tracking-[-0.01em] whitespace-nowrap sm:min-h-[36px] ${
                        project.featured
                          ? `font-semibold ${caseStyle.caseFeatured}`
                          : `border-[#e3e3e7] bg-[#f7f7f9] font-medium text-[#3b3c44] ${caseStyle.caseSubtleHover}`
                      }`}
                    >
                      <span>Case study</span>
                      <svg
                        className="h-[13.5px] w-[13.5px] shrink-0 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-[2px]"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.85"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" />
                      </svg>
                    </Link>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={drawerId}
                      onClick={() => toggleInspect(project.id)}
                      className={`pressable inline-flex min-h-[40px] items-center gap-1.5 rounded-[9px] border px-[11px] py-1.5 text-[13px] leading-[1.2] font-medium tracking-[-0.01em] whitespace-nowrap sm:min-h-[36px] ${
                        isOpen
                          ? "border-[#d4d4da] bg-[#efefef] text-[#222222]"
                          : "border-[#e3e3e7] bg-[#fafafa] text-[#3f4048] hover:border-[#d6d6dc] hover:bg-[#f1f1f4] hover:text-[#222222]"
                      }`}
                    >
                      <span>Quick inspect</span>
                      <svg
                        className={`h-[13.5px] w-[13.5px] shrink-0 transition-transform duration-[180ms] ease-[var(--ease-out)] ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4.2 6.2 8 10l3.8-3.8" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-start gap-1 md:justify-end">
                    {externalLinks.map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group pressable inline-flex min-h-[38px] items-center gap-1 rounded-lg px-2 py-1 text-[12.6px] leading-[1.2] font-medium text-[#575757] hover:bg-[#f2f2f5] hover:text-[#222222] sm:min-h-[34px]"
                      >
                        <span>{lnk.label}</span>
                        <svg
                          className="ext-arrow h-[12.5px] w-[12.5px] shrink-0"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.85"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5.5 3.5h7v7M12.3 3.7 4 12" />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div
                id={drawerId}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-[var(--ease-out)] ${
                  isOpen
                    ? "visible grid-rows-[1fr] opacity-100"
                    : "invisible grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="mt-3.5 grid gap-3.5 border-t border-[#efefef] pt-3.5 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] md:items-start">
                    <div className="flex min-w-0 flex-col gap-3">
                      <p className="text-[13.8px] leading-[1.56] text-[#3c3d45] text-pretty">
                        {project.description}
                      </p>

                      {project.metrics && project.metrics.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="flex min-w-0 flex-[1_1_138px] flex-col gap-0.5 rounded-[10px] border border-[#e9e9ed] bg-[#f7f7f9] px-2.5 py-2"
                            >
                              <span className="text-[11.2px] leading-[1.2] font-medium text-[#6b6b6b]">
                                {metric.label}
                              </span>
                              <strong className="text-[13px] leading-[1.28] font-semibold text-[#222222] tabular-nums">
                                {metric.value}
                              </strong>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      {extraTechCount > 0 ? (
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11.2px] leading-[1.2] font-semibold tracking-[0.02em] text-[#6b6b6b] uppercase">
                            Full stack
                          </span>
                          <div className="flex flex-wrap gap-[5px]">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="inline-flex items-center rounded-[6px] border border-[#e7e7eb] bg-[#f5f5f7] px-2 py-[2.5px] text-[11.5px] leading-[1.28] font-medium whitespace-nowrap text-[#4a4b55]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : null}

                      {project.disclosure ? (
                        <div className="flex items-start gap-2 rounded-[10px] border border-[#ece4da] bg-[#faf8f5] px-3 py-2.5 text-[12.4px] leading-[1.45] text-[#5a4d3f]">
                          <svg
                            className="mt-0.5 h-[15px] w-[15px] shrink-0 text-[#8a6d4f]"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.65"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="9" cy="9" r="7" />
                            <path d="M9 8.2v4M9 5.7h.01" />
                          </svg>
                          <p>
                            <strong className="font-semibold text-[#41362b]">Scope note:</strong>{" "}
                            {project.disclosure}
                          </p>
                        </div>
                      ) : null}
                    </div>

                    <div
                      className={`min-w-0 overflow-hidden rounded-xl border ${specToneStyle.specShell}`}
                    >
                      <div
                        className={`flex items-center gap-2 border-b bg-white/55 px-3 py-2 ${specToneStyle.specHead}`}
                      >
                        <span className="inline-flex shrink-0 gap-1" aria-hidden="true">
                          <i
                            className={`block h-[7px] w-[7px] rounded-full border opacity-65 ${specToneStyle.specDot}`}
                          />
                          <i
                            className={`block h-[7px] w-[7px] rounded-full border opacity-65 ${specToneStyle.specDot}`}
                          />
                        </span>
                        <span
                          className={`font-mono-code truncate text-[11.6px] leading-[1.2] font-semibold tracking-[-0.01em] ${specToneStyle.specTitle}`}
                        >
                          {spec.heading}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1.5 bg-white/85 px-3 py-2.5">
                        {spec.lines.map((line, i) => {
                          const parsed = splitSpecLine(line);
                          return (
                            <div
                              key={i}
                              className="font-mono-code text-[11.6px] leading-[1.5] break-words whitespace-pre-wrap text-[#2c2d35]"
                            >
                              {parsed ? (
                                <>
                                  <span className={`font-bold ${specToneStyle.specKey}`}>
                                    {parsed.prefix}
                                  </span>
                                  <span>{parsed.rest}</span>
                                </>
                              ) : (
                                line
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        {filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-[#d6d6dc] bg-white px-5 py-8 text-center">
            <p className="font-display text-[17px] leading-[1.25] font-semibold text-[#222222]">
              No builds match that filter.
            </p>
            <p className="text-[13.8px] leading-[1.45] text-[#575757]">
              Try clearing the search query or switching back to All {projects.length} projects.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="pressable mt-1 inline-flex min-h-[38px] items-center rounded-[10px] border border-[var(--blue-border)] bg-[var(--blue-bg)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--blue-ink)] hover:bg-[var(--blue-deep)]"
            >
              Show all {projects.length} builds
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
