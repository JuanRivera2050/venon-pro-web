"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { problems } from "@/config/product";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertCircle,
  Clock,
  Copy,
  FileSpreadsheet,
  Package,
  Ruler,
  User,
  FileWarning,
} from "lucide-react";

const iconMap = [
  FileSpreadsheet,
  Clock,
  Ruler,
  Package,
  Copy,
  User,
  AlertCircle,
  FileWarning,
];

export function Problem() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="problema" variant="light">
      <SectionHeading
        id="problema-title"
        eyebrow="El desafío diario"
        title="Cotizar manualmente cuesta tiempo, margen y oportunidades."
        description="Dueños de talleres y gerentes de fábrica enfrentan fricciones que frenan la respuesta comercial y complican la fabricación."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map((problem, index) => {
          const Icon = iconMap[index] ?? AlertCircle;
          return (
            <m.div
              key={problem.title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <Card className="h-full border-border/80 shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="p-5">
                  <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-brand-primary/10">
                    <Icon className="size-5 text-brand-primary" aria-hidden />
                  </div>
                  <h3 className="font-semibold text-brand-slate">{problem.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {problem.description}
                  </p>
                </CardContent>
              </Card>
            </m.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
