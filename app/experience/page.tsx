import type { Metadata } from "next";
import Link from "next/link";
import { experiences } from "@/lib/data/experience";
import { PROFILE_FACTS, STACK_GROUPS } from "@/constants";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Internships, backend engineering impact, and open-source record of Shreyansh Singh.",
};

type PastelTone = "blue" | "mint" | "apricot" | "lav";

const ROLE_META: Record<
  string,
  { tone: PastelTone; monogram: string; impactTag: string }
> = {
  "1": { tone: "apricot", monogram: "EG", impactTag: "15–20 s → ~2 s" },
  "2": { tone: "mint", monogram: "KN", impactTag: "ValuCalc RAG" },
  "3": { tone: "lav", monogram: "SC", impactTag: "Contest editorials" },
};

const FACT_TONES: Record<string, PastelTone> = {
  Education: "blue",
  LeetCode: "mint",
  "Open source": "lav",
  Recognition: "apricot",
};

const STACK_TONES: Record<string, PastelTone> = {
  Languages: "blue",
  "Frameworks & APIs": "mint",
  "Databases & Retrieval": "apricot",
  "Developer Tools": "lav",
};

const TONE_STYLES: Record<
  PastelTone,
  {
    cardHover: string;
    badge: string;
    impact: string;
    bulletDot: string;
    kicker: string;
    dot: string;
    linkUnderline: string;
    linkHover: string;
    stackLabel: string;
    stackPill: string;
  }
> = {
  blue: {
    cardHover: "hover:border-[var(--blue-border)]",
    badge: "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    impact: "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    bulletDot: "bg-[#427ee0]",
    kicker: "text-[var(--blue-text)]",
    dot: "bg-[#427ee0]",
    linkUnderline: "border-[var(--blue-stroke)]",
    linkHover: "hover:text-[var(--blue-ink)] hover:border-[#427ee0]",
    stackLabel: "text-[var(--blue-ink)]",
    stackPill: "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)]",
  },
  mint: {
    cardHover: "hover:border-[var(--mint-border)]",
    badge: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    impact: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    bulletDot: "bg-[#298572]",
    kicker: "text-[var(--mint-text)]",
    dot: "bg-[#298572]",
    linkUnderline: "border-[var(--mint-stroke)]",
    linkHover: "hover:text-[var(--mint-ink)] hover:border-[#298572]",
    stackLabel: "text-[var(--mint-ink)]",
    stackPill: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
  },
  apricot: {
    cardHover: "hover:border-[var(--apricot-border)]",
    badge: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    impact: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    bulletDot: "bg-[#c46838]",
    kicker: "text-[var(--apricot-text)]",
    dot: "bg-[#c46838]",
    linkUnderline: "border-[var(--apricot-stroke)]",
    linkHover: "hover:text-[var(--apricot-ink)] hover:border-[#c46838]",
    stackLabel: "text-[var(--apricot-ink)]",
    stackPill: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
  },
  lav: {
    cardHover: "hover:border-[var(--lav-border)]",
    badge: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    impact: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    bulletDot: "bg-[#7554b4]",
    kicker: "text-[var(--lav-text)]",
    dot: "bg-[#7554b4]",
    linkUnderline: "border-[var(--lav-stroke)]",
    linkHover: "hover:text-[var(--lav-ink)] hover:border-[#7554b4]",
    stackLabel: "text-[var(--lav-ink)]",
    stackPill: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
  },
};

const RAG_STEPS = [
  { num: "01", label: "PDF / Scan" },
  { num: "02", label: "PyMuPDF + OCR" },
  { num: "03", label: "ChromaDB" },
  { num: "04", label: "Python ROI + Report" },
] as const;

const SHASTRA_TOPICS = [
  "Dynamic Programming",
  "Graph Algorithms",
  "Greedy",
  "Complexity Reviews",
] as const;

