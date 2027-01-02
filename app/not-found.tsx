import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center py-24 text-center sm:py-32">
      <span className="mb-3 inline-flex items-center rounded-full bg-[var(--blue-bg)] px-3 py-1 text-xs font-semibold text-[var(--blue-ink)]">
        404 · Not found
      </span>
      <h1 className="font-display text-[clamp(28px,4vw,42px)] font-semibold tracking-[-0.035em] text-[var(--ink)]">
        Page not found
      </h1>
      <p className="mt-2.5 max-w-[38ch] text-[15px] text-[var(--muted-ink)]">
        That route doesn&apos;t exist on this site. Head back home or browse the project archive.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="pressable inline-flex min-h-[40px] items-center rounded-[11px] bg-[var(--ink)] px-4 py-2 text-[14px] font-semibold text-[var(--paper)] hover:bg-[var(--ink-hover)]"
        >
          Back home
        </Link>
        <Link
          href="/projects"
          className="pressable inline-flex min-h-[40px] items-center rounded-[11px] border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-[14px] font-medium text-[var(--ink)] hover:bg-[var(--surface-soft)]"
        >
          All 12 projects
        </Link>
      </div>
    </section>
  );
}
