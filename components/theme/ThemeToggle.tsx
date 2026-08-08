"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { AnimatedThemeToggler, type TransitionVariant } from "@/components/ui";

function useHasMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

interface ThemeToggleProps {
  className?: string;
  variant?: TransitionVariant;
  duration?: number;
}

export function ThemeToggle({
  className = "rounded-full p-2 text-muted hover:text-accent-primary hover:bg-tag transition-colors focus-visible:outline-none cursor-pointer",
  variant = "circle",
  duration = 400,
}: ThemeToggleProps) {
  const mounted = useHasMounted();
  const { resolvedTheme, setTheme } = useTheme();

  if (!mounted) {
    return (
      <div className={className} aria-hidden>
        <span className="inline-block h-5 w-5 rounded-full border border-border" />
      </div>
    );
  }

  const currentTheme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <AnimatedThemeToggler
      theme={currentTheme}
      onThemeChange={(newTheme) => setTheme(newTheme)}
      variant={variant}
      duration={duration}
      className={className}
      aria-label="Toggle theme"
    />
  );
}

