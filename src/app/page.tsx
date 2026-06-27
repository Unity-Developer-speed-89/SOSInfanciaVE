import { CASES } from "@/lib/cases";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickActionsSection } from "@/components/home/QuickActionsSection";
import { RecentCasesSection } from "@/components/home/RecentCasesSection";
import { ChildHelpBanner } from "@/components/home/ChildHelpBanner";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { ResourcesSection } from "@/components/home/ResourcesSection";
import { PartnersSection } from "@/components/home/PartnersSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickActionsSection />
      <RecentCasesSection cases={CASES} />
      <ChildHelpBanner />
      <HowItWorksSection />
      <ResourcesSection />
      <PartnersSection />
    </>
  );
}
