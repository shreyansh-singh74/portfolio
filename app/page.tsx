import { ContactPostcard } from "@/components/home/ContactPostcard";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import { HeroIntro } from "@/components/home/HeroIntro";
import { ProofLedger } from "@/components/home/ProofLedger";
import { SpotlightWorkbench } from "@/components/home/SpotlightWorkbench";

export default function Home() {
  return (
    <div className="space-y-14 pb-4 sm:space-y-18">
      <HeroIntro />
      <SpotlightWorkbench />
      <ExperienceTimeline />
      <ProofLedger />
      <ContactPostcard />
    </div>
  );
}
