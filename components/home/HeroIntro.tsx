"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

type Topic = "search" | "speech";

const WAVE_HEIGHTS = [
  2, 5, 10, 7, 15, 23, 12, 4, 8, 5, 3, 7, 11, 15, 7, 21, 18, 8, 3,
] as const;

const GRAPH_NODES: ReadonlyArray<readonly [number, number, number]> = [
  [30, 79, 4.5],
  [49, 42, 4.5],
  [70, 65, 4.5],
  [91, 46, 4.5],
  [113, 64, 5],
];

const NODE_DELAYS = [0, 86, 153, 222, 287] as const;

function ExtArrowIcon() {
  return (
    <svg
      className="ext-arrow h-[14px] w-[14px] flex-none fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round]"
      strokeWidth={1.85}
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M4.75 11.25 11.25 4.75M5.75 4.75h5.5v5.5" />
    </svg>
  );
}

function LensDoodle({ pressed }: { pressed: boolean }) {
  return (
    <svg
      viewBox="0 0 54 50"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-[1.25em] w-[1.25em] flex-none self-center transition-transform duration-[170ms] ease-[var(--ease-out)] ${
        pressed
          ? "[transform:translateY(-0.06em)_rotate(6deg)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:translateY(-0.075em)_rotate(7deg)]"
          : "[transform:rotate(-6deg)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:translateY(-0.075em)_rotate(7deg)]"
      } motion-reduce:[transform:rotate(-6deg)] motion-reduce:group-hover:[transform:rotate(-6deg)]`}
    >
      <path d="M33.5 31.8 46 43" stroke="#254478" strokeWidth="10" />
      <path d="M33.5 31.5 46 42.7" stroke="#5488ea" strokeWidth="7.3" />
      <path d="m38.4 34.6 8.35 7.6" stroke="#95baff" strokeWidth="1.8" />
      <path d="M30.5 30l4.7 4.1" stroke="#446395" strokeWidth="6" />
      <circle
        cx="22.5"
        cy="20.5"
        r="17.7"
        fill="#7ea8f4"
        stroke="#254478"
        strokeWidth="1.8"
      />
      <circle
        cx="22.5"
        cy="20.5"
        r="14.1"
        fill="#e6f4ff"
        stroke="#3963ab"
        strokeWidth="1.4"
      />
      <path d="M11 19q1.7-8.4 10.6-9.5" stroke="white" strokeWidth="3" />
      <g>
        <path d="m15 25 6-7.5 8 3.5" stroke="#6898ee" strokeWidth="1.9" />
        <g fill="#2c61bb">
          <circle cx="15" cy="25" r="2.2" />
          <circle cx="21" cy="17.5" r="2.5" />
          <circle cx="29" cy="21" r="2.2" />
        </g>
      </g>
    </svg>
  );
}

function MicDoodle({ pressed }: { pressed: boolean }) {
  return (
    <svg
      viewBox="0 0 48 50"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-[1.25em] w-[1.08em] flex-none self-center transition-transform duration-[170ms] ease-[var(--ease-out)] ${
        pressed
          ? "[transform:translateY(-0.06em)_rotate(6deg)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:translateY(-0.075em)_rotate(7deg)]"
          : "[transform:rotate(-6deg)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:translateY(-0.075em)_rotate(7deg)]"
      } motion-reduce:[transform:rotate(-6deg)] motion-reduce:group-hover:[transform:rotate(-6deg)]`}
    >
      <path d="M24 36v9M15 46h18" stroke="#29564d" strokeWidth="4" />
      <g transform="rotate(9 24 33)">
        <rect
          x="13.6"
          y="2.3"
          width="20.8"
          height="30"
          rx="10.4"
          fill="#80d6c1"
          stroke="#215a4c"
          strokeWidth="1.85"
        />
        <path
          d="M17.2 19v-6a7.1 7.1 0 0 1 6.7-7.2"
          stroke="#caffea"
          strokeWidth="2.4"
        />
        <path
          d="M14.2 12h5.4M14.2 17h5.4M14.2 22h5.4M28.4 12h5.4M28.4 17h5.4M28.4 22h5.4"
          stroke="#287566"
          strokeWidth="1.65"
        />
        <path
          d="M8.5 21.3v2.2a15.5 14 0 0 0 31 0v-2.2"
          stroke="#1b574e"
          strokeWidth="3.3"
        />
        <path
          d="M8.5 21.3v2.2a15.5 14 0 0 0 31 0v-2.2"
          stroke="#87d5c2"
          strokeWidth=".95"
        />
      </g>
    </svg>
  );
}

