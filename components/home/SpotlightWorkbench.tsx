"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { featuredProjects } from "@/lib/data/projects";
import {
  CursorGuardLab,
  DynamoRaceLab,
  SpeechPhonemeLab,
  VectorSearchLab,
} from "@/components/labs";

type SpotlightId = "vectorex" | "talkflow" | "sevalink" | "fastcrud";
type Tone = "blue" | "mint" | "apricot" | "lav";

interface SpotlightSpec {
  id: SpotlightId;
  tabLabel: string;
  tabSubtitle: string;
  theme: Tone;
  categoryLabel: string;
  tech: readonly string[];
  title: string;
  summary: string;
  metrics: ReadonlyArray<readonly [string, string]>;
  workbenchNote: string;
  externalLinks: ReadonlyArray<{
    label: string;
    href: string;
    primary: boolean;
  }>;
}

const TONE_CLASSES: Record<
  Tone,
  {
    tabActive: string;
    catPill: string;
    metricTile: string;
    metricVal: string;
    metricLbl: string;
    primaryBtn: string;
    labPaneBorder: string;
    moreDot: string;
    moreHover: string;
  }
> = {
  blue: {
    tabActive: "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    catPill: "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    metricTile: "bg-[var(--blue-bg)] border-[var(--blue-border)]",
    metricVal: "text-[var(--blue-ink)]",
    metricLbl: "text-[var(--blue-text)]",
    primaryBtn:
      "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--blue-deep)]",
    labPaneBorder: "border-[var(--blue-border)] bg-[var(--blue-bg)]",
    moreDot: "bg-[var(--blue-stroke)] border-[var(--blue-ink)]",
    moreHover:
      "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--blue-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--blue-border)]",
  },
  mint: {
    tabActive: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    catPill: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    metricTile: "bg-[var(--mint-bg)] border-[var(--mint-border)]",
    metricVal: "text-[var(--mint-ink)]",
    metricLbl: "text-[var(--mint-text)]",
    primaryBtn:
      "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--mint-deep)]",
    labPaneBorder: "border-[var(--mint-border)] bg-[var(--mint-bg)]",
    moreDot: "bg-[var(--mint-stroke)] border-[var(--mint-ink)]",
    moreHover:
      "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--mint-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--mint-border)]",
  },
  apricot: {
    tabActive: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    catPill: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    metricTile: "bg-[var(--apricot-bg)] border-[var(--apricot-border)]",
    metricVal: "text-[var(--apricot-ink)]",
    metricLbl: "text-[var(--apricot-text)]",
    primaryBtn:
      "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--apricot-deep)]",
    labPaneBorder: "border-[var(--apricot-border)] bg-[var(--apricot-bg)]",
    moreDot: "bg-[var(--apricot-stroke)] border-[var(--apricot-ink)]",
    moreHover:
      "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--apricot-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--apricot-border)]",
  },
  lav: {
    tabActive: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    catPill: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    metricTile: "bg-[var(--lav-bg)] border-[var(--lav-border)]",
    metricVal: "text-[var(--lav-ink)]",
    metricLbl: "text-[var(--lav-text)]",
    primaryBtn:
      "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--lav-deep)]",
    labPaneBorder: "border-[var(--lav-border)] bg-[var(--lav-bg)]",
    moreDot: "bg-[var(--lav-stroke)] border-[var(--lav-ink)]",
    moreHover:
      "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--lav-bg)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--lav-border)]",
  },
};

const FEATURED_BY_ID = new Map(featuredProjects.map((p) => [p.id, p]));

