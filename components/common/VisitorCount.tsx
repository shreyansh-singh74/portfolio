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

  const displayCount = count ?? 0;

  if (loading) {
    return variant === "badge" ? (
      <div className="font-ui inline-flex items-center gap-2 rounded-full bg-tag px-3 py-1 text-xs text-muted">
        <span aria-hidden>◌</span>
        <span>...</span>
      </div>
    ) : (
      <div className="font-ui flex items-center gap-2 text-muted">
        <span aria-hidden>◌</span>
        <span className="text-sm font-medium">...</span>
      </div>
    );
  }

  if (variant === "badge") {
    return (
      <div className="font-ui inline-flex items-center gap-2 rounded-full bg-tag px-3 py-1 text-xs text-muted">
        <span aria-hidden>◌</span>
        <span className="text-xs font-medium">
          Visitor <span className="font-semibold text-foreground">#{displayCount.toLocaleString()}</span>
        </span>
      </div>
    );
  }

  return (
    <div className="font-ui flex items-center gap-2 text-muted">
      <span aria-hidden>◌</span>
      <span className="text-sm font-medium">
        {displayCount.toLocaleString()} visitors
      </span>
    </div>
  );
}
