"use client";

/**
 * Locked Component 01 Wordmark — English ("Shreyansh Singh", optical .microS paths
 * for navbar size) & Devanagari ("श्रेयांश सिंह").
 *
 * Source lock: shreyansh-wordmark-b1.html
 * SHA-256: be12c5287fe3666eb020558558969484f796a7f017e02fe47af2b72371db64c9
 *
 * Hindi lettering adapted from Mukta.
 * Copyright (c) 2014, Girish Dalvi, Ek Type. All rights reserved.
 * Licensed under the SIL Open Font License, Version 1.1 (http://scripts.sil.org/OFL).
 */

import { useEffect, useRef, useState } from "react";

const EASE_OUT = "cubic-bezier(0.23,1,0.32,1)";

const MICRO_S_PATH =
  "M81.6 13.8L68 27.4C61 19.9 51.9 15.9 41.7 15.9C30.6 15.9 23.8 20.2 23.8 27.4C23.8 34.6 29.9 37.6 40.7 40L47 41.45L31.9 56.45L29 55.8C12.8 52.1 4.8 43.7 4.8 29.7C4.8 11 20 -1.7 42 -1.7C59 -1.7 71.8 3.7 81.6 13.8Z M0 85L13.6 71.4C21 80.1 30.7 84.6 42 84.6C54.7 84.6 62.3 80.1 62.3 72.8C62.3 65.6 56.2 62.6 45.4 60.2L43.3 59.7L58.4 44.6C73.3 48.1 81.3 56.5 81.3 70.5C81.3 89.2 65.1 102 40.9 102C23.2 102 8.6 95.7 0 85Z";

interface WordmarkProps {
  className?: string;
}