const SPOTLIGHT_ITEMS: readonly SpotlightSpec[] = [
  {
    id: "vectorex",
    tabLabel: "VectoRex",
    tabSubtitle: "Systems",
    theme: "blue",
    categoryLabel: "Systems · 2026",
    tech: ["C++17", "HNSW", "Binary .dat"],
    title: "VectoRex",
    summary:
      "From-scratch C++17 vector search engine. On 100,000 64\u2011d vectors, HNSW halved query time from 13.0 ms to 6.5 ms at 90% Recall@10.",
    metrics: [
      ["6.5 ms", "HNSW vs 13.0 ms exact"],
      ["90%", "Recall@10 · 100k 64\u2011d"],
      ["0x56524558", ".dat magic + CTest"],
    ],
    workbenchNote:
      ".dat magic 0x56524558 · corruption checks · automated CTest coverage · benchmarked across ef_search.",
    externalLinks: [
      {
        label: "GitHub",
        href:
          FEATURED_BY_ID.get("vectorex")?.githubUrl ??
          "https://github.com/shreyansh-singh74/VectoRex",
        primary: true,
      },
    ],
  },
  {
    id: "talkflow",
    tabLabel: "TalkFlow",
    tabSubtitle: "AI & Voice",
    theme: "mint",
    categoryLabel: "AI & Voice · 2026",
    tech: ["Python", "wav2vec2", "FastAPI"],
    title: "TalkFlow",
    summary:
      "Pronunciation coach scoring raw audio with phoneme-CTC. Catches sounds a word transcript quietly normalizes away.",
    metrics: [
      ["2.9× faster", "3.21 s → 1.12 s ASR"],
      ["89.57", "WavLM-base-plus score"],
      ["267 tests", "16 kHz PCM16 WS"],
    ],
    workbenchNote:
      "16 kHz PCM16 WebSockets · 267 backend unit tests. Disclosure: measured in CPU fp32 on a 2-vCPU host.",
    externalLinks: [
      {
        label: "Try live",
        href:
          FEATURED_BY_ID.get("talkflow")?.liveUrl ??
          "https://talk-flow-black.vercel.app",
        primary: true,
      },
      {
        label: "GitHub",
        href:
          FEATURED_BY_ID.get("talkflow")?.githubUrl ??
          "https://github.com/shreyansh-singh74/TalkFlow",
        primary: false,
      },
    ],
  },
  {
    id: "sevalink",
    tabLabel: "SevaLink",
    tabSubtitle: "Systems",
    theme: "apricot",
    categoryLabel: "Systems · 2026",
    tech: ["AWS Lambda", "DynamoDB", "Telegram"],
    title: "SevaLink",
    summary:
      "Serverless winter blanket drive dispatcher on AWS (Mumbai) preventing double-claimed shelter pickups.",
    metrics: [
      ["383", "DUSIB shelter records"],
      ["11 districts", "183 mapped shelters"],
      ["v1 → v2", "Conditional write lock"],
    ],
    workbenchNote:
      "Min-cost max-flow allocator · DynamoDB Streams → Telegram alerts. Disclosure: simulated supply/demand; not affiliated with DUSIB.",
    externalLinks: [
      {
        label: "Live app",
        href:
          FEATURED_BY_ID.get("sevalink")?.liveUrl ??
          "https://main.d1qij4zbiauvby.amplifyapp.com/",
        primary: true,
      },
      {
        label: "Architecture",
        href:
          FEATURED_BY_ID.get("sevalink")?.link?.url ??
          "https://main.d1qij4zbiauvby.amplifyapp.com/architecture/",
        primary: false,
      },
      {
        label: "GitHub",
        href:
          FEATURED_BY_ID.get("sevalink")?.githubUrl ??
          "https://github.com/shreyansh-singh74/SevaLink",
        primary: false,
      },
    ],
  },
  {
    id: "fastcrud",
    tabLabel: "FastCRUD #309",
    tabSubtitle: "Open Source",
    theme: "lav",
    categoryLabel: "Open Source · 2026",
    tech: ["Python", "FastAPI", "SQLAlchemy"],
    title: "FastCRUD PR #309",
    summary:
      "Merged type-aware cursor validation into benavlabs/fastcrud (1.6k stars), stopping bad cursors before SQL runs.",
    metrics: [
      ["+687 / -8", "Lines across 8 files"],
      ["1.6k stars", "benavlabs/fastcrud"],
      ["Jan 27, 2026", "Merged pre-SQL guard"],
    ],
    workbenchNote:
      "+687 / -8 lines · 8 files · merged Jan 27, 2026 into benavlabs/fastcrud (1.6k stars).",
    externalLinks: [
      {
        label: "PR #309",
        href:
          FEATURED_BY_ID.get("fastcrud")?.link?.url ??
          "https://github.com/benavlabs/fastcrud/pull/309",
        primary: true,
      },
      {
        label: "GitHub",
        href:
          FEATURED_BY_ID.get("fastcrud")?.githubUrl ??
          "https://github.com/benavlabs/fastcrud",
        primary: false,
      },
    ],
  },
];

