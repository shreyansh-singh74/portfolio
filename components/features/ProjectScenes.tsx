"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/types";

/**
 * Interactive VectoRex mini-scene: HNSW search sweep vs brute-force baseline
 * using the exact benchmarked values (100K 64-d vectors, 90% Recall@10, 13.0ms -> 6.5ms).
 */
export function VectoRexScene() {
  const [mode, setMode] = useState<"hnsw" | "exact">("hnsw");
  const isHnsw = mode === "hnsw";

  return (
    <div className="flex h-full flex-col justify-between gap-4 bg-paper-2/70 p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-meta text-[10.5px] uppercase tracking-[0.08em] text-subtle">
          100K × 64-d vectors
        </span>
        <div
          className="inline-flex rounded-md border border-border bg-surface p-0.5 font-mono-meta text-[10.5px]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setMode("hnsw")}
            className={`rounded px-2 py-0.5 transition-colors ${
              isHnsw
                ? "bg-foreground text-background"
                : "text-muted hover:text-foreground"
            }`}
          >
            HNSW
          </button>
          <button
            type="button"
            onClick={() => setMode("exact")}
            className={`rounded px-2 py-0.5 transition-colors ${
              !isHnsw
                ? "bg-foreground text-background"
                : "text-muted hover:text-foreground"
            }`}
          >
            Exact
          </button>
        </div>
      </div>

      {/* HNSW graph SVG */}
      <svg
        viewBox="0 0 280 96"
        className="w-full"
        aria-label="HNSW graph layer visualization"
      >
        {/* background grid edges */}
        <g stroke="var(--border-strong)" strokeWidth="1" fill="none">
          <line x1="28" y1="22" x2="95" y2="30" />
          <line x1="95" y1="30" x2="178" y2="18" />
          <line x1="178" y1="18" x2="250" y2="36" />
          <line x1="40" y1="74" x2="115" y2="66" />
          <line x1="115" y1="66" x2="196" y2="76" />
          <line x1="196" y1="76" x2="248" y2="64" />
          <line x1="95" y1="30" x2="115" y2="66" />
          <line x1="178" y1="18" x2="196" y2="76" />
          <line x1="28" y1="22" x2="40" y2="74" />
          <line x1="250" y1="36" x2="248" y2="64" />
        </g>

        {/* active search hops (functional color only inside demo) */}
        <g
          stroke={isHnsw ? "var(--ok)" : "var(--foreground)"}
          strokeWidth={isHnsw ? 2.2 : 1.1}
          strokeDasharray={isHnsw ? "none" : "3 3"}
          fill="none"
          className="transition-all duration-300"
        >
          {isHnsw ? (
            <>
              <line x1="28" y1="22" x2="95" y2="30" />
              <line x1="95" y1="30" x2="178" y2="18" />
              <line x1="178" y1="18" x2="196" y2="76" />
              <line x1="196" y1="76" x2="248" y2="64" />
            </>
          ) : (
            <>
              <line x1="28" y1="22" x2="40" y2="74" />
              <line x1="40" y1="74" x2="95" y2="30" />
              <line x1="95" y1="30" x2="115" y2="66" />
              <line x1="115" y1="66" x2="178" y2="18" />
              <line x1="178" y1="18" x2="250" y2="36" />
              <line x1="250" y1="36" x2="248" y2="64" />
              <line x1="115" y1="66" x2="196" y2="76" />
            </>
          )}
        </g>

        {[
          [28, 22, true],
          [95, 30, true],
          [178, 18, true],
          [250, 36, !isHnsw],
          [40, 74, !isHnsw],
          [115, 66, !isHnsw],
          [196, 76, true],
          [248, 64, true],
        ].map(([cx, cy, hot], i) => (
          <circle
            key={i}
            cx={cx as number}
            cy={cy as number}
            r={hot ? (i === 7 ? 5.5 : 4.2) : 3.2}
            fill={hot ? (isHnsw ? "var(--ok)" : "var(--foreground)") : "var(--surface)"}
            stroke={hot ? (isHnsw ? "var(--ok)" : "var(--foreground)") : "var(--border-strong)"}
            strokeWidth="1.5"
            className="transition-all duration-300"
          />
        ))}
      </svg>

      <div className="space-y-2 border-t border-border pt-3">
        <div className="flex items-baseline justify-between font-mono-meta text-xs">
          <span className="text-muted">Latency</span>
          <strong style={{ color: isHnsw ? "var(--ok)" : "var(--foreground)" }}>
            {isHnsw ? "6.5 ms" : "13.0 ms"}
          </strong>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: isHnsw ? "50%" : "100%",
              background: isHnsw ? "var(--ok)" : "var(--foreground)",
            }}
          />
        </div>
        <div className="flex justify-between font-mono-meta text-[10.5px] text-subtle">
          <span>Recall@10: {isHnsw ? "90%" : "100%"}</span>
          <span>.dat 0x56524558</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive TalkFlow mini-scene: Florian-style smooth scanner sweep across raw
 * waveform phonemes, catching "zat" (ð -> z) where transcript ASR gives a false pass.
 */
