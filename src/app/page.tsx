import { HeroSection } from "@/components/home/HeroSection";
import { QuickActionsSection } from "@/components/home/QuickActionsSection";
import { StatsSection } from "@/components/home/StatsSection";
import { RecentCasesSection } from "@/components/home/RecentCasesSection";
import { ChildHelpBanner } from "@/components/home/ChildHelpBanner";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { SafetyTipsSection } from "@/components/home/SafetyTipsSection";
import { EmergencyContactsSection } from "@/components/home/EmergencyContactsSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { NotificationSignup } from "@/components/ui/NotificationSignup";
import { FloatingActionButton } from "@/components/ui/FloatingActionButton";
import { getSortedCases } from "@/lib/cases";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickActionsSection />
      <StatsSection />
      <RecentCasesSection cases={getSortedCases()} />
      <ChildHelpBanner />
      <HowItWorksSection />
      <SafetyTipsSection />
      <div id="emergencia">
        <EmergencyContactsSection />
      </div>
      <PartnersSection />
      <section className="mx-auto max-w-3xl px-4 pb-16">
        <NotificationSignup variant="full" />
      </section>
      <FloatingActionButton />
      <div className="fab-spacer" aria-hidden />
    </>
  );
}
