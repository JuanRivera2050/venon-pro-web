"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { siteConfig } from "@/config/site";
import { ctaLabels } from "@/lib/links";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { CtaButton } from "@/components/ui/cta-button";
import { Handshake, MapPin, Headphones } from "lucide-react";

export function LatamSupport() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper variant="ivory">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <m.div
          initial={reduceMotion ? false : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            id="latam-title"
            eyebrow="Acompañamiento LATAM"
            title="Tu puerta de entrada comercial en Latinoamérica"
            description="Te ayudamos a conocer la solución, evaluar si se adapta a tu empresa y comenzar el proceso de activación. NuveraPRO se encarga de la contratación, implementación, capacitación y soporte del producto."
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            <WhatsAppCTA
              placement="inline"
              label={ctaLabels.advisorLatam}
              variant="navy"
              size="lg"
              location="latam_support"
            />
            <CtaButton
              variant="demo"
              tracking={{ event: "demo_request_click", location: "latam_support" }}
            />
          </div>
        </m.div>

        <m.div
          initial={reduceMotion ? false : { opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl border border-border bg-brand-muted shadow-elevated"
          role="img"
          aria-label="Ilustración de acompañamiento comercial para fabricantes de ventanas en Latinoamérica"
        >
          <div className="absolute inset-0 bg-linear-to-br from-brand-primary/6 to-brand-accent/10" aria-hidden />
          <div className="relative grid gap-4 p-6 md:p-8">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-primary text-white shadow-card">
                <Handshake className="size-7" aria-hidden />
              </div>
              <div>
                <p className="font-bold text-brand-slate">{siteConfig.channelName}</p>
                <p className="text-sm text-muted-foreground">Canal de acompañamiento comercial</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-background p-4 shadow-sm">
                <MapPin className="mb-2 size-5 text-brand-primary" aria-hidden />
                <p className="text-xs font-semibold text-brand-slate">Nosotros</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Orientación, evaluación y acompañamiento comercial
                </p>
              </div>
              <div className="rounded-xl border border-brand-primary/20 bg-brand-primary/5 p-4 shadow-sm">
                <Headphones className="mb-2 size-5 text-brand-primary" aria-hidden />
                <p className="text-xs font-semibold text-brand-primary">{siteConfig.productName}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Contratación, implementación, capacitación y soporte
                </p>
              </div>
            </div>

            <div className="relative mt-2 flex h-16 items-center justify-center overflow-hidden rounded-xl border border-dashed border-brand-accent/30 bg-brand-accent/5">
              <div className="absolute inset-0 blueprint-lines opacity-40" aria-hidden />
              <p className="relative text-xs font-medium text-brand-slate/70">
                Fabricantes de ventanas en toda Latinoamérica
              </p>
            </div>
          </div>
        </m.div>
      </div>
    </SectionWrapper>
  );
}
