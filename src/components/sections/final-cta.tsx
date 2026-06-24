"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { siteConfig } from "@/config/site";
import { ctaLabels } from "@/lib/links";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Highlight, HighlightedTitle } from "@/components/ui/highlighted-title";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { CtaButton } from "@/components/ui/cta-button";

export function FinalCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper variant="navy" className="relative text-center" fullWidth>
      <div className="pointer-events-none absolute inset-0 hero-halo opacity-60" aria-hidden />
      <div className="pointer-events-none absolute inset-0 blueprint-lines-subtle opacity-25" aria-hidden />

      <m.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto max-w-3xl"
      >
        <HighlightedTitle as="h2" className="text-section-title text-white">
          Tu próxima cotización puede comenzar de una{" "}
          <Highlight variant="underline">manera diferente</Highlight>.
        </HighlightedTitle>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lead text-white/72">
          Cuéntanos cómo trabaja tu empresa y revisemos juntos si {siteConfig.productName} se
          adapta a tu operación.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppCTA
            placement="inline"
            label={ctaLabels.whatsappPrimary}
            variant="copper"
            size="lg"
            location="final_cta"
            className="min-w-[280px]"
          />
          <CtaButton
            variant="demo"
            label={ctaLabels.demo}
            tracking={{ event: "demo_request_click", location: "final_cta" }}
            className="min-h-13 border-white/20 bg-white/6 px-8 text-white hover:bg-white/10"
          />
        </div>

        <p className="mx-auto mt-6 max-w-xl text-sm text-white/50">
          {siteConfig.productName} realiza la contratación, implementación, capacitación y soporte.
        </p>
      </m.div>

      <div className="copper-rule mx-auto mt-14 max-w-xs opacity-50" aria-hidden />
    </SectionWrapper>
  );
}
