"use client";

import { useTheme } from "next-themes";
import { useMemo } from "react";
import { GitHubCalendar } from "react-github-calendar";



export default function GithubContribution() {
  const { resolvedTheme } = useTheme();

  const lightTheme = useMemo(
    () => ({
      light: ["#ebf0f7", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
      dark: ["#ebf0f7", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
    }),
    []
  );

  const darkTheme = useMemo(
    () => ({
      light: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
      dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
    }),
    []
  );

  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[832px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-left text-foreground">
          GitHub Contribution
        </h2>

        <div className="mt-5 rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-900/70">
          <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <GitHubCalendar
              username="shreyansh-singh74"
              theme={resolvedTheme === "dark" ? darkTheme : lightTheme}
              blockSize={11}
              blockMargin={3}
              fontSize={12}
              labels={{
                totalCount: "{{count}} contributions in the last year",
              }}
            />
          </div>
        </div>
        <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
          Recent activity over the last 12 months
        </p>
      </div>
    </section>
  );
}
