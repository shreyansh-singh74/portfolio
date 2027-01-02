"use client";

import { CopyMailButton } from "@/components/shell/CopyMailButton";

type ResumeActionsProps = {
  layout?: "desktop" | "mobile";
  email?: string;
};

function DownloadIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 3.2v8.2M5.8 8.4 9 11.6l3.2-3.2" />
      <path d="M3.4 13.8v.6a1.4 1.4 0 0 0 1.4 1.4h8.4a1.4 1.4 0 0 0 1.4-1.4v-.6" />
    </svg>
  );
}

function ExternalArrowIcon() {
  return (
    <svg
      className="ext-arrow h-3.5 w-3.5 shrink-0"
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
  );
}

export function ResumeActions({ layout = "desktop", email }: ResumeActionsProps) {
  if (layout === "mobile") {
    return (
      <div className="w-full">
        <a
          href="/resume.pdf"
          download="Shreyansh_Singh_Resume.pdf"
          className="pressable inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--ink)] bg-[var(--ink)] px-[18px] text-[13.5px] font-semibold whitespace-nowrap text-[var(--paper)] shadow-[0_1px_3px_rgba(0,0,0,0.12)] hover:border-[var(--ink-hover)] hover:bg-[var(--ink-hover)]"
        >
          <DownloadIcon />
          <span>Download PDF</span>
        </a>

        <div className="mt-2 flex flex-wrap gap-2">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group pressable inline-flex min-h-[42px] min-w-[132px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-[12.5px] font-semibold whitespace-nowrap text-[var(--ink)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]"
          >
            <span>Open in new tab</span>
            <ExternalArrowIcon />
          </a>

          <CopyMailButton
            email={email}
            variant="lavender"
            className="min-h-[42px]! min-w-[120px] flex-1 justify-center rounded-full! px-3 text-[12.5px]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href="/resume.pdf"
        download="Shreyansh_Singh_Resume.pdf"
        className="pressable inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[var(--ink)] bg-[var(--ink)] px-[18px] text-[13.5px] font-semibold whitespace-nowrap text-[var(--paper)] shadow-[0_1px_3px_rgba(0,0,0,0.12)] hover:border-[var(--ink-hover)] hover:bg-[var(--ink-hover)]"
      >
        <DownloadIcon />
        <span>Download PDF</span>
      </a>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group pressable inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-[15px] text-[13.5px] font-medium whitespace-nowrap text-[var(--ink)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]"
      >
        <span>Open in new tab</span>
        <ExternalArrowIcon />
      </a>

      <CopyMailButton
        email={email}
        variant="lavender"
        className="min-h-[42px]! rounded-full!"
      />
    </div>
  );
}
