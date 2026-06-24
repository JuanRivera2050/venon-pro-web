import { siteConfig } from "@/config/site";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CtaButton } from "@/components/ui/cta-button";
import { ctaLabels } from "@/lib/links";

export function TrialBlock() {
  return (
    <div className="rounded-2xl border border-brand-primary/15 bg-brand-primary/5 p-6 md:p-8">
      <h3 className="text-xl font-bold text-brand-slate">
        Prueba inicial de {siteConfig.trialDays} días
      </h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
        Te orientamos para comenzar correctamente y dejamos registrada la oportunidad
        antes de la activación. {siteConfig.productName} realiza la contratación,
        implementación y soporte.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <CtaButton
          variant="whatsappTrial"
          label={ctaLabels.trialAccess}
          tracking={{ event: "trial_request_click", location: "trial_block" }}
          className="bg-brand-accent text-brand-slate border-brand-accent font-semibold"
        />
        <CtaButton
          variant="demo"
          tracking={{ event: "demo_request_click", location: "trial_block" }}
          className="border-brand-primary/30"
        />
      </div>
    </div>
  );
}

export function TrialSection() {
  return (
    <SectionWrapper variant="muted">
      <TrialBlock />
    </SectionWrapper>
  );
}
