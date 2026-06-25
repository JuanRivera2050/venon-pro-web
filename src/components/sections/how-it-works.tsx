"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { commercialFlow } from "@/config/landing";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SymbioteShapes } from "@/components/visual/symbiote-shapes";
import { cn } from "@/lib/utils";

export function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="como-funciona" variant="black" fullWidth className="relative">
      <SymbioteShapes variant="section" className="opacity-80" />
      <div className="venon-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      <SectionHeading
        id="como-funciona-title"
        eyebrow="Cómo funciona"
        title="Un flujo. De punta a punta."
        dark
        align="center"
      />

      <div className="relative">
        <div
          className="absolute left-0 right-0 top-6 hidden h-px bg-white/10 lg:block"
          aria-hidden
        >
          <m.div
            className="h-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={reduceMotion ? { width: "100%" } : { width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {commercialFlow.map((step, index) => (
            <m.li
              key={step.step}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="relative text-center lg:text-left"
            >
              <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-sm border border-white/15 bg-white/5 font-display text-2xl text-white lg:mx-0">
                {String(step.step).padStart(2, "0")}
              </div>
              <h3 className="font-heading text-base font-bold text-white">{step.title}</h3>
              <p className="mt-1 text-sm text-white/45">{step.description}</p>
              {index < commercialFlow.length - 1 && (
                <div
                  className={cn(
                    "mx-auto mt-4 h-8 w-px bg-white/15 lg:absolute lg:-right-2 lg:top-6 lg:mx-0 lg:h-px lg:w-4"
                  )}
                  aria-hidden
                />
              )}
            </m.li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
