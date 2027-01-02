"use client";

import { useState, type ReactNode } from "react";

type Tone = "blue" | "mint" | "apricot" | "lav";

interface MilestoneItem {
  id: string;
  tone: Tone;
  tag: string;
  headline: string;
  detail: ReactNode;
  href?: string;
  linkAria?: string;
  linkHint?: string;
  icon: ReactNode;
}

interface ProofItem {
  id: string;
  tool: string;
  tone: Tone;
  category: string;
  copy: ReactNode;
  tags: readonly string[];
}

const TONE_CLASSES: Record<
  Tone,
  {
    badge: string;
    tagText: string;
    extBadge: string;
    dot: string;
    chipActive: string;
    noteBg: string;
    noteText: string;
    pillBorder: string;
    ink: string;
    focusOutline: string;
  }
> = {
  blue: {
    badge: "bg-[var(--blue-bg)] border-[var(--blue-border)]",
    tagText: "text-[var(--blue-ink)]",
    extBadge:
      "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[var(--blue-deep)]",
    dot: "bg-[#4986e9]",
    chipActive:
      "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
    noteBg: "bg-[var(--blue-bg)]",
    noteText: "text-[var(--blue-text)]",
    pillBorder: "border-[var(--blue-border)]",
    ink: "text-[var(--blue-ink)]",
    focusOutline: "focus-visible:outline-[var(--blue-ink)]",
  },
  mint: {
    badge: "bg-[var(--mint-bg)] border-[var(--mint-border)]",
    tagText: "text-[var(--mint-ink)]",
    extBadge:
      "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[var(--mint-deep)]",
    dot: "bg-[#2d8b76]",
    chipActive:
      "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
    noteBg: "bg-[var(--mint-bg)]",
    noteText: "text-[var(--mint-text)]",
    pillBorder: "border-[var(--mint-border)]",
    ink: "text-[var(--mint-ink)]",
    focusOutline: "focus-visible:outline-[var(--mint-ink)]",
  },
  apricot: {
    badge: "bg-[var(--apricot-bg)] border-[var(--apricot-border)]",
    tagText: "text-[var(--apricot-ink)]",
    extBadge:
      "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[var(--apricot-deep)]",
    dot: "bg-[#cc7a48]",
    chipActive:
      "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
    noteBg: "bg-[var(--apricot-bg)]",
    noteText: "text-[var(--apricot-text)]",
    pillBorder: "border-[var(--apricot-border)]",
    ink: "text-[var(--apricot-ink)]",
    focusOutline: "focus-visible:outline-[var(--apricot-ink)]",
  },
  lav: {
    badge: "bg-[var(--lav-bg)] border-[var(--lav-border)]",
    tagText: "text-[var(--lav-ink)]",
    extBadge:
      "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[var(--lav-deep)]",
    dot: "bg-[#7c5bc0]",
    chipActive:
      "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
    noteBg: "bg-[var(--lav-bg)]",
    noteText: "text-[var(--lav-text)]",
    pillBorder: "border-[var(--lav-border)]",
    ink: "text-[var(--lav-ink)]",
    focusOutline: "focus-visible:outline-[var(--lav-ink)]",
  },
};

function ExtArrowIcon() {
  return (
    <svg
      className="ext-arrow h-3 w-3 flex-none"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.75 11.25 11.25 4.75M5.75 4.75h5.5v5.5" />
    </svg>
  );
}

