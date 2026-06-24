import { siteConfig } from "@/config/site";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CtaButton } from "@/components/ui/cta-button";
import { ctaLabels } from "@/lib/links";

export function FinalCTA() {
  return (
    <SectionWrapper variant="dark" className="text-center">
      <h2 className="mx-auto max-w-3xl text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
        Tu próxima cotización puede ser más rápida, clara y profesional.
      </h2>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CtaButton
          variant="trial"
          label={ctaLabels.startTrial}
          className="bg-brand-accent text-brand-slate hover:bg-brand-accent/90 border-brand-accent font-semibold"
        />
        <CtaButton
          variant="advisor"
          className="border-white/25 bg-white/5 text-white hover:bg-white/10"
        />
      </div>

      <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/60">
        Te orientamos comercialmente y {siteConfig.productName} se encarga de la
        activación, implementación y soporte.
      </p>
    </SectionWrapper>
  );
}
