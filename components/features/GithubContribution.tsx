"use client";

import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";
import "react-activity-calendar/tooltips.css";
import type { Activity } from "react-activity-calendar";
import { Container } from "@/components/ui";

const GITHUB_USERNAME = "shreyansh-singh74";
const CONTRIBUTIONS_API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const MAX_ATTEMPTS = 2;
const RETRY_DELAY_MS = 2000;

type Status = "loading" | "ready" | "failed";

export function GithubContribution() {
  const { resolvedTheme } = useTheme();

  const [data, setData] = useState<Activity[] | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch(CONTRIBUTIONS_API);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const json = await response.json();
        if (!Array.isArray(json?.contributions)) throw new Error("Unexpected payload");
        if (!cancelled) {
          setData(json.contributions);
          setStatus("ready");
        }
      } catch {
        if (cancelled) return;
        if (attempt < MAX_ATTEMPTS - 1) {
          setTimeout(() => setAttempt((current) => current + 1), RETRY_DELAY_MS);
        } else {
          setStatus("failed");
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [attempt]);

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

  if (status === "failed") return null;

  return (
    <section className="py-8">
      <Container>
        <h2 className="mb-6 text-left text-[clamp(1.75rem,1.35rem+2vw,3rem)] text-foreground">
          GitHub Contribution
        </h2>

        <div className="border-y border-border py-4">
          {status === "loading" ? (
            <div className="h-29 w-full animate-pulse bg-tag" aria-hidden />
          ) : (
            <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <ActivityCalendar
                data={data ?? []}
                colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
                theme={resolvedTheme === "dark" ? darkTheme : lightTheme}
                blockSize={11}
                blockMargin={3}
                fontSize={12}
                labels={{
                  totalCount: "{{count}} contributions in the last year",
                }}
                tooltips={{
                  activity: {
                    text: (activity) =>
                      `${activity.count} contributions on ${new Date(
                        activity.date
                      ).toLocaleDateString("en-US", { dateStyle: "long" })}`,
                  },
                }}
              />
            </div>
          )}
        </div>
        <p className="font-ui mt-3 text-xs text-muted">
          Recent activity over the last 12 months
        </p>
      </Container>
    </section>
  );
}