function CapIcon() {
  return (
    <svg
      className="block h-[21px] w-[21px] flex-none sm:h-6 sm:w-6"
      viewBox="0 0 36 36"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path
        d="M9.5 17.5v6.8c0 2.6 3.8 4.6 8.5 4.6s8.5-2 8.5-4.6v-6.8"
        fill="#4986e9"
        stroke="#3468bf"
        strokeWidth="1.4"
      />
      <path
        d="M12.2 21.8c1.7 1 3.7 1.5 5.8 1.5s4.1-.5 5.8-1.5"
        stroke="#8abaff"
        strokeWidth="1.2"
      />
      <path
        d="M3.2 14.5 18 7.6l14.8 6.9L18 21.4Z"
        fill="#85bbff"
        stroke="#3468bf"
        strokeWidth="1.4"
      />
      <path d="M7.6 14 18 9.2" stroke="#d9edff" strokeWidth="1.3" />
      <path d="M19.2 14.8l9.8 3.2v6.2" stroke="#3468bf" strokeWidth="1.45" />
      <circle
        cx="18"
        cy="14.5"
        r="1.45"
        fill="var(--blue-bg)"
        stroke="#3468bf"
        strokeWidth="1.2"
      />
      <path
        d="M27.3 24.4h3.4l.7 4.2h-4.8Z"
        fill="var(--blue-deep)"
        stroke="#3468bf"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg
      className="block h-[21px] w-[21px] flex-none sm:h-6 sm:w-6"
      viewBox="0 0 36 36"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="6.2"
        width="29"
        height="23.6"
        rx="4.6"
        fill="#9cdbc9"
        stroke="#2d7d6a"
        strokeWidth="1.4"
      />
      <path
        d="M4.2 11.4h27.6v14.2c0 2-1.3 3.4-3.4 3.4H7.6c-2.1 0-3.4-1.4-3.4-3.4Z"
        fill="#e5faf3"
        stroke="#2d7d6a"
        strokeWidth="1.35"
      />
      <circle cx="8" cy="8.9" r="1" fill="#2d7d6a" />
      <circle cx="11.4" cy="8.9" r="1" fill="#529e8a" />
      <path d="M15.4 8.9h11.6" stroke="#effcf8" strokeWidth="1.25" />
      <path d="M13.3 16.4 9.5 20l3.8 3.6" stroke="#1b6152" strokeWidth="2" />
      <path d="M19.4 15.1 16.6 24.9" stroke="#2f8572" strokeWidth="1.9" />
      <path d="M22.7 16.4 26.5 20l-3.8 3.6" stroke="#1b6152" strokeWidth="2" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg
      className="block h-[21px] w-[21px] flex-none sm:h-6 sm:w-6"
      viewBox="0 0 36 36"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path
        d="M10.2 9.4H6.4a2.4 2.4 0 0 0-2.3 2.7c.4 3.6 2.4 6 6.4 6.5"
        stroke="#8f5532"
        strokeWidth="2"
      />
      <path
        d="M25.8 9.4h3.8a2.4 2.4 0 0 1 2.3 2.7c-.4 3.6-2.4 6-6.4 6.5"
        stroke="#8f5532"
        strokeWidth="2"
      />
      <path
        d="M9.6 6.2h16.8v8.4c0 4.8-3.6 8.4-8.4 8.4s-8.4-3.6-8.4-8.4Z"
        fill="#e6a674"
        stroke="#854f2f"
        strokeWidth="1.4"
      />
      <path d="M11.6 8.6h12.8" stroke="#ffebd0" strokeWidth="1.3" />
      <path
        d="M18 11.4l.9 2.1 2.2.3-1.6 1.5.4 2.2-1.9-1.1-1.9 1.1.4-2.2-1.6-1.5 2.2-.3Z"
        fill="#fff3d9"
        stroke="#854f2f"
        strokeWidth="1"
      />
      <path
        d="M15.8 23h4.4v4.4h-4.4Z"
        fill="#bf7a50"
        stroke="#854f2f"
        strokeWidth="1.35"
      />
      <rect
        x="10.4"
        y="27.2"
        width="15.2"
        height="3.8"
        rx="1.7"
        fill="#ffe0ab"
        stroke="#854f2f"
        strokeWidth="1.35"
      />
    </svg>
  );
}

function MergeIcon() {
  return (
    <svg
      className="block h-[21px] w-[21px] flex-none sm:h-6 sm:w-6"
      viewBox="0 0 36 36"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M11 11.5v13" stroke="#d0bdf7" strokeWidth="5.2" />
      <path d="M11 11.5v13" stroke="#6c49ac" strokeWidth="2.4" />
      <path
        d="M25 22.5c0-6.2-3.4-9.3-11.2-10.3"
        stroke="#d0bdf7"
        strokeWidth="5"
      />
      <path
        d="M25 22.5c0-6.2-3.4-9.3-11.2-10.3"
        stroke="#8563c4"
        strokeWidth="2.3"
      />
      <circle
        cx="11"
        cy="9.2"
        r="4.3"
        fill="#b79df0"
        stroke="#6c49ac"
        strokeWidth="1.5"
      />
      <circle cx="11" cy="9.2" r="1.6" fill="var(--surface)" />
      <circle
        cx="11"
        cy="26.8"
        r="4.3"
        fill="#dfd2fa"
        stroke="#6c49ac"
        strokeWidth="1.5"
      />
      <circle cx="11" cy="26.8" r="1.5" fill="#6c49ac" />
      <circle
        cx="25"
        cy="24.2"
        r="4.3"
        fill="#b79df0"
        stroke="#6c49ac"
        strokeWidth="1.5"
      />
      <circle cx="25" cy="24.2" r="1.6" fill="var(--surface)" />
    </svg>
  );
}

