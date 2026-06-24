"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { ArrowRight, ChevronDown, FileText, Layers, Ruler, Scissors } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ctaLabels, links } from "@/lib/links";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/use-media";
import { Highlight, HighlightedTitle } from "@/components/ui/highlighted-title";
import { MagneticButton } from "./magnetic-button";
import { FloatingQuotePanel } from "./floating-quote-panel";
import { CuttingPattern } from "./cutting-pattern";
import { TechnicalWindowSvg, type TechnicalWindowHandle } from "./technical-window-svg";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";

const flowSteps = [
  { label: "Cotización", icon: FileText },
  { label: "Materiales", icon: Layers },
  { label: "Vidrios", icon: Ruler },
  { label: "Corte", icon: Scissors },
];

export function HeroExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const mockupShellRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<TechnicalWindowHandle>(null);

  const reduceMotionMotion = useReducedMotion();
  const reduceMotion = usePrefersReducedMotion();
  const finePointer = useIsFinePointer();
  const shouldAnimate = !reduceMotion && !reduceMotionMotion;

  useGSAP(
    () => {
      if (reduceMotion) return;

      const els = windowRef.current?.getElements();
      if (els?.frame) {
        gsap.fromTo(
          els.frame,
          { strokeDashoffset: 1040 },
          { strokeDashoffset: 0, duration: 1.2, ease: "power2.out", delay: 0.35 }
        );
      }

      if (gridRef.current) {
        gsap.to(gridRef.current, {
          backgroundPosition: "56px 56px",
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }
    },
    { scope: sectionRef, dependencies: [reduceMotion] }
  );

  const onMockupMove = (e: React.MouseEvent) => {
    if (!finePointer || reduceMotion || !mockupShellRef.current) return;
    const rect = mockupShellRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mockupShellRef.current.style.transform = `perspective(1000px) rotateY(${px * 3}deg) rotateX(${-py * 2.5}deg)`;
  };

  const onMockupLeave = () => {
    if (!mockupShellRef.current) return;
    mockupShellRef.current.style.transform = "";
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative overflow-hidden bg-navy pt-24 pb-14 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24"
      aria-labelledby="hero-title"
    >
      {/* Halo global — sin cuadrícula sobre el copy */}
      <div className="hero-halo pointer-events-none absolute inset-0 opacity-80" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent to-graphite/50"
        aria-hidden
      />

      {/* Cuadrícula solo en la mitad derecha (desktop) */}
      <div
        ref={gridRef}
        className="hero-grid pointer-events-none absolute inset-y-0 right-0 hidden w-full opacity-40 lg:block lg:w-[58%]"
        style={{
          maskImage: "linear-gradient(to left, black 55%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to left, black 55%, transparent 100%)",
        }}
        aria-hidden
      />
      <div
        className="hero-grid pointer-events-none absolute inset-0 opacity-25 lg:hidden"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 35%, black 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 35%, black 100%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14 xl:gap-20">
          {/* —— Columna editorial —— */}
          <div className="relative flex min-h-0 flex-col lg:max-w-[36.25rem] lg:pt-2">
            {/* Panel de legibilidad */}
            <div
              className="pointer-events-none absolute -inset-x-3 -inset-y-4 -z-10 rounded-3xl bg-linear-to-br from-navy via-navy/98 to-navy/75 lg:-inset-x-6 lg:-inset-y-5"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -inset-x-3 top-0 -z-10 h-px bg-linear-to-r from-copper/50 via-copper/20 to-transparent lg:-inset-x-6"
              aria-hidden
            />

            <m.p
              initial={shouldAnimate ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-copper/35 bg-copper/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-copper sm:text-xs"
            >
              <FileText className="size-3.5 shrink-0" aria-hidden />
              Software especializado para fabricantes de ventanas
            </m.p>

            <m.div
              initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <HighlightedTitle
                as="h1"
                id="hero-title"
                className="text-[2.375rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]"
              >
                Cotiza ventanas <Highlight>más rápido</Highlight>.
                <br />
                Entrega a fabricación{" "}
                <Highlight variant="underline">información precisa</Highlight>.
              </HighlightedTitle>
            </m.div>

            <m.p
              initial={shouldAnimate ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="mt-5 max-w-[32rem] text-pretty text-base leading-relaxed text-white/76 sm:text-lg sm:leading-[1.65]"
            >
              {siteConfig.productName} conecta cotizaciones, materiales, vidrios y pautas de corte
              en una plataforma online para fabricantes de ventanas de PVC y aluminio.
            </m.p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <MagneticButton className="sm:flex-1 sm:max-w-[300px]">
                <WhatsAppCTA
                  placement="hero"
                  variant="copper"
                  size="lg"
                  location="hero"
                  fullWidth
                  className="w-full"
                />
              </MagneticButton>
              <Link
                href={links.demo}
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-white/18 bg-white/6 px-6 text-base font-semibold text-white transition-all hover:-translate-y-px hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:min-w-[200px]"
              >
                {ctaLabels.demoShort}
                <ArrowRight className="size-4 opacity-70" aria-hidden />
              </Link>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Orientación comercial para Latinoamérica. {siteConfig.productName} realiza la
              activación, implementación y soporte.
            </p>

            {/* Flujo comercial — ocupa el vacío inferior */}
            <div className="mt-8 border-t border-white/8 pt-6 lg:mt-10">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
                Un solo flujo comercial
              </p>
              <ul className="flex flex-wrap gap-2">
                {flowSteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.label}>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-white/70">
                        <Icon className="size-3 text-copper" aria-hidden />
                        {step.label}
                        {i < flowSteps.length - 1 && (
                          <span className="ml-0.5 text-copper/40 hidden sm:inline" aria-hidden>
                            →
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* —— Columna visual —— */}
          <m.div
            initial={shouldAnimate ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative mx-auto w-full max-w-[480px] lg:mx-0 lg:max-w-none lg:pt-14 xl:pt-16"
            onMouseMove={finePointer ? onMockupMove : undefined}
            onMouseLeave={finePointer ? onMockupLeave : undefined}
          >
            <div
              ref={mockupShellRef}
              className="relative origin-top transition-transform duration-500 ease-out lg:scale-[0.94] xl:scale-[0.96]"
            >
              {/* Marco principal del mockup */}
              <div className="overflow-hidden rounded-2xl border border-white/12 bg-graphite/90 shadow-elevated backdrop-blur-sm lg:rounded-3xl">
                <div className="border-b border-white/8 bg-navy/60 px-4 py-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-copper">
                      Vista del proyecto
                    </p>
                    <div className="flex gap-1.5">
                      {["PVC", "Al"].map((mat) => (
                        <span
                          key={mat}
                          className="rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white/60"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Zona principal: diseño + cotización */}
                <div className="grid gap-3 p-4 sm:grid-cols-[1fr_1.15fr] sm:p-5">
                  <div className="flex flex-col items-center justify-center rounded-xl border border-white/8 bg-navy/50 p-4">
                    <p className="mb-3 self-start text-[10px] font-semibold uppercase tracking-widest text-copper/90">
                      Diseño
                    </p>
                    <TechnicalWindowSvg ref={windowRef} idPrefix="hero" className="w-full max-w-[130px]" />
                  </div>
                  <div className="min-w-0">
                    <FloatingQuotePanel variant="story" className="h-full !bg-white/95" />
                  </div>
                </div>

                {/* Zona secundaria: fila conectada */}
                <div className="grid grid-cols-3 gap-2 border-t border-white/8 bg-navy/30 p-3 sm:gap-3 sm:p-4">
                  <div className="rounded-lg border border-copper/20 bg-graphite/80 p-2.5 sm:p-3">
                    <div className="mb-1.5 flex items-center gap-1 text-copper">
                      <Layers className="size-3" aria-hidden />
                      <span className="text-[9px] font-semibold uppercase tracking-wider">Mat.</span>
                    </div>
                    <p className="text-[10px] leading-snug text-white/65 sm:text-[11px]">
                      3 perfiles · 12 herrajes
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-steel/30 p-2.5 sm:p-3">
                    <div className="mb-1.5 flex items-center gap-1 text-white/75">
                      <Ruler className="size-3 text-copper" aria-hidden />
                      <span className="text-[9px] font-semibold uppercase tracking-wider">Vidrios</span>
                    </div>
                    <p className="text-[10px] leading-snug text-white/65 sm:text-[11px]">
                      DVH 1.20×1.40 m
                    </p>
                  </div>
                  <div className="rounded-lg border border-copper/15 bg-graphite/80 p-2.5 sm:p-3">
                    <div className="mb-1.5 flex items-center gap-1 text-copper">
                      <Scissors className="size-3" aria-hidden />
                      <span className="text-[9px] font-semibold uppercase tracking-wider">Corte</span>
                    </div>
                    <p className="text-[10px] leading-snug text-white/65 sm:text-[11px]">
                      4 piezas listas
                    </p>
                  </div>
                </div>

                {/* Pauta de corte — anclada al mockup */}
                <div className="border-t border-white/8 px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
                  <CuttingPattern className="scale-[0.85] sm:scale-90" />
                </div>
              </div>

              {/* Conector visual sutil bajo el mockup */}
              <p className="mt-3 text-center text-[11px] text-white/35 lg:text-left">
                Cotización, materiales y fabricación en un mismo entorno
              </p>
            </div>
          </m.div>
        </div>
      </div>

      <div className="relative mt-8 flex justify-center md:mt-10">
        <Link
          href="#flujo-fabricacion"
          className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-white/40 transition-colors hover:text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-md"
          aria-label="Ver cómo funciona el flujo"
        >
          <span>Explorar el flujo completo</span>
          <ChevronDown className="size-4 animate-bounce motion-reduce:animate-none" />
        </Link>
      </div>

      <div className="copper-rule mx-auto mt-10 max-w-4xl opacity-50" aria-hidden />
    </section>
  );
}
