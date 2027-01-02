import Link from "next/link";
import type { Project, ProjectCategory } from "@/types";
import {
  CursorGuardLab,
  DynamoRaceLab,
  ProjectSchematic,
  SpeechPhonemeLab,
  VectorSearchLab,
} from "@/components/labs";

type PastelTone = "blue" | "mint" | "apricot" | "lav";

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

const FEATURED_TAB_LABELS: Record<string, string> = {
  vectorex: "VectoRex",
  talkflow: "TalkFlow",
  sevalink: "SevaLink",
  fastcrud: "FastCRUD #309",
};

const LAB_HINTS: Record<string, { kicker: string; hint: string }> = {
  vectorex: {
    kicker: "Live HNSW search lab",
    hint: "Sweep ef_search to inspect the recall vs query latency trade-off against exact brute force.",
  },
  talkflow: {
    kicker: "Live phoneme alignment lab",
    hint: "Compare word-level transcript normalization against raw-waveform wav2vec2 phoneme-CTC scoring.",
  },
  sevalink: {
    kicker: "Live DynamoDB claim-lock lab",
    hint: "Simulate concurrent volunteer taps on a versioned shelter pickup guarded by conditional writes.",
  },
  fastcrud: {
    kicker: "Live cursor guard lab",
    hint: "Test edge-case cursors against SQLAlchemy INT16/INT32/INT64, datetime, and UUID metadata checks.",
  },
};

const TONE_CLASSES: Record<
  PastelTone,
  {
    headerBg: string;
    border: string;
    tag: string;
    pill: string;
    pillStrong: string;
    secondaryCta: string;
    bulletDot: string;
    specShell: string;
    specDot: string;
    specInk: string;
    specText: string;
    tabActive: string;
    tabSubActive: string;
    nextHover: string;
    nextArrow: string;
    labDot: string;
  }
