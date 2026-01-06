"use client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="w-10 h-10 rounded-lg bg-foreground/5 border border-foreground/20 flex items-center justify-center">
        <div className="w-5 h-5" />
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-10 h-10 rounded-lg bg-foreground/5 hover:bg-foreground/10 border border-foreground/20 hover:border-foreground/30 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-foreground/70 transition-transform duration-300 rotate-0" />
      ) : (
        <Moon className="w-5 h-5 text-foreground/70 transition-transform duration-300 rotate-0" />
      )}
    </button>
  );
}