const MORE_BUILDS: ReadonlyArray<{
  name: string;
  desc: string;
  href: string;
  theme: Tone;
}> = [
  {
    name: "Obsin",
    desc: "Local-first Obsidian reader",
    href: "/projects/obsin",
    theme: "blue",
  },
  {
    name: "TCET IOMS",
    desc: "Live campus tracker",
    href: "/projects/inward-outward-system",
    theme: "mint",
  },
  {
    name: "Sahayak",
    desc: "Hindi/Marathi voice kirana MVP",
    href: "/projects/sahayak",
    theme: "apricot",
  },
];

function ArrowRightIcon({ className = "h-[14px] w-[14px]" }: { className?: string }) {
  return (
    <svg
      className={`${className} flex-none fill-none stroke-current transition-transform duration-[160ms] ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-[2px] motion-reduce:transform-none motion-reduce:group-hover:translate-x-0`}
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" />
    </svg>
  );
}

function ExtArrowIcon() {
  return (
    <svg
      className="ext-arrow h-[13px] w-[13px] flex-none fill-none stroke-current"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M5.5 3.5h7v7M12.3 3.7 4 12" />
    </svg>
  );
}

function TabIcon({ id, active }: { id: SpotlightId; active: boolean }) {
  const cls = `h-[23px] w-[23px] sm:h-[26px] sm:w-[26px] flex-none transition-transform duration-[170ms] ease-[var(--ease-out)] ${
    active
      ? "[transform:translateY(-1px)_rotate(-4deg)]"
      : "[@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:translateY(-2px)_rotate(-5deg)]"
  } motion-reduce:transform-none motion-reduce:group-hover:transform-none`;

  if (id === "vectorex") {
    return (
      <svg
        className={cls}
        viewBox="0 0 28 28"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect
          x="2.5"
          y="2.5"
          width="23"
          height="23"
          rx="7"
          fill="var(--blue-deep)"
          stroke="#383942"
          strokeWidth="1.4"
        />
        <path
          d="M7.5 18.5 12 11.5 16.5 15.5 20.5 9.5"
          stroke="var(--blue-ink)"
          strokeWidth="1.8"
        />
        <circle
          cx="7.5"
          cy="18.5"
          r="2.1"
          fill="var(--surface)"
          stroke="var(--blue-ink)"
          strokeWidth="1.4"
        />
        <circle
          cx="12"
          cy="11.5"
          r="2.1"
          fill="var(--surface)"
          stroke="var(--blue-ink)"
          strokeWidth="1.4"
        />
        <circle
          cx="16.5"
          cy="15.5"
          r="2.1"
          fill="var(--surface)"
          stroke="var(--blue-ink)"
          strokeWidth="1.4"
        />
        <circle
          cx="20.5"
          cy="9.5"
          r="2.4"
          fill="#4986e9"
          stroke="var(--blue-ink)"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (id === "talkflow") {
    return (
      <svg
        className={cls}
        viewBox="0 0 28 28"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect
          x="2.5"
          y="2.5"
          width="23"
          height="23"
          rx="7"
          fill="var(--mint-deep)"
          stroke="#383942"
          strokeWidth="1.4"
        />
        <path
          d="M7.5 12v4M10.7 9.5v9M14 7.5v13M17.3 10.5v7M20.5 12.2v3.6"
          stroke="var(--mint-ink)"
          strokeWidth="2"
        />
        <circle cx="14" cy="7.5" r="1.4" fill="#e05a3a" />
      </svg>
    );
  }

  if (id === "sevalink") {
    return (
      <svg
        className={cls}
        viewBox="0 0 28 28"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect
          x="2.5"
          y="2.5"
          width="23"
          height="23"
          rx="7"
          fill="var(--apricot-deep)"
          stroke="#383942"
          strokeWidth="1.4"
        />
        <path d="M6.8 13.5 14 7.8l7.2 5.7" stroke="#383942" strokeWidth="1.7" />
        <path
          d="M9 12.2v7.6q0 1.2 1.2 1.2h7.6q1.2 0 1.2-1.2v-7.6"
          fill="var(--surface)"
          stroke="var(--apricot-ink)"
          strokeWidth="1.4"
        />
        <path
          d="M11.7 16.2 13.4 17.9 16.8 14.3"
          stroke="#1b7f69"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  return (
    <svg
      className={cls}
      viewBox="0 0 28 28"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="23"
        height="23"
        rx="7"
        fill="var(--lav-deep)"
        stroke="#383942"
        strokeWidth="1.4"
      />
      <circle
        cx="9.5"
        cy="9.5"
        r="2.2"
        fill="var(--surface)"
        stroke="var(--lav-ink)"
        strokeWidth="1.4"
      />
      <circle
        cx="9.5"
        cy="18.5"
        r="2.2"
        fill="var(--surface)"
        stroke="var(--lav-ink)"
        strokeWidth="1.4"
      />
      <circle
        cx="18.5"
        cy="17.5"
        r="2.2"
        fill="#b9a0ef"
        stroke="var(--lav-ink)"
        strokeWidth="1.4"
      />
      <path
        d="M9.5 11.8v4.4M11.8 10.2q5.8.6 6.7 5"
        stroke="var(--lav-ink)"
        strokeWidth="1.55"
      />
    </svg>
  );
}

function renderSpotlightLab(id: SpotlightId) {
  switch (id) {
    case "vectorex":
      return <VectorSearchLab size="spotlight" />;
    case "talkflow":
      return <SpeechPhonemeLab size="spotlight" />;
    case "sevalink":
      return <DynamoRaceLab size="spotlight" />;
    case "fastcrud":
      return <CursorGuardLab size="spotlight" />;
  }
}

export function SpotlightWorkbench() {
  const [activeId, setActiveId] = useState<SpotlightId>("vectorex");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
  ) => {
    const idx = SPOTLIGHT_ITEMS.findIndex((item) => item.id === activeId);
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % SPOTLIGHT_ITEMS.length;
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + SPOTLIGHT_ITEMS.length) % SPOTLIGHT_ITEMS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = SPOTLIGHT_ITEMS.length - 1;

    if (next >= 0) {
      e.preventDefault();
      const target = SPOTLIGHT_ITEMS[next];
      setActiveId(target.id);
      tabRefs.current[next]?.focus({ preventScroll: true });
    }
  };

  return (
    <section aria-labelledby="selected-work-heading" className="w-full">
      {/* Section Header */}
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-5 sm:gap-3.5">
        <div className="min-w-0">
          <h2
            id="selected-work-heading"
            className="font-display text-[clamp(22px,3cqi,32px)] leading-[1.12] font-semibold tracking-[-0.03em] text-[var(--ink)]"
          >
            Selected work
          </h2>
          <p className="mt-[5px] text-[14px] leading-[1.4] font-[470] tracking-[-0.01em] text-[var(--muted-ink)] sm:text-[14.5px]">
            Interactive proof from four shipped builds.
          </p>
        </div>

        <Link
          href="/projects"
          className="group pressable inline-flex min-h-[40px] flex-none items-center gap-1.5 rounded-[11px] border border-[var(--line)] bg-[var(--surface)] px-[13px] py-1.5 text-[13.5px] leading-[1.2] font-[580] tracking-[-0.01em] whitespace-nowrap text-[var(--ink)] no-underline shadow-[0_1px_2px_rgba(0,0,0,0.025)] sm:min-h-[36px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--border-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface-soft)]"
        >
          <span>All 12 projects</span>
          <ArrowRightIcon />
        </Link>
      </header>

      {/* 4 Pastel Folder Tabs */}
      <div className="mb-3.5">
        <div
          role="tablist"
          aria-label="Featured projects"
          onKeyDown={handleTabKeyDown}
          className="grid grid-cols-2 gap-1 rounded-[16px] border border-[var(--line)] bg-[var(--surface)] p-1 shadow-[0_2px_5px_rgba(0,0,0,0.02),0_4px_14px_-9px_rgba(0,0,0,0.1)] sm:gap-[5px] sm:p-[5px] md:grid-cols-4"
        >
          {SPOTLIGHT_ITEMS.map((item, idx) => {
            const isActive = item.id === activeId;
            const tone = TONE_CLASSES[item.theme];
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`spotlight-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`spotlight-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(item.id)}
                className={`group pressable inline-flex min-h-[44px] min-w-0 cursor-pointer items-center justify-start gap-2 rounded-[11px] border px-2 py-1.5 text-left sm:gap-[9px] sm:px-2.5 ${
                  isActive
                    ? tone.tabActive
                    : "border-transparent bg-transparent text-[var(--muted-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface-soft)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--ink)]"
                }`}
              >
                <TabIcon id={item.id} active={isActive} />
                <span className="flex min-w-0 flex-col gap-[1px]">
                  <span className="truncate text-[13px] leading-[1.15] font-[610] tracking-[-0.012em] sm:text-[13.5px]">
                    {item.tabLabel}
                  </span>
                  <span className="hidden truncate text-[11px] leading-[1.15] font-medium opacity-75 min-[350px]:block">
                    {item.tabSubtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Zero-Shift Stacked Showcase Shell */}
      <div className="grid overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] shadow-[0_2px_8px_rgba(0,0,0,0.025),0_10px_24px_-16px_rgba(0,0,0,0.12)]">
        {SPOTLIGHT_ITEMS.map((item) => {
          const isActive = item.id === activeId;
          const tone = TONE_CLASSES[item.theme];
          const projectSlug = FEATURED_BY_ID.get(item.id)?.slug ?? item.id;

          return (
            <div
              key={item.id}
              role="tabpanel"
              id={`spotlight-panel-${item.id}`}
              aria-labelledby={`spotlight-tab-${item.id}`}
              aria-hidden={!isActive}
              inert={!isActive}
              className={`col-start-1 row-start-1 grid min-w-0 grid-cols-1 lg:grid-cols-[1fr_1.08fr] ${
                isActive
                  ? "visible translate-y-0 scale-100 opacity-100 [transition:opacity_180ms_var(--ease-out),transform_180ms_var(--ease-out),visibility_0s_linear_0s]"
                  : "pointer-events-none invisible translate-y-[4px] scale-[0.99] opacity-0 motion-reduce:translate-y-0 motion-reduce:scale-100 [transition:opacity_140ms_var(--ease-out),transform_140ms_var(--ease-out),visibility_0s_linear_140ms]"
              }`}
            >
              {/* Left project summary, metrics & links */}
              <div className="flex min-w-0 flex-col gap-2.5 px-[15px] pt-4 pb-[15px] sm:gap-[13px] sm:p-6 sm:pb-[22px]">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-[9px] py-[3px] text-[11.5px] leading-[1.25] font-semibold tracking-[-0.005em] whitespace-nowrap ${tone.catPill}`}
                  >
                    {item.categoryLabel}
                  </span>
                  <div className="flex flex-wrap gap-[5px]">
                    {item.tech.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-[6px] border border-[var(--line-soft)] bg-[var(--surface-soft)] px-2 py-[2px] text-[11.5px] leading-[1.3] font-[560] whitespace-nowrap text-[var(--muted-ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="font-display text-[clamp(22px,2.5cqi,28px)] leading-[1.12] font-[620] tracking-[-0.028em] text-[var(--ink)]">
                  {item.title}
                </h3>

                <p className="text-[14px] leading-[1.48] font-[460] tracking-[-0.008em] text-[var(--muted-ink)] [text-wrap:pretty] sm:text-[14.8px]">
                  {item.summary}
                </p>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {item.metrics.map(([val, lbl], mIdx) => (
                    <div
                      key={val}
                      className={`flex min-w-0 flex-col gap-0.5 rounded-[12px] border px-[11px] py-2.5 ${tone.metricTile} ${
                        mIdx === item.metrics.length - 1
                          ? "col-span-2 sm:col-span-1"
                          : ""
                      }`}
                    >
                      <strong
                        className={`font-display truncate text-[15.5px] leading-[1.2] font-[650] tracking-[-0.02em] tabular-nums ${tone.metricVal}`}
                      >
                        {val}
                      </strong>
                      <span
                        className={`text-[11.5px] leading-[1.3] font-[520] ${tone.metricLbl}`}
                      >
                        {lbl}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-[12.2px] leading-[1.42] font-[470] text-[var(--soft-ink)] [text-wrap:pretty]">
                  {item.workbenchNote}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                  {item.externalLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group pressable inline-flex min-h-[40px] items-center gap-1 rounded-[9px] border px-[11px] py-1.5 text-[13px] leading-[1.2] font-semibold tracking-[-0.01em] whitespace-nowrap no-underline sm:min-h-[36px] ${
                        link.primary
                          ? tone.primaryBtn
                          : "border-[var(--line)] bg-transparent text-[var(--muted-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--border-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface-soft)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--ink)]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ExtArrowIcon />
                    </a>
                  ))}

                  <Link
                    href={`/projects/${projectSlug}`}
                    className="group pressable inline-flex min-h-[40px] items-center gap-1 rounded-[9px] border border-transparent px-2.5 py-1.5 text-[13px] leading-[1.2] font-semibold tracking-[-0.01em] whitespace-nowrap text-[var(--muted-ink)] no-underline sm:min-h-[36px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--line)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface-soft)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--ink)]"
                  >
                    <span>Case study</span>
                    <ArrowRightIcon className="h-[13px] w-[13px]" />
                  </Link>
                </div>
              </div>

              {/* Right interactive mini-lab pane (lab renders its own padding, pastel stage & 1-line caption) */}
              <div
                className={`flex min-w-0 border-t lg:border-t-0 lg:border-l ${tone.labPaneBorder}`}
              >
                {renderSpotlightLab(item.id)}
              </div>
            </div>
          );
        })}
      </div>

      {/* More Shipped Builds Strip */}
      <div
        className="mt-4 flex flex-col gap-2.5 rounded-[16px] border border-[var(--line)] bg-[var(--surface)] p-3 sm:px-[15px] sm:py-[13px]"
        aria-label="More shipped builds"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span className="text-[12px] leading-[1.2] font-[610] tracking-[0.02em] text-[var(--muted-ink)] uppercase">
            More shipped builds
          </span>
          <Link
            href="/projects"
            className="group pressable inline-flex min-h-[36px] items-center gap-[5px] rounded-[8px] px-2 py-1 text-[12.8px] leading-[1.2] font-[580] text-[var(--muted-ink)] no-underline [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface-soft)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--ink)]"
          >
            <span>All 12 projects</span>
            <ArrowRightIcon />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
          {MORE_BUILDS.map((item) => {
            const tone = TONE_CLASSES[item.theme];
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group pressable flex min-h-[46px] min-w-0 items-center gap-[9px] rounded-[12px] border border-[var(--line-soft)] bg-[var(--surface-soft)] px-[11px] py-2 text-[var(--ink)] no-underline ${tone.moreHover}`}
              >
                <span
                  aria-hidden="true"
                  className={`h-[9px] w-[9px] flex-none rounded-full border-[1.5px] ${tone.moreDot}`}
                />
                <span className="flex min-w-0 flex-1 flex-col">
                  <strong className="text-[13.5px] leading-[1.2] font-[620] text-[var(--ink)]">
                    {item.name}
                  </strong>
                  <span className="truncate text-[12px] leading-[1.3] font-[470] text-[var(--muted-ink)]">
                    {item.desc}
                  </span>
                </span>
                <ArrowRightIcon className="h-[13px] w-[13px] text-[var(--soft-ink)]" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
