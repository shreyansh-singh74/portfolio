"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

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
      <div className="font-ui text-sm text-muted">
        Theme
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => handleToggle(!isDark)}
      className="font-ui text-sm text-muted transition-colors hover:text-accent-primary"
      aria-label="Toggle theme"
    >
      {isDark ? "Light" : "Dark"}
    </button>
  );
}
