"use client";

import { useId, useRef, useState } from "react";
import type { LabSize } from "./VectorSearchLab";

type CursorCase = "int32" | "overflow" | "uuid";

interface CursorGuardLabProps {
  size?: LabSize;
}

const READOUTS: Record<CursorCase, string> = {
  int32: "Valid · passes to SQL",
  overflow: "422 Blocked · exceeds INT32",
  uuid: "Valid · UUID parsed",
};

const READOUT_TONES: Record<CursorCase, string> = {
  int32: "border-[var(--mint-border)] bg-[var(--mint-bg)] text-[var(--mint-ink)]",
  overflow: "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-ink)]",
  uuid: "border-[var(--lav-border)] bg-[var(--lav-bg)] text-[var(--lav-text)]",
};

const FONT_SANS = "var(--font-hanken), system-ui, sans-serif";
const FONT_MONO =
  "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function CursorGuardLab({ size = "spotlight" }: CursorGuardLabProps) {
  const [cursorCase, setCursorCase] = useState<CursorCase>("int32");
  const readoutRef = useRef<HTMLSpanElement>(null);

  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const titleId = `${safeId}-fc-title`;
  const clipId = `${safeId}-fc-clip`;

  const isCard = size === "card";
  const isOverflow = cursorCase === "overflow";

  function handleSelect(nextCase: CursorCase) {
    if (nextCase === cursorCase) return;
    setCursorCase(nextCase);

    if (prefersReducedMotion()) return;

    const readoutEl = readoutRef.current;
    if (readoutEl && typeof readoutEl.animate === "function") {
      readoutEl.animate(
        [
          { transform: "scale(0.985)", opacity: 0.72 },
          { transform: "scale(1)", opacity: 1 },
        ],
        { duration: 170, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
      );
    }
  }

  const controls = (
    <div
      role="group"
      aria-label="FastCRUD cursor payload test cases"
      className="inline-flex max-w-full flex-none items-center gap-0.5 rounded-[10px] border border-[var(--lav-border)] bg-[var(--surface)] p-0.5"
    >
      {(
        [
          ["int32", "INT32"],
          ["overflow", "Overflow"],
          ["uuid", "UUID"],
        ] as const
      ).map(([value, label]) => {
        const active = cursorCase === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            onClick={() => handleSelect(value)}
            className={[
              "min-h-[40px] sm:min-h-[36px] cursor-pointer touch-manipulation select-none whitespace-nowrap rounded-[7.5px] px-2.5 text-[11.5px] sm:text-[12px] leading-[1.15] font-semibold tracking-[-0.01em] [-webkit-tap-highlight-color:transparent]",
              "transition-[background-color,color,box-shadow,scale,transform] duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100",
              active
                ? "bg-[var(--surface)] text-[var(--lav-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                : "text-[var(--lav-text)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--lav-ink)]",
            ].join(" ")}
          >
            {label}
          </button>
        );
      })}
    </div>
  );

  const readout = (
    <span
      ref={readoutRef}
      aria-live="polite"
      className={[
        "inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full border font-semibold tabular-nums whitespace-nowrap overflow-hidden text-ellipsis",
        "transition-[background-color,border-color,color] duration-[170ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
        READOUT_TONES[cursorCase],
        isCard
          ? "px-2 py-0.5 text-[11px] leading-[1.3] @[460px]:px-[9px] @[460px]:py-[3px] @[460px]:text-[11.4px]"
          : "px-[11px] py-1 text-[12px] leading-[1.3]",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 flex-none rounded-full bg-current opacity-85"
      />
      <span className="truncate">{READOUTS[cursorCase]}</span>
    </span>
  );

  const svg = (
    <svg
      viewBox="0 0 380 106"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-labelledby={titleId}
      className={
        isCard
          ? "block h-full max-h-full w-full"
          : "block h-auto max-h-[186px] w-full"
      }
    >
      <title id={titleId}>
        FastCRUD type-aware cursor validation pipeline checking INT32, Overflow, and UUID before SQL runs
      </title>
      <defs>
        <clipPath id={clipId}>
          <rect x="3" y="3" width="374" height="100" rx="10" />
        </clipPath>
      </defs>

      <rect
        x={3}
        y={3}
        width={374}
        height={100}
        rx={10}
        fill="var(--surface)"
        fillOpacity={0.94}
        stroke="var(--lav-border)"
        strokeWidth={1.2}
      />

      <g clipPath={`url(#${clipId})`}>
        {/* Header bar */}
        <path d="M4 23h372" stroke="var(--lav-border)" strokeWidth={1.1} />
        <circle
          cx={16}
          cy={13}
          r={2.7}
          fill="var(--lav-deep)"
          stroke="var(--lav-ink)"
          strokeWidth={1}
        />
        <circle
          cx={25.5}
          cy={13}
          r={2.7}
          fill="var(--lav-deep)"
          stroke="var(--lav-ink)"
          strokeWidth={1}
        />
        <text
          x={36}
          y={16.4}
          fontSize={9.4}
          fontWeight={600}
          fill="var(--lav-ink)"
          fontFamily={FONT_MONO}
        >
          cursor_guard.py
        </text>
        <text
          x={366}
          y={16.4}
          textAnchor="end"
          fontSize={9}
          fontWeight={600}
          fill="var(--soft-ink)"
          fontFamily={FONT_SANS}
        >
          benavlabs/fastcrud
        </text>

        {/* Input box */}
        <rect
          x={14}
          y={31}
          width={128}
          height={44}
          rx={8.5}
          fill="var(--lav-bg)"
          stroke="#383942"
          strokeWidth={1.4}
        />
        <text
          x={24}
          y={45.5}
          fontSize={9}
          fontWeight={600}
          fill="var(--soft-ink)"
          fontFamily={FONT_SANS}
        >
          Incoming cursor
        </text>
        <text
          x={24}
          y={63.5}
          fontSize={11.4}
          fontWeight={700}
          fill="var(--ink)"
          fontFamily={FONT_MONO}
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: cursorCase === "int32" ? 1 : 0 }}
        >
          2,147,483,647
        </text>
        <text
          x={24}
          y={63.5}
          fontSize={11.4}
          fontWeight={700}
          fill="#b42318"
          fontFamily={FONT_MONO}
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: cursorCase === "overflow" ? 1 : 0 }}
        >
          9,999,999,999
        </text>
        <text
          x={24}
          y={63.5}
          fontSize={11.4}
          fontWeight={700}
          fill="var(--lav-text)"
          fontFamily={FONT_MONO}
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: cursorCase === "uuid" ? 1 : 0 }}
        >
          a4f8…9c21
        </text>

        {/* Arrow 1 */}
        <path d="M144 53h21" stroke="var(--lav-ink)" strokeWidth={1.7} />
        <path d="M160 49.3 166 53 160 56.7" stroke="var(--lav-ink)" strokeWidth={1.7} />

        {/* Type guard box */}
        <rect
          x={168}
          y={29}
          width={94}
          height={48}
          rx={9.5}
          fill={isOverflow ? "#fff2f0" : "#effaf6"}
          stroke={isOverflow ? "#d9534f" : "#1b7f69"}
          strokeWidth={1.5}
          className="transition-[fill,stroke] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        />
        <text
          x={215}
          y={45.5}
          textAnchor="middle"
          fontSize={9.4}
          fontWeight={700}
          fill={isOverflow ? "var(--danger-ink)" : "var(--mint-ink)"}
          fontFamily={FONT_SANS}
          className="transition-[fill] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        >
          Type guard
        </text>
        <text
          x={215}
          y={63.5}
          textAnchor="middle"
          fontSize={10.2}
          fontWeight={700}
          fill="var(--mint-ink)"
          fontFamily={FONT_MONO}
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: cursorCase === "int32" ? 1 : 0 }}
        >
          ✓ INT32 ok
        </text>
        <text
          x={215}
          y={63.5}
          textAnchor="middle"
          fontSize={10.2}
          fontWeight={700}
          fill="#b42318"
          fontFamily={FONT_MONO}
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: cursorCase === "overflow" ? 1 : 0 }}
        >
          ✕ HTTP 422
        </text>
        <text
          x={215}
          y={63.5}
          textAnchor="middle"
          fontSize={10.2}
          fontWeight={700}
          fill="var(--lav-text)"
          fontFamily={FONT_MONO}
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: cursorCase === "uuid" ? 1 : 0 }}
        >
          ✓ UUID ok
        </text>

        {/* Arrow 2 + block badge */}
        <path
          d="M264 53h24"
          stroke={isOverflow ? "#d9534f" : "#1b7f69"}
          strokeWidth={1.7}
          style={{ opacity: isOverflow ? 0.45 : 1 }}
          className="transition-[stroke,opacity] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        />
        <path
          d="M283 49.3 289 53 283 56.7"
          stroke={isOverflow ? "#d9534f" : "#1b7f69"}
          strokeWidth={1.7}
          style={{ opacity: isOverflow ? 0.45 : 1 }}
          className="transition-[stroke,opacity] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        />
        <g
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: isOverflow ? 1 : 0 }}
        >
          <circle
            cx={276}
            cy={53}
            r={7.2}
            fill="var(--danger-bg)"
            stroke="#d9534f"
            strokeWidth={1.35}
          />
          <path
            d="M273.3 50.3 278.7 55.7M278.7 50.3 273.3 55.7"
            stroke="#b42318"
            strokeWidth={1.5}
          />
        </g>

        {/* SQL node */}
        <g
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: isOverflow ? 0.65 : 1 }}
        >
          <rect
            x={291}
            y={31}
            width={75}
            height={44}
            rx={8.5}
            fill={isOverflow ? "var(--surface-soft)" : "var(--mint-bg)"}
            stroke={isOverflow ? "#b8b9c4" : "#383942"}
            strokeWidth={1.4}
            className="transition-[fill,stroke] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          />
          <text
            x={328.5}
            y={49}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={700}
            fill="var(--ink)"
            fontFamily={FONT_MONO}
          >
            SQL
          </text>
          <text
            x={328.5}
            y={64}
            textAnchor="middle"
            fontSize={9.2}
            fontWeight={600}
            fill="var(--mint-ink)"
            fontFamily={FONT_SANS}
            className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isOverflow ? 0 : 1 }}
          >
            executes
          </text>
          <text
            x={328.5}
            y={64}
            textAnchor="middle"
            fontSize={9.2}
            fontWeight={600}
            fill="#8a3b3b"
            fontFamily={FONT_SANS}
            className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isOverflow ? 1 : 0 }}
          >
            spared
          </text>
        </g>

        {/* Footer metadata */}
        <path d="M4 83h372" stroke="var(--lav-bg)" strokeWidth={1.1} />
        <text
          x={190}
          y={96.2}
          textAnchor="middle"
          fontSize={9.2}
          fontWeight={600}
          fill="var(--lav-ink)"
          fontFamily={FONT_SANS}
        >
          +687 / -8 lines · 8 files · merged Jan 27, 2026
        </text>
      </g>
    </svg>
  );

  if (isCard) {
    return (
      <div
        data-lab="fastcrud"
        data-state={cursorCase}
        className="@container relative grid h-[184px] grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 border-b border-[var(--lav-border)] bg-[var(--lav-bg)] px-[9px] py-[7px] @[460px]:h-[176px] @[460px]:grid-cols-[auto_minmax(0,1fr)] @[460px]:grid-rows-[auto_minmax(0,1fr)] @[460px]:gap-y-[7px] @[460px]:px-[11px] @[460px]:pt-[9px] @[460px]:pb-[8px]"
      >
        <div className="col-start-1 row-start-1 justify-self-start">{controls}</div>
        <div className="col-start-1 row-start-3 min-w-0 max-w-full justify-self-start @[460px]:col-start-2 @[460px]:row-start-1 @[460px]:justify-self-end">
          {readout}
        </div>
        <div className="col-start-1 row-start-2 flex h-full min-h-0 min-w-0 items-center justify-center overflow-hidden @[460px]:col-span-2 @[460px]:row-start-2">
          {svg}
        </div>
      </div>
    );
  }

  return (
    <div
      data-lab="fastcrud"
      data-state={cursorCase}
      className="@container flex h-full w-full min-w-0 flex-col justify-between gap-2.5 bg-[var(--lav-bg)] p-3.5 sm:gap-3 sm:p-[18px] sm:pb-4"
    >
      <div className="grid min-w-0 grid-cols-1 items-center gap-2 @[490px]:grid-cols-[auto_minmax(0,1fr)]">
        <div className="justify-self-start">{controls}</div>
        <div className="min-w-0 max-w-full justify-self-start @[490px]:justify-self-end">
          {readout}
        </div>
      </div>
      <div className="flex min-h-[104px] min-w-0 flex-1 items-center justify-center overflow-hidden sm:min-h-[142px]">
        {svg}
      </div>
      <p className="m-0 text-[12.5px] leading-[1.4] font-normal text-[var(--lav-text)] [text-wrap:pretty]">
        Click a sample cursor payload to test pre-SQL validation against INT32 bounds and UUID parsing.
      </p>
    </div>
  );
}
