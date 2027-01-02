import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/constants";
import { CopyMailButton } from "@/components/shell/CopyMailButton";
import { PostcardArt } from "@/components/shell/PostcardArt";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Shreyansh Singh for SDE-1, SDE Intern, and backend engineering roles.",
};

type PastelTone = "lav" | "apricot" | "blue" | "mint";

const SOCIAL_META: Record<string, { tone: PastelTone; desc: string }> = {
  GitHub: {
    tone: "lav",
    desc: "12 repositories, VectoRex, TalkFlow, SevaLink, and FastCRUD PR #309.",
  },
  LeetCode: {
    tone: "apricot",
    desc: "1,600+ DSA problems solved · 1,746 contest rating.",
  },
  LinkedIn: {
    tone: "blue",
    desc: "Internships at Enpointe Global & Karma Niyati, plus college milestones.",
  },
  X: {
    tone: "mint",
    desc: "Occasional notes on backend systems and builds.",
  },
};

const ROW_TONE_CLASSES: Record<
  PastelTone,
  {
    rowHover: string;
    tile: string;
    tileHover: string;
    inkHover: string;
  }
> = {
  lav: {
    rowHover: "hover:bg-[var(--lav-bg)]",
    tile: "bg-[var(--lav-bg)] border-[var(--lav-border)] text-[var(--lav-ink)]",
    tileHover: "group-hover:bg-[var(--lav-deep)]",
    inkHover: "group-hover:text-[var(--lav-ink)]",
  },
  apricot: {
    rowHover: "hover:bg-[var(--apricot-bg)]",
    tile: "bg-[var(--apricot-bg)] border-[var(--apricot-border)] text-[var(--apricot-ink)]",
    tileHover: "group-hover:bg-[var(--apricot-deep)]",
    inkHover: "group-hover:text-[var(--apricot-ink)]",
  },
  blue: {
    rowHover: "hover:bg-[var(--blue-bg)]",
    tile: "bg-[var(--blue-bg)] border-[var(--blue-border)] text-[var(--blue-ink)]",
    tileHover: "group-hover:bg-[var(--blue-deep)]",
    inkHover: "group-hover:text-[var(--blue-ink)]",
  },
  mint: {
    rowHover: "hover:bg-[var(--mint-bg)]",
    tile: "bg-[var(--mint-bg)] border-[var(--mint-border)] text-[var(--mint-ink)]",
    tileHover: "group-hover:bg-[var(--mint-deep)]",
    inkHover: "group-hover:text-[var(--mint-ink)]",
  },
};

