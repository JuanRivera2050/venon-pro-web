"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { benefits } from "@/config/product";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";

export function Benefits() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="beneficios" variant="light">
      <SectionHeading
        id="beneficios-title"
        eyebrow="Ventajas"
        title="Beneficios para tu operación diaria"
        description="Mejoras concretas en el flujo comercial y de fabricación, sin promesas infladas."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit, index) => (
          <m.div
            key={benefit.title}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Card className="h-full border-l-4 border-l-brand-accent border-border/80 shadow-sm">
              <CardContent className="p-5">
                <h3 className="font-semibold text-brand-slate">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          </m.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
