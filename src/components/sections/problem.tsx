"use client";

import { problemPoints, editorialImages } from "@/config/landing";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Highlight } from "@/components/ui/highlighted-title";
import { EditorialImage } from "@/components/visual/editorial-image";
import { Check } from "lucide-react";

export function Problem() {
  const img = editorialImages.perfiles;

  return (
    <SectionWrapper id="problema" variant="ivory" fullWidth>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="order-2 lg:order-1">
          <EditorialImage src={img.src} alt={img.alt} caption={img.caption} overlay="navy" />
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            id="problema-title"
            eyebrow="El problema"
            title={
              <>
                Cotizar no debería depender de <Highlight>planillas y memoria</Highlight>.
              </>
            }
            size="large"
          />

          <ul className="space-y-3">
            {problemPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base text-muted-foreground">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-copper/15">
                  <Check className="size-3.5 text-copper" aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm font-medium text-navy">
            {siteConfig.productName} conecta venta y fabricación en un solo flujo.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