export function HeroIntro() {
  const [topic, setTopic] = useState<Topic>("search");
  const [drawTick, setDrawTick] = useState<{
    mode: Topic;
    press: boolean;
    continuing: boolean;
    seq: number;
  }>({
    mode: "search",
    press: false,
    continuing: false,
    seq: 0,
  });

  const topicRef = useRef<Topic>("search");
  const playingRef = useRef<Animation[]>([]);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const routeRef = useRef<SVGPathElement | null>(null);
  const nodeRefs = useRef<Array<SVGCircleElement | null>>([]);
  const haloRef = useRef<SVGCircleElement | null>(null);
  const barRefs = useRef<Array<SVGPathElement | null>>([]);
  const keyRef = useRef<SVGRectElement | null>(null);

  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const frontId = `${uid}-front`;
  const edgeId = `${uid}-edge`;
  const glassId = `${uid}-glass`;
  const pixelId = `${uid}-pixel`;
  const keysId = `${uid}-keys`;
  const blurId = `${uid}-blur`;

  const clearHover = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const stopScreen = useCallback(() => {
    for (const anim of playingRef.current) {
      anim.cancel();
    }
    playingRef.current = [];
  }, []);

  const play = useCallback(
    (
      el: Element | null | undefined,
      frames: Keyframe[],
      ms: number,
      delay = 0,
      ease = "cubic-bezier(0.23, 1, 0.32, 1)",
    ) => {
      if (!el || typeof el.animate !== "function") return;
      playingRef.current.push(
        el.animate(frames, {
          duration: ms,
          delay,
          easing: ease,
          fill: "backwards",
        }),
      );
    },
    [],
  );

  const draw = useCallback(
    (mode: Topic, press: boolean, continuing: boolean) => {
      if (typeof window === "undefined") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!continuing) stopScreen();

      if (press) {
        play(
          keyRef.current,
          [
            { transform: "translateY(0px)" },
            { transform: "translateY(1.6px)" },
            { transform: "translateY(0px)" },
          ],
          160,
          0,
          "ease-in-out",
        );
      }
      if (continuing) return;

      if (mode === "search") {
        play(
          routeRef.current,
          [
            { strokeDasharray: "1 1", strokeDashoffset: "1" },
            { strokeDasharray: "1 1", strokeDashoffset: "0" },
          ],
          345,
          0,
          "cubic-bezier(0.3, 0.1, 0.35, 1)",
        );
        nodeRefs.current.forEach((node, i) => {
          play(
            node,
            [
              { opacity: 0.08, transform: "scale(0.54)" },
              { opacity: 1, transform: "scale(1)" },
            ],
            150,
            NODE_DELAYS[i] ?? 0,
          );
        });
        play(
          haloRef.current,
          [
            { opacity: 0, transform: "scale(0.56)" },
            { opacity: 1, transform: "scale(1.12)", offset: 0.68 },
            { opacity: 0.65, transform: "scale(1)" },
          ],
          240,
          275,
        );
      } else {
        barRefs.current.forEach((bar, i) => {
          play(
            bar,
            [
              { transform: "scaleY(0.14)" },
              { transform: "scaleY(1.15)", offset: 0.42 },
              { transform: "scaleY(0.79)", offset: 0.72 },
              { transform: "scaleY(1)" },
            ],
            290,
            10 * i,
            "ease-in-out",
          );
        });
      }
    },
    [play, stopScreen],
  );

  useEffect(() => {
    if (drawTick.seq === 0) return;
    draw(drawTick.mode, drawTick.press, drawTick.continuing);
  }, [drawTick, draw]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const motionPref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => stopScreen();
    motionPref.addEventListener("change", onMotionChange);
    return () => {
      clearHover();
      stopScreen();
      motionPref.removeEventListener("change", onMotionChange);
    };
  }, [clearHover, stopScreen]);

  const setScreen = useCallback((mode: Topic, press = false) => {
    const changed = topicRef.current !== mode;
    const continuing =
      !changed &&
      playingRef.current.some(
        (a) =>
          a.playState === "running" &&
          (a.effect as KeyframeEffect | null)?.target !== keyRef.current,
      );
    if (continuing && !press) return;

    if (changed) {
      topicRef.current = mode;
      setTopic(mode);
    }
    setDrawTick((prev) => ({ mode, press, continuing, seq: prev.seq + 1 }));
  }, []);

  const handleTermPointerEnter = useCallback(
    (mode: Topic, e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType !== "mouse") return;
      if (
        typeof window === "undefined" ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        return;
      }
      clearHover();
      if (topicRef.current !== mode) {
        hoverTimerRef.current = setTimeout(() => {
          hoverTimerRef.current = null;
          setScreen(mode, false);
        }, 135);
      }
    },
    [clearHover, setScreen],
  );

  const handleTermPointerLeave = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === "mouse") {
        clearHover();
      }
    },
    [clearHover],
  );

  const handleTermClick = useCallback(
    (mode: Topic) => {
      clearHover();
      setScreen(mode, true);
    },
    [clearHover, setScreen],
  );

  const handleComputerClick = useCallback(() => {
    clearHover();
    setScreen(topicRef.current === "search" ? "speech" : "search", true);
  }, [clearHover, setScreen]);

  const isSearch = topic === "search";
  const isSpeech = topic === "speech";

  return (
    <section
      className="w-full [container-type:inline-size]"
      data-topic={topic}
      aria-label="Introduction"
    >
      <div className="mx-auto grid w-full max-w-[1080px] grid-cols-1 gap-y-4 py-[18px] md:grid-cols-[61%_35%] md:items-center md:gap-x-[4%] md:gap-y-0 md:pt-[clamp(28px,4.4cqi,52px)] md:pb-[clamp(14px,2.8cqi,32px)]">
        {/* Left copy + synced project notes */}
        <div className="min-w-0">
          <h1 className="font-display m-0 p-0 text-[clamp(16px,6.15cqi,28px)] leading-[1.42] font-[535] tracking-[-0.033em] text-[var(--ink)] md:text-[clamp(26px,4.18cqi,45px)] md:leading-[1.41] md:tracking-[-0.036em]">
            <span className="block">I’m a developer in Mumbai.</span>{" "}
            <span className="block">
              I built a{" "}
              <button
                type="button"
                data-mode="search"
                aria-pressed={isSearch}
                aria-controls="hero-computer hero-project-notes"
                onPointerEnter={(e) => handleTermPointerEnter("search", e)}
                onPointerLeave={handleTermPointerLeave}
                onClick={() => handleTermClick("search")}
                className="group relative inline-flex cursor-pointer items-baseline gap-[0.14em] whitespace-nowrap align-baseline leading-[inherit] text-inherit [touch-action:manipulation] [-webkit-tap-highlight-color:transparent]"
              >
                <LensDoodle pressed={isSearch} />
                <span className="relative isolate inline-block">
                  search engine
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-[0.16em] -z-10 h-[0.15em] rounded-[70%_35%_60%_25%] bg-[var(--blue-stroke)] transition-transform duration-[180ms] ease-[var(--ease-out)] ${
                      isSearch
                        ? "[transform:rotate(-1.2deg)_scaleY(1.68)]"
                        : "[transform:rotate(-1.2deg)]"
                    } [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:rotate(-1.2deg)_scaleY(1.85)] group-focus-visible:[transform:rotate(-1.2deg)_scaleY(1.85)] group-active:[transform:rotate(-1.2deg)_scaleY(1.85)]`}
                  />
                </span>
              </button>
            </span>{" "}
            <span className="block">
              and a{" "}
              <button
                type="button"
                data-mode="speech"
                aria-pressed={isSpeech}
                aria-controls="hero-computer hero-project-notes"
                onPointerEnter={(e) => handleTermPointerEnter("speech", e)}
                onPointerLeave={handleTermPointerLeave}
                onClick={() => handleTermClick("speech")}
                className="group relative inline-flex cursor-pointer items-baseline gap-[0.14em] whitespace-nowrap align-baseline leading-[inherit] text-inherit [touch-action:manipulation] [-webkit-tap-highlight-color:transparent]"
              >
                <MicDoodle pressed={isSpeech} />
                <span className="relative isolate inline-block">
                  pronunciation coach
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-[0.16em] -z-10 h-[0.15em] rounded-[70%_35%_60%_25%] bg-[var(--mint-stroke)] transition-transform duration-[180ms] ease-[var(--ease-out)] ${
                      isSpeech
                        ? "[transform:rotate(-1.2deg)_scaleY(1.68)]"
                        : "[transform:rotate(-1.2deg)]"
                    } [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:rotate(-1.2deg)_scaleY(1.85)] group-focus-visible:[transform:rotate(-1.2deg)_scaleY(1.85)] group-active:[transform:rotate(-1.2deg)_scaleY(1.85)]`}
                  />
                </span>
              </button>
              .
            </span>
          </h1>

          {/* Zero-shift synced pastel project note deck */}
          <div
            id="hero-project-notes"
            className="mt-[15px] grid md:mt-[clamp(16px,2.2cqi,22px)] md:max-w-[580px]"
          >
            {/* VectoRex note */}
            <div
              data-panel="search"
              aria-hidden={!isSearch}
              inert={!isSearch}
              className={`col-start-1 row-start-1 flex flex-col justify-between gap-2.5 rounded-[13px] bg-[var(--blue-bg)] px-[15px] py-[13px] text-[14.5px] leading-[1.44] font-[470] tracking-[-0.012em] text-[var(--blue-text)] md:gap-[11px] md:px-[18px] md:pt-[15px] md:pb-[14px] md:text-[clamp(14.5px,1.55cqi,16px)] ${
                isSearch
                  ? "visible translate-y-0 scale-100 opacity-100 [transition:opacity_180ms_var(--ease-out),transform_180ms_var(--ease-out),visibility_0s_linear_0s]"
                  : "pointer-events-none invisible translate-y-[4px] scale-[0.985] opacity-0 motion-reduce:translate-y-0 motion-reduce:scale-100 [transition:opacity_150ms_var(--ease-out),transform_150ms_var(--ease-out),visibility_0s_linear_150ms]"
              }`}
            >
              <p className="m-0 p-0 [text-wrap:pretty]">
                My C++ engine, <strong className="font-[690]">VectoRex</strong>,
                searched 100,000 vectors in 6.5 ms. It found 9 of the 10 closest
                matches on average.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://github.com/shreyansh-singh74/VectoRex"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View VectoRex on GitHub (opens in a new tab)"
                  className="group inline-flex min-h-[40px] items-center gap-[5px] rounded-[9px] border border-[var(--blue-border)] bg-[var(--surface)] px-[13px] py-2 text-[14px] leading-[1.2] font-semibold tracking-[-0.01em] text-[var(--blue-ink)] no-underline shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[background-color,border-color,color,transform] duration-[150ms] ease-[var(--ease-out)] [touch-action:manipulation] [-webkit-tap-highlight-color:transparent] active:scale-[0.97] motion-reduce:active:scale-100 md:min-h-[34px] md:px-3 md:py-1.5 md:text-[13.5px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--blue-stroke)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--blue-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue-text)]"
                >
                  <span>View on GitHub</span>
                  <ExtArrowIcon />
                </a>
              </div>
            </div>

            {/* TalkFlow note */}
            <div
              data-panel="speech"
              aria-hidden={!isSpeech}
              inert={!isSpeech}
              className={`col-start-1 row-start-1 flex flex-col justify-between gap-2.5 rounded-[13px] bg-[var(--mint-bg)] px-[15px] py-[13px] text-[14.5px] leading-[1.44] font-[470] tracking-[-0.012em] text-[var(--mint-text)] md:gap-[11px] md:px-[18px] md:pt-[15px] md:pb-[14px] md:text-[clamp(14.5px,1.55cqi,16px)] ${
                isSpeech
                  ? "visible translate-y-0 scale-100 opacity-100 [transition:opacity_180ms_var(--ease-out),transform_180ms_var(--ease-out),visibility_0s_linear_0s]"
                  : "pointer-events-none invisible translate-y-[4px] scale-[0.985] opacity-0 motion-reduce:translate-y-0 motion-reduce:scale-100 [transition:opacity_150ms_var(--ease-out),transform_150ms_var(--ease-out),visibility_0s_linear_150ms]"
              }`}
            >
              <p className="m-0 p-0 [text-wrap:pretty]">
                I wrote <strong className="font-[690]">TalkFlow’s</strong>{" "}
                speech analysis in Python. It heard “zat” in the audio even when
                the transcript said “that.”
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://talk-flow-black.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Try TalkFlow live demo (opens in a new tab)"
                  className="group inline-flex min-h-[40px] items-center gap-[5px] rounded-[9px] border border-[var(--mint-border)] bg-[var(--surface)] px-[13px] py-2 text-[14px] leading-[1.2] font-semibold tracking-[-0.01em] text-[var(--mint-ink)] no-underline shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[background-color,border-color,color,transform] duration-[150ms] ease-[var(--ease-out)] [touch-action:manipulation] [-webkit-tap-highlight-color:transparent] active:scale-[0.97] motion-reduce:active:scale-100 md:min-h-[34px] md:px-3 md:py-1.5 md:text-[13.5px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--mint-stroke)] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--mint-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mint-text)]"
                >
                  <span>Try TalkFlow</span>
                  <ExtArrowIcon />
                </a>
                <a
                  href="https://github.com/shreyansh-singh74/TalkFlow"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View TalkFlow source on GitHub (opens in a new tab)"
                  className="group inline-flex min-h-[40px] items-center gap-[5px] rounded-[9px] px-3 py-2 text-[14px] leading-[1.2] font-[570] tracking-[-0.01em] text-[var(--mint-text)] no-underline transition-[background-color,color,transform] duration-[150ms] ease-[var(--ease-out)] [touch-action:manipulation] [-webkit-tap-highlight-color:transparent] active:scale-[0.97] motion-reduce:active:scale-100 md:min-h-[34px] md:px-2.5 md:py-1.5 md:text-[13.5px] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[var(--mint-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mint-text)]"
                >
                  <span>GitHub</span>
                  <ExtArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right (top on mobile) retro computer workstation */}
        <button
          id="hero-computer"
          type="button"
          onClick={handleComputerClick}
          aria-label={
            isSpeech
              ? "Show the search path and VectoRex note"
              : "Show the speech waveform and TalkFlow note"
          }
          className="group order-first w-[clamp(136px,51cqi,182px)] cursor-pointer justify-self-center transition-transform duration-[160ms] ease-[var(--ease-out)] [touch-action:manipulation] [-webkit-tap-highlight-color:transparent] active:scale-[0.98] motion-reduce:active:scale-100 md:order-none md:w-full md:max-w-[304px]"
        >
          <svg
            className="h-auto w-full overflow-visible"
            aria-hidden="true"
            viewBox="0 0 304 248"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <defs>
              <linearGradient id={frontId} x1="0" y1="0" x2=".7" y2="1">
                <stop stopColor="var(--surface)" />
                <stop offset="1" stopColor="var(--line-soft)" />
              </linearGradient>
              <linearGradient id={edgeId} x1="0" y1="0" x2=".5" y2="1">
                <stop stopColor="#dadcee" />
                <stop offset="1" stopColor="#a8abc5" />
              </linearGradient>
              <linearGradient id={glassId} x2=".23" y2="1">
                <stop stopColor="#212838" />
                <stop offset="1" stopColor="#343f52" />
              </linearGradient>
              <pattern
                id={pixelId}
                patternUnits="userSpaceOnUse"
                width="10"
                height="10"
              >
                <circle cx="3" cy="4" r=".85" fill="#b7caf7" opacity=".22" />
              </pattern>
              <pattern
                id={keysId}
                patternUnits="userSpaceOnUse"
                width="12"
                height="9"
              >
                <rect
                  x=".5"
                  y="1"
                  width="10.2"
                  height="7"
                  rx="1.6"
                  fill="#fefeff"
                  stroke="#626376"
                  strokeWidth=".9"
                />
              </pattern>
              <filter id={blurId}>
                <feGaussianBlur stdDeviation="4" />
              </filter>
            </defs>

            <ellipse
              cx="151"
              cy="209"
              rx="116"
              ry="16"
              transform="rotate(3 151 209)"
              fill="#242439"
              opacity=".13"
              filter={`url(#${blurId})`}
            />
            <path
              d="M203 159c76-16 75 11 63 17-12 7-34 2-33 16"
              stroke="#4c4e5c"
              strokeWidth="2.3"
            />
            <path
              d="M82 136v44q0 5 5 5l111 9q4 .3 8-1l29-12q3-1 3-4v-32Z"
              fill={`url(#${edgeId})`}
              stroke="#404352"
              strokeWidth="2.1"
            />
            <path
              d="M83 170v10q0 4 5 4l110 9 3-14"
              fill="#cccee0"
              stroke="#606371"
              strokeWidth="1.1"
            />
            <path
              d="M82 162l116 14 42-13v11l-40 13-117-9Z"
              fill="#595a75"
              opacity=".4"
            />
            <path
              d="M72 29 113 17q5-1 10-.6l113 8q10 1 10 12l-1 120q0 6-5 9l-35 14Z"
              fill={`url(#${edgeId})`}
              stroke="#383942"
              strokeWidth="2.1"
            />
            <path
              d="M76 28 115 17q4-1 11-.2l110 8q5 .5 7 4l-42 14Z"
              fill="#f3f3fd"
            />
            <path d="m209 40 32-10" stroke="#666979" strokeWidth="1.5" />
            <path
              d="M235 33v122q0 6-3.5 12"
              stroke="#777993"
              strokeWidth="1.65"
            />
            <path
              d="M218 61v22m4-23v22m4-23v22m4-24v22M218 140v18m4-19v18m4-20v18m4-19v18"
              stroke="#515366"
              strokeWidth="2.2"
            />

            <g transform="matrix(1 .075 0 1 66 26)">
              <rect
                x="0"
                y="0"
                width="145"
                height="144"
                rx="11"
                fill={`url(#${frontId})`}
                stroke="#383942"
                strokeWidth="2.2"
              />
              <path
                d="M4 87V12q0-8 8-8h118"
                stroke="var(--surface)"
                strokeWidth="3"
              />
              <rect
                x="11"
                y="10.5"
                width="123"
                height="98"
                rx="12"
                fill="#b2b5ca"
                stroke="#6b6e86"
                strokeWidth="1.5"
              />
              <path
                d="M12 101 22 91h101l10 10q-2 6-9 6H22q-8 0-10-6Z"
                fill="#fbfbff"
              />
              <path
                d="M24 19q46-3 97 0 6 1 7 9 2 32 0 63-1 9-9 10-47 2-94 0-8-1-8-10-2-30 0-63 0-7 7-9Z"
                fill={`url(#${glassId})`}
                stroke="#25262f"
                strokeWidth="2.5"
              />
              <rect
                x="18"
                y="20"
                width="108"
                height="80"
                rx="8"
                fill={`url(#${pixelId})`}
              />

              {/* VectoRex HNSW graph screen */}
              <g style={{ display: isSearch ? undefined : "none" }}>
                <g stroke="#788fb6" strokeWidth="1.1" opacity=".58">
                  <path d="m21 61 11-28 24 12 21-17 17 26 25-12m-96 5 23 23 22-7 11 26 25-16 16 14M32 33l14 37L30 84m26-39-10 25m48-16L79 89m15-35 10 19 15-31M68 63l9-35" />
                </g>
                <path
                  ref={routeRef}
                  pathLength={1}
                  d="M30 79 49 42l21 23 21-19 22 18"
                  stroke="#91baff"
                  strokeWidth="3.4"
                />
                <g fill="#c1dbff" stroke="#3f68bb" strokeWidth="1.6">
                  {GRAPH_NODES.map(([cx, cy, r], idx) => (
                    <circle
                      key={`${cx}-${cy}`}
                      ref={(el) => {
                        nodeRefs.current[idx] = el;
                      }}
                      cx={cx}
                      cy={cy}
                      r={r}
                      style={{
                        transformBox: "fill-box",
                        transformOrigin: "center",
                      }}
                    />
                  ))}
                </g>
                <circle
                  ref={haloRef}
                  cx="113"
                  cy="64"
                  r="9"
                  stroke="#9dc2ff"
                  opacity=".65"
                  strokeWidth="1.4"
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                  }}
                />
              </g>

              {/* TalkFlow 19-bar speech waveform screen */}
              <g
                stroke="#85efce"
                strokeWidth="3.1"
                style={{ display: isSpeech ? undefined : "none" }}
              >
                {WAVE_HEIGHTS.map((h, i) => (
                  <path
                    key={i}
                    ref={(el) => {
                      barRefs.current[i] = el;
                    }}
                    d={`M${27 + i * 5} ${60 - h}v${2 * h}`}
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center",
                    }}
                  />
                ))}
              </g>

              <path
                d="M22 60V31q0-7 6-7l61-1Z"
                fill="var(--surface)"
                className="opacity-[0.038] transition-opacity duration-[160ms] ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-[0.11]"
              />
              <rect
                x="74"
                y="119"
                width="55"
                height="6"
                rx="2.8"
                fill="#75778a"
                stroke="#595b6b"
                strokeWidth="1.2"
              />
              <rect
                x="76"
                y="120"
                width="50"
                height="2.7"
                rx="1.3"
                fill="#252535"
              />
              <circle
                cx="126"
                cy="132.6"
                r="2"
                fill="#eff0f8"
                stroke="#5d5f73"
                strokeWidth="1.1"
              />
              <rect
                x="14"
                y="117"
                width="17"
                height="17"
                rx="4.5"
                fill="#fcfcff"
                stroke="#aaaabe"
              />
              <path
                d="M18 130 25 120m-3 10 6-9"
                stroke="#424455"
                strokeWidth="2.3"
              />
            </g>

            {/* Keyboard */}
            <g transform="translate(20 182) rotate(5.25)">
              <path
                d="M4 32v6q0 3 3 3h156q4 0 8-4l23-30v-7"
                fill="#afb2ca"
                stroke="#3a3a48"
                strokeWidth="2"
              />
              <path
                d="M29 0q2-3 6-3h154q8 0 4 6l-24 29q-2 3-6 3H8q-6 0-2-6Z"
                fill="#eef0ff"
                stroke="#3a3a48"
                strokeWidth="2"
              />
              <g transform="matrix(1 0 -.76 .82 37 0)">
                <rect
                  width="146"
                  height="37"
                  rx="3"
                  fill="#aaaec2"
                  stroke="#75778a"
                  strokeWidth="1.1"
                />
                <rect
                  width="146"
                  height="36"
                  rx="3"
                  fill={`url(#${keysId})`}
                />
                <rect
                  x="37"
                  y="27"
                  width="65"
                  height="8"
                  rx="2"
                  fill="white"
                  stroke="#606173"
                  strokeWidth="1.3"
                />
                <rect
                  x="133"
                  y="1"
                  width="11"
                  height="7"
                  rx="1.5"
                  fill="#bcacf0"
                  stroke="#595778"
                />
                <rect
                  ref={keyRef}
                  x="122"
                  y="10"
                  width="22"
                  height="7"
                  rx="1.5"
                  fill={isSpeech ? "#85dfc3" : "#94bcff"}
                  stroke="#595778"
                  className="transition-[fill] duration-[160ms] ease-out"
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                  }}
                />
              </g>
            </g>

            {/* Mouse */}
            <g transform="translate(240 208) rotate(26)">
              <rect
                x="-12"
                y="-18"
                width="26"
                height="38"
                rx="11"
                fill="#adb1c8"
                stroke="#424353"
                strokeWidth="1.9"
              />
              <rect
                x="-14"
                y="-19"
                width="25"
                height="35"
                rx="11"
                fill="#f6f6ff"
                stroke="#424353"
                strokeWidth="1.7"
              />
              <path
                d="M-13-5h23M-1-19v14"
                stroke="#555969"
                strokeWidth="1.6"
              />
            </g>
          </svg>
        </button>

        <span className="sr-only" role="status" aria-atomic="true">
          {isSpeech
            ? "Showing TalkFlow: Python pronunciation coach."
            : "Showing VectoRex: C++ vector search engine."}
        </span>
      </div>
    </section>
  );
}
