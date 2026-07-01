"use client";

import { Footprints, User, Users } from "lucide-react";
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
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground/10">
        <Users className="w-3.5 h-3.5 text-foreground/50 animate-pulse" />
        <span className="text-xs text-foreground/50">...</span>
      </div>
    ) : (
      <div className="flex items-center gap-2 text-foreground/60">
        <Users className="w-4 h-4 animate-pulse" />
        <span className="text-sm font-medium">...</span>
      </div>
    );
  }

  if (variant === "badge") {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground/10 text-foreground/70">
        <Footprints className="w-3.5 h-3.5 shrink-0" />
        <span className="text-xs font-medium">
          Visitor <span className="font-bold text-foreground">#{displayCount.toLocaleString()}</span>
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-foreground/70">
      <User className="w-4 h-4" />
      <span className="text-sm font-medium">
        {displayCount.toLocaleString()} visitors
      </span>
    </div>
  );
}
