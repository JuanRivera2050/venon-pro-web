import { HeroExperience } from "@/components/wow/hero-experience";
import { Benefits } from "@/components/sections/benefits";
import { HowItWorks } from "@/components/sections/how-it-works";
import { CompanyProfiles } from "@/components/sections/company-profiles";
import { ContactSection } from "@/components/sections/contact";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileConversionBar } from "@/components/conversion/mobile-conversion-bar";
import { WhatsAppFloatingButton } from "@/components/conversion/whatsapp-floating-button";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] md:pb-0">
        <HeroExperience />
        <Benefits />
        <HowItWorks />
        <CompanyProfiles />
        <ContactSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileConversionBar />
      <WhatsAppFloatingButton />
    </>
  );
}
