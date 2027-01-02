"use client";

import Link from "next/link";
import { useState } from "react";
import { experiences } from "@/lib/data/experience";

type Tone = "apricot" | "mint" | "lav";

interface RoleMeta {
  tone: Tone;
  monogram: string;
  impactShort: string;
  locationDisplay: string;
}

const ROLE_META: Record<string, RoleMeta> = {
  "1": {
    tone: "apricot",
    monogram: "EG",
    impactShort: "15–20 s → ~2 s",
    locationDisplay: "Mumbai · Hybrid",
  },
  "2": {
    tone: "mint",
    monogram: "KN",
    impactShort: "ValuCalc RAG",
    locationDisplay: "Mumbai · Remote",
  },
  "3": {
    tone: "lav",
    monogram: "SC",
    impactShort: "Contest editorials",
    locationDisplay: "Mumbai",
  },
};

const TONE_CLASSES: Record<
  Tone,
  {
    badgeRest: string;
    badgeOpen: string;
    impactPill: string;
    toggleOpen: string;
    bulletDot: string;
  }
> = {
  apricot: {
    badgeRest: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    badgeOpen: "bg-[var(--apricot-deep)] border-[var(--apricot-stroke)] text-[var(--apricot-ink)]",
    impactPill: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    toggleOpen:
      "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--apricot-stroke)]",
    bulletDot: "bg-[#c46838]",
  },
  mint: {
    badgeRest: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    badgeOpen: "bg-[var(--mint-deep)] border-[var(--mint-stroke)] text-[var(--mint-ink)]",
    impactPill: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    toggleOpen:
      "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--mint-stroke)]",
    bulletDot: "bg-[#277f6d]",
  },
  lav: {
    badgeRest: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    badgeOpen: "bg-[var(--lav-deep)] border-[var(--lav-stroke)] text-[var(--lav-ink)]",
    impactPill: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    toggleOpen:
      "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--lav-stroke)]",
    bulletDot: "bg-[#7453b2]",
  },
};

const VALUCALC_STEPS: ReadonlyArray<readonly [string, string]> = [
  ["01", "PDF / Scan"],
  ["02", "PyMuPDF + OCR"],
  ["03", "ChromaDB"],
  ["04", "Python ROI + Report"],
];

const SHASTRA_TOPICS = [
  "Dynamic Programming",
  "Graph Algorithms",
  "Greedy",
  "Complexity Reviews",
] as const;

