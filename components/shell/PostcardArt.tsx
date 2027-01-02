import { useId } from "react";

export interface PostcardArtProps {
  copied?: boolean;
  variant?: "desktop" | "mobile";
}

const POSTCARD_CSS = `
.pc-art-panel .pc-env-back,
.pc-art-panel .pc-plane,
.pc-art-panel .pc-card-front,
.pc-mobile-bar .pc-mini-plane {
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1);
  transform-origin: 0 0;
}
.pc-art-panel .pc-env-back {
  transform: translate(152px, 104px) rotate(5.5deg) translate(-152px, -104px);
}
.pc-art-panel .pc-plane {
  transform: translate(72px, 14px) rotate(-10deg);
}
.pc-mobile-bar .pc-mini-plane {
  transform: translate(26px, 14px) rotate(-6deg);
}

@media (hover: hover) and (pointer: fine) {
  .pc-art-panel:hover .pc-env-back {
    transform: translate(152px, 99px) rotate(6.8deg) translate(-152px, -104px);
  }
  .pc-art-panel:hover .pc-plane {
    transform: translate(77px, 11px) rotate(-6deg);
  }
}

.pc-art-panel[data-copied="true"] .pc-env-back {
  transform: translate(152px, 98px) rotate(7deg) translate(-152px, -104px);
}
.pc-art-panel[data-copied="true"] .pc-plane {
  transform: translate(78px, 10px) rotate(-6deg);
}
.pc-mobile-bar[data-copied="true"] .pc-mini-plane {
  transform: translate(30px, 11px) rotate(-3deg);
}

@media (prefers-reduced-motion: reduce) {
  .pc-art-panel[data-copied="true"] .pc-env-back,
  .pc-art-panel:hover .pc-env-back {
    transform: translate(152px, 104px) rotate(5.5deg) translate(-152px, -104px);
  }
  .pc-art-panel[data-copied="true"] .pc-plane,
  .pc-art-panel:hover .pc-plane {
    transform: translate(72px, 14px) rotate(-10deg);
  }
  .pc-mobile-bar[data-copied="true"] .pc-mini-plane {
    transform: translate(26px, 14px) rotate(-6deg);
  }
}
`;

