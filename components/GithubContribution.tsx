"use client";

import { useTheme } from "next-themes";
import { useMemo } from "react";
import { GitHubCalendar } from "react-github-calendar";



export default function GithubContribution() {

  const {resolvedTheme} = useTheme();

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
      <div className="w-full max-w-[832px] sm:max-w-[832px] md:max-w-2xl lg:max-w-[862px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-left text-foreground">
          GitHub Contribution
        </h2>
        <div className="mt-4 flex flex-col items-center justify-center overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <GitHubCalendar 
            username="shreyansh-singh74" 
            theme={resolvedTheme === "dark"? darkTheme : lightTheme}
          />
        </div>
      </div>
    </section>
  );
}
