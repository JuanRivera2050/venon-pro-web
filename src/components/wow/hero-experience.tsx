"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ctaLabels, links } from "@/lib/links";
import { BrandLogo } from "@/components/branding/BrandLogo";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { PlatformAccessLink } from "@/components/conversion/platform-access-link";

/** Degradado reforzado a la izquierda; derecha casi intacta para ventana y monitor */
const HERO_GRADIENT_DESKTOP =
  "linear-gradient(90deg, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.91) 28%, rgba(0,0,0,0.72) 46%, rgba(0,0,0,0.28) 62%, rgba(0,0,0,0.06) 78%, rgba(0,0,0,0) 100%)";

const HERO_GRADIENT_MOBILE =
  "linear-gradient(180deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.88) 36%, rgba(0,0,0,0.52) 62%, rgba(0,0,0,0.22) 100%)";

export function HeroExperience() {
  return (
    <section
      id="inicio"
      className="relative min-h-[720px] overflow-hidden bg-black text-white md:min-h-[min(760px,85vh)]"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden
        className="absolute inset-0 z-0 bg-cover bg-no-repeat bg-[center_right] max-md:bg-[68%_center]"
        style={{ backgroundImage: `url("${siteConfig.heroImage}")` }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] hidden md:block"
        style={{ background: HERO_GRADIENT_DESKTOP }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] md:hidden"
        style={{ background: HERO_GRADIENT_MOBILE }}
      />

      <div className="relative z-10 mx-auto flex min-h-[720px] w-full max-w-7xl items-center px-4 pb-14 pt-[5.5rem] sm:px-6 md:min-h-[min(760px,85vh)] md:pb-16 md:pt-28 lg:px-8">
        <div className="w-full max-w-[560px]">
          <p className="text-[0.7rem] font-semibold uppercase leading-snug tracking-[0.16em] text-white/65 sm:text-xs sm:tracking-[0.18em]">
            Software de cotización para fabricantes de ventanas
          </p>

          <h1
            id="hero-title"
            className="font-display mt-4 flex flex-col gap-1.5 text-[clamp(2.625rem,10vw,3.25rem)] tracking-wide text-white uppercase md:gap-2 md:text-[clamp(3.22rem,5.5vw,5.06rem)] lg:text-[clamp(3.68rem,5vw,5.75rem)]"
          >
            <span className="leading-[0.95]">Cotiza mejor.</span>
            <span className="w-fit border-l-[3px] border-white/45 pl-3 leading-[0.95] text-white md:pl-3.5">
              Más rápido.
            </span>
          </h1>

          <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-white/88 sm:text-lg">
            Genera cotizaciones, materiales, vidrios y pautas de corte desde una
            plataforma online.
          </p>

          <p className="mt-3 text-[0.9375rem] font-medium text-white/68 sm:text-base">
            Más proyectos. Más ventas. Menos esfuerzo.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <WhatsAppCTA
              placement="hero"
              label={ctaLabels.whatsappShort}
              variant="hero"
              size="lg"
              location="hero"
              className="w-full sm:min-w-[220px] sm:flex-1 sm:max-w-[260px]"
            />
            <Link
              href={links.demo}
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-sm border border-white/35 bg-white/6 px-6 text-sm font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:border-white/55 hover:bg-white/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:min-w-[220px] sm:flex-1 sm:max-w-[260px]"
            >
              {ctaLabels.demo}
              <ArrowRight className="size-4 opacity-80" aria-hidden />
            </Link>
          </div>

          <div className="hero-brand-access mt-8 flex w-fit flex-col items-center sm:mt-9">
            <BrandLogo
              variant="dark"
              className="items-center"
              imageClassName="!h-auto w-[9.0625rem] object-center sm:w-[10.625rem] md:w-[12.5rem] lg:w-[14rem] xl:w-[14.375rem] opacity-[0.96] drop-shadow-[0_0_28px_rgba(255,255,255,0.05)]"
            />
            <PlatformAccessLink
              label={ctaLabels.platformAccess}
              variant="hero"
              location="hero"
              className="mt-5"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
