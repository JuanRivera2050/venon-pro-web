import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SymbioteShapes } from "@/components/visual/symbiote-shapes";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { PlatformAccessLink } from "@/components/conversion/platform-access-link";
import { CtaButton } from "@/components/ui/cta-button";
import { ctaLabels } from "@/lib/links";
import { siteConfig } from "@/config/site";

export function MainCTA() {
  return (
    <SectionWrapper id="contacto" variant="black" fullWidth className="relative">
      <SymbioteShapes variant="corner" className="opacity-70" />
      <div className="venon-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      <div className="relative mx-auto max-w-2xl text-center">
        <SectionHeading
          id="contacto-title"
          eyebrow="Siguiente paso"
          title="Hablemos de tu taller."
          dark
          align="center"
        />

        <p className="mx-auto -mt-6 mb-8 max-w-md text-sm text-white/50">
          {siteConfig.whatsappDisplay} · Respuesta comercial directa
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
          <WhatsAppCTA
            placement="inline"
            label={ctaLabels.whatsappShort}
            variant="hero"
            size="lg"
            location="main_cta"
            className="sm:min-w-[240px]"
          />
          <CtaButton
            variant="demo"
            label={ctaLabels.demo}
            tracking={{ event: "demo_request_click", location: "main_cta" }}
            className="min-h-14 rounded-sm border-white/20 bg-transparent uppercase tracking-wider text-white hover:bg-white/8"
          />
          <PlatformAccessLink
            label={ctaLabels.platformAccess}
            variant="inline"
            location="main_cta"
            className="min-h-14 border-white/15 bg-white/5 text-white hover:bg-white/10 sm:min-w-[180px]"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