export function TalkFlowScene() {
  return (
    <div className="relative flex h-full flex-col justify-between gap-4 overflow-hidden bg-paper-2/70 p-5">
      <div className="flex items-center justify-between font-mono-meta text-[10.5px] uppercase tracking-[0.08em] text-subtle">
        <span>16 kHz PCM16</span>
        <span className="text-foreground">phoneme-CTC</span>
      </div>

      {/* Live waveform bars */}
      <div className="flex h-12 items-center justify-between gap-1" aria-hidden="true">
        {[0.3, 0.7, 0.5, 0.9, 0.4, 1, 0.65, 0.35, 0.85, 0.55, 0.95, 0.45, 0.75, 0.6, 0.4, 0.82, 0.5, 0.35].map(
          (h, i) => (
            <span
              key={i}
              className="voice-bar flex-1 rounded-full bg-foreground/75"
              style={{
                height: `${Math.round(h * 100)}%`,
                animationDelay: `${i * 75}ms`,
              }}
            />
          )
        )}
      </div>

      {/* Document scanner card */}
      <div className="relative overflow-hidden rounded-lg border border-border bg-surface p-3.5">
        <div
          className="talkflow-scan-band pointer-events-none absolute inset-x-0 top-0 h-16"
          style={{ background: "var(--scan-band)" }}
          aria-hidden="true"
        />
        <div className="font-mono-meta text-[10px] uppercase tracking-[0.08em] text-subtle">
          Sample check
        </div>
        <p className="mt-1.5 text-[15px] font-medium leading-snug text-foreground">
          try{" "}
          <span
            className="rounded px-1.5 py-0.5 underline decoration-2 underline-offset-4"
            style={{ background: "var(--demo-signal-soft)", color: "var(--demo-signal)", textDecorationColor: "var(--demo-signal)" }}
          >
            zat
          </span>{" "}
          phrase
        </p>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-meta text-[10.5px]">
          <span className="text-muted">ASR: &quot;that&quot; (false pass)</span>
          <span
            className="rounded px-1.5 py-0.5 font-semibold"
            style={{ background: "var(--demo-signal-soft)", color: "var(--demo-signal)" }}
          >
            ð → z flagged
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive SevaLink mini-scene: live simulated DynamoDB conditional write race
 * when two volunteers tap Claim on the same shelter needing 20 blankets.
 */
export function SevaLinkScene() {
  const [race, setRace] = useState<"idle" | "done">("idle");

  return (
    <div className="flex h-full flex-col justify-between gap-4 bg-paper-2/70 p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono-meta text-[10.5px] uppercase tracking-[0.08em] text-subtle">
          Simulated race
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setRace((r) => (r === "done" ? "idle" : "done"));
          }}
          className="font-mono-meta rounded-md border border-border-strong bg-surface px-2.5 py-1 text-[10.5px] font-medium text-foreground transition-colors hover:border-accent-primary hover:text-accent-primary"
        >
          {race === "done" ? "Reset" : "Run race"}
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 font-mono-meta text-xs">
          <span className="text-foreground">Volunteer A · claim(20)</span>
          <span
            className="rounded px-1.5 py-0.5 text-[10px] font-semibold"
            style={
              race === "done"
                ? { background: "var(--ok-soft)", color: "var(--ok)" }
                : { background: "var(--paper-2)", color: "var(--muted)" }
            }
          >
            {race === "done" ? "COMMITTED v2" : "READY"}
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 font-mono-meta text-xs">
          <span className="text-foreground">Volunteer B · claim(20)</span>
          <span
            className="rounded px-1.5 py-0.5 text-[10px] font-semibold"
            style={
              race === "done"
                ? { background: "var(--demo-signal-soft)", color: "var(--demo-signal)" }
                : { background: "var(--paper-2)", color: "var(--muted)" }
            }
          >
            {race === "done" ? "409 BLOCKED" : "READY"}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3 font-mono-meta text-[10.5px] text-subtle">
        <span>383 DUSIB shelters</span>
        <span className="text-foreground">
          {race === "done" ? "remaining: 0 (atomic)" : "ver = 1 · need = 20"}
        </span>
      </div>
    </div>
  );
}

