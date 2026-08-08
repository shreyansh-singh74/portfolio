"use client";

import { useTheme } from "next-themes";
import { useMemo } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { Container } from "@/components/ui";

export function GithubContribution() {
  const { resolvedTheme } = useTheme();

  const lightTheme = useMemo(
    () => ({
      light: ["#F0EDE4", "#D9D1BE", "#BE7355", "#6F7654", "#3F5D44"],
      dark: ["#F0EDE4", "#D9D1BE", "#BE7355", "#6F7654", "#3F5D44"],
    }),
    []
  );

  const darkTheme = useMemo(
    () => ({
      light: ["#1A211C", "#243528", "#33543B", "#4A7853", "#6DB37E"],
      dark: ["#1A211C", "#243528", "#33543B", "#4A7853", "#6DB37E"],
    }),
    []
  );


  return (
    <section className="py-8">
      <Container>
        <h2 className="mb-6 text-left text-[clamp(1.75rem,1.35rem+2vw,3rem)] text-foreground">
          GitHub Contribution
        </h2>

        <div className="border-y border-border py-4">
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
        <p className="font-ui mt-3 text-xs text-muted">
          Recent activity over the last 12 months
        </p>
      </Container>
    </section>
  );
}
