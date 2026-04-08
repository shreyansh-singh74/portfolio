"use client";

import { useState, useEffect, Dispatch, SetStateAction } from "react";
import { useTheme } from "next-themes";
import { Eclipse } from "@theme-toggles/react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle toggle state - true for dark, false for light
  const isDark = theme === "dark";
  
  const handleToggle: Dispatch<SetStateAction<boolean>> = (value) => {
    const newValue = typeof value === "function" ? value(isDark) : value;
    setTheme(newValue ? "dark" : "light");
  };

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-lg bg-foreground/5 border border-foreground/20 flex items-center justify-center">
        <div className="w-5 h-5" />
      </div>
    );
  }

  return (
    <Eclipse
        toggled={isDark}
        toggle={handleToggle}
        duration={750}
        className="text-foreground/70 hover:text-foreground"
        style={{ width: "1.25rem", height: "1.25rem" }}
        aria-label="Toggle theme"
        {...({} as any)}
      />
  );
}