function ResumeDocIcon() {
  return (
    <svg
      className="h-[15px] w-[15px] flex-none"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 2.2h5.2l3.3 3.3v8.3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3.2a1 1 0 0 1 1-1Z"
        fill="var(--lav-bg)"
        stroke="#7c5bb6"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 2.2v2.6c0 .4.3.7.7.7h2.6"
        stroke="#7c5bb6"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M5.4 8.2h5.2M5.4 10.6h3.4"
        stroke="#8a6ac2"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowNeIcon() {
  return (
    <svg
      className="ext-arrow h-[13px] w-[13px] flex-none"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 10 10 4M5.3 4H10v4.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InlineArrow({ text }: { text: string }) {
  if (!text.includes(" → ")) {
    return <>{text}</>;
  }
  const [before, after] = text.split(" → ");
  return (
    <>
      {before}
      <span
        className="mx-[3px] inline-flex items-center align-[-0.14em]"
        aria-hidden="true"
      >
        <svg className="block h-[1em] w-[1em]" viewBox="0 0 14 14" fill="none">
          <path
            d="M2.5 7h8.8M8.2 4l3.1 3-3.1 3"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="sr-only"> to </span>
      {after}
    </>
  );
}

function FlowArrowIcon() {
  return (
    <svg
      className="hidden h-[14px] w-[14px] flex-none text-[var(--mint-ink)] opacity-55 sm:block"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 7h8M8 4l3 3-3 3"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProofStrip({ roleId }: { roleId: string }) {
  if (roleId === "1") {
    return (
      <div className="mb-4 rounded-[13px] border border-[var(--apricot-border)] bg-[var(--apricot-bg)] p-3 sm:px-[15px] sm:py-[13px]">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11.5px] font-bold tracking-[0.03em] text-[var(--apricot-ink)] uppercase">
            Cinema-ticketing report latency
          </span>
          <span className="inline-flex items-center rounded-full border border-[var(--apricot-border)] bg-[var(--surface)] px-[9px] py-[3px] text-[11.5px] font-[650] whitespace-nowrap text-[var(--apricot-ink)]">
            100+ reports fixed
          </span>
        </div>

        <div className="grid gap-2">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-[5px] sm:grid-cols-[152px_minmax(0,1fr)_58px] sm:gap-x-3 sm:gap-y-0">
            <span className="text-[12.5px] font-medium text-[var(--apricot-text)]">
              Before
            </span>
            <div
              className="order-3 col-span-2 flex h-[9px] items-center overflow-hidden rounded-full border border-[var(--apricot-border)] bg-[var(--surface)] sm:order-none sm:col-span-1"
              aria-hidden="true"
            >
              <span className="block h-full w-full rounded-full bg-[#dec4b0]" />
            </div>
            <span className="text-right text-[12.5px] font-[550] whitespace-nowrap text-[var(--apricot-text)] tabular-nums">
              15–20 s
            </span>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-[5px] sm:grid-cols-[152px_minmax(0,1fr)_58px] sm:gap-x-3 sm:gap-y-0">
            <span className="text-[12.5px] font-[650] text-[var(--apricot-ink)]">
              After date partitioning
            </span>
            <div
              className="order-3 col-span-2 flex h-[9px] items-center overflow-hidden rounded-full border border-[var(--apricot-border)] bg-[var(--surface)] sm:order-none sm:col-span-1"
              aria-hidden="true"
            >
              <span className="block h-full w-[13%] min-w-[22px] rounded-full bg-[#c46838]" />
            </div>
            <span className="text-right text-[12.5px] font-bold whitespace-nowrap text-[var(--apricot-ink)] tabular-nums">
              ~2 s
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (roleId === "2") {
    return (
      <div className="mb-4 rounded-[13px] border border-[var(--mint-border)] bg-[var(--mint-bg)] p-3 sm:px-[15px] sm:py-[13px]">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11.5px] font-bold tracking-[0.03em] text-[var(--mint-ink)] uppercase">
            ValuCalc RAG pipeline
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-1.5">
          {VALUCALC_STEPS.map(([num, label], idx) => (
            <div key={num} className="contents">
              <span className="inline-flex items-center gap-[5px] rounded-[9px] border border-[var(--mint-border)] bg-[var(--surface)] px-2 py-1.5 text-[11.5px] leading-[1.25] font-semibold text-[var(--mint-ink)] sm:gap-1.5 sm:px-2.5 sm:text-[12.5px]">
                <span className="rounded-[5px] bg-[var(--mint-bg)] px-[5px] py-[1px] text-[10.5px] font-bold text-[var(--mint-text)] tabular-nums">
                  {num}
                </span>
                <span>{label}</span>
              </span>
              {idx < VALUCALC_STEPS.length - 1 ? <FlowArrowIcon /> : null}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-4 rounded-[13px] border border-[var(--lav-border)] bg-[var(--lav-bg)] p-3 sm:px-[15px] sm:py-[13px]">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11.5px] font-bold tracking-[0.03em] text-[var(--lav-ink)] uppercase">
          Contest editorials &amp; reviews
        </span>
      </div>

      <div className="flex flex-wrap gap-[7px]">
        {SHASTRA_TOPICS.map((topic) => (
          <span
            key={topic}
            className="inline-flex items-center rounded-full border border-[var(--lav-border)] bg-[var(--surface)] px-2.5 py-1 text-[12px] leading-[1.25] font-semibold text-[var(--lav-ink)] sm:px-[11px] sm:py-[5px] sm:text-[12.5px]"
          >
            {topic}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ExperienceTimeline() {
  const [openId, setOpenId] = useState<string | null>(
    experiences[0]?.id ?? "1",
  );

  return (
    <section aria-labelledby="experience-heading" className="w-full">
      {/* Header */}
      <header className="mb-4 flex flex-wrap items-start justify-between gap-x-5 gap-y-3 sm:mb-5 sm:items-end">
        <div className="min-w-0 flex-1 basis-[260px]">
          <h2
            id="experience-heading"
            className="font-display text-[clamp(22px,3cqi,32px)] leading-[1.12] font-semibold tracking-[-0.03em] text-[var(--ink)]"
          >
            Experience
          </h2>
          <p className="mt-[5px] text-[13.5px] leading-[1.45] text-[var(--muted-ink)] sm:text-[14.5px]">
            Shipping backend fixes, RAG tools, and contest editorials.
          </p>
        </div>

        <Link
          href="/resume"
          className="group pressable inline-flex min-h-[40px] flex-none items-center gap-[7px] rounded-full border border-[var(--lav-border)] bg-[var(--surface)] py-2 pr-3.5 pl-3 text-[13px] font-semibold whitespace-nowrap text-[var(--lav-ink)] no-underline shadow-[0_1px_2px_rgba(91,60,144,0.05)] sm:min-h-[36px] sm:py-1.5 sm:pr-[13px] sm:pl-[11px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--lav-stroke)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--lav-bg)]"
        >
          <ResumeDocIcon />
          <span>Résumé PDF</span>
          <ArrowNeIcon />
        </Link>
      </header>

      {/* Tactile White Accordion Card */}
      <div className="overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.025)] sm:rounded-[18px]">
        {experiences.map((item, idx) => {
          const meta: RoleMeta = ROLE_META[item.id] ?? {
            tone: "apricot",
            monogram: item.company.slice(0, 2).toUpperCase(),
            impactShort: item.role,
            locationDisplay: item.location ?? "Mumbai",
          };
          const tone = TONE_CLASSES[meta.tone];
          const isOpen = openId === item.id;

          return (
            <article
              key={item.id}
              className={idx > 0 ? "border-t border-[var(--line-soft)]" : ""}
            >
              <h3 className="m-0 text-inherit font-inherit">
                <button
                  type="button"
                  id={`exp-btn-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`exp-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group grid min-h-[68px] w-full cursor-pointer grid-cols-[36px_minmax(0,1fr)_34px] items-start gap-x-[11px] bg-transparent px-3.5 py-[15px] text-left transition-colors duration-[150ms] ease-out [touch-action:manipulation] [-webkit-tap-highlight-color:transparent] focus-visible:rounded-[12px] focus-visible:-outline-offset-3 sm:min-h-[74px] sm:grid-cols-[40px_minmax(0,1fr)_auto_32px] sm:items-center sm:gap-x-3.5 sm:px-[22px] sm:py-[18px] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface-soft)]"
                >
                  {/* Monogram badge */}
                  <span
                    aria-hidden="true"
                    className={`font-display mt-[1px] grid h-9 w-9 flex-none place-items-center rounded-[10px] border text-[12.5px] font-bold tracking-[-0.02em] transition-[background-color,border-color,transform] duration-[160ms] ease-[var(--ease-out)] group-active:scale-[0.97] motion-reduce:group-active:scale-100 sm:mt-0 sm:h-10 sm:w-10 sm:rounded-[11px] sm:text-[13.5px] ${
                      isOpen ? tone.badgeOpen : tone.badgeRest
                    }`}
                  >
                    {meta.monogram}
                  </span>

                  {/* Company, impact pill, role & location */}
                  <span className="flex min-w-0 flex-col gap-[3px]">
                    <span className="flex min-w-0 flex-wrap items-center gap-2">
                      <span className="font-display text-[15.5px] leading-[1.25] font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-[16.5px]">
                        {item.company}
                      </span>
                      <span
                        className={`hidden items-center rounded-full border px-2 py-[2px] text-[11.5px] leading-[1.3] font-semibold whitespace-nowrap sm:inline-flex ${tone.impactPill}`}
                      >
                        <InlineArrow text={meta.impactShort} />
                      </span>
                    </span>

                    <span className="flex flex-wrap items-center gap-1 text-[13px] leading-[1.35] sm:text-[13.5px]">
                      <span className="font-medium text-[var(--muted-ink)]">
                        {item.role}
                      </span>
                      <span
                        className="mx-0.5 hidden text-[var(--soft-ink)] select-none sm:inline"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span className="hidden text-[13px] text-[var(--soft-ink)] sm:inline">
                        {meta.locationDisplay}
                      </span>
                    </span>

                    {/* Mobile-only dates & location */}
                    <span className="mt-0.5 flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[12px] text-[var(--soft-ink)] tabular-nums sm:hidden">
                      <span className="whitespace-nowrap">{item.dates}</span>
                      <span
                        className="mx-0.5 text-[var(--soft-ink)] select-none"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span className="whitespace-nowrap">
                        {meta.locationDisplay}
                      </span>
                    </span>
                  </span>

                  {/* Desktop dates */}
                  <span className="hidden pr-1 text-[13px] whitespace-nowrap text-[var(--muted-ink)] tabular-nums sm:inline">
                    {item.dates}
                  </span>

                  {/* Rotating + / − toggle */}
                  <span
                    aria-hidden="true"
                    className={`mt-[1px] grid h-[34px] w-[34px] flex-none place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-[160ms] ease-[var(--ease-out)] group-active:scale-[0.92] motion-reduce:group-active:scale-100 sm:mt-0 sm:h-8 sm:w-8 ${
                      isOpen
                        ? tone.toggleOpen
                        : "border-[var(--line-soft)] bg-[var(--surface-soft)] text-[var(--focus-ring)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[var(--border-strong)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[var(--ink)]"
                    }`}
                  >
                    <svg
                      className="h-[14px] w-[14px]"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M3 7h8"
                        stroke="currentColor"
                        strokeWidth="1.65"
                        strokeLinecap="round"
                        style={{ transformOrigin: "7px 7px" }}
                        className={`transition-transform duration-[180ms] ease-[var(--ease-out)] motion-reduce:transform-none ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                      <path
                        d="M7 3v8"
                        stroke="currentColor"
                        strokeWidth="1.65"
                        strokeLinecap="round"
                        style={{ transformOrigin: "7px 7px" }}
                        className={`transition-[transform,opacity] duration-[180ms] ease-[var(--ease-out)] motion-reduce:transform-none ${
                          isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                        }`}
                      />
                    </svg>
                  </span>
                </button>
              </h3>

              {/* Expandable Panel */}
              <div
                id={`exp-panel-${item.id}`}
                role="region"
                aria-labelledby={`exp-btn-${item.id}`}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid ${
                  isOpen
                    ? "visible grid-rows-[1fr] opacity-100 [transition:grid-template-rows_200ms_var(--ease-out),opacity_180ms_var(--ease-out),visibility_0s_linear_0s]"
                    : "invisible grid-rows-[0fr] opacity-0 [transition:grid-template-rows_200ms_var(--ease-out),opacity_160ms_var(--ease-out),visibility_0s_linear_200ms]"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="px-3.5 pt-0.5 pb-[18px] sm:pr-[22px] sm:pb-[22px] sm:pl-[76px]">
                    <ProofStrip roleId={item.id} />

                    <ul className="grid max-w-[64ch] list-none gap-2.5 p-0">
                      {item.contributions.map((bullet) => (
                        <li
                          key={bullet}
                          className="grid grid-cols-[14px_minmax(0,1fr)] gap-x-2 text-[14px] leading-[1.52] text-[var(--muted-ink)] sm:text-[14.5px] sm:leading-[1.56]"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-[9px] h-[6px] w-[6px] justify-self-center rounded-full opacity-72 ${tone.bulletDot}`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--line-soft)] pt-3.5"
                      aria-label="Technologies used"
                    >
                      {item.technologies.map((tech) => (
                        <span
                          key={tech.name}
                          className="inline-flex items-center rounded-[7px] border border-[var(--line-soft)] bg-[var(--surface-soft)] px-2 py-[3px] text-[11.5px] leading-[1.35] font-[550] text-[var(--muted-ink)] sm:px-[9px] sm:text-[12px]"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Subtle Footer Link */}
      <div className="mt-3 flex justify-end">
        <Link
          href="/experience"
          className="group pressable inline-flex min-h-[36px] items-center gap-1.5 rounded-[9px] px-2.5 py-1.5 text-[13px] font-medium text-[var(--muted-ink)] no-underline [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--line-soft)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--ink)]"
        >
          <span>Full timeline &amp; stack</span>
          <svg
            className="h-[14px] w-[14px] flex-none fill-none stroke-current transition-transform duration-[160ms] ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2px] motion-reduce:transform-none motion-reduce:group-hover:translate-x-0"
            strokeWidth={1.85}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