> = {
  blue: {
    headerBg: "bg-[var(--blue-bg)] border-[var(--blue-border)]",
    border: "border-[var(--blue-border)]",
    tag: "bg-[var(--surface)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    pill: "bg-[var(--surface)] border-[var(--blue-border)] text-[var(--blue-text)]",
    pillStrong: "bg-[var(--surface)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    secondaryCta:
      "bg-[var(--surface)] border-[var(--blue-border)] text-[var(--blue-ink)] hover:bg-[var(--blue-deep)]",
    bulletDot: "bg-[var(--blue-deep)] border-[var(--blue-ink)]",
    specShell: "bg-[var(--blue-bg)] border-[var(--blue-border)]",
    specDot: "bg-[var(--blue-deep)] border-[var(--blue-ink)]",
    specInk: "text-[var(--blue-ink)]",
    specText: "text-[var(--blue-text)]",
    tabActive: "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    tabSubActive: "text-[var(--blue-text)]",
    nextHover: "hover:bg-[var(--blue-bg)] hover:border-[var(--blue-border)]",
    nextArrow: "text-[var(--blue-ink)]",
    labDot: "bg-[#427ee0]",
  },
  mint: {
    headerBg: "bg-[var(--mint-bg)] border-[var(--mint-border)]",
    border: "border-[var(--mint-border)]",
    tag: "bg-[var(--surface)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    pill: "bg-[var(--surface)] border-[var(--mint-border)] text-[var(--mint-text)]",
    pillStrong: "bg-[var(--surface)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    secondaryCta:
      "bg-[var(--surface)] border-[var(--mint-border)] text-[var(--mint-ink)] hover:bg-[var(--mint-deep)]",
    bulletDot: "bg-[var(--mint-deep)] border-[var(--mint-ink)]",
    specShell: "bg-[var(--mint-bg)] border-[var(--mint-border)]",
    specDot: "bg-[var(--mint-deep)] border-[var(--mint-ink)]",
    specInk: "text-[var(--mint-ink)]",
    specText: "text-[var(--mint-text)]",
    tabActive: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    tabSubActive: "text-[var(--mint-text)]",
    nextHover: "hover:bg-[var(--mint-bg)] hover:border-[var(--mint-border)]",
    nextArrow: "text-[var(--mint-ink)]",
    labDot: "bg-[#298572]",
  },
  apricot: {
    headerBg: "bg-[var(--apricot-bg)] border-[var(--apricot-border)]",
    border: "border-[var(--apricot-border)]",
    tag: "bg-[var(--surface)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    pill: "bg-[var(--surface)] border-[var(--apricot-border)] text-[var(--apricot-text)]",
    pillStrong: "bg-[var(--surface)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    secondaryCta:
      "bg-[var(--surface)] border-[var(--apricot-border)] text-[var(--apricot-ink)] hover:bg-[var(--apricot-deep)]",
    bulletDot: "bg-[var(--apricot-deep)] border-[var(--apricot-ink)]",
    specShell: "bg-[var(--apricot-bg)] border-[var(--apricot-border)]",
    specDot: "bg-[var(--apricot-deep)] border-[var(--apricot-ink)]",
    specInk: "text-[var(--apricot-ink)]",
    specText: "text-[var(--apricot-text)]",
    tabActive: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    tabSubActive: "text-[var(--apricot-text)]",
    nextHover: "hover:bg-[var(--apricot-bg)] hover:border-[var(--apricot-border)]",
    nextArrow: "text-[var(--apricot-ink)]",
    labDot: "bg-[#c46838]",
  },
  lav: {
    headerBg: "bg-[var(--lav-bg)] border-[var(--lav-border)]",
    border: "border-[var(--lav-border)]",
    tag: "bg-[var(--surface)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    pill: "bg-[var(--surface)] border-[var(--lav-border)] text-[var(--lav-text)]",
    pillStrong: "bg-[var(--surface)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    secondaryCta:
      "bg-[var(--surface)] border-[var(--lav-border)] text-[var(--lav-ink)] hover:bg-[var(--lav-deep)]",
    bulletDot: "bg-[var(--lav-deep)] border-[var(--lav-ink)]",
    specShell: "bg-[var(--lav-bg)] border-[var(--lav-border)]",
    specDot: "bg-[var(--lav-deep)] border-[var(--lav-ink)]",
    specInk: "text-[var(--lav-ink)]",
    specText: "text-[var(--lav-text)]",
    tabActive: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    tabSubActive: "text-[var(--lav-text)]",
    nextHover: "hover:bg-[var(--lav-bg)] hover:border-[var(--lav-border)]",
    nextArrow: "text-[var(--lav-ink)]",
    labDot: "bg-[#7554b4]",
  },
};

const FALLBACK_SPECS: Record<string, { heading: string; lines: string[]; footer: string }> = {
  vectorex: {
    heading: ".dat binary layout",
    lines: [],
    footer: "Automated CTest coverage · distance metrics, storage edge cases & HNSW accuracy",
  },
  talkflow: {
    heading: "acoustic & websocket pipeline",
    lines: [
      "stream:   16 kHz PCM16 over HMAC-authenticated FastAPI WebSockets",
      "asr:      WavLM CTC · base-plus 1.12 s (2,892 MB) vs large 3.21 s (3,607 MB)",
      "phoneme:  wav2vec2 XLS-R TIMIT + CMUDict/g2p_en + Needleman-Wunsch",
      'smoke:    caught "try zat phrase" -> ð -> z (score 89.57, gates 80/88/93)',
      "tests:    267 backend unit tests without model downloads or network",
    ],
    footer: "Better Auth · PostgreSQL via Drizzle ORM · OpenRouter LLM · Google Cloud TTS",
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
    footer: "Role-scoped, expiring /trip links · 70 landmark hints · SSM Parameter Store",
  },
  fastcrud: {
    heading: "benavlabs/fastcrud #309",
    lines: [],
    footer: "Upstream open-source contribution · issue #296 · pytest validation suite",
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
    footer: "Local-first PWA · zero server search queries · MIT license",
  },
};

