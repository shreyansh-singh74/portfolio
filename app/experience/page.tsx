"use client";

import { PageHeader } from "@/components/common";
import { ExperienceSection } from "@/components/features/ExperienceSection";

export default function ExperiencePage() {
  return (
    <div className="min-h-screen pb-20">
      <div className="w-full mx-auto px-4 sm:px-8 lg:px-12 max-w-6xl pt-16 md:pt-24">
        <PageHeader eyebrow="01 — Experience" title="Experience" />
      </div>

      {/* Experience cards — uses its own Container */}
      <ExperienceSection hideHeading />
    </div>
  );
}
