"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CtaButton } from "@/components/ui/cta-button";
import { WhatsAppButton } from "@/components/conversion/whatsapp-button";
import { HeroMockup } from "@/components/interactive/hero-mockup";
import { TechnicalGrid } from "@/components/visual/technical-grid";
import { ctaLabels } from "@/lib/links";

const heroStats = [
  { label: "Cotización", desc: "Propuesta comercial" },
  { label: "Materiales", desc: "Listado de perfiles" },
  { label: "Vidrios", desc: "Resumen de medidas" },
  { label: "Corte", desc: "Pauta de fabricación" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-brand-slate pt-24 pb-20 md:pt-32 md:pb-28"
      aria-labelledby="hero-title"
    >
      <TechnicalGrid variant="dark" density="fine" />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[500px] w-[500px] rounded-full bg-brand-primary/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-brand-accent/10 blur-3xl"
        aria-hidden
      />

      {/* Blueprint corner accents */}
      <svg
        className="pointer-events-none absolute left-4 top-20 hidden h-24 w-24 text-white/8 md:block"
        viewBox="0 0 100 100"
        aria-hidden
      >
        <path d="M0 20 H80 M0 40 H60 M0 60 H40" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <path d="M20 0 V80 M40 0 V60 M60 0 V40" stroke="currentColor" strokeWidth="0.5" fill="none" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-10 xl:gap-16">
          <div className="max-w-xl lg:max-w-none">
            <m.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-accent/25 bg-brand-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-accent"
            >
              <span className="size-1.5 rounded-full bg-brand-accent" aria-hidden />
              Plataforma para fabricantes
            </m.p>

            <m.h1
              id="hero-title"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              <span className="text-gradient-hero">Cotiza ventanas</span>
              <br />
              <span className="text-white">en minutos. Fabrica con precisión.</span>
            </m.h1>

            <m.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-white/72 md:text-xl"
            >
              De las medidas del proyecto a la cotización, los materiales, los vidrios
              y la pauta de corte — todo en una plataforma online para talleres de
              PVC y aluminio.
            </m.p>

            <m.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <WhatsAppButton
                label={ctaLabels.whatsappPrimary}
                size="lg"
                eventName="whatsapp_hero_click"
                location="hero_legacy"
                className="h-12 shadow-glow-accent"
              />
              <CtaButton
                variant="howItWorks"
                label={ctaLabels.howItWorks}
                className="h-12 border-white/25 bg-white/5 text-white hover:bg-white/10"
              />
            </m.div>

            <m.p
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-4 text-sm text-white/45"
            >
              Prueba inicial de {siteConfig.trialDays} días · Activación por{" "}
              {siteConfig.productName}
            </m.p>

            {/* Deliverables strip */}
            <m.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="mt-10 hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-4"
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/8 bg-white/4 px-3 py-2.5 backdrop-blur-sm"
                >
                  <p className="text-xs font-semibold text-brand-accent">{stat.label}</p>
                  <p className="text-[10px] text-white/45">{stat.desc}</p>
                </div>
              ))}
            </m.div>
          </div>

          <m.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:pl-4"
          >
            <HeroMockup />
          </m.div>
        </div>
      </div>

      <m.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-14 flex justify-center"
      >
        <Link
          href="#confianza"
          className="inline-flex flex-col items-center gap-1 rounded-md text-xs text-white/45 transition-colors hover:text-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          aria-label="Desplazarse a la siguiente sección"
        >
          <span>Explorar</span>
          <ChevronDown className="size-4 animate-bounce motion-reduce:animate-none" />
        </Link>
      </m.div>
    </section>
  );
}