const MILESTONES: readonly MilestoneItem[] = [
  {
    id: "edu",
    tone: "blue",
    tag: "Education",
    headline: "B.E. Information Technology · 8.6 CGPA",
    detail:
      "Thakur College of Engineering and Technology, Mumbai (2023 – 2027). Coursework: DSA, OOP, DBMS, OS, Computer Networks.",
    icon: <CapIcon />,
  },
  {
    id: "lc",
    tone: "mint",
    tag: "LeetCode",
    headline: "1,600+ solved · 1,746 rating",
    detail:
      "Consistent DSA practice across graphs, dynamic programming, and systems problems.",
    href: "https://leetcode.com/u/sriyanshdon2005/",
    linkAria: "Open Shreyansh Singh LeetCode profile (opens in a new tab)",
    linkHint: "Profile",
    icon: <CodeIcon />,
  },
  {
    id: "rec",
    tone: "apricot",
    tag: "InnovGenius 2026",
    headline: "3rd of 259 teams",
    detail:
      "InnovGenius 2026 national ideathon (ACM-TCET & TCS). Also Editorialist at Shastra Coding Club, TCET.",
    icon: <TrophyIcon />,
  },
  {
    id: "oss",
    tone: "lav",
    tag: "Open source",
    headline: "FastCRUD PR #309 merged",
    detail: (
      <>
        Type-aware cursor pagination validation in benavlabs/fastcrud (
        <span className="whitespace-nowrap">+687 / -8</span> lines across 8
        files, 1.6k stars).
      </>
    ),
    href: "https://github.com/benavlabs/fastcrud/pull/309",
    linkAria: "View FastCRUD PR #309 on GitHub (opens in a new tab)",
    linkHint: "PR #309",
    icon: <MergeIcon />,
  },
];

