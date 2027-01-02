"use client";

import { useEffect, useState } from "react";

interface VisitorCountProps {
  variant?: "inline" | "badge";
}

export function VisitorCount({ variant = "inline" }: VisitorCountProps) {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchCount = async () => {
      try {
        const res = await fetch("/api/visitors");
        if (!res.ok) throw new Error("fetch failed");
        const data = await res.json();
        if (!cancelled) {
          setCount(data.count);
          setLoading(false);
        }
      } catch (error) {
        console.error("Failed to fetch visitor count: ", error);
        if (!cancelled) setLoading(false);
      }
    };

    const incrementCount = async () => {
      try {
        const res = await fetch("/api/visitors", { method: "POST" });
        if (!res.ok) return; // keep last-known count on failure
        const data = await res.json();
        if (!cancelled) setCount(data.count);
      } catch (error) {
        console.error("Failed to increment visitor count:", error);
      }
    };

    fetchCount();
    // Increment once per browser session — the footer mounts on every page,
    // but a visitor should only count once until the tab/session closes.
    if (!sessionStorage.getItem("visitor_counted")) {
      incrementCount();
      sessionStorage.setItem("visitor_counted", "1");
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const displayCount = typeof count === "number" && count > 0 ? count : 0;

  if (variant === "badge") {
    return (
      <div className="inline-flex min-h-[30px] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[12.5px] leading-[1.2] font-medium tracking-[-0.01em] text-[var(--muted-ink)]">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2b9e86]"
          aria-hidden="true"
        />
        {!loading && displayCount > 0 ? (
          <span>
            Visitor{" "}
            <span className="font-semibold text-[var(--ink)] tabular-nums">
              #{displayCount.toLocaleString()}
            </span>
          </span>
        ) : (
          <span>Visitors · Live</span>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted-ink)]">
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2b9e86]"
        aria-hidden="true"
      />
      <span>
        {!loading && displayCount > 0
          ? `${displayCount.toLocaleString()} visitors`
          : "Visitors · Live"}
      </span>
    </div>
  );
}
