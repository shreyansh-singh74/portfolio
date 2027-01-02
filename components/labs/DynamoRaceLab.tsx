"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { LabSize } from "./VectorSearchLab";

type RaceState = "idle" | "done";

interface DynamoRaceLabProps {
  size?: LabSize;
}

const READOUTS: Record<RaceState, string> = {
  idle: "20 blankets · v1 open",
  done: "1 committed · 1 blocked (v2)",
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

export function DynamoRaceLab({ size = "spotlight" }: DynamoRaceLabProps) {
  const [raceState, setRaceState] = useState<RaceState>("idle");
  const readoutRef = useRef<HTMLSpanElement>(null);
  const okBadgeRef = useRef<SVGGElement>(null);
  const noBadgeRef = useRef<SVGGElement>(null);
  const rafRef = useRef<number | null>(null);
  const rafInnerRef = useRef<number | null>(null);

  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const titleId = `${safeId}-sv-title`;
  const clipId = `${safeId}-sv-clip`;

  const isCard = size === "card";
  const isDone = raceState === "done";

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (rafInnerRef.current !== null) cancelAnimationFrame(rafInnerRef.current);
    };
  }, []);

  function triggerReadoutPulse() {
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

  function triggerResultMarks() {
    if (prefersReducedMotion()) return;
    [okBadgeRef.current, noBadgeRef.current].forEach((node, idx) => {
      if (node && typeof node.animate === "function") {
        node.animate(
          [
            { opacity: 0, transform: "scale(0.9)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          {
            duration: 180,
            delay: idx * 55,
            easing: "cubic-bezier(0.23, 1, 0.32, 1)",
            fill: "backwards",
          }
        );
      }
    });
  }

  function handleRunRace() {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (rafInnerRef.current !== null) cancelAnimationFrame(rafInnerRef.current);

    if (raceState === "done" && !prefersReducedMotion()) {
      setRaceState("idle");
      rafRef.current = requestAnimationFrame(() => {
        rafInnerRef.current = requestAnimationFrame(() => {
          setRaceState("done");
          triggerReadoutPulse();
          triggerResultMarks();
        });
      });
      return;
    }

    setRaceState("done");
    triggerReadoutPulse();
    triggerResultMarks();
  }

  function handleReset() {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (rafInnerRef.current !== null) cancelAnimationFrame(rafInnerRef.current);
    if (raceState === "idle") return;
    setRaceState("idle");
    triggerReadoutPulse();
  }

  const controls = (
    <div
      role="group"
      aria-label="SevaLink simulation controls"
      className="inline-flex max-w-full flex-none items-center gap-1.5"
    >
      <button
        type="button"
        onClick={handleRunRace}
        className={[
          "inline-grid min-h-[40px] sm:min-h-[36px] cursor-pointer touch-manipulation select-none place-items-center whitespace-nowrap rounded-[9px] border px-3 text-[12px] leading-[1.15] font-semibold tracking-[-0.01em] text-[var(--paper)] [-webkit-tap-highlight-color:transparent]",
          "transition-[background-color,border-color,scale,transform] duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100",
          isDone
            ? "border-[var(--mint-ink)] bg-[var(--mint-ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#113d34] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--mint-ink-hover)]"
            : "border-[var(--ink)] bg-[var(--ink)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--ink-hover)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--ink-hover)]",
        ].join(" ")}
      >
        <span aria-hidden="true" className="invisible col-start-1 row-start-1">
          Simulate race
        </span>
        <span className="col-start-1 row-start-1">
          {isDone ? "Re-run race" : "Simulate race"}
        </span>
      </button>

      <button
        type="button"
        disabled={!isDone}
        onClick={handleReset}
        className={[
          "min-h-[40px] sm:min-h-[36px] cursor-pointer touch-manipulation select-none whitespace-nowrap rounded-[9px] border border-[var(--apricot-border)] bg-[var(--surface)] px-2.5 text-[12px] leading-[1.15] font-semibold tracking-[-0.01em] text-[var(--apricot-ink)] [-webkit-tap-highlight-color:transparent]",
          "transition-[background-color,border-color,opacity,scale,transform] duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100",
          "disabled:cursor-not-allowed disabled:opacity-48 disabled:active:scale-100",
          "[@media(hover:hover)_and_(pointer:fine)]:enabled:hover:bg-[var(--surface)]",
        ].join(" ")}
      >
        Reset
      </button>
    </div>
  );

  const readout = (
    <span
      ref={readoutRef}
      aria-live="polite"
      className={[
        "inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full border font-semibold tabular-nums whitespace-nowrap overflow-hidden text-ellipsis",
        "transition-[background-color,border-color,color] duration-[170ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
        isDone
          ? "border-[var(--mint-stroke)] bg-[var(--mint-bg)] text-[var(--mint-ink)]"
          : "border-[var(--apricot-border)] bg-[var(--surface)] text-[var(--apricot-ink)]",
        isCard
          ? "px-2 py-0.5 text-[11px] leading-[1.3] @[460px]:px-[9px] @[460px]:py-[3px] @[460px]:text-[11.4px]"
          : "px-[11px] py-1 text-[12px] leading-[1.3]",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 flex-none rounded-full bg-current opacity-85"
      />
      <span className="truncate">{READOUTS[raceState]}</span>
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
        DynamoDB conditional write race diagram with Volunteer A and Volunteer B claiming 20 blankets at a Delhi shelter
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
        stroke="var(--apricot-border)"
        strokeWidth={1.2}
      />

      <g clipPath={`url(#${clipId})`}>
        {/* Request paths */}
        <path
          d="M142 30 C152 30, 155 44, 165 46 L239 46"
          stroke={isDone ? "#1b7f69" : "#a77858"}
          strokeWidth={isDone ? 2.1 : 1.65}
          className="transition-[stroke,opacity] duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        />
        <path
          d="M234 42.3 240.5 46 234 49.7"
          stroke={isDone ? "#1b7f69" : "#a77858"}
          strokeWidth={isDone ? 2.1 : 1.65}
          className="transition-[stroke,opacity] duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        />
        <path
          d="M142 76 C152 76, 155 62, 165 60 L239 60"
          stroke={isDone ? "#d9534f" : "#a77858"}
          strokeWidth={1.65}
          strokeDasharray={isDone ? "3 2.5" : undefined}
          style={{ opacity: isDone ? 0.65 : 1 }}
          className="transition-[stroke,opacity] duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        />
        <path
          d="M234 56.3 240.5 60 234 63.7"
          stroke={isDone ? "#d9534f" : "#a77858"}
          strokeWidth={1.65}
          style={{ opacity: isDone ? 0.65 : 1 }}
          className="transition-[stroke,opacity] duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        />

        {/* Conditional write guard */}
        <g>
          <rect
            x={162}
            y={36}
            width={42}
            height={34}
            rx={8}
            fill="var(--apricot-bg)"
            stroke="#383942"
            strokeWidth={1.4}
          />
          <text
            x={183}
            y={50.5}
            textAnchor="middle"
            fontSize={9}
            fontWeight={700}
            fill="var(--apricot-ink)"
            fontFamily={FONT_MONO}
          >
            DDB
          </text>
          <text
            x={183}
            y={62}
            textAnchor="middle"
            fontSize={8.4}
            fontWeight={600}
            fill="var(--apricot-ink)"
            fontFamily={FONT_MONO}
          >
            if v1
          </text>
        </g>

        {/* Commit / reject badges on paths */}
        <g
          ref={okBadgeRef}
          className="transition-opacity duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{
            opacity: isDone ? 1 : 0,
            transformBox: "fill-box",
            transformOrigin: "center",
          }}
        >
          <circle
            cx={222}
            cy={32}
            r={7.8}
            fill="var(--mint-bg)"
            stroke="#1b7f69"
            strokeWidth={1.4}
          />
          <path
            d="M218.8 32.2 221.2 34.6 225.6 29.8"
            stroke="var(--mint-ink)"
            strokeWidth={1.7}
          />
        </g>

        <g
          ref={noBadgeRef}
          className="transition-opacity duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{
            opacity: isDone ? 1 : 0,
            transformBox: "fill-box",
            transformOrigin: "center",
          }}
        >
          <circle
            cx={222}
            cy={74}
            r={7.8}
            fill="var(--danger-bg)"
            stroke="#d9534f"
            strokeWidth={1.4}
          />
          <path
            d="M219.3 71.3 224.7 76.7M224.7 71.3 219.3 76.7"
            stroke="#b42318"
            strokeWidth={1.6}
          />
        </g>

        {/* Volunteer A */}
        <g>
          <rect
            x={10}
            y={11}
            width={132}
            height={38}
            rx={8.5}
            fill={isDone ? "#f2fbf8" : "var(--surface)"}
            stroke={isDone ? "#1b7f69" : "#383942"}
            strokeWidth={1.4}
            className="transition-[fill,stroke] duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          />
          <circle
            cx={22.5}
            cy={25}
            r={3.5}
            fill="var(--apricot-deep)"
            stroke="#383942"
            strokeWidth={1.25}
          />
          <path
            d="M17.5 35.8q5-4.2 10 0"
            stroke="#383942"
            strokeWidth={1.25}
          />
          <text
            x={32}
            y={26.5}
            fontSize={10.5}
            fontWeight={700}
            fill="var(--ink)"
            fontFamily={FONT_SANS}
          >
            Volunteer A
          </text>
          <text
            x={32}
            y={40}
            fontSize={9}
            fontWeight={600}
            fill="var(--apricot-text)"
            fontFamily={FONT_SANS}
            className="transition-opacity duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isDone ? 0 : 1 }}
          >
            claim · if v1
          </text>
          <text
            x={32}
            y={40}
            fontSize={9}
            fontWeight={700}
            fill="var(--mint-ink)"
            fontFamily={FONT_SANS}
            className="transition-opacity duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isDone ? 1 : 0 }}
          >
            Committed · v2
          </text>
        </g>

        {/* Volunteer B */}
        <g
          className="transition-opacity duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: isDone ? 0.88 : 1 }}
        >
          <rect
            x={10}
            y={57}
            width={132}
            height={38}
            rx={8.5}
            fill={isDone ? "#fff6f5" : "var(--surface)"}
            stroke={isDone ? "#d9534f" : "#383942"}
            strokeWidth={1.4}
            className="transition-[fill,stroke] duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          />
          <circle
            cx={22.5}
            cy={71}
            r={3.5}
            fill="var(--apricot-deep)"
            stroke="#383942"
            strokeWidth={1.25}
          />
          <path
            d="M17.5 81.8q5-4.2 10 0"
            stroke="#383942"
            strokeWidth={1.25}
          />
          <text
            x={32}
            y={72.5}
            fontSize={10.5}
            fontWeight={700}
            fill="var(--ink)"
            fontFamily={FONT_SANS}
          >
            Volunteer B
          </text>
          <text
            x={32}
            y={86}
            fontSize={9}
            fontWeight={600}
            fill="var(--apricot-text)"
            fontFamily={FONT_SANS}
            className="transition-opacity duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isDone ? 0 : 1 }}
          >
            claim · if v1
          </text>
          <text
            x={32}
            y={86}
            fontSize={8}
            fontWeight={700}
            fill="#b42318"
            fontFamily={FONT_SANS}
            className="transition-opacity duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isDone ? 1 : 0 }}
          >
            Rejected · already claimed
          </text>
        </g>

        {/* Delhi shelter */}
        <g>
          <rect
            x={245}
            y={14}
            width={124}
            height={78}
            rx={9.5}
            fill={isDone ? "var(--mint-bg)" : "var(--apricot-bg)"}
            stroke={isDone ? "#1b7f69" : "#383942"}
            strokeWidth={1.45}
            className="transition-[fill,stroke] duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          />
          <path
            d="M255 31.5 262.5 25.3l7.5 6.2"
            stroke="#383942"
            strokeWidth={1.6}
          />
          <path
            d="M257 30.5v6.6h11v-6.6"
            fill="var(--apricot-deep)"
            stroke="var(--apricot-ink)"
            strokeWidth={1.2}
          />
          <text
            x={275}
            y={34}
            fontSize={10.8}
            fontWeight={700}
            fill="var(--ink)"
            fontFamily={FONT_SANS}
          >
            Delhi shelter
          </text>
          <text
            x={255}
            y={56.5}
            fontSize={10.2}
            fontWeight={600}
            fill="var(--muted-ink)"
            fontFamily={FONT_SANS}
          >
            20 blankets
          </text>

          {/* Idle v1 state */}
          <g
            className="transition-opacity duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isDone ? 0 : 1 }}
          >
            <rect
              x={329}
              y={44}
              width={30}
              height={18}
              rx={5.5}
              fill="var(--apricot-deep)"
              stroke="var(--apricot-border)"
              strokeWidth={1}
            />
            <text
              x={344}
              y={56.2}
              textAnchor="middle"
              fontSize={9.8}
              fontWeight={700}
              fill="var(--apricot-ink)"
              fontFamily={FONT_MONO}
            >
              v1
            </text>
            <text
              x={255}
              y={79}
              fontSize={9.2}
              fontWeight={600}
              fill="var(--apricot-ink)"
              fontFamily={FONT_SANS}
            >
              Open · awaiting claim
            </text>
          </g>

          {/* Done v2 state */}
          <g
            className="transition-opacity duration-[200ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ opacity: isDone ? 1 : 0 }}
          >
            <rect
              x={329}
              y={44}
              width={30}
              height={18}
              rx={5.5}
              fill="var(--mint-deep)"
              stroke="var(--mint-stroke)"
              strokeWidth={1}
            />
            <text
              x={344}
              y={56.2}
              textAnchor="middle"
              fontSize={9.8}
              fontWeight={700}
              fill="var(--mint-ink)"
              fontFamily={FONT_MONO}
            >
              v2
            </text>
            <text
              x={255}
              y={79}
              fontSize={9.2}
              fontWeight={700}
              fill="var(--mint-ink)"
              fontFamily={FONT_SANS}
            >
              Exact · 1 claim (20)
            </text>
          </g>
        </g>
      </g>
    </svg>
  );

  if (isCard) {
    return (
      <div
        data-lab="sevalink"
        data-state={raceState}
        className="@container relative grid h-[184px] grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 border-b border-[var(--apricot-border)] bg-[var(--apricot-bg)] px-[9px] py-[7px] @[460px]:h-[176px] @[460px]:grid-cols-[auto_minmax(0,1fr)] @[460px]:grid-rows-[auto_minmax(0,1fr)] @[460px]:gap-y-[7px] @[460px]:px-[11px] @[460px]:pt-[9px] @[460px]:pb-[8px]"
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
      data-lab="sevalink"
      data-state={raceState}
      className="@container flex h-full w-full min-w-0 flex-col justify-between gap-2.5 bg-[var(--apricot-bg)] p-3.5 sm:gap-3 sm:p-[18px] sm:pb-4"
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
      <p className="m-0 text-[12.5px] leading-[1.4] font-normal text-[var(--apricot-text)] [text-wrap:pretty]">
        Run a concurrent claim race to see DynamoDB conditional versioning prevent double pickup.
      </p>
    </div>
  );
}
