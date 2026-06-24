import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { Problem } from "@/components/sections/problem";
import { Transformation } from "@/components/sections/transformation";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Features } from "@/components/sections/features";
import { CompanyProfiles } from "@/components/sections/company-profiles";
import { WindowSimulator } from "@/components/interactive/window-simulator";
import { Benefits } from "@/components/sections/benefits";
import { Pricing } from "@/components/sections/pricing";
import { LatamSupport } from "@/components/sections/latam-support";
import { DemoForm } from "@/components/forms/demo-form";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Problem />
        <Transformation />
        <HowItWorks />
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
    </>
  );
}
