"use client";

import Link from "next/link";
import { useState } from "react";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/constants";
import { CopyMailButton } from "@/components/shell/CopyMailButton";
import { PostcardArt } from "@/components/shell/PostcardArt";

type Tone = "lav" | "apricot" | "blue" | "mint";

const SOCIAL_TONES: Record<string, Tone> = {
  GitHub: "lav",
  LeetCode: "apricot",
  LinkedIn: "blue",
  X: "mint",
};

const SOCIAL_HOVER_CLASSES: Record<
  Tone,
  {
    card: string;
    ink: string;
  }
> = {
  lav: {
    card: "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f0eafd] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#d6c7f7]",
    ink: "[@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#5b3c90]",
  },
  apricot: {
    card: "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#fff1e6] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#f3d0b3]",
    ink: "[@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#784126]",
  },
  blue: {
    card: "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#ebf3ff] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#c9ddfb]",
    ink: "[@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#234f99]",
  },
  mint: {
    card: "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#e3f5ef] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#b6e3d4]",
    ink: "[@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#175045]",
  },
};

function MailIcon() {
  return (
    <svg
      className="h-4 w-4 flex-none"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="3.6" width="14" height="10.8" rx="2.2" />
      <path d="m2.8 4.8 6.2 4.6 6.2-4.6" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg
      className="h-4 w-4 flex-none"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 2.6h5.5L14 6.1v9.3a1.4 1.4 0 0 1-1.4 1.4H5a1.4 1.4 0 0 1-1.4-1.4V4A1.4 1.4 0 0 1 5 2.6Z" />
      <path d="M10.4 2.8v3.4h3.4M6.3 9.4h5.4M6.3 12.2h3.6" />
    </svg>
  );
}

function ExtArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`ext-arrow h-[14px] w-[14px] flex-none ${className}`}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  );
}

function SocialIcon({
  name,
  className,
}: {
  name: string;
  className: string;
}) {
  if (name === "GitHub") {
    return (
      <svg
        className={className}
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.55}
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
        className={className}
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.65}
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
        className={className}
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.55}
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
      className={className}
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m3.5 3.4 11 11.2M14.5 3.4l-11 11.2" />
      <path d="M3.5 3.4h2.8l8.2 11.2h-2.8Z" />
    </svg>
  );
}

export function ContactPostcard() {
  const [copied, setCopied] = useState(false);

  return (
    <section aria-labelledby="contact-postcard-heading" className="w-full">
      <div
        data-copied={copied}
        className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-[#e2e2e2] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.02),0_10px_26px_-18px_rgba(0,0,0,0.095)] md:grid-cols-[minmax(0,1.42fr)_minmax(260px,0.88fr)]"
      >
        {/* Mobile top mint stamp banner */}
        <div className="md:hidden">
          <PostcardArt copied={copied} variant="mobile" />
        </div>

        {/* Left content column */}
        <div className="flex min-w-0 flex-col gap-3.5 px-4 py-[18px] sm:gap-4 sm:px-[clamp(22px,3.4cqi,38px)] sm:py-[clamp(24px,3.2cqi,36px)]">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#b6e3d4] bg-[#e3f5ef] px-3 py-[5px] text-[12.5px] leading-[1.25] font-[580] tracking-[-0.01em] text-[#175045]">
            <span
              className="h-[7px] w-[7px] flex-none rounded-full bg-[#2a8c76]"
              aria-hidden="true"
            />
            <span>Mumbai, India · B.E. IT ’27</span>
          </div>

          <h2
            id="contact-postcard-heading"
            className="font-display text-[clamp(22px,3.3cqi,36px)] leading-[1.14] font-[580] tracking-[-0.034em] text-[#222222] [text-wrap:balance]"
          >
            Open for SDE&#8209;1 and backend roles.
          </h2>

          <p className="-mt-1 text-[14px] leading-[1.48] font-[460] tracking-[-0.01em] text-[#575757] [text-wrap:pretty] sm:-mt-1.5 sm:text-[clamp(14.5px,1.5cqi,16px)]">
            Also open to SDE intern roles. Email is the fastest way to reach me.
          </p>

          <div className="mt-0.5 flex flex-wrap items-center gap-2 sm:gap-[9px]">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="pressable inline-flex min-h-[44px] w-full max-w-full items-center justify-center gap-2 rounded-[11px] bg-[#222222] px-3.5 text-[14px] leading-[1.2] font-[570] tracking-[-0.012em] text-white no-underline sm:min-h-[42px] sm:w-auto sm:px-4 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#3a3a3a]"
            >
              <MailIcon />
              <span className="[overflow-wrap:anywhere]">{CONTACT_EMAIL}</span>
            </a>

            <CopyMailButton
              email={CONTACT_EMAIL}
              onCopiedChange={setCopied}
              className="min-h-[42px] flex-1 sm:flex-none"
            />

            <Link
              href="/resume"
              className="group pressable inline-flex min-h-[42px] items-center gap-1.5 rounded-[11px] border border-transparent px-3 text-[13.5px] leading-[1.2] font-[560] tracking-[-0.012em] text-[#575757] no-underline sm:px-[13px] sm:text-[14px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#d6c7f7] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f0eafd] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#5b3c90]"
            >
              <DocIcon />
              <span>Résumé PDF</span>
              <ExtArrowIcon />
            </Link>
          </div>

          {/* 2x2 Social Grid */}
          <div
            className="mt-1 grid grid-cols-1 gap-2 border-t border-[#ececec] pt-4 min-[350px]:grid-cols-2"
            aria-label="Social profiles"
          >
            {SOCIAL_LINKS.map((social) => {
              const tone: Tone = SOCIAL_TONES[social.name] ?? "mint";
              const hover = SOCIAL_HOVER_CLASSES[tone];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex min-h-[54px] min-w-0 flex-col justify-center gap-1 rounded-[12px] border border-[#ececec] bg-[#f8f8f8] px-[11px] py-[9px] text-inherit no-underline transition-[background-color,border-color,color,transform] duration-[150ms] ease-[var(--ease-out)] [touch-action:manipulation] [-webkit-tap-highlight-color:transparent] active:scale-[0.98] motion-reduce:active:scale-100 sm:px-3 ${hover.card}`}
                >
                  <span className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex min-w-0 items-center gap-[7px]">
                      <SocialIcon
                        name={social.name}
                        className={`h-[15px] w-[15px] flex-none text-[#575757] transition-colors duration-[150ms] ease-out ${hover.ink}`}
                      />
                      <span
                        className={`text-[13.5px] leading-[1.2] font-semibold tracking-[-0.012em] text-[#222222] transition-colors duration-[150ms] ease-out ${hover.ink}`}
                      >
                        {social.name}
                      </span>
                    </span>
                    <ExtArrowIcon
                      className={`text-[#6b6b6b] transition-[transform,color] duration-[160ms] ease-[var(--ease-out)] ${hover.ink}`}
                    />
                  </span>
                  <span
                    className={`truncate text-[12px] leading-[1.25] font-[460] text-[#6b6b6b] transition-colors duration-[150ms] ease-out sm:text-[12.5px] ${hover.ink}`}
                  >
                    {social.username}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Desktop right illustrated mint postcard panel */}
        <div className="hidden min-w-0 md:flex md:flex-col [&>*]:w-full [&>*]:flex-1">
          <PostcardArt copied={copied} variant="desktop" />
        </div>
      </div>
    </section>
  );
}
