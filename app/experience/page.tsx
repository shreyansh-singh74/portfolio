"use client";

import { cn } from "@/lib/utils";
import { dancing } from "@/fonts";
import { ExperienceSection } from "@/components/features/ExperienceSection";

export default function ExperiencePage() {
  return (
    <div className="min-h-screen pb-20">
      <div className="w-full mx-auto px-4 sm:px-8 lg:px-12 max-w-6xl pt-16 md:pt-24">

        {/* ── Page Header ── */}
        <div className="text-center mb-16 md:mb-24">
          <p
            className={cn(
              dancing.className,
              "text-orange-400 text-2xl md:text-3xl mb-5 tracking-wide"
            )}
          >
            where I&apos;ve grown.
          </p>
          <h1 className="leading-[0.9] text-[clamp(3rem,10vw,7rem)] font-black tracking-tight text-foreground uppercase">
            MY{" "}
            <span className="font-serif italic font-light text-foreground/25 normal-case">
              Experience
            </span>
          </h1>
        </div>

      </div>

      {/* Experience cards — uses its own Container */}
      <ExperienceSection hideHeading />
    </div>
  );
}
