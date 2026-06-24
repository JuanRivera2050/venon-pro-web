"use client";

import { features } from "@/config/product";
import { ctaLabels } from "@/lib/links";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Highlight } from "@/components/ui/highlighted-title";
import { SectionCta } from "@/components/conversion/section-cta";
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
  const [highlight, ...rest] = features;
  const rowA = rest.slice(0, 3);
  const rowB = rest.slice(3);

  return (
    <SectionWrapper id="funcionalidades" variant="ivory" pattern="blueprint" fullWidth>
      <SectionHeading
        id="funcionalidades-title"
        eyebrow="Capacidades"
        title={
          <>
            Funcionalidades que <Highlight>conectan</Highlight> cotización y fabricación.
          </>
        }
        description="Cada herramienta resuelve un punto concreto del flujo diario en talleres y fábricas."
      />

      <article className="mb-6 overflow-hidden rounded-3xl bg-navy shadow-elevated lg:grid lg:grid-cols-[1.1fr_1fr]">
        <div className="relative flex min-h-[220px] items-end p-8 lg:p-10">
          <div className="absolute inset-0 blueprint-lines-subtle opacity-25" aria-hidden />
          <div className="relative">
            {(() => {
              const Icon = iconMap[highlight.icon];
              return <Icon className="mb-4 size-8 text-copper" aria-hidden />;
            })()}
            <h3 className="font-heading text-2xl font-bold text-white md:text-3xl">
              {highlight.title}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">{highlight.what}</p>
            <p className="mt-4 text-sm font-semibold text-copper">{highlight.result}</p>
          </div>
        </div>
        <div className="flex items-center justify-center bg-graphite/40 p-8">
          <MonitorSmartphone className="size-20 text-copper/40" aria-hidden />
        </div>
      </article>

      <div className="grid gap-4 md:grid-cols-3">
        {rowA.map((feature) => {
          const Icon = iconMap[feature.icon];
          return (
            <article
              key={feature.id}
              className="rounded-2xl border-l-4 border-l-copper bg-[#fdfbf7] p-6 shadow-card"
            >
              <Icon className="mb-3 size-5 text-steel" aria-hidden />
              <h3 className="font-heading text-lg font-bold text-navy">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.result}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rowB.map((feature, i) => {
          const Icon = iconMap[feature.icon];
          return (
            <article
              key={feature.id}
              className={`rounded-xl p-5 ${i % 2 === 0 ? "bg-copper/8" : "bg-steel/8"}`}
            >
              <Icon className="mb-2 size-4 text-navy" aria-hidden />
              <h3 className="text-sm font-semibold text-navy">{feature.title}</h3>
            </article>
          );
        })}
      </div>

      <div className="mt-14">
        <SectionCta
          location="after_features"
          title="Evalúa si NuveraPRO se adapta a tu empresa."
          whatsappLabel={ctaLabels.evaluate}
          secondaryLabel={ctaLabels.demo}
        />
      </div>
    </SectionWrapper>
  );
}
