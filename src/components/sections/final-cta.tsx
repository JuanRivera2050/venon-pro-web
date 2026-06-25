"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ctaLabels, links } from "@/lib/links";
import { siteConfig } from "@/config/site";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SymbioteShapes } from "@/components/visual/symbiote-shapes";
import { BrandLogo } from "@/components/branding/BrandLogo";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper variant="black" className="relative text-center" fullWidth>
      <SymbioteShapes variant="section" className="opacity-60" />

      <m.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mx-auto max-w-2xl"
      >
        <BrandLogo
          variant="dark"
          size="lg"
          showDomain
          className="mx-auto mb-8 items-center"
          imageClassName="object-center"
        />

        <h2 className="text-section-title text-white">Cotiza de otra manera.</h2>

        <p className="mx-auto mt-4 max-w-md text-base text-white/50">
          Más ventas. Menos esfuerzo. Empieza hoy.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppCTA
            placement="inline"
            label={ctaLabels.whatsappShort}
            variant="hero"
            size="lg"
            location="final_cta"
          />
          <Link
            href={links.demo}
            className="inline-flex min-h-14 items-center gap-2 rounded-sm border border-white/18 px-6 text-sm font-semibold uppercase tracking-wider text-white hover:bg-white/8"
          >
            {ctaLabels.demo}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <p className="mt-6 font-mono text-xs text-white/30">{siteConfig.brandDomain}</p>
      </m.div>
    </SectionWrapper>
  );
}
