import { pricingHighlights, regionalPricing } from "@/config/product";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CtaButton } from "@/components/ui/cta-button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";

export function Pricing() {
  return (
    <SectionWrapper id="planes" variant="dark">
      <SectionHeading
        id="planes-title"
        eyebrow="Planes"
        title="Planes mensuales adaptados a las marcas y series que utiliza tu empresa"
        description="El plan mensual depende de la cantidad de marcas de perfiles que utiliza tu empresa. En aluminio, las series disponibles pueden agruparse según la estructura comercial definida por NuveraPRO."
        dark
        align="center"
      />

      <Card className="mx-auto max-w-2xl border-white/10 bg-white/5 text-white">
        <CardContent className="p-6 md:p-8">
          <ul className="space-y-3">
            {pricingHighlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                <Check className="mt-0.5 size-4 shrink-0 text-brand-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          {regionalPricing.enabled && regionalPricing.countries.length > 0 ? (
            <div className="mt-6 border-t border-white/10 pt-6">
              {/* Fase futura: precios por país desde regionalPricing */}
            </div>
          ) : (
            <p className="mt-6 text-sm text-white/60">
              Los precios por país se publicarán próximamente. Contáctanos para
              orientación según tu operación.
            </p>
          )}
        </CardContent>
      </Card>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CtaButton
          variant="plans"
          className="bg-brand-accent text-brand-slate hover:bg-brand-accent/90 border-brand-accent font-semibold"
        />
        <CtaButton
          variant="orientation"
          className="border-white/25 bg-white/5 text-white hover:bg-white/10"
        />
      </div>

      <p className="mt-6 text-center text-xs text-white/50">
        Prueba inicial de {siteConfig.trialDays} días, sujeta a condiciones
        vigentes de {siteConfig.productName}.
      </p>
    </SectionWrapper>
  );
}
