import { HeroSection } from "@/components/features/HeroSection";
import { ExperienceSection } from "@/components/features/ExperienceSection";
import { GithubContribution } from "@/components/features/GithubContribution";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ExperienceSection limit={2} showMoreButton />
      <GithubContribution />
    </div>
  );
}
