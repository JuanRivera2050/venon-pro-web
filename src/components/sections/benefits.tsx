"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { benefitItems } from "@/config/landing";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Zap, Crosshair, TrendingUp, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  zap: Zap,
  crosshair: Crosshair,
  trending: TrendingUp,
  chart: BarChart3,
};

export function Benefits() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="beneficios" variant="white" fullWidth>
      <SectionHeading
        id="beneficios-title"
        eyebrow="Beneficios"
        title="Cotiza mejor. Controla más."
        align="center"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefitItems.map((b, i) => {
          const Icon = iconMap[b.icon];
          return (
            <m.article
              key={b.id}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={cn(
                "group relative overflow-hidden rounded-sm border border-black/8 bg-white p-6",
                "transition-all duration-300 hover:border-black/20 hover:shadow-elevated"
              )}
            >
              <div className="mb-4 flex size-11 items-center justify-center rounded-sm bg-venon-black text-white">
                <Icon className="size-5" strokeWidth={2} aria-hidden />
              </div>
              <h3 className="font-heading text-lg font-bold text-venon-black">{b.title}</h3>
              <p className="mt-2 text-sm text-venon-steel">{b.description}</p>
              <div
                className="absolute -bottom-8 -right-8 size-24 rounded-full bg-black/3 transition-transform duration-500 group-hover:scale-150"
                aria-hidden
              />
            </m.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