function getProjectTone(project: Project): PastelTone {
  return FEATURED_TONE[project.id] ?? CATEGORY_TONE[project.category];
}

function getSpecData(project: Project): { heading: string; lines: string[]; footer: string } {
  const meta = FALLBACK_SPECS[project.id];
  if (project.spec) {
    return {
      heading: project.spec.heading,
      lines: project.spec.lines,
      footer: meta?.footer ?? `${project.category} · ${project.status} · ${project.year}`,
    };
  }
  if (meta) {
    return meta;
  }
  return {
    heading: `${project.slug} spec`,
    lines: [
      `role:     ${project.role}`,
      `status:   ${project.status}`,
      `stack:    ${project.technologies.slice(0, 6).join(" · ")}`,
    ],
    footer: `${project.category} · ${project.year}`,
  };
}

function splitNarrativeParagraphs(description: string): string[] {
  if (description.length < 300) {
    return [description];
  }
  const sentences = description.split(/(?<=[.!?])\s+(?=[A-Z])/);
  if (sentences.length < 3) {
    return [description];
  }
  const midpoint = Math.ceil(sentences.length / 2);
  return [
    sentences.slice(0, midpoint).join(" ").trim(),
    sentences.slice(midpoint).join(" ").trim(),
  ].filter(Boolean);
}

function splitSpecLine(line: string): { prefix: string; rest: string } | null {
  const match = line.match(/^(\S+)(\s+.*)$/);
  if (!match) return null;
  return { prefix: match[1], rest: match[2] };
}

function getCtaLinks(project: Project): { label: string; url: string; primary: boolean }[] {
  const ctas: { label: string; url: string; primary: boolean }[] = [];

  if (project.id === "fastcrud" && project.link) {
    ctas.push({ label: project.link.label, url: project.link.url, primary: true });
    ctas.push({ label: "GitHub", url: project.githubUrl, primary: false });
    return ctas;
  }

  if (project.liveUrl) {
    ctas.push({ label: "Live app", url: project.liveUrl, primary: true });
  }
  if (project.link) {
    const label =
      project.link.label === "Architecture walkthrough" ? "Architecture" : project.link.label;
    ctas.push({ label, url: project.link.url, primary: false });
  }
  ctas.push({
    label: "GitHub",
    url: project.githubUrl,
    primary: ctas.length === 0,
  });

  return ctas;
}

