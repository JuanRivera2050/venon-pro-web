import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CtaButton } from "@/components/ui/cta-button";
import { Handshake } from "lucide-react";

export function LatamSupport() {
  return (
    <SectionWrapper variant="light">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="latam-title"
            eyebrow="Acompañamiento LATAM"
            title="Tu puerta de entrada comercial en Latinoamérica"
            description="Te ayudamos a conocer la solución, evaluar si se adapta a tu empresa y comenzar el proceso de activación. NuveraPRO se encarga de la contratación, implementación, capacitación y soporte del producto."
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton variant="advisor" />
            <CtaButton variant="demo" />
          </div>
        </div>

        <div
          className="relative rounded-2xl border border-border bg-brand-muted p-8"
          role="img"
          aria-label="Ilustración de acompañamiento comercial para fabricantes de ventanas en Latinoamérica"
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(30,58,95,0.06),rgba(45,212,191,0.08))] rounded-2xl" aria-hidden />
          <div className="relative flex flex-col items-center gap-4 text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-brand-primary text-white">
              <Handshake className="size-8" aria-hidden />
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-brand-slate">{siteConfig.channelName}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Canal de difusión y acompañamiento comercial
              </p>
            </div>
            <div className="mt-2 grid w-full grid-cols-2 gap-3 text-left text-xs">
              <div className="rounded-lg border border-border bg-background p-3">
                <p className="font-medium text-brand-slate">Nosotros</p>
                <p className="mt-1 text-muted-foreground">
                  Orientación, evaluación y acompañamiento comercial
                </p>
              </div>
              <div className="rounded-lg border border-brand-primary/20 bg-brand-primary/5 p-3">
                <p className="font-medium text-brand-primary">{siteConfig.productName}</p>
                <p className="mt-1 text-muted-foreground">
                  Contratación, implementación, capacitación y soporte
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
