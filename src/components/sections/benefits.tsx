"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRightLeft, Globe, Layers, Ruler, Scissors, Link2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Highlight } from "@/components/ui/highlighted-title";
import { SectionCta } from "@/components/conversion/section-cta";
import { cn } from "@/lib/utils";

const mainBenefit = {
  title: "Conecta venta y fabricación.",
  description:
    "La cotización deja de ser un documento aislado y se convierte en información útil para el taller.",
  icon: Link2,
};

const mediumBenefits = [
  {
    title: "Cotizaciones más claras.",
    description: "Propuestas comerciales con estructura y presentación profesional.",
    icon: ArrowRightLeft,
  },
  {
    title: "Materiales organizados.",
    description: "Listados de perfiles y componentes listos para compras.",
    icon: Layers,
  },
];

const smallBenefits = [
  { title: "Vidrios identificados.", icon: Ruler },
  { title: "Pautas de corte.", icon: Scissors },
  { title: "Acceso online.", icon: Globe },
];

export function Benefits() {
  const reduceMotion = useReducedMotion();
  const MainIcon = mainBenefit.icon;

  return (
    <SectionWrapper id="beneficios" variant="ivory" pattern="blueprint" fullWidth>
      <SectionHeading
        id="beneficios-title"
        eyebrow="Ventajas"
        title={
          <>
            Beneficios que se sienten en la{" "}
            <Highlight>operación diaria</Highlight>.
          </>
        }
        description="Mejoras concretas en el flujo comercial y de fabricación, sin promesas infladas."
      />

      <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
        <m.article
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white shadow-elevated lg:col-span-7 lg:row-span-2 lg:p-10"
        >
          <div className="absolute inset-0 blueprint-lines-subtle opacity-30" aria-hidden />
          <div className="relative">
            <MainIcon className="mb-6 size-10 text-copper" aria-hidden />
            <h3 className="font-heading text-3xl font-bold md:text-4xl">{mainBenefit.title}</h3>
            <p className="mt-4 max-w-md text-lead text-white/72">{mainBenefit.description}</p>
            <div className="mt-8 flex gap-3">
              {["Venta", "Cotización", "Taller"].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-md bg-copper/20 px-2 py-1 text-xs font-semibold text-copper">
                    {step}
                  </span>
                  {i < 2 && <span className="text-copper/50">→</span>}
                </div>
              ))}
            </div>
          </div>
        </m.article>

        {mediumBenefits.map((benefit, i) => {
          const Icon = benefit.icon;
          return (
            <m.article
              key={benefit.title}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 + i * 0.06 }}
              className="rounded-2xl border border-navy/8 bg-[#fdfbf7] p-6 shadow-card lg:col-span-5"
            >
              <Icon className="mb-3 size-6 text-steel" aria-hidden />
              <h3 className="font-heading text-xl font-bold text-navy">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </m.article>
          );
        })}

        {smallBenefits.map((benefit, i) => {
          const Icon = benefit.icon;
          return (
            <m.article
              key={benefit.title}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className={cn(
                "flex items-center gap-3 rounded-xl p-4 lg:col-span-4",
                i === 0 && "bg-copper/10",
                i === 1 && "bg-steel/10",
                i === 2 && "border border-navy/8 bg-[#fdfbf7]"
              )}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-navy/8">
                <Icon className="size-4 text-steel" aria-hidden />
              </span>
              <h3 className="text-sm font-semibold text-navy">{benefit.title}</h3>
            </m.article>
          );
        })}
      </div>

      <div className="mt-14">
        <SectionCta
          location="after_benefits"
          title="Evalúa si NuveraPRO se adapta a tu empresa."
          whatsappLabel="Evaluar NuveraPRO para mi empresa"
          secondaryLabel="Solicitar una demostración"
        />
      </div>
    </SectionWrapper>
  );
}