function CaseIcon({ id, title, tone }: { id: string; title: string; tone: PastelTone }) {
  if (id === "vectorex") {
    return (
      <svg
        className="h-[26px] w-[26px] shrink-0 transition-transform duration-[180ms] ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:-rotate-3"
        viewBox="0 0 28 28"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="23" height="23" rx="7" fill="var(--blue-deep)" stroke="#383942" strokeWidth="1.4" />
        <path d="M7.5 18.5 12 11.5 16.5 15.5 20.5 9.5" stroke="var(--blue-ink)" strokeWidth="1.8" />
        <circle cx="7.5" cy="18.5" r="2.1" fill="var(--surface)" stroke="var(--blue-ink)" strokeWidth="1.4" />
        <circle cx="12" cy="11.5" r="2.1" fill="var(--surface)" stroke="var(--blue-ink)" strokeWidth="1.4" />
        <circle cx="16.5" cy="15.5" r="2.1" fill="var(--surface)" stroke="var(--blue-ink)" strokeWidth="1.4" />
        <circle cx="20.5" cy="9.5" r="2.4" fill="#4986e9" stroke="var(--blue-ink)" strokeWidth="1.4" />
      </svg>
    );
  }
  if (id === "talkflow") {
    return (
      <svg
        className="h-[26px] w-[26px] shrink-0 transition-transform duration-[180ms] ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:-rotate-3"
        viewBox="0 0 28 28"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="23" height="23" rx="7" fill="var(--mint-deep)" stroke="#383942" strokeWidth="1.4" />
        <path d="M7.5 12v4M10.7 9.5v9M14 7.5v13M17.3 10.5v7M20.5 12.2v3.6" stroke="var(--mint-ink)" strokeWidth="2" />
        <circle cx="14" cy="7.5" r="1.4" fill="#e05a3a" />
      </svg>
    );
  }
  if (id === "sevalink") {
    return (
      <svg
        className="h-[26px] w-[26px] shrink-0 transition-transform duration-[180ms] ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:-rotate-3"
        viewBox="0 0 28 28"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="23" height="23" rx="7" fill="var(--apricot-deep)" stroke="#383942" strokeWidth="1.4" />
        <path d="M6.8 13.5 14 7.8l7.2 5.7" stroke="#383942" strokeWidth="1.7" />
        <path d="M9 12.2v7.6q0 1.2 1.2 1.2h7.6q1.2 0 1.2-1.2v-7.6" fill="var(--surface)" stroke="var(--apricot-ink)" strokeWidth="1.4" />
        <path d="M11.7 16.2 13.4 17.9 16.8 14.3" stroke="#1b7f69" strokeWidth="1.7" />
      </svg>
    );
  }
  if (id === "fastcrud") {
    return (
      <svg
        className="h-[26px] w-[26px] shrink-0 transition-transform duration-[180ms] ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:-rotate-3"
        viewBox="0 0 28 28"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="23" height="23" rx="7" fill="var(--lav-deep)" stroke="#383942" strokeWidth="1.4" />
        <circle cx="9.5" cy="9.5" r="2.2" fill="var(--surface)" stroke="var(--lav-ink)" strokeWidth="1.4" />
        <circle cx="9.5" cy="18.5" r="2.2" fill="var(--surface)" stroke="var(--lav-ink)" strokeWidth="1.4" />
        <circle cx="18.5" cy="17.5" r="2.2" fill="#b9a0ef" stroke="var(--lav-ink)" strokeWidth="1.4" />
        <path d="M9.5 11.8v4.4M11.8 10.2q5.8.6 6.7 5" stroke="var(--lav-ink)" strokeWidth="1.55" />
      </svg>
    );
  }

  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  const toneStyle = TONE_CLASSES[tone];

  return (
    <span
      aria-hidden="true"
      className={`font-display grid h-[26px] w-[26px] shrink-0 place-items-center rounded-[7px] border text-[11px] font-bold ${toneStyle.specShell} ${toneStyle.specInk}`}
    >
      {initials}
    </span>
  );
}

function InteractiveProjectLab({ id }: { id: string }) {
  switch (id) {
    case "vectorex":
      return <VectorSearchLab size="spotlight" />;
    case "talkflow":
      return <SpeechPhonemeLab size="spotlight" />;
    case "sevalink":
      return <DynamoRaceLab size="spotlight" />;
    case "fastcrud":
      return <CursorGuardLab size="spotlight" />;
    default:
      return null;
  }
}

type ProjectCaseStudyProps = {
  project: Project;
  nextProject: Project;
  featuredList: Project[];
  totalCount: number;
};

