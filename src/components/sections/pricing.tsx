"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { pricingHighlights, regionalPricing } from "@/config/product";
import { ctaLabels } from "@/lib/links";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CtaButton } from "@/components/ui/cta-button";
import { TrialBlock } from "@/components/conversion/trial-block";
import { Check } from "lucide-react";

export function Pricing() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="planes" variant="dark" pattern="grid">
      <SectionHeading
        id="planes-title"
        eyebrow="Planes"
        title="Planes mensuales adaptados a las marcas y series que utiliza tu empresa"
        description="El plan mensual depende de la cantidad de marcas de perfiles que utiliza tu empresa. En aluminio, las series disponibles pueden agruparse según la estructura comercial definida por NuveraPRO."
        dark
        align="center"
      />

      <m.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-white/12 bg-white/5 shadow-elevated"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-primary via-brand-accent to-brand-electric" aria-hidden />
        <div className="p-6 md:p-8">
          <ul className="space-y-3">
            {pricingHighlights.map((item, i) => (
              <m.li
                key={item}
                initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
              >
                <Check className="mt-0.5 size-4 shrink-0 text-brand-accent" aria-hidden />
                {item}
              </m.li>
            ))}
          </ul>

          {regionalPricing.enabled && regionalPricing.countries.length > 0 ? (
            <div className="mt-6 border-t border-white/10 pt-6" />
          ) : (
            <p className="mt-6 border-t border-white/10 pt-6 text-sm text-white/60">
              Los precios por país se publicarán próximamente. Contáctanos para
              orientación según tu operación.
            </p>
          )}
        </div>
      </m.div>

      <m.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.15 }}
        className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
      >
        <CtaButton
          variant="orientation"
          label={ctaLabels.plans}
          tracking={{ event: "plans_click", location: "pricing" }}
          className="bg-brand-accent text-brand-slate hover:bg-brand-accent/90 border-brand-accent font-semibold shadow-glow-accent"
        />
        <CtaButton
          variant="demo"
          tracking={{ event: "demo_request_click", location: "pricing" }}
          className="border-white/25 bg-white/5 text-white hover:bg-white/10"
        />
      </m.div>

      <div className="mx-auto mt-10 max-w-2xl">
        <TrialBlock />
      </div>
    </SectionWrapper>
  );
}
