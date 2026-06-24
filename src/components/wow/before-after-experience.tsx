"use client";

import { useRef } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Highlight } from "@/components/ui/highlighted-title";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { cn } from "@/lib/utils";
import {
  Ruler,
  PenTool,
  FileText,
  Layers,
  Grid3x3,
  Scissors,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const pipelineSteps = [
  { label: "Medidas", icon: Ruler },
  { label: "Diseño", icon: PenTool },
  { label: "Cotización", icon: FileText },
  { label: "Materiales", icon: Layers },
  { label: "Vidrios", icon: Grid3x3 },
  { label: "Corte", icon: Scissors },
];

export function BeforeAfterExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const reduceMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reduceMotion || !lineRef.current || !sectionRef.current) return;

      gsap.fromTo(
        lineRef.current,
        { strokeDashoffset: 800 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 40%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reduceMotion] }
  );

  return (
    <SectionWrapper
      id="transformacion"
      variant="graphite"
      pattern="blueprint"
      className="overflow-hidden"
      fullWidth
    >
      <div ref={sectionRef}>
        <SectionHeading
          id="transformacion-title"
          eyebrow="La transformación"
          title={
            <>
              De información dispersa a un{" "}
              <Highlight variant="pill">proceso conectado</Highlight>.
            </>
          }
          dark
          align="center"
          size="large"
        />

        <div className="relative mx-auto mt-4 max-w-5xl">
          <svg
            className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-2 -translate-y-1/2 md:block"
            viewBox="0 0 1000 8"
            preserveAspectRatio="none"
            aria-hidden
          >
            <line
              ref={lineRef}
              x1="0"
              y1="4"
              x2="1000"
              y2="4"
              stroke="var(--copper)"
              strokeWidth="2"
              strokeDasharray="800"
              strokeDashoffset="800"
              opacity="0.6"
            />
          </svg>

          <ol className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {pipelineSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <m.li
                  key={step.label}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className={cn(
                    "relative flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm",
                    i === 0 && "lg:col-span-1",
                    i === pipelineSteps.length - 1 && "border-copper/30 bg-copper/10"
                  )}
                >
                  <span className="mb-3 flex size-12 items-center justify-center rounded-full bg-copper/15 text-copper">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-sm font-semibold text-white">{step.label}</span>
                  {i < pipelineSteps.length - 1 && (
                    <span className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-copper lg:block" aria-hidden>
                      →
                    </span>
                  )}
                </m.li>
              );
            })}
          </ol>
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-white/55">
          Un mismo sistema conecta la medida del proyecto con los entregables que necesita el taller.
        </p>

        <div className="mt-12 flex justify-center">
          <WhatsAppCTA
            placement="transformation"
            variant="copper"
            size="lg"
            location="transformation"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