const PROOF_ITEMS: readonly ProofItem[] = [
  {
    id: "cpp",
    tool: "C++",
    tone: "blue",
    category: "Language",
    copy: (
      <>
        <strong className="font-[680] text-[var(--blue-ink)]">VectoRex</strong> (HNSW
        vector search engine &amp; versioned{" "}
        <code className="font-mono-code rounded-[5px] bg-[var(--surface)] px-[5px] py-[1px] text-[13px] font-[560] text-[var(--blue-ink)]">
          .dat
        </code>{" "}
        binary storage) and{" "}
        <strong className="font-[680] text-[var(--blue-ink)]">
          Shastra Coding Club
        </strong>{" "}
        contest editorials.
      </>
    ),
    tags: ["VectoRex", "Shastra Coding Club"],
  },
  {
    id: "python",
    tool: "Python",
    tone: "blue",
    category: "Language",
    copy: (
      <>
        <strong className="font-[680] text-[var(--blue-ink)]">TalkFlow</strong> (WavLM
        + wav2vec2 phoneme-CTC pipeline),{" "}
        <strong className="font-[680] text-[var(--blue-ink)]">SevaLink</strong>{" "}
        (min-cost max-flow Lambda allocator),{" "}
        <strong className="font-[680] text-[var(--blue-ink)]">FastCRUD PR #309</strong>,
        and <strong className="font-[680] text-[var(--blue-ink)]">ValuCalc</strong> at
        Karma Niyati.
      </>
    ),
    tags: ["TalkFlow", "SevaLink", "FastCRUD PR #309", "ValuCalc"],
  },
  {
    id: "fastapi",
    tool: "FastAPI",
    tone: "mint",
    category: "Frameworks & APIs",
    copy: (
      <>
        <strong className="font-[680] text-[var(--mint-ink)]">TalkFlow</strong> (16
        kHz PCM16 WebSockets),{" "}
        <strong className="font-[680] text-[var(--mint-ink)]">Karma Niyati</strong>{" "}
        (ValuCalc RAG API),{" "}
        <strong className="font-[680] text-[var(--mint-ink)]">TCET IOMS</strong>{" "}
        (production tracker), and{" "}
        <strong className="font-[680] text-[var(--mint-ink)]">FastCRUD PR #309</strong>.
      </>
    ),
    tags: ["TalkFlow", "Karma Niyati", "TCET IOMS", "FastCRUD PR #309"],
  },
  {
    id: "mysql",
    tool: "MySQL",
    tone: "apricot",
    category: "Databases & Retrieval",
    copy: (
      <>
        <strong className="font-[680] text-[var(--apricot-ink)]">Enpointe Global</strong>{" "}
        (partitioned cinema-ticketing tables by date: 15–20 s → ~2 s) and{" "}
        <strong className="font-[680] text-[var(--apricot-ink)]">TCET IOMS</strong>{" "}
        production database.
      </>
    ),
    tags: ["Enpointe Global", "TCET IOMS"],
  },
  {
    id: "dynamodb",
    tool: "DynamoDB",
    tone: "apricot",
    category: "Databases & Retrieval",
    copy: (
      <>
        <strong className="font-[680] text-[var(--apricot-ink)]">SevaLink</strong>{" "}
        (conditional writes on versioned shelter records + DynamoDB Streams
        triggering Telegram volunteer alerts).
      </>
    ),
    tags: ["SevaLink"],
  },
  {
    id: "aws",
    tool: "AWS (Lambda)",
    tone: "lav",
    category: "Developer Tools",
    copy: (
      <>
        <strong className="font-[680] text-[var(--lav-ink)]">SevaLink</strong>{" "}
        (serverless dispatcher in{" "}
        <code className="font-mono-code rounded-[5px] bg-[var(--surface)] px-[5px] py-[1px] text-[13px] font-[560] text-[var(--lav-ink)]">
          ap-south-1
        </code>{" "}
        Mumbai with API Gateway, Lambda, DynamoDB Streams, and Amplify).
      </>
    ),
    tags: ["SevaLink", "ap-south-1"],
  },
  {
    id: "react",
    tool: "React / Next.js",
    tone: "mint",
    category: "Frameworks & APIs",
    copy: (
      <>
        <strong className="font-[680] text-[var(--mint-ink)]">Enpointe Global</strong>{" "}
        (100+ Excel/PDF report fixes),{" "}
        <strong className="font-[680] text-[var(--mint-ink)]">TalkFlow</strong> (Next.js
        15 / React 19 UI),{" "}
        <strong className="font-[680] text-[var(--mint-ink)]">Obsin</strong>{" "}
        (local-first PWA), and{" "}
        <strong className="font-[680] text-[var(--mint-ink)]">ValuCalc</strong>.
      </>
    ),
    tags: ["Enpointe Global", "TalkFlow", "Obsin", "ValuCalc"],
  },
  {
    id: "docker",
    tool: "Docker",
    tone: "lav",
    category: "Developer Tools",
    copy: (
      <>
        <strong className="font-[680] text-[var(--lav-ink)]">Enpointe Global</strong>{" "}
        backend services,{" "}
        <strong className="font-[680] text-[var(--lav-ink)]">TalkFlow</strong>{" "}
        full-stack container setup, and{" "}
        <strong className="font-[680] text-[var(--lav-ink)]">TCET IOMS</strong>{" "}
        Docker Compose + Traefik deployment.
      </>
    ),
    tags: ["Enpointe Global", "TalkFlow", "TCET IOMS"],
  },
  {
    id: "rag",
    tool: "ChromaDB / RAG",
    tone: "apricot",
    category: "Databases & Retrieval",
    copy: (
      <>
        <strong className="font-[680] text-[var(--apricot-ink)]">ValuCalc</strong> at Karma
        Niyati (PyMuPDF + Tesseract OCR + Sentence Transformers + Gemini 2.0
        Flash) and{" "}
        <strong className="font-[680] text-[var(--apricot-ink)]">RAG Chat App</strong>.
      </>
    ),
    tags: ["ValuCalc", "RAG Chat App"],
  },
  {
    id: "cmake",
    tool: "CMake / CTest",
    tone: "lav",
    category: "Developer Tools",
    copy: (
      <>
        <strong className="font-[680] text-[var(--lav-ink)]">VectoRex</strong>{" "}
        (automated CTest suite for distance metrics, storage corruption checks,
        and HNSW search accuracy).
      </>
    ),
    tags: ["VectoRex"],
  },
];

