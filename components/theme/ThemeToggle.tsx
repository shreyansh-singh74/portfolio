"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Eclipse } from "@theme-toggles/react";

/* eslint-disable @typescript-eslint/no-explicit-any */
// @theme-toggles/react v4 has no published types for React 19 — the `as any`
// cast is required until the library publishes matching type declarations.
const EclipseToggle = Eclipse as React.ComponentType<any>;
/* eslint-enable @typescript-eslint/no-explicit-any */

/**
 * Returns `true` only after the component has mounted on the client.
 * Uses useSyncExternalStore to avoid the "setState in effect" lint warning
 * while still guarding against hydration mismatch with next-themes.
 */
function useHasMounted() {
  return useSyncExternalStore(
    // Subscribe — noop (mount status only ever flips once, from false → true)
    () => () => {},
    // getSnapshot (client) — always true once this runs
    () => true,
    // getServerSnapshot — always false during SSR
    () => false,
  );
}

export function ThemeToggle() {
  const mounted = useHasMounted();
  const { theme, setTheme } = useTheme();

  // Handle toggle state - true for dark, false for light
  const isDark = theme === "dark";

  const handleToggle = (value: boolean | ((prev: boolean) => boolean)) => {
    const newValue = typeof value === "function" ? value(isDark) : value;
    setTheme(newValue ? "dark" : "light");
  };

  if (!mounted) {
    return (
      <div className="w-10 h-10 bg-foreground/5 border border-foreground/20 flex items-center justify-center">
        <div className="w-5 h-5" />
      </div>
    );
  }

  return (
    <EclipseToggle
      toggled={isDark}
      toggle={handleToggle}
      duration={750}
      className="text-foreground/70 hover:text-foreground"
      style={{ width: "1.25rem", height: "1.25rem" }}
      aria-label="Toggle theme"
    />
  );
}