/**
 * Compact FastCRUD PR #309 specimen visual: pre-query SQLAlchemy type guard.
 */
export function FastCrudScene() {
  return (
    <div className="flex h-full flex-col justify-between gap-4 bg-paper-2/70 p-5">
      <div className="flex items-center justify-between font-mono-meta text-[10.5px] uppercase tracking-[0.08em] text-subtle">
        <span>benavlabs/fastcrud</span>
        <span style={{ color: "var(--ok)" }}>● merged</span>
      </div>

      <div className="rounded-lg border border-border bg-surface p-3.5 font-mono-meta text-[11.5px] leading-relaxed">
        <div className="text-subtle"># cursor guard before SQL execute</div>
        <div className="mt-1 flex items-center justify-between text-foreground">
          <span>INT32(2147483647)</span>
          <span style={{ color: "var(--ok)" }}>PASS</span>
        </div>
        <div className="mt-1 flex items-center justify-between text-foreground">
          <span>INT32(9999999999)</span>
          <span style={{ color: "var(--demo-signal)" }}>422 GUARD</span>
        </div>
        <div className="mt-1 flex items-center justify-between text-muted">
          <span>datetime · UUID · INT64</span>
          <span className="text-subtle">TYPED</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3 font-mono-meta text-[10.5px] text-subtle">
        <span>PR #309 · 8 files</span>
        <span className="text-foreground">+687 / -8 lines</span>
      </div>
    </div>
  );
}

export function renderProjectScene(id: string) {
  switch (id) {
    case "vectorex":
      return <VectoRexScene />;
    case "talkflow":
      return <TalkFlowScene />;
    case "sevalink":
      return <SevaLinkScene />;
    case "fastcrud":
      return <FastCrudScene />;
    default:
      return null;
  }
}

/**
 * Florian-inspired ExpandedWindow overlay for inspecting any project in place
 * with Escape handling and zero page reload.
 */
export function ExpandedWindow({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const scene = renderProjectScene(project.id);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="window-title"
      onClick={onClose}
    >
      <div
        className="window-sheet max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-strong bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Window chrome bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface/95 px-5 py-3.5 backdrop-blur-sm">
          <div className="flex items-center gap-2.5 font-mono-meta text-xs text-subtle">
            <span className="h-2 w-2 rounded-full bg-accent-primary" aria-hidden />
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            {project.status && (
              <>
                <span className="hidden sm:inline">·</span>
                <span className="hidden text-muted sm:inline">{project.status}</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="font-mono-meta rounded-md border border-border px-2.5 py-1 text-xs text-muted transition-colors hover:border-foreground hover:text-foreground"
            aria-label="Close project window"
          >
            Esc ✕
          </button>
        </div>

        {/* Optional interactive scene */}
        {scene && <div className="border-b border-border">{scene}</div>}

        <div className="space-y-5 p-6">
          <div>
            <h2
              id="window-title"
              className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-relaxed text-muted">
              {project.description}
            </p>
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-3 border-y border-border py-4 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-mono-meta text-[10.5px] uppercase tracking-[0.06em] text-subtle">
                    {m.label}
                  </div>
                  <div className="mt-1 font-mono-meta text-sm font-semibold text-foreground">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div>
              <div className="section-index mb-2.5">Key engineering notes</div>
              <ul className="space-y-2 text-sm leading-relaxed text-foreground/90">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.spec && (
            <div className="rounded-lg border border-border bg-paper-2 p-4 font-mono-meta text-xs">
              <div className="mb-2 text-[10.5px] uppercase tracking-[0.08em] text-subtle">
                {project.spec.heading}
              </div>
              <pre className="overflow-x-auto whitespace-pre leading-relaxed text-foreground">
                {project.spec.lines.join("\n")}
              </pre>
            </div>
          )}

          {project.disclosure && (
            <p className="rounded-lg border border-border bg-paper-2/70 px-3.5 py-2.5 text-xs leading-relaxed text-muted">
              {project.disclosure}
            </p>
          )}

          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-tag px-2 py-1 font-mono-meta text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-swiss"
              >
                Live demo ↗
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-swiss"
            >
              Source code ↗
            </a>
            {project.link && (
              <a
                href={project.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-swiss"
              >
                {project.link.label} ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
