"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CtaButton } from "@/components/ui/cta-button";
import { HeroMockup } from "@/components/interactive/hero-mockup";
import { ctaLabels } from "@/lib/links";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-brand-slate pt-24 pb-16 md:pt-28 md:pb-24"
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[48px_48px]"
        aria-hidden
      />
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-primary/20 blur-3xl" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <m.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-accent"
          >
            {siteConfig.tagline}
          </m.p>

          <m.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-balance text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          >
            Cotiza ventanas en minutos. Fabrica con mayor precisión.
          </m.h1>

          <m.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 text-pretty text-lg leading-relaxed text-white/75"
          >
            Transforma medidas y diseños en cotizaciones profesionales, listados
            de materiales, resúmenes de vidrios y pautas de corte desde una
            plataforma online.
          </m.p>

          <m.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <CtaButton
              variant="trial"
              label={ctaLabels.trialHero}
              className="bg-brand-accent text-brand-slate hover:bg-brand-accent/90 border-brand-accent font-semibold h-11 px-6"
            />
            <Link
              href="#como-funciona"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/25 bg-white/5 text-white hover:bg-white/10 h-11 px-6"
              )}
            >
              {ctaLabels.howItWorks}
            </Link>
          </m.div>

          <m.p
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-4 text-sm text-white/50"
          >
            Prueba inicial de {siteConfig.trialDays} días · Activación por{" "}
            {siteConfig.productName}
          </m.p>
        </div>

        <m.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          <HeroMockup />
        </m.div>
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="#confianza"
          className="inline-flex flex-col items-center gap-1 text-xs text-white/50 transition-colors hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-md"
          aria-label="Desplazarse a la siguiente sección"
        >
          <span>Explorar</span>
          <ChevronDown className="size-4 animate-bounce motion-reduce:animate-none" />
        </Link>
      </div>
    </section>
  );
}
