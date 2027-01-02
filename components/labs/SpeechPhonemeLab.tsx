"use client";

import { useId, useRef, useState } from "react";
import type { LabSize } from "./VectorSearchLab";

type SpeechMode = "asr" | "sounds";

interface SpeechPhonemeLabProps {
  size?: LabSize;
}

const WORD_1_BARS: readonly number[] = [5, 10, 15, 18, 13, 17, 12, 8, 5];
const WORD_2_BARS: readonly number[] = [6, 11, 16, 19, 15, 19, 17, 13, 18, 14, 10, 5];
const WORD_3_BARS: readonly number[] = [5, 9, 14, 17, 14, 16, 11, 7, 5];

const READOUTS: Record<SpeechMode, string> = {
  asr: "“try that phrase” · 100% false pass",
  sounds: 'ð → z · "zat" caught',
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

export function SpeechPhonemeLab({ size = "spotlight" }: SpeechPhonemeLabProps) {
  const [mode, setMode] = useState<SpeechMode>("sounds");
  const readoutRef = useRef<HTMLSpanElement>(null);

  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const titleId = `${safeId}-tf-title`;
  const clipId = `${safeId}-tf-clip`;

  const isCard = size === "card";
  const isSounds = mode === "sounds";

  function handleSelect(nextMode: SpeechMode) {
    if (nextMode === mode) return;
    setMode(nextMode);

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
      aria-label="TalkFlow scoring mode toggle"
      className="inline-flex max-w-full flex-none items-center gap-0.5 rounded-[10px] border border-[var(--mint-border)] bg-[var(--surface)] p-0.5"
    >
      {(
        [
          ["asr", "Word ASR"],
          ["sounds", "TalkFlow sounds"],
        ] as const
      ).map(([value, label]) => {
        const active = mode === value;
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
                ? "bg-[var(--surface)] text-[var(--mint-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                : "text-[var(--mint-text)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--mint-ink)]",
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
        isSounds
          ? "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-ink)]"
          : "border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ok-ink)]",
        isCard
          ? "px-2 py-0.5 text-[11px] leading-[1.3] @[460px]:px-[9px] @[460px]:py-[3px] @[460px]:text-[11.4px]"
          : "px-[11px] py-1 text-[12px] leading-[1.3]",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 flex-none rounded-full bg-current opacity-85"
      />
      <span className="truncate">{READOUTS[mode]}</span>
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
        Speech waveform for try zat phrase comparing Word ASR against TalkFlow phoneme detection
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
        fillOpacity={0.86}
        stroke="var(--mint-border)"
        strokeWidth={1.2}
      />

      <g clipPath={`url(#${clipId})`}>
        <line
          x1={18}
          y1={53}
          x2={362}
          y2={53}
          stroke="#d9f0e8"
          strokeWidth={1.2}
        />

        {/* Middle word highlight box */}
        <rect
          x={123}
          y={8}
          width={134}
          height={90}
          rx={9}
          fill={isSounds ? "#fff4f0" : "var(--ok-bg)"}
          stroke={isSounds ? "#e8856b" : "var(--ok-border)"}
          strokeWidth={isSounds ? 1.3 : 1.2}
          strokeDasharray={isSounds ? "3.5 2.5" : undefined}
          className="transition-[fill,stroke] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        />

        {/* 3-word waveform bars */}
        <g>
          {WORD_1_BARS.map((h, idx) => (
            <rect
              key={`w1-${idx}`}
              x={Number((28 + idx * 9.2).toFixed(1))}
              y={53 - h}
              width={4.8}
              height={h * 2}
              rx={2.4}
              fill="#49a58e"
            />
          ))}
          {WORD_2_BARS.map((h, idx) => (
            <rect
              key={`w2-${idx}`}
              x={Number((136 + idx * 9.2).toFixed(1))}
              y={53 - h}
              width={4.8}
              height={h * 2}
              rx={2.4}
              fill={isSounds ? "#df5b3c" : "#2fa377"}
              className="transition-[fill] duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            />
          ))}
          {WORD_3_BARS.map((h, idx) => (
            <rect
              key={`w3-${idx}`}
              x={Number((272 + idx * 9.2).toFixed(1))}
              y={53 - h}
              width={4.8}
              height={h * 2}
              rx={2.4}
              fill="#49a58e"
            />
          ))}
        </g>

        {/* Phoneme error badge cleanly above bars (y=12..28) */}
        <g
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: isSounds ? 1 : 0 }}
        >
          <rect
            x={163}
            y={12}
            width={54}
            height={16}
            rx={5}
            fill="var(--surface)"
            stroke="#e05a3a"
            strokeWidth={1.2}
          />
          <text
            x={190}
            y={23.2}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight={700}
            fill="#b43e25"
            fontFamily={FONT_MONO}
          >
            ð → z
          </text>
        </g>

        {/* Word ASR normalized badge */}
        <g
          className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: isSounds ? 0 : 1 }}
        >
          <rect
            x={155}
            y={12}
            width={70}
            height={16}
            rx={5}
            fill="var(--ok-bg)"
            stroke="var(--ok-border)"
            strokeWidth={1.15}
          />
          <text
            x={190}
            y={23.2}
            textAnchor="middle"
            fontSize={9}
            fontWeight={700}
            fill="var(--ok-ink)"
            fontFamily={FONT_SANS}
          >
            normalized
          </text>
        </g>

        {/* Word labels below bars */}
        <g
          fontFamily={FONT_SANS}
          fontSize={11.2}
          fontWeight={600}
          textAnchor="middle"
        >
          <text x={67} y={90} fill="var(--mint-text)">
            “try”
          </text>
          <text
            x={190}
            y={90}
            fill="#b43e25"
            className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isSounds ? 1 : 0 }}
          >
            “zat”
          </text>
          <text
            x={190}
            y={90}
            fill="var(--ok-ink)"
            className="transition-opacity duration-[180ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isSounds ? 0 : 1 }}
          >
            “that”
          </text>
          <text x={311} y={90} fill="var(--mint-text)">
            “phrase”
          </text>
        </g>
      </g>
    </svg>
  );

  if (isCard) {
    return (
      <div
        data-lab="talkflow"
        data-state={mode}
        className="@container relative grid h-[184px] grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 border-b border-[var(--mint-border)] bg-[var(--mint-bg)] px-[9px] py-[7px] @[460px]:h-[176px] @[460px]:grid-cols-[auto_minmax(0,1fr)] @[460px]:grid-rows-[auto_minmax(0,1fr)] @[460px]:gap-y-[7px] @[460px]:px-[11px] @[460px]:pt-[9px] @[460px]:pb-[8px]"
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
      data-lab="talkflow"
      data-state={mode}
      className="@container flex h-full w-full min-w-0 flex-col justify-between gap-2.5 bg-[var(--mint-bg)] p-3.5 sm:gap-3 sm:p-[18px] sm:pb-4"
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
      <p className="m-0 text-[12.5px] leading-[1.4] font-normal text-[var(--mint-text)] [text-wrap:pretty]">
        Compare standard word transcription against TalkFlow phoneme scoring on “try zat phrase”.
      </p>
    </div>
  );
}
