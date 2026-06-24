import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroExperience } from "@/components/wow/hero-experience";
import { ScrollProgress } from "@/components/wow/scroll-progress";
import { ScrollStory } from "@/components/wow/scroll-story";
import { SectionConnector } from "@/components/wow/section-connector";
import { TrustBar } from "@/components/sections/trust-bar";
import { Problem } from "@/components/sections/problem";
import { BeforeAfterExperience } from "@/components/wow/before-after-experience";
import { HowItWorks } from "@/components/sections/how-it-works";
import { CommercialProcess } from "@/components/conversion/commercial-process";
import { Features } from "@/components/sections/features";
import { CompanyProfiles } from "@/components/sections/company-profiles";
import { WindowSimulator } from "@/components/interactive/window-simulator";
import { Benefits } from "@/components/sections/benefits";
import { Pricing } from "@/components/sections/pricing";
import { LatamSupport } from "@/components/sections/latam-support";
import { DemoForm } from "@/components/forms/demo-form";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { SectionCta } from "@/components/conversion/section-cta";
import { MobileConversionBar } from "@/components/conversion/mobile-conversion-bar";
import { WhatsAppFloatingButton } from "@/components/conversion/whatsapp-floating-button";
import { ctaLabels } from "@/lib/links";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main className="overflow-x-hidden pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] md:pb-0">
        <HeroExperience />
        <TrustBar />
        <SectionConnector variant="muted-to-dark" />
        <ScrollStory />
        <div className="bg-graphite px-4 py-12 md:py-16">
          <SectionCta
            location="after_scroll_story"
            variant="graphite"
            dark
            title="Solicita una demostración aplicada a tu operación."
            description="Revisa el flujo con un asesor comercial y una cotización real de tu sector."
            whatsappLabel={ctaLabels.whatsappShort}
            secondaryLabel={ctaLabels.demo}
          />
        </div>
        <SectionConnector variant="dark-to-light" />
        <Problem />
        <BeforeAfterExperience />
        <HowItWorks />
        <CommercialProcess />
        <Features />
        <CompanyProfiles />
        <WindowSimulator />
        <Benefits />
        <Pricing />
        <LatamSupport />
        <DemoForm />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileConversionBar />
      <WhatsAppFloatingButton />
    </>
  );
}