export function ProjectCaseStudy({
  project,
  nextProject,
  featuredList,
  totalCount,
}: ProjectCaseStudyProps) {
  const tone = getProjectTone(project);
  const style = TONE_CLASSES[tone];
  const nextTone = getProjectTone(nextProject);
  const nextStyle = TONE_CLASSES[nextTone];
  const ctas = getCtaLinks(project);
  const paragraphs = splitNarrativeParagraphs(project.description);
  const spec = getSpecData(project);
  const labMeta = LAB_HINTS[project.id];
  const hasSchematic = Boolean(LAB_HINTS[project.id]);

  return (
    <div className="pt-6 pb-8 sm:pt-8 sm:pb-10">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
        <Link
          href="/projects"
          className="group pressable inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[13.4px] leading-[1.2] font-medium tracking-[-0.01em] text-[var(--ink)] shadow-[0_1px_2px_rgba(0,0,0,0.025)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)] sm:min-h-[36px]"
        >
          <svg
            className="h-[14px] w-[14px] shrink-0 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-x-0.5"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12.5 8h-9M7 4.5 3.5 8 7 11.5" />
          </svg>
          <span>Back to Projects</span>
        </Link>

        <span className="font-mono-code inline-flex max-w-full items-center truncate rounded-lg border border-[var(--line)] bg-[var(--line-soft)] px-2.5 py-[5px] text-[12px] leading-[1.2] font-medium text-[var(--muted-ink)]">
          /projects/{project.slug}
        </span>
      </div>

      {project.featured ? (
        <nav
          aria-label="Featured engineering case studies"
          className="mb-4 grid grid-cols-2 gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-[0_2px_5px_rgba(0,0,0,0.02)] md:grid-cols-4"
        >
          {featuredList.map((fp) => {
            const active = fp.slug === project.slug;
            const fpTone = getProjectTone(fp);
            const fpStyle = TONE_CLASSES[fpTone];
            const label = FEATURED_TAB_LABELS[fp.id] ?? fp.title;

            return (
              <Link
                key={fp.id}
                href={`/projects/${fp.slug}`}
                aria-current={active ? "page" : undefined}
                className={`group pressable flex min-h-[46px] min-w-0 items-center gap-2 rounded-[11px] border px-2.5 py-1.5 text-left sm:gap-2.5 sm:px-3 ${
                  active
                    ? fpStyle.tabActive
                    : "border-transparent text-[var(--muted-ink)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]"
                }`}
              >
                <CaseIcon id={fp.id} title={fp.title} tone={fpTone} />
                <span className="flex min-w-0 flex-col">
                  <b className="truncate text-[13px] leading-[1.18] font-semibold tracking-[-0.012em] sm:text-[13.6px]">
                    {label}
                  </b>
                  <span
                    className={`truncate text-[11.4px] leading-[1.2] font-medium ${
                      active ? fpStyle.tabSubActive : "text-[var(--soft-ink)]"
                    }`}
                  >
                    {fp.category}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>
      ) : null}

      <article className="overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] shadow-[0_2px_6px_rgba(0,0,0,0.025),0_8px_24px_-16px_rgba(0,0,0,0.1)]">
        <header className={`flex flex-col gap-3 border-b px-4 py-5 sm:px-7 sm:py-6 ${style.headerBg}`}>
          <div className="flex flex-wrap items-center gap-[7px]">
            <span
              className={`inline-flex items-center rounded-full border px-[9px] py-[2.5px] text-[11.5px] leading-[1.25] font-semibold whitespace-nowrap ${style.tag}`}
            >
              {project.category}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-[9px] py-[3px] text-[11.8px] leading-[1.25] font-medium tabular-nums ${style.pill}`}
            >
              {project.year}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-[9px] py-[3px] text-[11.8px] leading-[1.25] font-medium ${style.pill}`}
            >
              {project.role}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-[9px] py-[3px] text-[11.8px] leading-[1.25] font-semibold ${style.pillStrong}`}
            >
              {project.status}
            </span>
          </div>

          <h1 className="font-display text-[clamp(26px,4.1cqi,40px)] leading-[1.08] font-semibold tracking-[-0.032em] text-[var(--ink)]">
            {project.title}
          </h1>

          <p className="max-w-[65ch] text-[14.6px] leading-[1.52] tracking-[-0.008em] text-[var(--muted-ink)] text-pretty sm:text-[15.8px]">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {ctas.map((cta) => (
              <a
                key={cta.url}
                href={cta.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group pressable inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border px-3.5 py-1.5 text-[13.4px] leading-[1.2] font-semibold tracking-[-0.01em] whitespace-nowrap sm:min-h-[38px] ${
                  cta.primary
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] hover:border-[var(--ink-hover)] hover:bg-[var(--ink-hover)]"
                    : style.secondaryCta
                }`}
              >
                <span>{cta.label}</span>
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
        </header>

        {project.metrics && project.metrics.length > 0 ? (
          <section
            aria-label="Measured metrics"
            className="flex flex-wrap gap-2.5 border-b border-[var(--line-soft)] bg-[var(--surface)] px-4 py-4 sm:px-7 sm:py-[18px]"
          >
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className={`flex min-w-0 flex-col gap-[3px] rounded-xl border border-[var(--line-soft)] bg-[var(--surface)] px-3 py-2.5 sm:px-[13px] sm:py-[11px] ${
                  project.metrics && project.metrics.length === 5
                    ? "flex-[1_1_140px] sm:flex-[1_1_255px]"
                    : "flex-[1_1_140px] sm:flex-[1_1_180px]"
                }`}
              >
                <span className="text-[11.6px] leading-[1.25] font-medium text-[var(--soft-ink)]">
                  {metric.label}
                </span>
                <strong className="text-[13.8px] leading-[1.3] font-semibold tracking-[-0.012em] text-[var(--ink)] tabular-nums sm:text-[14.4px]">
                  {metric.value}
                </strong>
              </div>
            ))}
          </section>
        ) : null}

        {labMeta ? (
          <section
            aria-label={labMeta.kicker}
            className="border-b border-[var(--line-soft)] bg-[var(--surface-soft)] px-4 py-5 sm:px-7 sm:py-6"
          >
            <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-[11.5px] font-bold tracking-[0.05em] text-[var(--ink)] uppercase">
                <span
                  aria-hidden="true"
                  className={`inline-block h-[7px] w-[7px] rounded-full ${style.labDot}`}
                />
                <span>{labMeta.kicker}</span>
              </div>
              <p className="text-[12.8px] leading-[1.4] text-[var(--muted-ink)]">{labMeta.hint}</p>
            </div>
            <div className={`overflow-hidden rounded-[14px] border ${style.border}`}>
              <InteractiveProjectLab id={project.id} />
            </div>
          </section>
        ) : null}

        <div className="grid items-start gap-7 px-4 py-5 sm:px-7 sm:py-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="flex min-w-0 flex-col gap-6">
            <section className="flex flex-col gap-2.5">
              <h2 className="font-display text-[21px] leading-[1.2] font-semibold tracking-[-0.022em] text-[var(--ink)]">
                How it works
              </h2>
              <div className="flex flex-col gap-3 text-[14.4px] leading-[1.64] tracking-[-0.006em] text-[var(--muted-ink)] text-pretty sm:text-[14.8px]">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            {project.highlights && project.highlights.length > 0 ? (
              <section className="flex flex-col gap-2.5">
                <h3 className="font-display text-[15.5px] leading-[1.25] font-semibold tracking-[-0.016em] text-[var(--ink)]">
                  Engineering highlights
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {project.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="relative pl-[18px] text-[13.8px] leading-[1.56] text-[var(--muted-ink)] text-pretty sm:text-[14.2px]"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-[8px] left-0 h-[7px] w-[7px] rounded-full border-[1.5px] ${style.bulletDot}`}
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="flex flex-col gap-2.5">
              <h3 className="font-display text-[15.5px] leading-[1.25] font-semibold tracking-[-0.016em] text-[var(--ink)]">
                Tech stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-[6px] border border-[var(--line-soft)] bg-[var(--surface-soft)] px-2.5 py-[3px] text-[12px] leading-[1.3] font-medium whitespace-nowrap text-[var(--muted-ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {project.disclosure ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] px-3.5 py-3 text-[var(--apricot-text)]">
                <svg
                  className="mt-0.5 h-[15px] w-[15px] shrink-0 text-[var(--apricot-text)]"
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
                <div>
                  <strong className="mb-0.5 block text-[12.6px] leading-[1.25] font-semibold text-[var(--apricot-ink)]">
                    Measurement &amp; scope note
                  </strong>
                  <p className="text-[12.8px] leading-[1.48] text-[var(--apricot-text)] text-pretty">
                    {project.disclosure}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

          <aside aria-label="Technical specification" className="min-w-0 lg:sticky lg:top-6">
            <div
              className={`overflow-hidden rounded-2xl border shadow-[0_1px_4px_rgba(0,0,0,0.025)] ${style.specShell}`}
            >
              <div className={`flex items-center gap-2 border-b bg-[var(--surface)] px-3.5 py-2.5 ${style.border}`}>
                <span className="inline-flex shrink-0 gap-1" aria-hidden="true">
                  <i className={`block h-[7px] w-[7px] rounded-full border opacity-65 ${style.specDot}`} />
                  <i className={`block h-[7px] w-[7px] rounded-full border opacity-65 ${style.specDot}`} />
                </span>
                <span
                  className={`font-mono-code truncate text-[11.8px] leading-[1.2] font-semibold tracking-[-0.01em] ${style.specInk}`}
                >
                  {spec.heading}
                </span>
              </div>

              {hasSchematic ? (
                <div className="p-3 pb-2.5">
                  <ProjectSchematic id={project.id} />
                </div>
              ) : null}

              <div
                className={`flex flex-col gap-1.5 bg-[var(--surface)] px-3.5 py-3 ${
                  hasSchematic ? `border-t ${style.border}` : ""
                }`}
              >
                {spec.lines.map((line, i) => {
                  const parsed = splitSpecLine(line);
                  return (
                    <div
                      key={i}
                      className="font-mono-code text-[11.8px] leading-[1.52] break-words whitespace-pre-wrap text-[var(--ink)]"
                    >
                      {parsed ? (
                        <>
                          <span className={`font-bold ${style.specInk}`}>{parsed.prefix}</span>
                          <span>{parsed.rest}</span>
                        </>
                      ) : (
                        line
                      )}
                    </div>
                  );
                })}
              </div>

              <p
                className={`border-t bg-[var(--surface)] px-3.5 py-2.5 text-[11.8px] leading-[1.4] font-medium ${style.border} ${style.specText}`}
              >
                {spec.footer}
              </p>
            </div>
          </aside>
        </div>
      </article>

      <nav
        aria-label="Project navigation"
        className="mt-4 grid items-stretch gap-3 sm:grid-cols-[auto_minmax(0,1fr)]"
      >
        <Link
          href="/projects"
          className="group pressable inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[15px] border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-[13.5px] leading-[1.2] font-medium whitespace-nowrap text-[var(--muted-ink)] shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]"
        >
          <svg
            className="h-[14px] w-[14px] shrink-0 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-x-0.5"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12.5 8h-9M7 4.5 3.5 8 7 11.5" />
          </svg>
          <span>All {totalCount} projects</span>
        </Link>

        <Link
          href={`/projects/${nextProject.slug}`}
          className={`group pressable flex min-w-0 flex-col items-stretch gap-1.5 rounded-[15px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-left shadow-[0_1px_3px_rgba(0,0,0,0.02)] ${nextStyle.nextHover}`}
        >
          <span className="text-[11.2px] leading-[1.2] font-semibold tracking-[0.03em] text-[var(--soft-ink)] uppercase">
            Next project
          </span>
          <span className="flex min-w-0 items-center gap-3">
            <CaseIcon id={nextProject.id} title={nextProject.title} tone={nextTone} />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <strong className="font-display text-[15.5px] leading-[1.2] font-semibold tracking-[-0.018em] text-[var(--ink)] sm:text-[16px]">
                {nextProject.title}
              </strong>
              <span className="truncate text-[13px] leading-[1.35] text-[var(--muted-ink)]">
                {nextProject.summary}
              </span>
            </span>
            <svg
              className={`ml-auto h-[14px] w-[14px] shrink-0 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-[2.5px] ${nextStyle.nextArrow}`}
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
          </span>
        </Link>
      </nav>
    </div>
  );
}
