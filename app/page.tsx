import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import GithubContribution from "@/components/GithubContribution";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ExperienceSection limit={2} showMoreButton />
      <GithubContribution />
    </div>
  );
}