function RoleProofStrip({ id }: { id: string }) {
  if (id === "1") {
    return (
      <div className="mb-4 rounded-[13px] border border-[var(--apricot-border)] bg-[var(--apricot-bg)] px-3.5 py-3.5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-[0.045em] text-[var(--apricot-ink)] uppercase">
            Cinema-ticketing report latency
          </span>
          <span className="inline-flex items-center rounded-full border border-[var(--apricot-border)] bg-[var(--surface)] px-2.5 py-[2.5px] text-[11.5px] font-semibold whitespace-nowrap text-[var(--apricot-ink)]">
            100+ reports fixed
          </span>
        </div>

        <div className="grid gap-2">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[148px_minmax(0,1fr)_56px]">
            <span className="text-[12.5px] font-medium text-[var(--apricot-text)]">Before</span>
            <div
              aria-hidden="true"
              className="col-span-2 flex h-[9px] items-center overflow-hidden rounded-full border border-[var(--apricot-border)] bg-[var(--surface)] sm:col-span-1"
            >
              <span className="block h-full w-full rounded-full bg-[#dec4b0]" />
            </div>
            <span className="col-start-2 row-start-1 text-right text-[12.5px] font-medium whitespace-nowrap text-[var(--apricot-text)] tabular-nums sm:col-start-3">
              15–20 s
            </span>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[148px_minmax(0,1fr)_56px]">
            <span className="text-[12.5px] font-semibold text-[var(--apricot-ink)]">
              After date partitioning
            </span>
            <div
              aria-hidden="true"
              className="col-span-2 flex h-[9px] items-center overflow-hidden rounded-full border border-[var(--apricot-border)] bg-[var(--surface)] sm:col-span-1"
            >
              <span className="block h-full w-[13%] min-w-[22px] rounded-full bg-[#c46838]" />
            </div>
            <span className="col-start-2 row-start-1 text-right text-[12.5px] font-bold whitespace-nowrap text-[var(--apricot-ink)] tabular-nums sm:col-start-3">
              ~2 s
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "2") {
    return (
      <div className="mb-4 rounded-[13px] border border-[var(--mint-border)] bg-[var(--mint-bg)] px-3.5 py-3.5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-[0.045em] text-[var(--mint-ink)] uppercase">
            ValuCalc RAG pipeline
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {RAG_STEPS.map((step, idx) => (
            <div key={step.num} className="inline-flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-[9px] border border-[var(--mint-border)] bg-[var(--surface)] px-2.5 py-1.5 text-[12.5px] leading-[1.25] font-semibold text-[var(--mint-ink)]">
                <span className="rounded-[5px] bg-[var(--mint-bg)] px-[5px] py-[1px] text-[10.5px] font-bold text-[var(--mint-text)] tabular-nums">
                  {step.num}
                </span>
                <span>{step.label}</span>
              </span>
              {idx < RAG_STEPS.length - 1 ? (
                <svg
                  className="h-3.5 w-3.5 shrink-0 text-[var(--mint-ink)]"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 7h8M8 4l3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-4 rounded-[13px] border border-[var(--lav-border)] bg-[var(--lav-bg)] px-3.5 py-3.5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold tracking-[0.045em] text-[var(--lav-ink)] uppercase">
          Contest editorials &amp; reviews
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {SHASTRA_TOPICS.map((topic) => (
          <span
            key={topic}
            className="inline-flex items-center rounded-full border border-[var(--lav-border)] bg-[var(--surface)] px-[11px] py-[5px] text-[12.5px] leading-[1.25] font-semibold text-[var(--lav-ink)]"
          >
            {topic}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ExperiencePage() {
  const totalTools = STACK_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="pt-6 pb-8 sm:pt-8 sm:pb-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line-soft)] pb-6">
        <div className="min-w-0 flex-1 basis-[300px]">
          <span className="inline-flex items-center gap-[7px] rounded-full border border-[var(--apricot-border)] bg-[var(--apricot-bg)] px-[11px] py-1 text-[12px] leading-[1.25] font-semibold tracking-[-0.005em] text-[var(--apricot-ink)]">
            <span
              aria-hidden="true"
              className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#c46838]"
            />
            Timeline · Mumbai, India
          </span>
          <h1 className="font-display mt-3 text-[clamp(30px,4.5cqi,44px)] leading-[1.05] font-semibold tracking-[-0.035em] text-[var(--ink)]">
            Experience
          </h1>
          <p className="mt-2 max-w-[68ch] text-[15px] leading-[1.48] text-[var(--muted-ink)]">
            Production backend optimization, RAG pipelines, and algorithm editorials.
          </p>
        </div>

        <Link
          href="/resume"
          className="group pressable inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--lav-border)] bg-[var(--lav-bg)] pr-[15px] pl-[13px] text-[13.5px] font-semibold whitespace-nowrap text-[var(--lav-ink)] shadow-[0_1px_2px_rgba(91,60,144,0.06)] hover:border-[var(--lav-stroke)] hover:bg-[var(--lav-deep)]"
        >
          <svg
            className="h-4 w-4 shrink-0"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4.6 2.4h5.6l3.4 3.4v9.4a1.2 1.2 0 0 1-1.2 1.2H4.6a1.2 1.2 0 0 1-1.2-1.2V3.6a1.2 1.2 0 0 1 1.2-1.2Z"
              fill="#f6f1ff"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <path
              d="M10.2 2.4v2.8c0 .4.3.7.7.7h2.7"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M6.2 9.4h5.6M6.2 12.1h3.6"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
          <span>View Résumé</span>
          <svg
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3.2 8h9.6M9.1 4.3 12.8 8l-3.7 3.7" />
          </svg>
        </Link>
      </header>

      <section aria-label="Work experience timeline" className="grid gap-4">
        {experiences.map((exp, idx) => {
          const meta = ROLE_META[exp.id] ?? {
            tone: "blue" as PastelTone,
            monogram: exp.company.slice(0, 2).toUpperCase(),
            impactTag: exp.role,
          };
          const style = TONE_STYLES[meta.tone];

          return (
            <article
              key={exp.id}
              className={`grid gap-4 rounded-[18px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.025)] transition-[border-color,box-shadow] duration-150 ease-out hover:shadow-[0_4px_14px_-6px_rgba(0,0,0,0.06)] sm:p-6 md:grid-cols-[190px_minmax(0,1fr)] md:gap-x-[22px] ${style.cardHover}`}
            >
              <aside className="flex min-w-0 flex-col items-start gap-2.5">
                <div className="flex items-center gap-[9px]">
                  <span
                    aria-hidden="true"
                    className={`font-display grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border text-[13px] font-bold tracking-[-0.02em] ${style.badge}`}
                  >
                    {meta.monogram}
                  </span>
                  <span className="text-[12px] font-semibold tracking-[0.04em] text-[var(--soft-ink)] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex min-w-0 flex-col gap-1">
                  <div className="text-[13.5px] leading-[1.3] font-semibold text-[var(--ink)] tabular-nums">
                    {exp.dates}
                  </div>
                  {exp.location ? (
                    <div className="inline-flex items-center gap-1.5 text-[12.5px] leading-[1.35] text-[var(--soft-ink)]">
                      <svg
                        className="h-[13px] w-[13px] shrink-0 opacity-75"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M7 12.2s4-3.3 4-6.4a4 4 0 1 0-8 0c0 3.1 4 6.4 4 6.4Z" />
                        <circle cx="7" cy="5.8" r="1.25" />
                      </svg>
                      <span>{exp.location}</span>
                    </div>
                  ) : null}
                </div>

                <span
                  className={`mt-0.5 inline-flex items-center rounded-full border px-[9px] py-[3px] text-[11.5px] leading-[1.3] font-semibold tabular-nums ${style.impact}`}
                >
                  {meta.impactTag}
                </span>
              </aside>

              <div className="min-w-0 border-t border-[var(--line-soft)] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-[22px]">
                <header className="mb-3.5">
                  <h2 className="font-display text-[20px] leading-[1.2] font-semibold tracking-[-0.025em] text-[var(--ink)]">
                    {exp.company}
                  </h2>
                  <p className="mt-0.5 text-[14.5px] leading-[1.35] font-medium text-[var(--muted-ink)]">
                    {exp.role}
                  </p>
                </header>

                <RoleProofStrip id={exp.id} />

                <ul className="grid max-w-[66ch] gap-2.5">
                  {exp.contributions.map((bullet, bulletIdx) => (
                    <li
                      key={bulletIdx}
                      className="grid grid-cols-[12px_minmax(0,1fr)] gap-x-[9px] text-[14.5px] leading-[1.56] text-[var(--muted-ink)]"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-[9px] h-[6px] w-[6px] justify-self-center rounded-full opacity-80 ${style.bulletDot}`}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div
                  aria-label={`Technologies used at ${exp.company}`}
                  className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--line-soft)] pt-3.5"
                >
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center rounded-[7px] border border-[var(--line-soft)] bg-[var(--surface-soft)] px-[9px] py-[3px] text-[12px] leading-[1.35] font-medium text-[var(--muted-ink)]"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section
        aria-label="Education, recognition, and core technical stack"
        className="mt-7 grid items-stretch gap-4 border-t border-[var(--line-soft)] pt-7 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]"
      >
        <div className="flex flex-col rounded-[18px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.025)] sm:p-6">
          <div className="mb-4 flex items-baseline justify-between gap-2.5 border-b border-[var(--line-soft)] pb-3.5">
            <h2 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Education &amp; recognition
            </h2>
            <span className="text-[12px] font-semibold whitespace-nowrap text-[var(--soft-ink)] tabular-nums">
              {PROFILE_FACTS.length} milestones
            </span>
          </div>

          <div className="grid divide-y divide-[var(--surface-soft)]">
            {PROFILE_FACTS.map((fact) => {
              const tone = FACT_TONES[fact.label] ?? "blue";
              const style = TONE_STYLES[tone];

              return (
                <div key={fact.label} className="py-3.5 first:pt-0 last:pb-0">
                  <div
                    className={`inline-flex items-center gap-[7px] text-[11px] font-bold tracking-[0.05em] uppercase ${style.kicker}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block h-[7px] w-[7px] shrink-0 rounded-full ${style.dot}`}
                    />
                    <span>{fact.label}</span>
                  </div>

                  <div className="mt-1.5">
                    {fact.href ? (
                      <a
                        href={fact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group inline-flex items-center gap-1.5 border-b pb-[1px] text-[15px] leading-[1.35] font-semibold text-[var(--ink)] transition-[color,border-color] duration-150 ease-out ${style.linkUnderline} ${style.linkHover}`}
                      >
                        <span>{fact.value}</span>
                        <svg
                          className="ext-arrow h-[13px] w-[13px] shrink-0"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4.6 11.4 11.4 4.6M5.8 4.6h5.6v5.6" />
                        </svg>
                      </a>
                    ) : (
                      <span className="text-[15px] leading-[1.35] font-semibold text-[var(--ink)]">
                        {fact.value}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[var(--muted-ink)]">
                    {fact.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col rounded-[18px] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.025)] sm:p-6">
          <div className="mb-4 flex items-baseline justify-between gap-2.5 border-b border-[var(--line-soft)] pb-3.5">
            <h2 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Core stack
            </h2>
            <span className="text-[12px] font-semibold whitespace-nowrap text-[var(--soft-ink)] tabular-nums">
              {totalTools} tools
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between divide-y divide-[var(--surface-soft)]">
            {STACK_GROUPS.map((group) => {
              const tone = STACK_TONES[group.label] ?? "blue";
              const style = TONE_STYLES[tone];

              return (
                <div key={group.label} className="py-4 first:pt-0 last:pb-0">
                  <div
                    className={`mb-2.5 inline-flex items-center gap-[7px] text-[11.5px] font-bold tracking-[0.045em] uppercase ${style.stackLabel}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-block h-[7px] w-[7px] shrink-0 rounded-full ${style.dot}`}
                    />
                    <span>{group.label}</span>
                  </div>
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-lg border px-2.5 py-1 text-[12.5px] leading-[1.3] font-medium ${style.stackPill}`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