export function ProofLedger() {
  const [selectedTool, setSelectedTool] = useState<string>("cpp");

  return (
    <section aria-labelledby="beyond-work-heading" className="w-full">
      <header className="mb-4 sm:mb-[clamp(18px,2.4cqi,24px)]">
        <h2
          id="beyond-work-heading"
          className="font-display text-[clamp(22px,3cqi,32px)] leading-[1.16] font-semibold tracking-[-0.03em] text-[var(--ink)]"
        >
          Beyond work
        </h2>
        <p className="mt-1.5 text-[14px] leading-[1.45] font-[460] tracking-[-0.01em] text-[var(--muted-ink)] [text-wrap:balance] sm:text-[clamp(14px,1.5cqi,15.5px)]">
          Credentials, competition results, and the tools I ship with.
        </p>
      </header>

      <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-5">
        {/* Left Tactile White Card: Track Record */}
        <div
          className="flex min-w-0 flex-col rounded-[16px] border border-[var(--line)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.02),0_6px_18px_-12px_rgba(0,0,0,0.07)] sm:rounded-[18px]"
          aria-label="Track record"
        >
          <div className="flex items-baseline justify-between gap-2.5 border-b border-[var(--line-soft)] px-4 pt-3.5 pb-3 sm:px-5 sm:pt-4 sm:pb-3.5">
            <h3 className="font-display text-[16px] leading-[1.2] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Track record
            </h3>
            <span className="text-[12.5px] leading-[1.2] font-[480] tracking-[-0.006em] text-[var(--soft-ink)]">
              Verified milestones
            </span>
          </div>

          <div className="flex flex-1 flex-col divide-y divide-[var(--line-soft)]">
            {MILESTONES.map((m) => {
              const tone = TONE_CLASSES[m.tone];
              const content = (
                <>
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 grid h-[34px] w-[34px] flex-none place-items-center rounded-[10px] border sm:h-[38px] sm:w-[38px] sm:rounded-[11px] ${tone.badge}`}
                  >
                    {m.icon}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="mb-[3px] flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[12.5px] leading-[1.2] font-semibold tracking-[-0.005em] ${tone.tagText}`}
                      >
                        {m.tag}
                      </span>

                      {m.href && m.linkHint ? (
                        <span
                          className={`inline-flex flex-none items-center gap-[3px] rounded-[7px] border px-[7px] py-[3px] text-[12px] leading-none font-[580] whitespace-nowrap transition-colors duration-[150ms] ease-out ${tone.extBadge}`}
                        >
                          <span>{m.linkHint}</span>
                          <ExtArrowIcon />
                        </span>
                      ) : null}
                    </div>

                    <h4 className="font-display text-[15.5px] leading-[1.25] font-semibold tracking-[-0.02em] text-[var(--ink)] tabular-nums sm:text-[16px]">
                      {m.headline}
                    </h4>

                    <p className="mt-[3px] text-[13.5px] leading-[1.45] font-[450] tracking-[-0.006em] text-[var(--muted-ink)] [text-wrap:pretty]">
                      {m.detail}
                    </p>
                  </div>
                </>
              );

              if (m.href) {
                return (
                  <a
                    key={m.id}
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={m.linkAria}
                    className={`group flex cursor-pointer items-start gap-[11px] px-4 py-[13px] text-inherit no-underline transition-[background-color,transform] duration-[150ms] ease-[var(--ease-out)] [touch-action:manipulation] [-webkit-tap-highlight-color:transparent] active:scale-[0.99] motion-reduce:active:scale-100 sm:gap-[13px] sm:px-5 sm:py-[15px] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface-soft)] focus-visible:rounded-[10px] focus-visible:-outline-offset-2 ${tone.focusOutline}`}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div
                  key={m.id}
                  className="flex items-start gap-[11px] px-4 py-[13px] sm:gap-[13px] sm:px-5 sm:py-[15px]"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Tactile White Card: Where I Used It */}
        <div
          className="flex min-w-0 flex-col rounded-[16px] border border-[var(--line)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.02),0_6px_18px_-12px_rgba(0,0,0,0.07)] sm:rounded-[18px]"
          aria-label="Interactive toolkit spotlight"
        >
          <div className="flex items-baseline justify-between gap-2.5 border-b border-[var(--line-soft)] px-4 pt-3.5 pb-3 sm:px-5 sm:pt-4 sm:pb-3.5">
            <h3 className="font-display text-[16px] leading-[1.2] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Where I used it
            </h3>
            <span className="text-[12.5px] leading-[1.2] font-[480] tracking-[-0.006em] text-[var(--soft-ink)]">
              Select a tool
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-[13px] p-4 sm:gap-[15px] sm:px-5 sm:pt-4 sm:pb-[18px]">
            {/* 10 Clickable Tool Chips */}
            <div
              className="flex flex-wrap gap-[7px]"
              role="group"
              aria-label="Core tools"
            >
              {PROOF_ITEMS.map((item) => {
                const isActive = selectedTool === item.id;
                const tone = TONE_CLASSES[item.tone];
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-controls={`proof-${item.id}`}
                    onClick={() => setSelectedTool(item.id)}
                    className={`pressable inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[10px] border px-3 text-[13.5px] leading-none font-[540] tracking-[-0.008em] sm:min-h-[36px] ${
                      isActive
                        ? tone.chipActive
                        : "border-[var(--line-soft)] bg-[var(--paper)] text-[var(--ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--border-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--line-soft)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block h-[6px] w-[6px] flex-none rounded-full ${tone.dot}`}
                    />
                    <span>{item.tool}</span>
                  </button>
                );
              })}
            </div>

            {/* Zero-Shift Stacked Proof Note Stage */}
            <div className="grid" aria-live="polite">
              {PROOF_ITEMS.map((item) => {
                const isActive = selectedTool === item.id;
                const tone = TONE_CLASSES[item.tone];
                return (
                  <div
                    key={item.id}
                    id={`proof-${item.id}`}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    className={`col-start-1 row-start-1 flex flex-col justify-start gap-2.5 rounded-[14px] px-[15px] py-3.5 sm:gap-[11px] sm:px-[18px] sm:pt-4 sm:pb-[15px] ${tone.noteBg} ${tone.noteText} ${
                      isActive
                        ? "visible translate-y-0 scale-100 opacity-100 [transition:opacity_180ms_var(--ease-out),transform_180ms_var(--ease-out),visibility_0s_linear_0s]"
                        : "pointer-events-none invisible translate-y-[4px] scale-[0.985] opacity-0 motion-reduce:translate-y-0 motion-reduce:scale-100 [transition:opacity_140ms_var(--ease-out),transform_140ms_var(--ease-out),visibility_0s_linear_140ms]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-display inline-flex items-center rounded-[8px] border bg-[var(--surface)] px-2.5 py-1 text-[13px] leading-[1.15] font-[640] tracking-[-0.015em] shadow-[0_1px_2px_rgba(0,0,0,0.025)] ${tone.pillBorder} ${tone.ink}`}
                      >
                        {item.tool}
                      </span>
                      <span
                        className={`text-[12px] leading-[1.2] font-[550] opacity-82 ${tone.ink}`}
                      >
                        {item.category}
                      </span>
                    </div>

                    <p className="text-[14.5px] leading-[1.48] font-[470] tracking-[-0.01em] [text-wrap:pretty] sm:text-[15px]">
                      {item.copy}
                    </p>

                    <div
                      className="mt-auto flex flex-wrap items-center gap-1.5 pt-1"
                      aria-label={`Projects using ${item.tool}`}
                    >
                      <span
                        className={`mr-0.5 text-[12px] leading-[1.2] font-[560] opacity-78 ${tone.ink}`}
                      >
                        Shipped in
                      </span>
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center rounded-[8px] border bg-[var(--surface)] px-[9px] py-1 text-[12.5px] leading-[1.1] font-[580] ${tone.pillBorder} ${tone.ink}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quiet Strip: Also in Rotation */}
            <div className="mt-auto flex flex-col gap-1 border-t border-[var(--line-soft)] pt-3.5">
              <span className="text-[12px] leading-[1.2] font-[580] tracking-[0.005em] text-[var(--soft-ink)]">
                Also in rotation
              </span>
              <p className="text-[12.5px] leading-[1.48] font-[450] text-[var(--muted-ink)] [text-wrap:pretty]">
                SQL · JavaScript · TypeScript · HTML/CSS · Node.js · Express.js
                · REST APIs · WebSockets · PostgreSQL · MongoDB · Redis ·
                Embeddings · Linux · Git · GitHub Actions · pytest
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
