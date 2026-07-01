import { HeroSection } from "@/components/features/HeroSection";
import { ExperienceSection } from "@/components/features/ExperienceSection";
import { FeaturedProjects } from "@/components/features/FeaturedProjects";
import { GithubContribution } from "@/components/features/GithubContribution";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ExperienceSection limit={2} showMoreButton />
      <FeaturedProjects />
      <GithubContribution />
    </div>
  );
}
