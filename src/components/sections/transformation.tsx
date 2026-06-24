"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { beforeItems, afterItems } from "@/config/product";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { X, Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Transformation() {
  const [showAfter, setShowAfter] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper variant="deep" pattern="grid" className="overflow-hidden">
      <SectionHeading
        id="transformacion-title"
        eyebrow="La transformación"
        title={`De procesos dispersos a un flujo ordenado con ${siteConfig.productName}`}
        dark
        align="center"
      />

      <div className="mx-auto mb-10 flex justify-center">
        <div
          className="inline-flex rounded-full border border-white/15 bg-white/5 p-1 shadow-elevated"
          role="tablist"
          aria-label="Comparación antes y después"
        >
          {(["before", "after"] as const).map((mode) => {
            const isAfter = mode === "after";
            const selected = showAfter === isAfter;
            return (
              <button
                key={mode}
                role="tab"
                aria-selected={selected}
                onClick={() => setShowAfter(isAfter)}
                className={cn(
                  "rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                  selected
                    ? isAfter
                      ? "bg-brand-accent text-brand-slate shadow-sm"
                      : "bg-white text-brand-slate shadow-sm"
                    : "text-white/70 hover:text-white"
                )}
              >
                {isAfter ? `Con ${siteConfig.productName}` : "Antes"}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-2">
        <AnimatePresence mode="wait">
          <m.div
            key={showAfter ? "after" : "before"}
            initial={reduceMotion ? false : { opacity: 0, x: showAfter ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: showAfter ? -20 : 20 }}
            transition={{ duration: 0.4 }}
            className={cn(
              "rounded-2xl border p-6 shadow-elevated md:p-8",
              showAfter
                ? "border-brand-accent/30 bg-brand-accent/10"
                : "border-red-400/25 bg-red-400/8"
            )}
          >
            <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">
              {showAfter ? (
                <>
                  <Check className="size-5 text-brand-accent" aria-hidden />
                  Con {siteConfig.productName}
                </>
              ) : (
                <>
                  <X className="size-5 text-red-300" aria-hidden />
                  Antes de {siteConfig.productName}
                </>
              )}
            </h3>
            <ul className="space-y-3">
              {(showAfter ? afterItems : beforeItems).map((item, i) => (
                <m.li
                  key={item}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
                >
                  {showAfter ? (
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-accent" aria-hidden />
                  ) : (
                    <X className="mt-0.5 size-4 shrink-0 text-red-300" aria-hidden />
                  )}
                  {item}
                </m.li>
              ))}
            </ul>
          </m.div>
        </AnimatePresence>

        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 shadow-elevated md:p-8"
        >
          <div
            className="relative mb-5 flex-1 overflow-hidden rounded-xl border border-white/10 bg-linear-to-br from-brand-accent/10 to-brand-primary/20 p-6 min-h-[180px]"
            role="img"
            aria-label="Diagrama del flujo de cotización y fabricación"
          >
            <div className="absolute inset-0 blueprint-lines opacity-20" aria-hidden />
            <div className="relative flex h-full flex-col justify-center gap-4">
              {(showAfter
                ? ["Medidas", "Cotización", "Materiales", "Fabricación"]
                : ["Planilla", "WhatsApp", "Re-cotizar", "Confusión"]
              ).map((label, i, arr) => (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                      showAfter
                        ? "bg-brand-accent/20 text-brand-accent"
                        : "bg-red-400/15 text-red-200"
                    )}
                  >
                    {i + 1}
                  </div>
                  <span className="text-sm font-medium text-white/80">{label}</span>
                  {i < arr.length - 1 && (
                    <ArrowRight className="ml-auto size-4 text-white/25" aria-hidden />
                  )}
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/70">
            {showAfter
              ? "Centraliza la información del proyecto para que ventas y taller trabajen con los mismos datos, reduciendo reprocesos."
              : "Información repartida entre planillas, mensajes y papeles genera demoras, errores y pérdida de oportunidades comerciales."}
          </p>
        </m.div>
      </div>
    </SectionWrapper>
  );
}
