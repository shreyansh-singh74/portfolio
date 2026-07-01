"use client";

import { useTheme } from "next-themes";
import { useMemo } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { Container } from "@/components/ui";

export function GithubContribution() {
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
    <section className="py-8">
      <Container>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-left text-foreground mb-8">
          GitHub Contribution
        </h2>

        <div className="rounded-xl border border-foreground/10 bg-foreground/5 p-3">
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
        <p className="mt-3 text-xs text-foreground/50">
          Recent activity over the last 12 months
        </p>
      </Container>
    </section>
  );
}
