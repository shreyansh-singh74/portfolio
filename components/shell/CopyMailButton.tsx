"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL } from "@/constants";

export interface CopyMailButtonProps {
  email?: string;
  className?: string;
  variant?: "default" | "pill" | "lavender";
  onCopiedChange?: (copied: boolean) => void;
}

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback in restricted contexts.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
    return true;
  } catch {
    return false;
  }
}

export function CopyMailButton({
  email = CONTACT_EMAIL,
  className = "",
  variant = "default",
  onCopiedChange,
}: CopyMailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCopiedChangeRef = useRef(onCopiedChange);

  useEffect(() => {
    onCopiedChangeRef.current = onCopiedChange;
  }, [onCopiedChange]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    await copyTextSafely(email);

    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }

    setCopied(true);
    onCopiedChangeRef.current?.(true);

    timerRef.current = setTimeout(() => {
      setCopied(false);
      onCopiedChangeRef.current?.(false);
      timerRef.current = null;
    }, 2200);
  };

  const variantClasses = (() => {
    if (variant === "lavender") {
      return copied
        ? "min-h-[40px] rounded-[11px] border border-[var(--mint-stroke)] bg-[var(--mint-bg)] px-3.5 text-[13.5px] font-[580] tracking-[-0.012em] text-[var(--mint-ink)] hover:bg-[var(--mint-deep)] hover:border-[var(--mint-stroke)]"
        : "min-h-[40px] rounded-[11px] border border-[var(--lav-border)] bg-[var(--lav-bg)] px-3.5 text-[13.5px] font-[580] tracking-[-0.012em] text-[var(--lav-text)] hover:bg-[var(--lav-deep)] hover:border-[var(--lav-stroke)]";
    }
    if (variant === "pill") {
      return copied
        ? "min-h-[40px] rounded-full border border-[var(--mint-stroke)] bg-[var(--mint-bg)] px-3.5 text-[13px] font-[550] tracking-[-0.01em] text-[var(--mint-ink)] hover:bg-[var(--mint-deep)] hover:border-[var(--mint-stroke)]"
        : "min-h-[40px] rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[13px] font-[550] tracking-[-0.01em] text-[var(--muted-ink)] hover:border-[var(--mint-border)] hover:bg-[var(--mint-deep)] hover:text-[var(--mint-ink)]";
    }
    return copied
      ? "min-h-[42px] rounded-[11px] border border-[var(--mint-stroke)] bg-[var(--mint-bg)] px-3.5 text-[14px] font-[580] tracking-[-0.012em] text-[var(--mint-ink)] hover:bg-[var(--mint-deep)] hover:border-[var(--mint-stroke)]"
      : "min-h-[42px] rounded-[11px] border border-[var(--mint-border)] bg-[var(--surface)] px-3.5 text-[14px] font-[580] tracking-[-0.012em] text-[var(--mint-ink)] hover:border-[var(--mint-stroke)] hover:bg-[var(--mint-deep)]";
  })();

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        data-copied={copied ? "true" : "false"}
        aria-label={
          copied
            ? `Copied ${email} to clipboard`
            : `Copy email address ${email}`
        }
        className={`inline-flex cursor-pointer items-center justify-center touch-manipulation select-none [-webkit-tap-highlight-color:transparent] transition-[background-color,border-color,color,transform] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100 ${variantClasses} ${className}`}
      >
        <span
          className="inline-grid items-center justify-items-center"
          aria-hidden="true"
        >
          <span
            className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap transition-[opacity,transform] duration-[170ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
              copied
                ? "pointer-events-none -translate-y-1 scale-95 opacity-0"
                : "translate-y-0 scale-100 opacity-100"
            }`}
          >
            <svg
              className="h-4 w-4 shrink-0"
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="6.2" y="6.2" width="9" height="9" rx="2" />
              <path d="M11.8 6.2V4.6a1.8 1.8 0 0 0-1.8-1.8H4.6a1.8 1.8 0 0 0-1.8 1.8V10a1.8 1.8 0 0 0 1.8 1.8h1.6" />
            </svg>
            <span>Copy email</span>
          </span>

          <span
            className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap transition-[opacity,transform] duration-[170ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none ${
              copied
                ? "translate-y-0 scale-100 opacity-100"
                : "pointer-events-none translate-y-1 scale-95 opacity-0"
            }`}
          >
            <svg
              className="h-4 w-4 shrink-0"
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m4.2 9.4 3.2 3.2 6.6-7" />
            </svg>
            <span>Copied</span>
          </span>
        </span>
      </button>

      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${email} to clipboard` : ""}
      </span>
    </>
  );
}
