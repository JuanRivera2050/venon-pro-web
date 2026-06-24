"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { features } from "@/config/product";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CtaButton } from "@/components/ui/cta-button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  FileText,
  Globe,
  Grid3x3,
  Layers,
  List,
  MonitorSmartphone,
  Ruler,
} from "lucide-react";

const iconMap = {
  "file-text": FileText,
  list: List,
  grid: Grid3x3,
  ruler: Ruler,
  layers: Layers,
  building: Building2,
  globe: Globe,
  "monitor-smartphone": MonitorSmartphone,
};

export function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="funcionalidades" variant="light">
      <SectionHeading
        id="funcionalidades-title"
        eyebrow="Capacidades"
        title="Funcionalidades que conectan cotización y fabricación"
        description="Cada herramienta resuelve un punto concreto del flujo diario en talleres y fábricas de ventanas."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = iconMap[feature.icon];
          return (
            <m.div
              key={feature.id}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
            >
              <Card className="h-full border-border/80 shadow-sm transition-all hover:border-brand-primary/30 hover:shadow-md">
                <CardContent className="flex h-full flex-col p-5">
                  <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-brand-accent/15">
                    <Icon className="size-5 text-brand-primary" aria-hidden />
                  </div>
                  <h3 className="font-semibold text-brand-slate">{feature.title}</h3>
                  <dl className="mt-3 flex flex-1 flex-col gap-2 text-sm">
                    <div>
                      <dt className="font-medium text-brand-slate/80">Qué hace</dt>
                      <dd className="text-muted-foreground">{feature.what}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-brand-slate/80">Problema</dt>
                      <dd className="text-muted-foreground">{feature.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-brand-slate/80">Resultado</dt>
                      <dd className="text-muted-foreground">{feature.result}</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
            </m.div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CtaButton variant="trial" />
        <CtaButton variant="demo" />
        <CtaButton variant="advisor" />
      </div>
    </SectionWrapper>
  );
}
