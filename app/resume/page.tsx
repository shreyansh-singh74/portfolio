import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/constants";
import { ResumeActions } from "@/components/resume/ResumeActions";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Résumé of Shreyansh Singh — Software & Backend Engineer (C++, Python, TypeScript, MySQL, AWS).",
};

const QUICK_SKILLS = [
  "C++",
  "Python",
  "TypeScript",
  "FastAPI",
  "Node.js",
  "MySQL",
  "PostgreSQL",
  "Redis",
  "AWS",
  "Docker",
] as const;

export default function ResumePage() {
  return (
    <div className="pt-6 pb-8 sm:pt-8 sm:pb-10">
      <header className="mb-6 flex flex-col items-start gap-4 border-b border-[var(--line-soft)] pb-6">
        <div className="w-full min-w-0">
          <span className="inline-flex items-center gap-[7px] rounded-full border border-[var(--lav-border)] bg-[var(--lav-bg)] px-[11px] py-1 text-[12px] leading-[1.25] font-semibold tracking-[-0.005em] text-[var(--lav-ink)]">
            <span
              aria-hidden="true"
              className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#7554b4]"
            />
            One-pager · A4 PDF
          </span>
          <h1 className="font-display mt-3 text-[clamp(30px,4.5cqi,44px)] leading-[1.05] font-semibold tracking-[-0.035em] text-[var(--ink)]">
            Résumé
          </h1>
          <p className="mt-2 max-w-[68ch] text-[15px] leading-[1.48] text-[var(--muted-ink)]">
            Software &amp; backend engineer — C++, Python, TypeScript, MySQL, AWS.
          </p>
        </div>

        <div className="hidden sm:block">
          <ResumeActions layout="desktop" email={CONTACT_EMAIL} />
        </div>
      </header>

      {/* Desktop A4 PDF Viewer Frame */}
      <section aria-label="A4 résumé PDF viewer" className="hidden sm:block">
        <div className="mx-auto max-w-[820px] overflow-hidden rounded-2xl border border-[var(--lav-border)] bg-[var(--lav-bg)] shadow-[0_1px_2px_rgba(20,16,33,0.04),0_14px_32px_-18px_rgba(48,32,88,0.18)]">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--lav-border)] bg-[var(--lav-bg)] px-4 py-2.5 text-[12.5px] font-medium text-[var(--lav-ink)]">
            <div className="inline-flex min-w-0 items-center gap-2">
              <svg
                className="h-[15px] w-[15px] shrink-0"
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
              <code className="font-mono-code rounded-[5px] border border-[var(--lav-border)] bg-[var(--surface)] px-1.5 py-[1px] text-[11.5px] text-[var(--lav-ink)]">
                Shreyansh_Singh_Resume.pdf
              </code>
            </div>

            <span className="rounded-full border border-[var(--lav-border)] bg-[var(--surface)] px-[9px] py-[2.5px] text-[11.5px] font-semibold whitespace-nowrap text-[var(--lav-ink)] tabular-nums">
              A4 · 1 page · 45 KB
            </span>
          </div>

          <div className="p-3.5 sm:p-4">
            <iframe
              src="/resume.pdf#view=Fit&navpanes=0&toolbar=0"
              title="Shreyansh Singh — Résumé (PDF)"
              className="block aspect-[210/297] w-full rounded-[6px] border border-[var(--line-soft)] bg-[var(--surface)] shadow-[0_2px_10px_-4px_rgba(17,2,35,0.1)]"
            />
          </div>
        </div>
      </section>

      {/* Mobile Honest Download Card + Quick Glance */}
      <section aria-label="Mobile résumé download and quick summary" className="grid gap-3.5 sm:hidden">
        <div className="rounded-2xl border border-[var(--lav-border)] bg-[var(--surface)] p-4 shadow-[0_2px_10px_-6px_rgba(91,60,144,0.14)]">
          <div className="mb-3 flex items-center gap-3">
            <svg
              className="h-[42px] w-[42px] shrink-0"
              viewBox="0 0 44 44"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <g transform="rotate(8 22 22)">
                <rect
                  x="11"
                  y="5"
                  width="25"
                  height="33"
                  rx="3.8"
                  fill="#c7b2f5"
                  stroke="#7d5cb9"
                  strokeWidth="1.4"
                />
              </g>
              <path
                d="M10 4.5h15.5l8.5 8.5v22.5q0 3.3-3.3 3.3H10q-3.3 0-3.3-3.3V7.8q0-3.3 3.3-3.3Z"
                fill="#fbf9ff"
                stroke="#7856b5"
                strokeWidth="1.55"
              />
              <path
                d="M25.5 4.6v6.2q0 2.4 2.4 2.4h6Z"
                fill="#d9c6fa"
                stroke="#7856b5"
                strokeWidth="1.4"
              />
              <path d="M12.5 12.6h6.5" stroke="#6c49ac" strokeWidth="2.6" />
              <path
                d="M12.5 19.8h15.5m-15.5 4.8h15.5m-15.5 4.8h9.8"
                stroke="#a88be0"
                strokeWidth="1.9"
              />
            </svg>
            <div className="min-w-0">
              <div className="font-display text-[14px] leading-[1.25] font-semibold break-all text-[var(--ink)]">
                Shreyansh_Singh_Resume.pdf
              </div>
              <div className="mt-0.5 text-[12px] text-[var(--lav-ink)] tabular-nums">
                A4 one-pager · 45 KB · Updated 2026
              </div>
            </div>
          </div>

          <p className="mb-3.5 rounded-[11px] border border-[var(--lav-border)] bg-[var(--lav-bg)] px-3 py-2.5 text-[13px] leading-[1.45] text-[var(--lav-text)]">
            Mobile browsers often clip embedded PDFs — tap below for the crisp A4 file.
          </p>

          <ResumeActions layout="mobile" email={CONTACT_EMAIL} />
        </div>

        <div className="grid gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between gap-2.5 border-b border-[var(--line-soft)] pb-3">
            <h2 className="font-display text-[16.5px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
              Quick glance
            </h2>
            <Link
              href="/experience"
              className="group pressable inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--apricot-border)] bg-[var(--apricot-bg)] px-2.5 text-[12px] font-semibold text-[var(--apricot-ink)] hover:bg-[var(--apricot-deep)]"
            >
              <span>Full timeline</span>
              <svg
                className="h-3 w-3 shrink-0 transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5"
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
          </div>

          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.05em] text-[var(--blue-ink)] uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#427ee0]"
              />
              Education
            </div>
            <div className="text-[14px] leading-[1.35] font-medium text-[var(--ink)]">
              B.E. Information Technology · <strong className="font-semibold">8.6 CGPA</strong>
            </div>
            <div className="mt-0.5 text-[12.5px] leading-[1.42] text-[var(--muted-ink)]">
              Thakur College of Engineering &amp; Technology, Mumbai (2023 – 2027)
            </div>
          </div>

          <div className="border-t border-[var(--surface-soft)] pt-3.5">
            <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.05em] text-[var(--apricot-ink)] uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#c46838]"
              />
              Experience
            </div>
            <div className="space-y-2.5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13.5px] text-[var(--ink)]">
                  <strong className="font-semibold">Enpointe Global</strong>
                  <span className="text-[11.5px] text-[var(--soft-ink)] tabular-nums">Jan – Jun 2026</span>
                </div>
                <div className="mt-0.5 text-[12.5px] leading-[1.42] text-[var(--muted-ink)]">
                  Software Developer Intern · 15–20 s → ~2 s MySQL reports
                </div>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13.5px] text-[var(--ink)]">
                  <strong className="font-semibold">Karma Niyati</strong>
                  <span className="text-[11.5px] text-[var(--soft-ink)] tabular-nums">Mar – May 2025</span>
                </div>
                <div className="mt-0.5 text-[12.5px] leading-[1.42] text-[var(--muted-ink)]">
                  Full-Stack Developer · ValuCalc FastAPI + ChromaDB RAG
                </div>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13.5px] text-[var(--ink)]">
                  <strong className="font-semibold">Shastra Coding Club</strong>
                  <span className="text-[11.5px] text-[var(--soft-ink)] tabular-nums">
                    Sep 2023 – Sep 2024
                  </span>
                </div>
                <div className="mt-0.5 text-[12.5px] leading-[1.42] text-[var(--muted-ink)]">
                  Editorialist · DSA contest editorials &amp; reviews
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--surface-soft)] pt-3.5">
            <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.05em] text-[var(--mint-ink)] uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#298572]"
              />
              Top skills &amp; proof
            </div>
            <div className="mt-1 flex flex-wrap gap-[5px]">
              {QUICK_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-[7px] border border-[var(--mint-border)] bg-[var(--mint-bg)] px-2 py-[3px] text-[11.5px] font-semibold text-[var(--mint-ink)]"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="mt-2 text-[12.5px] leading-[1.42] text-[var(--muted-ink)]">
              1,600+ LeetCode (1,746 rating) · FastCRUD PR #309 · InnovGenius 3rd/259
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