function SocialGlyph({ name }: { name: string }) {
  if (name === "GitHub") {
    return (
      <svg
        className="h-[17px] w-[17px] shrink-0"
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6.8 14.2c-3 .9-3-1.5-4.2-1.8m8.4 3.4v-2.4c0-.7-.1-1.3-.5-1.7 2-.2 4.1-1 4.1-4.4 0-1-.3-1.8-.9-2.5.1-.3.4-1.2-.1-2.5 0 0-.8-.2-2.5 1a8.6 8.6 0 0 0-4.6 0C4.4 2.1 3.6 2.3 3.6 2.3c-.5 1.3-.2 2.2-.1 2.5-.6.7-.9 1.5-.9 2.5 0 3.4 2.1 4.2 4.1 4.4-.3.3-.5.9-.5 1.7v2.4" />
      </svg>
    );
  }
  if (name === "LeetCode") {
    return (
      <svg
        className="h-[17px] w-[17px] shrink-0"
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 3.2 5.4 8.8a2.6 2.6 0 0 0 0 3.7l.7.7a2.6 2.6 0 0 0 3.7 0l1.9-1.9" />
        <path d="M8.6 5.6 11 8M8.8 10.2h5.4" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg
        className="h-[17px] w-[17px] shrink-0"
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.4" y="2.4" width="13.2" height="13.2" rx="2.6" />
        <path d="M6.1 8.1v4.4M6.1 5.6v.1M9.2 12.5V8.1m0 1.8a2.1 2.1 0 0 1 4-.5c.2.4.2.9.2 1.5v1.6" />
      </svg>
    );
  }
  return (
    <svg
      className="h-[17px] w-[17px] shrink-0"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m3.5 3.4 11 11.2M14.5 3.4l-11 11.2" />
      <path d="M3.5 3.4h2.8l8.2 11.2h-2.8Z" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <div className="pt-6 pb-8 sm:pt-8 sm:pb-10">
      <header className="flex flex-col items-start gap-[11px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--mint-border)] bg-[var(--mint-bg)] px-3 py-[5px] text-[12.5px] leading-[1.25] font-semibold tracking-[-0.01em] text-[var(--mint-ink)]">
          <span
            aria-hidden="true"
            className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#2a8c76]"
          />
          <span>Mumbai, India · Open for 2027 roles</span>
        </div>

        <h1 className="font-display text-[clamp(30px,4.4cqi,44px)] leading-[1.08] font-semibold tracking-[-0.038em] text-balance text-[var(--ink)]">
          Get in touch
        </h1>

        <p className="max-w-[60ch] text-[clamp(14.5px,1.55cqi,16px)] leading-[1.5] tracking-[-0.01em] text-[var(--muted-ink)] text-pretty">
          Available for graduate SDE&#8209;1, backend engineering, and SDE intern roles. Email is the fastest way to reach me.
        </p>
      </header>

      <section
        aria-label="Direct contact postcard"
        className="mt-6 grid overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] shadow-[0_2px_6px_rgba(0,0,0,0.02),0_10px_26px_-18px_rgba(0,0,0,0.09)] md:grid-cols-[minmax(0,1.38fr)_minmax(264px,0.9fr)]"
      >
        {/* Mobile postal strip */}
        <div className="md:hidden">
          <PostcardArt variant="mobile" />
        </div>

        <div className="flex min-w-0 flex-col justify-center gap-3.5 px-5 py-6 sm:px-9 sm:py-8">
          <div className="text-[11px] leading-[1.2] font-bold tracking-[0.1em] text-[var(--mint-text)] uppercase">
            Direct inbox
          </div>

          <h2 className="font-display text-[clamp(21px,2.5cqi,27px)] leading-[1.18] font-semibold tracking-[-0.03em] text-balance text-[var(--ink)]">
            Write directly — no contact forms.
          </h2>

          <p className="-mt-1 max-w-[48ch] text-[14.5px] leading-[1.48] tracking-[-0.01em] text-[var(--muted-ink)]">
            Open your mail client directly, copy my address in one click, or grab my résumé PDF.
          </p>

          <div className="mt-0.5 flex flex-wrap items-center gap-[9px]">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="pressable inline-flex min-h-[42px] max-w-full items-center justify-center gap-2 rounded-[11px] bg-[var(--ink)] px-4 text-[14px] leading-[1.2] font-medium tracking-[-0.012em] text-[var(--paper)] hover:bg-[var(--ink-hover)]"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="3.6" width="14" height="10.8" rx="2.2" />
                <path d="m2.8 4.8 6.2 4.6 6.2-4.6" />
              </svg>
              <span className="break-all">{CONTACT_EMAIL}</span>
            </a>

            <CopyMailButton email={CONTACT_EMAIL} variant="default" />

            <Link
              href="/resume"
              className="group pressable inline-flex min-h-[42px] items-center gap-1.5 rounded-[11px] border border-[var(--line)] bg-[var(--paper)] px-[13px] text-[13.5px] leading-[1.2] font-medium tracking-[-0.012em] text-[var(--ink)] hover:border-[var(--lav-border)] hover:bg-[var(--lav-bg)] hover:text-[var(--lav-ink)]"
            >
              <svg
                className="h-4 w-4 shrink-0"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 2.6h5.5L14 6.1v9.3a1.4 1.4 0 0 1-1.4 1.4H5a1.4 1.4 0 0 1-1.4-1.4V4A1.4 1.4 0 0 1 5 2.6Z" />
                <path d="M10.4 2.8v3.4h3.4M6.3 9.4h5.4M6.3 12.2h3.6" />
              </svg>
              <span>Download Résumé PDF</span>
              <svg
                className="ext-arrow h-3.5 w-3.5 shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
              </svg>
            </Link>
          </div>

          <div
            aria-label="Location and graduation context"
            className="mt-1 flex flex-wrap items-center gap-2 border-t border-[var(--line-soft)] pt-3.5"
          >
            <span className="inline-flex items-center gap-[7px] rounded-[9px] border border-[var(--line-soft)] bg-[var(--paper)] px-[11px] py-1.5 text-[12.8px] leading-[1.2] font-medium tracking-[-0.01em] text-[var(--muted-ink)]">
              <svg
                className="h-3.5 w-3.5 shrink-0 text-[var(--mint-text)]"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="5.8" />
                <path d="M8 4.9V8l2.2 1.3" />
              </svg>
              <span>Mumbai, IST (UTC+5:30)</span>
            </span>

            <span className="inline-flex items-center gap-[7px] rounded-[9px] border border-[var(--line-soft)] bg-[var(--paper)] px-[11px] py-1.5 text-[12.8px] leading-[1.2] font-medium tracking-[-0.01em] text-[var(--muted-ink)]">
              <svg
                className="h-3.5 w-3.5 shrink-0 text-[var(--mint-text)]"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 6.4 8 3.5l6 2.9-6 2.9-6-2.9Z" />
                <path d="M4.2 7.6v3.2c0 1 1.7 1.9 3.8 1.9s3.8-.9 3.8-1.9V7.6" />
              </svg>
              <span>B.E. IT · TCET ’27</span>
            </span>
          </div>
        </div>

        {/* Desktop Gateway of India illustrated right panel */}
        <div className="hidden md:grid">
          <PostcardArt variant="desktop" />
        </div>
      </section>

      <section aria-labelledby="where-else-heading" className="mt-7 sm:mt-9">
        <div className="mb-3 flex items-baseline justify-between gap-3 px-0.5">
          <h2
            id="where-else-heading"
            className="font-display text-[clamp(18px,2.2cqi,22px)] leading-[1.2] font-semibold tracking-[-0.028em] text-[var(--ink)]"
          >
            Where else to find me
          </h2>
          <span className="text-[12.5px] font-medium text-[var(--soft-ink)]">
            {SOCIAL_LINKS.length} verified profiles
          </span>
        </div>

        <div className="divide-y divide-[var(--line-soft)] overflow-hidden rounded-[18px] border border-[var(--line)] bg-[var(--surface)] shadow-[0_2px_6px_rgba(0,0,0,0.02),0_10px_26px_-20px_rgba(0,0,0,0.09)]">
          {SOCIAL_LINKS.map((link) => {
            const meta = SOCIAL_META[link.name] ?? {
              tone: "mint" as PastelTone,
              desc: link.username,
            };
            const toneStyle = ROW_TONE_CLASSES[meta.tone];

            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group grid min-h-[68px] grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3.5 bg-[var(--surface)] px-4 py-3.5 transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.992] sm:px-[18px] sm:py-[15px] ${toneStyle.rowHover}`}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-10 w-10 place-items-center rounded-[11px] border transition-colors duration-150 ease-out ${toneStyle.tile} ${toneStyle.tileHover}`}
                >
                  <SocialGlyph name={link.name} />
                </span>

                <span className="flex min-w-0 flex-col gap-[3px]">
                  <span className="flex flex-wrap items-baseline gap-x-[9px] gap-y-1">
                    <span
                      className={`text-[15px] leading-[1.2] font-semibold tracking-[-0.014em] text-[var(--ink)] transition-colors duration-150 ease-out ${toneStyle.inkHover}`}
                    >
                      {link.name}
                    </span>
                    <span
                      className={`font-mono-code text-[12.5px] leading-[1.2] font-medium text-[var(--soft-ink)] transition-colors duration-150 ease-out ${toneStyle.inkHover}`}
                    >
                      {link.username}
                    </span>
                  </span>
                  <span className="text-[13.5px] leading-[1.42] tracking-[-0.008em] text-[var(--muted-ink)]">
                    {meta.desc}
                  </span>
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 text-[12.8px] leading-[1.2] font-medium whitespace-nowrap text-[var(--soft-ink)] transition-colors duration-150 ease-out ${toneStyle.inkHover}`}
                >
                  <span className="hidden sm:inline">Open</span>
                  <svg
                    className="ext-arrow h-3.5 w-3.5 shrink-0"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
                  </svg>
                </span>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