export function Wordmark({ className = "" }: WordmarkProps) {
  const sigRef = useRef<HTMLButtonElement | null>(null);
  const englishRef = useRef<SVGSVGElement | null>(null);
  const hindiRef = useRef<SVGSVGElement | null>(null);
  const [shownScript, setShownScript] = useState<0 | 1>(0);

  useEffect(() => {
    const sig = sigRef.current;
    const english = englishRef.current;
    const hindi = hindiRef.current;
    if (!sig || !english || !hindi) return;

    const layers: [SVGSVGElement, SVGSVGElement] = [english, hindi];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover:hover) and (pointer:fine)");

    let shown: 0 | 1 = 0;
    let base: 0 | 1 = 0;
    let goal: 0 | 1 = 0;
    let generation = 0;
    let active: Animation[] = [];
    let hoverTime: ReturnType<typeof setTimeout> | undefined;
    let manual = false;

    const stopTimers = () => {
      if (hoverTime !== undefined) {
        clearTimeout(hoverTime);
        hoverTime = undefined;
      }
    };

    const halt = () => {
      generation += 1;
      for (const anim of active) {
        anim.cancel();
      }
      active = [];
    };

    const reveal = (n: 0 | 1) => {
      layers.forEach((el, i) => {
        el.style.display = n === i ? "block" : "none";
      });
      shown = n;
      setShownScript(n);
    };

    const settle = (n: 0 | 1 = shown) => {
      // Both initials start together. Shaped syllables remain whole in Devanagari.
      const parts = layers[n].querySelectorAll(".word");
      parts.forEach((part) => {
        const units = part.querySelectorAll(".unit");
        units.forEach((unit, i) => {
          const relative = i / Math.max(units.length - 1, 1);
          const offset = n ? -88 : 13;
          active.push(
            unit.animate(
              [
                { opacity: 0, transform: `translateY(${offset}px)` },
                { opacity: 1, transform: "translateY(0px)" },
              ],
              {
                duration: 140,
                easing: EASE_OUT,
                delay: 60 * relative,
                fill: "backwards",
              },
            ),
          );
        });
      });
    };

    const change = async (n: 0 | 1, instant = false) => {
      const noMotion =
        reduced.matches || instant || typeof sig.animate !== "function";
      if (n === goal && !noMotion) return;
      goal = n;
      const previous = layers[shown];
      const opacity = window.getComputedStyle(previous).opacity;
      halt();
      if (noMotion || n === shown) {
        reveal(n);
        return;
      }
      const token = generation;
      const away = previous.animate(
        [
          { opacity, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(-5%)" },
        ],
        { duration: 100, easing: "ease", fill: "both" },
      );
      active.push(away);
      try {
        await away.finished;
      } catch {
        return;
      }
      if (generation !== token) return;
      reveal(n);
      away.cancel();
      active = [];
      settle(n);
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (!hover.matches || event.pointerType !== "mouse") return;
      stopTimers();
      manual = false;
      hoverTime = setTimeout(() => {
        void change((1 - base) as 0 | 1);
      }, 125);
    };

    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      stopTimers();
      manual = false;
      void change(base);
    };

    const onClick = (event: MouseEvent) => {
      stopTimers();
      const key = event.detail === 0;
      const pointerType =
        "pointerType" in event
          ? (event as MouseEvent & { pointerType: string }).pointerType
          : "";
      if (
        hover.matches &&
        !key &&
        pointerType !== "touch" &&
        !manual &&
        goal !== base
      ) {
        base = goal;
      } else {
        base = (1 - base) as 0 | 1;
      }
      manual = true;
      void change(base, key);
    };

    const onReducedChange = () => {
      stopTimers();
      void change(base, true);
    };

    sig.addEventListener("pointerenter", onPointerEnter);
    sig.addEventListener("pointerleave", onPointerLeave);
    sig.addEventListener("click", onClick);
    reduced.addEventListener("change", onReducedChange);

    return () => {
      stopTimers();
      halt();
      sig.removeEventListener("pointerenter", onPointerEnter);
      sig.removeEventListener("pointerleave", onPointerLeave);
      sig.removeEventListener("click", onClick);
      reduced.removeEventListener("change", onReducedChange);
    };
  }, []);

  const isHindi = shownScript === 1;

  return (
    <button
      ref={sigRef}
      type="button"
      aria-pressed={isHindi}
      aria-label={
        isHindi
          ? "श्रेयांश सिंह. Switch to English"
          : "Shreyansh Singh. Switch to Hindi"
      }
      className={`relative grid h-[44px] w-[min(179px,calc(100%-126px))] shrink-0 cursor-pointer appearance-none place-items-center rounded-[6px] border-0 bg-transparent p-0 text-[var(--ink)] touch-manipulation select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus-ring)] sm:w-[179px] ${className}`}
    >
      <span
        className="pointer-events-none absolute inset-y-0 left-0 grid w-full place-items-center"
        aria-hidden="true"
      >
        <svg
          ref={englishRef}
          style={{ display: isHindi ? "none" : "block" }}
          className="pointer-events-none col-start-1 row-start-1 block h-auto w-full max-w-[179px] overflow-visible fill-current"
          xmlns="http://www.w3.org/2000/svg"
          width="1050"
          height="192"
          viewBox="-3 -32 1050 192"
          lang="en"
          fill="currentColor"
        >
          <g className="word">
            <g transform="translate(0,0)">
              <g className="unit">
                <path className="microS" d={MICRO_S_PATH} />
              </g>
            </g>
            <g transform="translate(90,0)">
              <g className="unit">
                <path d="M0 4.9L18 -2V39C22 31 30 26 41.5 26C58.5 26 68 37 68 56V100H50V58C50 46.8 45.1 41.5 36 41.5C25 41.5 18 49.2 18 61V100H0Z" />
              </g>
            </g>
            <g transform="translate(168,0)">
              <g className="unit">
                <path d="M0 100V28H17.8V43.5C21.4 32.6 29.2 26 41 26H46L42 45H38C25.7 45 18.4 53.2 18.4 68.6V100Z" />
              </g>
            </g>
            <g transform="translate(213,0)">
              <g className="unit">
                <path d="M72 68H17.7C19.2 80.2 27 86.8 38 86.8C47.1 86.8 52.7 82.9 57.2 77.2L70 86.2C63.6 96.1 52.3 102 37.7 102C15.4 102 0 86 0 64.3C0 42.7 15.2 26 37 26C58.6 26 72.3 40.9 72.3 63.1Z M18.1 56.1H54C52.9 46.5 46.5 40.3 36.9 40.3C27.5 40.3 20.2 46 18.1 56.1Z" />
              </g>
            </g>
            <g transform="translate(286,0)">
              <g className="unit">
                <path d="M0 28H20.1L39.1 80.2L56.5 28H76L46.8 105.3C40.9 120.8 33.2 129.8 15.6 129.8H7.7L13.6 113.7H17C24 113.7 27.8 110 30.2 103.6L30.8 101.9Z" />
              </g>
            </g>
            <g transform="translate(362,0)">
              <g className="unit">
                <path d="M57.3 28H74.8V100H57.3V90.3C52.6 97.6 44.9 102 34.3 102C14.6 102 0 86.4 0 64C0 41.8 14.6 26 34.6 26C45.2 26 52.9 30.4 57.3 37.6Z M57.3 64C57.3 50.9 49 42 37.3 42C25.6 42 18 51.1 18 64C18 77 25.6 86.1 37.3 86.1C49 86.1 57.3 77.1 57.3 64Z" />
              </g>
            </g>
            <g transform="translate(447,0)">
              <g className="unit">
                <path d="M0 28H18V39C22 31 30 26 41.5 26C58.5 26 68 37 68 56V100H50V58C50 46.8 45.1 41.5 36 41.5C25 41.5 18 49.2 18 61V100H0Z" />
              </g>
            </g>
            <g transform="translate(522,0)">
              <g className="unit">
                <path d="M61 38.6L49.4 49.2C45.2 43.7 38.9 40.8 31.4 40.8C23.8 40.8 19.8 43.5 19.8 47.5C19.8 51.4 23.5 53.3 32.4 55.1L41.5 57C56.6 60 63 66.4 63 78.1C63 92.5 50.4 102 31.8 102C17 102 6 97.2 -1 87.8L10.9 76.5C16.5 83.6 23.9 87.3 32.5 87.3C40.7 87.3 45.2 84.4 45.2 80.1C45.2 76.7 42.6 74.4 33 72.5L23.9 70.6C9.5 67.5 2.2 61.4 2.2 49.7C2.2 35.7 14.5 26 31.9 26C44.7 26 54.5 30.1 61 38.6Z" />
              </g>
            </g>
            <g transform="translate(591,0)">
              <g className="unit">
                <path d="M0 4.9L18 -2V39C22 31 30 26 41.5 26C58.5 26 68 37 68 56V100H50V58C50 46.8 45.1 41.5 36 41.5C25 41.5 18 49.2 18 61V100H0Z" />
              </g>
            </g>
          </g>
          <g className="word">
            <g transform="translate(697,0)">
              <g className="unit">
                <path className="microS" d={MICRO_S_PATH} />
              </g>
            </g>
            <g transform="translate(787,0)">
              <g className="unit">
                <path d="M0 28H18V100H0Z M-1 17.2V10C-1 2.2 2.6 -1.5 10.8 -1.5H19V5.7C19 13.5 15.4 17.2 7.2 17.2Z" />
              </g>
            </g>
            <g transform="translate(816,0)">
              <g className="unit">
                <path d="M0 28H18V39C22 31 30 26 41.5 26C58.5 26 68 37 68 56V100H50V58C50 46.8 45.1 41.5 36 41.5C25 41.5 18 49.2 18 61V100H0Z" />
              </g>
            </g>
            <g transform="translate(891,0)">
              <g className="unit">
                <path d="M57.3 28H74.8V94.4C74.8 117.6 60.8 130.3 36.2 130.3C22.5 130.3 10.4 126.1 2.9 118.4L13.9 106.6C19.4 112.1 26.9 115.2 36 115.2C49.8 115.2 57 108.6 57 95.5V88.7C51.8 95.8 43.9 99.5 34.1 99.5C14.6 99.5 0 84.5 0 62.9C0 41.2 14.6 26 34.6 26C45.2 26 52.9 30.4 57.3 37.6Z M57.3 62.7C57.3 50.3 49 41.7 37.3 41.7C25.6 41.7 18 50.5 18 62.7C18 75.4 25.6 83.8 37.3 83.8C49 83.8 57.3 75.1 57.3 62.7Z" />
              </g>
            </g>
            <g transform="translate(976,0)">
              <g className="unit">
                <path d="M0 4.9L18 -2V39C22 31 30 26 41.5 26C58.5 26 68 37 68 56V100H50V58C50 46.8 45.1 41.5 36 41.5C25 41.5 18 49.2 18 61V100H0Z" />
              </g>
            </g>
          </g>
        </svg>

        <svg
          ref={hindiRef}
          style={{ display: isHindi ? "block" : "none" }}
          className="pointer-events-none col-start-1 row-start-1 block h-auto w-full max-w-[179px] overflow-visible fill-current"
          xmlns="http://www.w3.org/2000/svg"
          width="1050"
          height="192"
          viewBox="-3 -32 1050 192"
          lang="hi"
          fill="currentColor"
        >
          <g transform="translate(232.992,117.957) scale(0.145669,-0.145669)">
            <g className="word">
              <g className="unit">
                <path
                  transform="translate(0,0)"
                  d="M418 487Q418 462 411.0 439.5Q404 417 393.5 398.5Q383 380 369.5 366.0Q356 352 344 343Q358 337 376.5 331.5Q395 326 414.0 321.5Q433 317 451.0 314.5Q469 312 484 312V639H690V545H607V0H484V186L171 -6L98 97L360 231V235Q338 240 312.0 249.0Q286 258 260 275Q228 258 181.0 240.0Q134 222 62 201L3 309Q57 323 101.0 338.0Q145 353 192 376Q240 399 266.0 425.0Q292 451 292 490Q292 519 277.0 535.5Q262 552 237 552Q215 552 198.5 537.5Q182 523 182 495Q182 473 191.5 457.5Q201 442 215 429L129 380Q101 402 84.0 431.5Q67 461 67 503Q67 531 79.5 557.0Q92 583 114.5 603.5Q137 624 169.0 636.0Q201 648 241 648Q281 648 313.5 635.5Q346 623 369.0 601.0Q392 579 405.0 550.0Q418 521 418 487Z"
                />
                <path
                  transform="translate(680,0)"
                  d="M-482 877Q-463 887 -436.0 893.0Q-409 899 -379 899Q-300 899 -247.0 859.0Q-194 819 -158 751L-82 607H-173L-223 682Q-256 733 -287.5 758.5Q-319 784 -368 784Q-388 784 -407.5 779.5Q-427 775 -443 769Z"
                />
              </g>
              <g className="unit">
                <path
                  transform="translate(680,0)"
                  d="M529 545V0H406V152Q395 143 363.5 132.0Q332 121 281 121Q234 121 188.5 135.0Q143 149 106.5 180.5Q70 212 47.5 262.5Q25 313 25 385L47 386Q110 389 141.5 408.0Q173 427 173 472Q173 494 164.0 512.5Q155 531 142 545H-10V639H611V545ZM406 263V545H267Q279 531 288.5 507.5Q298 484 298 456Q298 422 286.5 396.0Q275 370 255.5 352.5Q236 335 210.0 325.0Q184 315 155 312Q156 295 165.5 278.0Q175 261 192.0 248.0Q209 235 233.0 227.0Q257 219 288 219Q334 219 364.0 233.5Q394 248 406 263Z"
                />
                <path
                  transform="translate(1281,0)"
                  d="M65 545H-10V639H263V545H188V0H65ZM53 701V758Q53 846 140 846H201V791Q201 701 114 701Z"
                />
              </g>
              <g className="unit">
                <path
                  transform="translate(1534,0)"
                  d="M506 545H470V639H711V545H629V0H506ZM228 648Q318 648 371.0 595.0Q424 542 424 449Q424 399 408.0 356.5Q392 314 365.5 280.0Q339 246 304.0 222.0Q269 198 232 185L396 56L299 -21L126 152Q108 152 87.5 158.0Q67 164 50.5 176.0Q34 188 23.0 206.5Q12 225 12 251Q12 269 18.0 282.5Q24 296 33.5 305.0Q43 314 54.5 318.5Q66 323 76 323L139 269Q172 276 201.0 293.0Q230 310 252.0 334.5Q274 359 287.0 390.5Q300 422 300 459Q300 507 280.0 529.0Q260 551 229 551Q201 551 186.5 535.0Q172 519 172 496Q172 470 189.5 453.5Q207 437 234 431L188 353Q166 356 143.0 366.5Q120 377 100.5 395.0Q81 413 68.5 439.0Q56 465 56 499Q56 529 68.5 556.5Q81 584 103.5 604.0Q126 624 158.0 636.0Q190 648 228 648Z"
                />
              </g>
            </g>
            <g className="word">
              <g className="unit">
                <path
                  transform="translate(2500,0)"
                  d="M72 545H-10V639H66Q60 649 56.0 664.0Q52 679 52 697Q52 735 73.0 766.0Q94 797 132.0 819.5Q170 842 224.0 854.5Q278 867 343 867Q442 867 525.5 846.5Q609 826 676.5 793.0Q744 760 794.5 718.5Q845 677 878 635L889 622L816 567L804 580Q772 614 727.5 648.0Q683 682 626.0 708.5Q569 735 501.0 751.5Q433 768 355 768Q310 768 276.5 759.5Q243 751 221.0 736.5Q199 722 188.0 703.5Q177 685 177 665Q177 648 181 639H278V545H195V0H72Z"
                />
                <path
                  transform="translate(2768,0)"
                  d="M343 45 233 -20 50 255Q33 280 26.0 297.0Q19 314 19 330Q19 356 40.5 371.0Q62 386 98 386L115 364Q135 336 163 336Q193 336 212.5 359.0Q232 382 232 428Q232 468 220.0 498.0Q208 528 195 545H-10V639H707V545H624V0H501V237Q487 231 465.0 227.0Q443 223 409 223Q373 223 336.0 233.0Q299 243 272 260Q254 249 234.5 244.5Q215 240 196 240H189ZM395 324Q433 324 458.5 332.0Q484 340 501 354V545H320Q331 530 344.0 497.0Q357 464 357 416Q357 392 352.0 370.5Q347 349 339 332Q352 327 366.5 325.5Q381 324 395 324Z"
                />
                <path
                  transform="translate(3555,0)"
                  d="M-209 710V767Q-209 854 -121 854H-62V799Q-62 710 -149 710Z"
                />
              </g>
              <g className="unit">
                <path
                  transform="translate(3465,0)"
                  d="M350 -117Q282 -115 225.0 -98.5Q168 -82 126.0 -51.5Q84 -21 60.5 22.5Q37 66 37 123Q37 165 53.5 195.5Q70 226 88 241Q80 249 71.0 260.0Q62 271 54.0 285.0Q46 299 40.5 316.0Q35 333 35 353Q35 381 45.5 403.5Q56 426 74.0 441.5Q92 457 116.5 465.0Q141 473 169 473H292V545H-10V639H516V545H414V379H216Q192 379 176.0 368.5Q160 358 160 335Q160 321 165.5 308.5Q171 296 178 290Q217 306 268 306Q361 306 415.0 261.0Q469 216 469 139Q469 106 455.0 77.5Q441 49 427 37L330 84Q338 93 345.0 106.5Q352 120 352 136Q352 167 330.5 188.0Q309 209 263 209Q217 209 189.5 184.5Q162 160 162 118Q162 56 218.0 21.5Q274 -13 376 -21Z"
                />
              </g>
            </g>
          </g>
        </svg>
      </span>
    </button>
  );
}
