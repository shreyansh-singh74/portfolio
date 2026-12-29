"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/**
 * Giant two-line pixel wordmark filled with a lightweight 4x4 Bayer ordered-dither
 * canvas in Signal Red + Swiss Paper — inspired by Florian Boelter's hero craft,
 * using zero heavy WebGL dependencies and respecting prefers-reduced-motion.
 */
export function DitherWordmark() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1, y: -1, active: false });
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });
    if (!maskCtx) return;

    let raf = 0;
    let cell = 4;
    let cols = 0;
    let rows = 0;
    let maskData = new Uint8Array(0);
    let width = 0;
    let height = 0;

    function rebuildMask() {
      if (!wrap || !canvas || !ctx || !maskCtx) return;
      const rect = wrap.getBoundingClientRect();
      width = Math.max(280, Math.floor(rect.width));
      const isNarrow = width < 520;
      const line1 = "SHREYANSH";
      const line2 = "SINGH";
      const cs = getComputedStyle(document.body);
      const pixelFont = cs.getPropertyValue("--font-silkscreen").trim() || "Silkscreen";

      // Measure actual Silkscreen glyph width so "SHREYANSH" never clips at any viewport
      let fontSize = Math.min(width / (isNarrow ? 6.0 : 6.7), 132);
      maskCtx.font = `700 ${fontSize}px ${pixelFont}, monospace`;
      const measured = maskCtx.measureText(line1).width;
      if (measured > width * 0.99) {
        fontSize = fontSize * ((width * 0.99) / measured);
      }

      const lineHeight = fontSize * 0.94;
      height = Math.ceil(lineHeight * 2 + fontSize * 0.18);

      cell = isNarrow ? 3 : 4;
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      maskCanvas.width = cols;
      maskCanvas.height = rows;
      maskCtx.clearRect(0, 0, cols, rows);
      maskCtx.fillStyle = "#000";
      maskCtx.textAlign = "left";
      maskCtx.textBaseline = "top";

      const scaledSize = fontSize / cell;
      maskCtx.font = `700 ${scaledSize}px ${pixelFont}, monospace`;
      maskCtx.fillText(line1, 0, scaledSize * 0.04);
      maskCtx.fillText(line2, 0, lineHeight / cell + scaledSize * 0.04);

      const img = maskCtx.getImageData(0, 0, cols, rows).data;
      maskData = new Uint8Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        maskData[i] = img[i * 4 + 3] > 90 ? 1 : 0;
      }
    }

    function draw(t: number) {
      if (!ctx) return;
      const dark = resolvedTheme === "dark";
      const ink = dark ? "#FAFAFA" : "#0E0E10";
      const zinc = dark ? "#A1A1AA" : "#52525B";
      const baseDot = dark ? "rgba(250, 250, 250, 0.28)" : "rgba(14, 14, 16, 0.24)";

      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      const pCol = ptr.x / cell;
      const pRow = ptr.y / cell;
      const time = t * 0.00055;

      for (let y = 0; y < rows; y++) {
        const ny = y / Math.max(1, rows);
        const by = BAYER_4X4[y & 3];
        for (let x = 0; x < cols; x++) {
          if (!maskData[y * cols + x]) continue;
          const nx = x / Math.max(1, cols);

          // Organic diagonal drift field kept high enough so every letter stays 100% legible
          let field =
            0.74 +
            0.22 * Math.sin(nx * 4.8 + time * 1.4 + Math.cos(ny * 3.4 - time)) +
            0.12 * Math.cos(ny * 5.8 - time * 1.0 + nx * 2.1);

          // Subtle pointer ripple (reveals crisp zinc shimmer near cursor)
          let near = false;
          if (ptr.active) {
            const dx = x - pCol;
            const dy = y - pRow;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 18) {
              near = dist < 11;
              field += (1 - dist / 18) * 0.32;
            }
          }

          const threshold = (by[x & 3] + 0.5) / 16;
          if (field > threshold + 0.06) {
            ctx.fillStyle = near ? zinc : ink;
            ctx.fillRect(x * cell, y * cell, cell - 0.55, cell - 0.55);
          } else {
            ctx.fillStyle = baseDot;
            ctx.fillRect(x * cell, y * cell, cell - 0.85, cell - 0.85);
          }
        }
      }
    }

    function loop(now: number) {
      draw(now);
      if (!reduced) raf = requestAnimationFrame(loop);
    }

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        rebuildMask();
        draw(performance.now());
      }, 80);
    };

    const onMove = (e: PointerEvent) => {
      if (!wrap) return;
      const r = wrap.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - r.left,
        y: e.clientY - r.top,
        active: true,
      };
    };

    const onLeave = () => {
      pointerRef.current.active = false;
    };

    // Wait for Silkscreen webfont before rasterizing the mask
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      rebuildMask();
      draw(0);
      if (!reduced) raf = requestAnimationFrame(loop);
    });

    window.addEventListener("resize", onResize);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [resolvedTheme]);

  return (
    <div ref={wrapRef} className="relative w-full select-none">
      <h1 className="sr-only">Shreyansh Singh</h1>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block w-full"
        style={{ minHeight: "108px" }}
      />
      <noscript>
        <div className="font-pixel text-[clamp(2.4rem,9vw,6.8rem)] font-bold leading-[0.92] text-accent-primary">
          SHREYANSH
          <br />
          SINGH
        </div>
      </noscript>
    </div>
  );
}