export function PostcardArt({
  copied = false,
  variant = "desktop",
}: PostcardArtProps) {
  const uid = useId().replace(/:/g, "");
  const cardGradId = `pc-card-${uid}`;
  const mintEnvGradId = `pc-mint-env-${uid}`;
  const flapGradId = `pc-flap-${uid}`;
  const skyGradId = `pc-sky-${uid}`;
  const shadowFilterId = `pc-shadow-${uid}`;

  if (variant === "mobile") {
    return (
      <div
        className="pc-mobile-bar flex items-center justify-between gap-2.5 border-b border-[var(--mint-border)] bg-[var(--mint-bg)] px-4 py-[9px] select-none"
        data-copied={copied ? "true" : "false"}
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(rgba(36, 118, 98, 0.12) 0.9px, transparent 0.9px)",
          backgroundSize: "14px 14px",
        }}
      >
        <style>{POSTCARD_CSS}</style>

        <div className="inline-flex min-w-0 items-center rounded-[6px] border border-[var(--mint-border)] bg-[var(--surface)] px-2 py-[5px]">
          <span className="text-[10.5px] leading-none font-[660] tracking-[0.1em] text-[var(--mint-ink)]">
            AIR MAIL · MUMBAI, IN
          </span>
        </div>

        <svg
          className="h-[42px] w-[82px] shrink-0 overflow-visible"
          viewBox="0 0 92 48"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Tiny paper plane + trail */}
          <path
            d="M4 28c10-6 18-6 26-2"
            stroke="#7eaef6"
            strokeWidth="1.4"
            strokeDasharray="2.5 3.5"
          />
          <g className="pc-mini-plane">
            <path
              d="M1 8 17 2 11 14l-3-4Z"
              fill="var(--blue-deep)"
              stroke="#383942"
              strokeWidth="1.45"
            />
          </g>
          {/* Compact Mumbai Gateway of India Stamp */}
          <g transform="translate(52 4) rotate(3)">
            <rect
              x="0"
              y="0"
              width="34"
              height="39"
              rx="3.5"
              fill="var(--surface)"
              stroke="#383942"
              strokeWidth="1.6"
              strokeDasharray="2.8 2.2"
            />
            <rect
              x="3.5"
              y="3.5"
              width="27"
              height="32"
              rx="2"
              fill="var(--blue-deep)"
              stroke="#6c94d8"
              strokeWidth="1.05"
            />
            <circle
              cx="23.5"
              cy="10.5"
              r="3.5"
              fill="var(--apricot-deep)"
              stroke="#d98c57"
              strokeWidth="1.05"
            />
            <path
              d="M7.5 28.5V19h19v9.5Z"
              fill="#e5a676"
              stroke="var(--apricot-ink)"
              strokeWidth="1.15"
            />
            <path
              d="M14 28.5V23a3 3.2 0 0 1 6 0v5.5Z"
              fill="var(--blue-deep)"
              stroke="var(--apricot-ink)"
              strokeWidth="1.1"
            />
            <path
              d="M5 32q4.5-1.6 9 0t9 0 6 0"
              stroke="#4986e9"
              strokeWidth="1.35"
            />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="pc-art-panel relative flex flex-col items-center justify-between gap-2 border-l border-[var(--mint-border)] bg-[var(--mint-bg)] p-5 pb-[18px] select-none"
      data-copied={copied ? "true" : "false"}
      aria-hidden="true"
      style={{
        backgroundImage:
          "radial-gradient(rgba(36, 118, 98, 0.13) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <style>{POSTCARD_CSS}</style>

      <div className="self-start rounded-[6px] border border-[var(--mint-border)] bg-[var(--surface)] px-2 py-[5px] text-[10.5px] leading-none font-[650] tracking-[0.11em] text-[var(--mint-text)]">
        AIR MAIL · BOM
      </div>

      <svg
        className="h-auto w-full max-w-[276px] overflow-visible"
        viewBox="0 0 288 232"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={cardGradId} x1="0" y1="0" x2=".18" y2="1">
            <stop offset="0" stopColor="var(--surface)" />
            <stop offset="1" stopColor="#f5f7fb" />
          </linearGradient>
          <linearGradient id={mintEnvGradId} x1="0" y1="0" x2=".3" y2="1">
            <stop offset="0" stopColor="#c9efe2" />
            <stop offset="1" stopColor="#9ad8c6" />
          </linearGradient>
          <linearGradient id={flapGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e8faf3" />
            <stop offset="1" stopColor="#c7eee0" />
          </linearGradient>
          <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d4e7ff" />
            <stop offset="1" stopColor="#f4f8ff" />
          </linearGradient>
          <filter
            id={shadowFilterId}
            x="-15%"
            y="-30%"
            width="130%"
            height="170%"
          >
            <feGaussianBlur stdDeviation="4.2" />
          </filter>
        </defs>

        {/* Soft ground shadow */}
        <ellipse
          cx="146"
          cy="204"
          rx="108"
          ry="12"
          fill="#184038"
          opacity=".12"
          filter={`url(#${shadowFilterId})`}
        />

        {/* Dotted flight trail + pastel blue paper plane */}
        <path
          className="pc-trail"
          d="M24 44c14-15 32-20 48-13"
          stroke="#7eaef6"
          strokeWidth="1.6"
          strokeDasharray="3 4.5"
        />
        <g className="pc-plane">
          <path
            d="M2 12 28 3 18 22l-5-6.5Z"
            fill="var(--blue-deep)"
            stroke="#383942"
            strokeWidth="1.7"
          />
          <path
            d="M28 3 13 15.5l.8 5.2 4.2-3.4"
            fill="#9bc0fa"
            stroke="#383942"
            strokeWidth="1.5"
          />
        </g>

        {/* Peeking Mint Envelope behind postcard */}
        <g className="pc-env-back">
          <rect
            x="64"
            y="42"
            width="184"
            height="118"
            rx="12"
            fill={`url(#${mintEnvGradId})`}
            stroke="#383942"
            strokeWidth="2.1"
          />
          <path
            d="M68 50q2-5 8-5h160q6 0 8 5l-82 54q-6 4-12 0Z"
            fill={`url(#${flapGradId})`}
            stroke="#383942"
            strokeWidth="1.9"
          />
          <path d="M77 48h158" stroke="var(--surface)" strokeWidth="1.8" opacity=".85" />
          {/* Subtle airmail corner stripes on the peeking envelope */}
          <path d="M214 48h10l-4 5h-10Z" fill="#95baff" />
          <path d="M228 48h9l-4 5h-9Z" fill="#f2ba8c" />
        </g>

        {/* Front Tactile Stamped Mumbai Postcard */}
        <g
          className="pc-card-front"
          transform="translate(136 132) rotate(-3.2) translate(-136 -132)"
        >
          {/* Slight thick card edge depth */}
          <rect
            x="33"
            y="74"
            width="206"
            height="126"
            rx="13"
            fill="#cfd6e3"
            stroke="#383942"
            strokeWidth="2.1"
          />
          {/* Crisp paper face */}
          <rect
            x="30"
            y="69"
            width="206"
            height="126"
            rx="13"
            fill={`url(#${cardGradId})`}
            stroke="#383942"
            strokeWidth="2.1"
          />
          {/* Inner top-left white highlight rim */}
          <path
            d="M36 164V81q0-7 7-7h178"
            stroke="var(--surface)"
            strokeWidth="2.6"
          />

          {/* Subtle top airmail stripe pills */}
          <g opacity=".92">
            <path d="M46 77h12l-4 5H42Z" fill="#94bcff" />
            <path d="M62 77h12l-4 5H58Z" fill="#a2dece" />
            <path d="M78 77h12l-4 5H74Z" fill="var(--apricot-stroke)" />
            <path d="M94 77h12l-4 5H90Z" fill="#d2bcf7" />
          </g>

          {/* Postcard center divider */}
          <path d="M134 90v90" stroke="#dfe4ea" strokeWidth="1.5" />

          {/* Left side: greeting badge + friendly correspondence lines */}
          <rect
            x="44"
            y="95"
            width="44"
            height="15"
            rx="7.5"
            fill="var(--mint-bg)"
            stroke="#85cbb7"
            strokeWidth="1.2"
          />
          <circle cx="52.5" cy="102.5" r="2.6" fill="#2e8b76" />
          <path d="M59 102.5h21" stroke="var(--mint-text)" strokeWidth="2.1" />

          <path d="M45 124h68" stroke="#383942" strokeWidth="2.2" opacity=".78" />
          <path d="M45 137h74" stroke="#98a2b2" strokeWidth="1.9" />
          <path d="M45 149h58" stroke="#b8c1cf" strokeWidth="1.9" />

          {/* Bottom-left miniature apricot sticker seal */}
          <g transform="translate(45 162)">
            <rect
              width="58"
              height="19"
              rx="6"
              fill="var(--apricot-bg)"
              stroke="#eab992"
              strokeWidth="1.25"
            />
            <circle
              cx="11"
              cy="9.5"
              r="4"
              fill="var(--apricot-stroke)"
              stroke="var(--apricot-ink)"
              strokeWidth="1.2"
            />
            <path
              d="M21 9.5h28"
              stroke="var(--apricot-ink)"
              strokeWidth="1.8"
              opacity=".82"
            />
          </g>

          {/* Right side: Perforated Mumbai Postage Stamp (Gateway of India + Arabian Sea) */}
          <g transform="translate(178 82)">
            {/* Scalloped white stamp backing */}
            <rect
              x="0"
              y="0"
              width="46"
              height="54"
              rx="4"
              fill="var(--surface)"
              stroke="#383942"
              strokeWidth="1.75"
              strokeDasharray="3.2 2.4"
            />
            {/* Inner stamp artwork frame */}
            <rect
              x="4.5"
              y="4.5"
              width="37"
              height="45"
              rx="2.5"
              fill={`url(#${skyGradId})`}
              stroke="#6c94d8"
              strokeWidth="1.15"
            />
            {/* Warm Mumbai sun */}
            <circle
              cx="31.5"
              cy="14"
              r="5"
              fill="var(--apricot-deep)"
              stroke="#d98c57"
              strokeWidth="1.15"
            />
            {/* Minimal Gateway of India silhouette */}
            <path
              d="M9.5 39V25.5h27V39Z"
              fill="#e5a676"
              stroke="var(--apricot-ink)"
              strokeWidth="1.25"
            />
            <path
              d="M12.5 25.5v-3.5h21v3.5"
              fill="var(--apricot-stroke)"
              stroke="var(--apricot-ink)"
              strokeWidth="1.2"
            />
            {/* Center dome & flanking minarets */}
            <path
              d="M19 22a4 3.6 0 0 1 8 0"
              fill="var(--apricot-deep)"
              stroke="var(--apricot-ink)"
              strokeWidth="1.2"
            />
            <path
              d="M11 25.5v-5.5m24 5.5v-5.5"
              stroke="var(--apricot-ink)"
              strokeWidth="1.5"
            />
            {/* Central Gateway Arch */}
            <path
              d="M18.5 39v-7.5a4.5 4.8 0 0 1 9 0V39Z"
              fill="#d4e7ff"
              stroke="var(--apricot-ink)"
              strokeWidth="1.2"
            />
            {/* Arabian Sea waves */}
            <path
              d="M5.5 43.2q5.5-2.2 11 0t11 0 11 0"
              stroke="#4986e9"
              strokeWidth="1.5"
            />
            <path
              d="M8.5 46.5q5-1.7 10 0t10 0 9 0"
              stroke="#7eaef6"
              strokeWidth="1.3"
            />
          </g>

          {/* Circular Mumbai Postmark Cancellation Stamp + Wavy Lines */}
          <g transform="translate(159 114)" opacity=".76">
            <circle
              cx="0"
              cy="0"
              r="15.5"
              fill="none"
              stroke="#2d7d6b"
              strokeWidth="1.35"
            />
            <circle
              cx="0"
              cy="0"
              r="11.4"
              fill="none"
              stroke="#2d7d6b"
              strokeWidth=".9"
              strokeDasharray="2 2"
            />
            <path d="M-8 -1.5h16M-6 2.5h12" stroke="var(--mint-text)" strokeWidth="1.3" />
            {/* Wavy postal cancellation lines crossing onto stamp */}
            <path
              d="M17 -6q5-2.6 10 0t10 0M17 -1q5-2.6 10 0t10 0M17 4q5-2.6 10 0t10 0"
              stroke="#2d7d6b"
              strokeWidth="1.2"
            />
          </g>

          {/* Right side ruled address lines */}
          <path d="M146 151h76" stroke="#c7d0da" strokeWidth="1.5" />
          <path d="M146 164h64" stroke="#c7d0da" strokeWidth="1.5" />
          <path d="M146 177h48" stroke="#c7d0da" strokeWidth="1.5" />
        </g>
      </svg>

      <div className="self-end rounded-[5px] bg-[var(--mint-bg)] px-1.5 py-0.5 text-[12px] leading-[1.2] font-[540] tracking-[-0.01em] text-[var(--mint-text)]">
        Shreyansh Singh · Mumbai
      </div>
    </div>
  );
}
