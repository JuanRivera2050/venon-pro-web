"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { beforeItems, afterItems } from "@/config/product";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Transformation() {
  const [showAfter, setShowAfter] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper variant="dark" className="overflow-hidden">
      <SectionHeading
        id="transformacion-title"
        eyebrow="La transformación"
        title={`De procesos dispersos a un flujo ordenado con ${siteConfig.productName}`}
        dark
        align="center"
      />

      <div className="mx-auto mb-8 flex justify-center">
        <div
          className="inline-flex rounded-full border border-white/15 bg-white/5 p-1"
          role="tablist"
          aria-label="Comparación antes y después"
        >
          <button
            role="tab"
            aria-selected={!showAfter}
            onClick={() => setShowAfter(false)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
              !showAfter ? "bg-white text-brand-slate" : "text-white/70 hover:text-white"
            )}
          >
            Antes
          </button>
          <button
            role="tab"
            aria-selected={showAfter}
            onClick={() => setShowAfter(true)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
              showAfter ? "bg-brand-accent text-brand-slate" : "text-white/70 hover:text-white"
            )}
          >
            Con {siteConfig.productName}
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <m.div
          key={showAfter ? "after-left" : "before-left"}
          initial={reduceMotion ? false : { opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className={cn(
            "rounded-2xl border p-6 md:p-8",
            showAfter
              ? "border-brand-accent/30 bg-brand-accent/10"
              : "border-red-400/20 bg-red-400/5"
          )}
        >
          <h3 className="mb-4 text-lg font-semibold">
            {showAfter ? `Con ${siteConfig.productName}` : "Antes de NuveraPRO"}
          </h3>
          <ul className="space-y-3">
            {(showAfter ? afterItems : beforeItems).map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                {showAfter ? (
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-accent" aria-hidden />
                ) : (
                  <X className="mt-0.5 size-4 shrink-0 text-red-300" aria-hidden />
                )}
                {item}
              </li>
            ))}
          </ul>
        </m.div>

        <div className="hidden items-center justify-center md:flex" aria-hidden>
          <div className="h-px w-full max-w-[120px] bg-linear-to-r from-transparent via-white/30 to-transparent" />
        </div>

        <m.div
          initial={reduceMotion ? false : { opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 md:col-span-2 md:p-8 lg:col-span-1 lg:col-start-2 lg:row-start-1"
        >
          <div
            className="mb-4 aspect-video rounded-xl bg-[linear-gradient(135deg,rgba(45,212,191,0.15),rgba(30,58,95,0.4))] p-6"
            role="img"
            aria-label="Ilustración abstracta de flujo de cotización y fabricación organizado"
          >
            <div className="grid h-full grid-cols-3 gap-3">
              {["Medidas", "Cotización", "Fabricación"].map((label) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center rounded-lg border border-white/15 bg-white/5 text-center"
                >
                  <span className="text-xs font-medium text-white/70">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/70">
            Centraliza la información del proyecto para que ventas y taller trabajen
            con los mismos datos, reduciendo reprocesos y mejorando la claridad en
            cada entrega.
          </p>
        </m.div>
      </div>
    </SectionWrapper>
  );
}
