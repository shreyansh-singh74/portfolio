"use client";

import { useId, useRef, useState } from "react";

export type LabSize = "card" | "spotlight";

type SearchMode = "hnsw" | "exact";

interface VectorSearchLabProps {
  size?: LabSize;
}

const POINTS: ReadonlyArray<readonly [number, number]> = [
  [34, 74],   // 0: Q (start)
  [68, 44],   // 1
  [96, 62],   // 2: hop 1
  [78, 88],   // 3
  [132, 24],  // 4
  [156, 44],  // 5: hop 2
  [136, 82],  // 6
  [188, 20],  // 7
  [202, 74],  // 8: hop 3
  [174, 90],  // 9
  [234, 24],  // 10
  [258, 48],  // 11: hop 4
  [242, 86],  // 12
  [288, 20],  // 13
  [294, 84],  // 14
  [316, 22],  // 15
  [338, 60],  // 16: hop 5 (match)
  [356, 86],  // 17
];

const HNSW_INDICES: readonly number[] = [0, 2, 5, 8, 11, 16];

const MESH_PAIRS: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [0, 3], [1, 2], [1, 4], [2, 3], [2, 6], [3, 6], [4, 5], [4, 7],
  [5, 6], [5, 7], [6, 8], [6, 9], [7, 10], [8, 9], [8, 10], [8, 12],
  [9, 12], [10, 11], [10, 13], [11, 12], [11, 13], [11, 14], [12, 14],
  [13, 15], [14, 16], [14, 17], [15, 16], [16, 17],
];

const MESH_PATH = MESH_PAIRS.map(
  ([a, b]) => `M${POINTS[a][0]} ${POINTS[a][1]}L${POINTS[b][0]} ${POINTS[b][1]}`
).join(" ");

const RAYS_PATH = POINTS.slice(1)
  .map(([x, y]) => `M${POINTS[0][0]} ${POINTS[0][1]}L${x} ${y}`)
  .join(" ");

const HNSW_PATH =
  "M" + HNSW_INDICES.map((idx) => `${POINTS[idx][0]} ${POINTS[idx][1]}`).join(" L");

const READOUTS: Record<SearchMode, string> = {
  hnsw: "HNSW · 6.5 ms · 90% recall@10",
  exact: "Brute force · 13.0 ms · 100% exact",
};

