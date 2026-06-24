"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { processSteps } from "@/config/product";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { cn } from "@/lib/utils";

export function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="como-funciona" variant="light" pattern="grid">
      <SectionHeading
        id="como-funciona-title"
        eyebrow="Proceso"
        title="Cómo funciona"
        description="Seis pasos para pasar de las medidas del proyecto a la información que necesitas para cotizar y fabricar."
        align="center"
      />

      <div className="relative">
        {/* Animated connector line — desktop */}
        <svg
          className="pointer-events-none absolute left-0 right-0 top-10 hidden h-2 md:block"
          preserveAspectRatio="none"
          aria-hidden
        >
          <m.line
            x1="8%"
            y1="4"
            x2="92%"
            y2="4"
            stroke="oklch(0.42 0.14 250 / 0.25)"
            strokeWidth="2"
            strokeDasharray="6 4"
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </svg>

        <ol className="relative grid gap-8 md:grid-cols-3 lg:grid-cols-6 md:gap-4">
          {processSteps.map((step, index) => (
            <m.li
              key={step.step}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative flex flex-col items-center text-center"
            >
              <m.div
                whileHover={reduceMotion ? undefined : { scale: 1.06 }}
                className={cn(
                  "relative z-10 mb-4 flex size-12 items-center justify-center rounded-2xl border-2 font-bold shadow-card transition-colors",
                  index === 0
                    ? "border-brand-accent bg-brand-accent/15 text-brand-accent"
                    : "border-brand-primary/30 bg-background text-brand-primary"
                )}
              >
                {step.step}
                {index < processSteps.length - 1 && (
                  <div
                    className="absolute -bottom-8 left-1/2 h-8 w-px -translate-x-1/2 bg-brand-primary/20 md:hidden"
                    aria-hidden
                  />
                )}
              </m.div>
              <h3 className="font-semibold text-brand-slate">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </m.li>
          ))}
        </ol>
      </div>

      {/* Editorial visual block */}
      <m.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.2 }}
        className="mt-14 grid items-center gap-8 overflow-hidden rounded-2xl border border-border/80 bg-brand-muted/50 md:grid-cols-2"
      >
        <div className="relative flex min-h-[200px] items-center justify-center bg-brand-slate p-8">
          <div className="absolute inset-0 blueprint-lines opacity-30" aria-hidden />
          <svg viewBox="0 0 300 200" className="relative w-full max-w-sm text-white/80" aria-hidden>
            <rect x="60" y="40" width="180" height="120" fill="none" stroke="currentColor" strokeWidth="1.5" rx="2" />
            <line x1="150" y1="40" x2="150" y2="160" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            <line x1="60" y1="100" x2="240" y2="100" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            <text x="150" y="30" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">1200</text>
            <text x="45" y="105" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace" transform="rotate(-90 45 105)">1500</text>
            <m.path
              d="M 40 40 L 60 40 M 40 60 L 60 60 M 40 80 L 60 80"
              stroke="oklch(0.78 0.16 185)"
              strokeWidth="1"
              fill="none"
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            />
          </svg>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary">
            Precisión desde el plano
          </p>
          <p className="mt-3 text-lg font-medium text-brand-slate">
            Cada medida alimenta cotización, materiales y fabricación
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            El mismo proyecto genera la propuesta comercial, el listado de perfiles,
            el resumen de vidrios y la orientación de corte — sin reescribir datos
            en planillas ni papeles sueltos.
          </p>
        </div>
      </m.div>
    </SectionWrapper>
  );
}
