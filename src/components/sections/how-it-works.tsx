"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { processSteps } from "@/config/product";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";

export function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="como-funciona" variant="muted">
      <SectionHeading
        id="como-funciona-title"
        eyebrow="Proceso"
        title="Cómo funciona"
        description="Seis pasos para pasar de las medidas del proyecto a la información que necesitas para cotizar y fabricar."
        align="center"
      />

      <ol className="relative flex flex-col gap-0 md:flex-row md:justify-between">
        <div
          className="absolute left-5 top-0 bottom-0 w-px bg-brand-primary/20 md:left-0 md:right-0 md:top-8 md:bottom-auto md:h-px md:w-auto"
          aria-hidden
        />

        {processSteps.map((step, index) => (
          <m.li
            key={step.step}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="relative flex flex-1 flex-row gap-4 pb-8 last:pb-0 md:flex-col md:items-center md:gap-3 md:pb-0 md:text-center"
          >
            <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-primary bg-background text-sm font-bold text-brand-primary md:mx-auto">
              {step.step}
            </div>
            <div className="pt-0.5 md:pt-2">
              <h3 className="font-semibold text-brand-slate">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          </m.li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