const FONT_SANS = "var(--font-hanken), system-ui, sans-serif";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function VectorSearchLab({ size = "spotlight" }: VectorSearchLabProps) {
  const [mode, setMode] = useState<SearchMode>("hnsw");
  const readoutRef = useRef<HTMLSpanElement>(null);
  const routeRef = useRef<SVGPathElement>(null);

  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const titleId = `${safeId}-vx-title`;
  const clipId = `${safeId}-vx-clip`;

  const isCard = size === "card";
  const isHnsw = mode === "hnsw";

  function handleSelect(nextMode: SearchMode) {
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

    if (nextMode === "hnsw") {
      const routeEl = routeRef.current;
      if (routeEl && typeof routeEl.animate === "function") {
        routeEl.animate(
          [
            { opacity: 0.35, transform: "scale(0.99)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 190, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        );
      }
    }
  }

  const controls = (
    <div
      role="group"
      aria-label="VectoRex search mode toggle"
      className="inline-flex max-w-full flex-none items-center gap-0.5 rounded-[10px] border border-[var(--blue-border)] bg-[var(--surface)] p-0.5"
    >
      {(
        [
          ["hnsw", "HNSW (6.5 ms)"],
          ["exact", "Exact scan (13.0 ms)"],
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
              "min-h-[40px] sm:min-h-[36px] cursor-pointer touch-manipulation select-none whitespace-nowrap rounded-[7.5px] px-2 min-[360px]:px-2.5 text-[11.5px] sm:text-[12px] leading-[1.15] font-semibold tracking-[-0.01em] [-webkit-tap-highlight-color:transparent]",
              "transition-[background-color,color,box-shadow,scale,transform] duration-[150ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:active:scale-100",
              active
                ? "bg-[var(--surface)] text-[var(--blue-ink)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                : "text-[var(--blue-text)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--surface)] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[var(--blue-ink)]",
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
        "inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full border border-[var(--blue-border)] bg-[var(--surface)] font-semibold tabular-nums text-[var(--blue-ink)] whitespace-nowrap overflow-hidden text-ellipsis",
        "transition-[background-color,border-color,color] duration-[170ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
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
        Vector search graph comparing 5-hop HNSW path against 18-point exact scan
      </title>
      <defs>
        <clipPath id={clipId}>
          <rect x="3" y="3" width="374" height="100" rx="10" />
        </clipPath>
      </defs>

      <rect
        x="3"
        y="3"
        width="374"
        height="100"
        rx="10"
        fill="var(--surface)"
        fillOpacity={0.86}
        stroke="var(--blue-border)"
        strokeWidth={1.2}
      />

      <g clipPath={`url(#${clipId})`}>
        <g stroke="#e6f0ff" strokeWidth={1}>
          <path d="M98 4v98M190 4v98M282 4v98M4 37h372M4 70h372" />
        </g>

        <path
          d={MESH_PATH}
          stroke="#bcd4f9"
          strokeWidth={1.1}
          className="transition-opacity duration-[190ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: isHnsw ? 1 : 0.22 }}
        />

        {/* Exact brute-force scan layer */}
        <g
          className="transition-opacity duration-[190ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{
            opacity: isHnsw ? 0 : 1,
            pointerEvents: isHnsw ? "none" : "auto",
          }}
        >
          <path
            d={RAYS_PATH}
            stroke="#5b8de2"
            strokeWidth={1.1}
            strokeDasharray="2.6 3"
            opacity={0.65}
          />
          {POINTS.slice(1).map(([x, y], index) => (
            <circle
              key={`scan-${index}`}
              cx={x}
              cy={y}
              r={4.3}
              fill="var(--blue-stroke)"
              stroke="var(--blue-ink)"
              strokeWidth={1.35}
            />
          ))}
        </g>

        {/* All 18 vector points */}
        <g>
          {POINTS.map(([x, y], index) => (
            <circle
              key={`pt-${index}`}
              cx={x}
              cy={y}
              r={3.4}
              fill="var(--blue-deep)"
              stroke="#8db2ed"
              strokeWidth={1.1}
            />
          ))}
        </g>

        {/* 5-hop HNSW traversal layer */}
        <g
          className="transition-opacity duration-[190ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{
            opacity: isHnsw ? 1 : 0,
            pointerEvents: isHnsw ? "auto" : "none",
          }}
        >
          <path
            d={HNSW_PATH}
            stroke="var(--blue-stroke)"
            strokeWidth={7}
            opacity={0.55}
          />
          <path
            ref={routeRef}
            d={HNSW_PATH}
            stroke="var(--blue-ink)"
            strokeWidth={2.5}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
          {HNSW_INDICES.slice(1, -1).map((idx) => (
            <circle
              key={`hop-${idx}`}
              cx={POINTS[idx][0]}
              cy={POINTS[idx][1]}
              r={4.6}
              fill="var(--surface)"
              stroke="var(--blue-ink)"
              strokeWidth={1.7}
            />
          ))}
          <circle
            cx={338}
            cy={60}
            r={10.5}
            stroke="#4986e9"
            strokeWidth={1.5}
            strokeDasharray="3 2.5"
          />
          <circle
            cx={338}
            cy={60}
            r={5.8}
            fill="#2b6be6"
            stroke="#1e3f7a"
            strokeWidth={1.5}
          />
          <rect
            x={320}
            y={33}
            width={36}
            height={15}
            rx={4.5}
            fill="var(--blue-bg)"
            stroke="var(--blue-border)"
            strokeWidth={1}
          />
          <text
            x={338}
            y={43.5}
            textAnchor="middle"
            fontSize={9.2}
            fontWeight={700}
            fill="var(--blue-ink)"
            fontFamily={FONT_SANS}
          >
            top-k
          </text>
        </g>

        {/* Query origin node */}
        <g>
          <circle
            cx={34}
            cy={74}
            r={8}
            fill="var(--surface)"
            stroke="#383942"
            strokeWidth={1.5}
          />
          <text
            x={34}
            y={77.4}
            textAnchor="middle"
            fontSize={10}
            fontWeight={700}
            fill="#383942"
            fontFamily={FONT_SANS}
          >
            Q
          </text>
        </g>

        {/* Mode count badges */}
        <g
          className="transition-opacity duration-[190ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: isHnsw ? 1 : 0 }}
        >
          <rect
            x={12}
            y={10}
            width={82}
            height={18}
            rx={5.5}
            fill="var(--blue-bg)"
            stroke="var(--blue-border)"
            strokeWidth={1}
          />
          <text
            x={53}
            y={22.2}
            textAnchor="middle"
            fontSize={9.4}
            fontWeight={600}
            fill="var(--blue-ink)"
            fontFamily={FONT_SANS}
          >
            5 hops · 6/18
          </text>
        </g>

        <g
          className="transition-opacity duration-[190ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{ opacity: isHnsw ? 0 : 1 }}
        >
          <rect
            x={12}
            y={10}
            width={92}
            height={18}
            rx={5.5}
            fill="var(--blue-deep)"
            stroke="var(--blue-stroke)"
            strokeWidth={1}
          />
          <text
            x={58}
            y={22.2}
            textAnchor="middle"
            fontSize={9.4}
            fontWeight={600}
            fill="#1e3f7a"
            fontFamily={FONT_SANS}
          >
            18/18 scanned
          </text>
        </g>
      </g>
    </svg>
  );

  if (isCard) {
    return (
      <div
        data-lab="vectorex"
        data-state={mode}
        className="@container relative grid h-[184px] grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 border-b border-[var(--blue-border)] bg-[var(--blue-bg)] px-[9px] py-[7px] @[460px]:h-[176px] @[460px]:grid-cols-[auto_minmax(0,1fr)] @[460px]:grid-rows-[auto_minmax(0,1fr)] @[460px]:gap-y-[7px] @[460px]:px-[11px] @[460px]:pt-[9px] @[460px]:pb-[8px]"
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
      data-lab="vectorex"
      data-state={mode}
      className="@container flex h-full w-full min-w-0 flex-col justify-between gap-2.5 bg-[var(--blue-bg)] p-3.5 sm:gap-3 sm:p-[18px] sm:pb-4"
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
      <p className="m-0 text-[12.5px] leading-[1.4] font-normal text-[var(--blue-text)] [text-wrap:pretty]">
        Toggle search mode to compare 5-hop graph traversal against a full 18-point linear scan.
      </p>
    </div>
  );
}
