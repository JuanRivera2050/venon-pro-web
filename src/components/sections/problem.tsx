"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import {
  Calculator,
  FileSpreadsheet,
  MessageSquare,
  Ruler,
  StickyNote,
  Layers,
  FileText,
  Scissors,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Highlight } from "@/components/ui/highlighted-title";
import { SectionCta } from "@/components/conversion/section-cta";

const chaosItems = [
  { id: "sheet", label: "Planilla", icon: FileSpreadsheet, x: "8%", y: "12%", rotate: -6 },
  { id: "paper", label: "Papel", icon: StickyNote, x: "52%", y: "6%", rotate: 8 },
  { id: "measure", label: "Medidas", icon: Ruler, x: "28%", y: "38%", rotate: -3 },
  { id: "calc", label: "Cálculo manual", icon: Calculator, x: "62%", y: "32%", rotate: 5 },
  { id: "msg", label: "Cliente esperando", icon: MessageSquare, x: "14%", y: "62%", rotate: -4 },
];

const orderedItems = [
  { label: "Cotización", icon: FileText },
  { label: "Materiales", icon: Layers },
  { label: "Vidrios", icon: Ruler },
  { label: "Corte", icon: Scissors },
];

export function Problem() {
  const [ordered, setOrdered] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="problema" variant="ivory" pattern="blueprint" fullWidth>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="problema-title"
            eyebrow="El desafío diario"
            title={
              <>
                Cotizar no debería depender de{" "}
                <Highlight>planillas, papeles</Highlight> y memoria.
              </>
            }
            description="Situaciones reales en talleres que frenan la respuesta comercial y complican la fabricación."
            size="large"
          />

          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {siteConfig.productName} ayuda a conectar la propuesta comercial con la preparación
            del trabajo.
          </p>

          <button
            type="button"
            onClick={() => setOrdered((v) => !v)}
            className="mt-6 text-sm font-semibold text-copper underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
          >
            {ordered ? "Ver el desorden original" : "Ver cómo se ordena con NuveraPRO"}
          </button>
        </div>

        <div
          className="relative mx-auto aspect-[4/3] w-full max-w-xl"
          onMouseEnter={() => !reduceMotion && setOrdered(true)}
          onFocus={() => setOrdered(true)}
          tabIndex={0}
          role="img"
          aria-label="Comparación visual entre información dispersa y proceso ordenado"
        >
          <div className="absolute inset-0 rounded-3xl bg-navy/4" aria-hidden />

          {!ordered ? (
            chaosItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <m.div
                  key={item.id}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="absolute w-[42%] rounded-xl border border-navy/10 bg-[#fdfbf7] p-4 shadow-card"
                  style={{ left: item.x, top: item.y, rotate: `${item.rotate}deg` }}
                >
                  <Icon className="mb-2 size-5 text-steel" aria-hidden />
                  <p className="text-sm font-semibold text-navy">{item.label}</p>
                </m.div>
              );
            })
          ) : (
            <m.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-4 grid grid-cols-2 gap-3"
            >
              {orderedItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <m.div
                    key={item.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex flex-col items-center justify-center rounded-xl border border-copper/25 bg-navy p-5 text-center shadow-elevated"
                  >
                    <Icon className="mb-2 size-6 text-copper" aria-hidden />
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                  </m.div>
                );
              })}
            </m.div>
          )}

          <svg className="pointer-events-none absolute inset-0 h-full w-full text-copper/30" aria-hidden>
            <line x1="20%" y1="30%" x2="75%" y2="55%" stroke="currentColor" strokeDasharray="4 4" />
            <line x1="40%" y1="70%" x2="80%" y2="25%" stroke="currentColor" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>

      <div className="mt-14">
        <SectionCta
          location="after_problem"
          title="Conversemos sobre cómo cotiza hoy tu empresa."
          whatsappLabel="Hablar por WhatsApp"
          secondaryLabel="Solicitar una demostración"
          variant="ivory"
        />
      </div>
    </SectionWrapper>
  );
}
