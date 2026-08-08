import { ExperienceSection } from "@/components/features/ExperienceSection";
import { Container } from "@/components/ui";

export default function ExperiencePage() {
  return (
    <div className="min-h-screen pb-20">
      <Container>
        <div className="mb-14 border-b border-border pb-10 pt-14 sm:mb-20 sm:pt-20">
          <p className="font-ui mb-4 text-sm text-accent-secondary">
            where I&apos;ve grown.
          </p>
          <h1 className="text-[clamp(3rem,12vw,6.75rem)] leading-[0.95] text-foreground">
            Experience
          </h1>
        </div>
      </Container>

      {/* Experience cards — uses its own Container */}
      <ExperienceSection hideHeading />
    </div>
  );
}
