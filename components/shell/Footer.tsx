"use client";

import { VisitorCount } from "@/components/common/VisitorCount";
import { LOCATION, SITE_NAME } from "@/constants";

export function Footer() {
  const handleBackToTop = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <footer className="site-wrap mt-14 flex flex-col gap-3 border-t border-[var(--line)] pt-6 pb-2 text-[13px] text-[var(--muted-ink)] sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 tracking-[-0.01em]">
        <span>© 2027 {SITE_NAME}</span>
        <span className="text-[var(--soft-ink)]" aria-hidden="true">
          ·
        </span>
        <span>{LOCATION}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <VisitorCount variant="badge" />
        <button
          type="button"
          onClick={handleBackToTop}
          className="group pressable inline-flex min-h-[40px] cursor-pointer items-center gap-[5px] rounded-[9px] border border-transparent px-[11px] text-[13px] font-[560] tracking-[-0.01em] text-[var(--ink)] hover:border-[var(--line)] hover:bg-[var(--surface)] sm:min-h-[34px]"
        >
          <span>Back to top</span>
          <svg
            className="h-[14px] w-[14px] shrink-0 transition-transform duration-[170ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-[2px] motion-reduce:transform-none"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 12.5V3.5M4.2 7.2 8 3.4l3.8 3.8" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
