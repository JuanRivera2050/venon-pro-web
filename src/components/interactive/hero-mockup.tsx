"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import {
  ArrowRight,
  FileText,
  Layers,
  Ruler,
  Scissors,
} from "lucide-react";
import { WindowSvg } from "@/components/visual/window-svg";
import { cn } from "@/lib/utils";

const flowSteps = [
  { label: "Medidas", icon: Ruler },
  { label: "Cotización", icon: FileText },
  { label: "Materiales", icon: Layers },
  { label: "Fabricación", icon: Scissors },
] as const;

export function HeroMockup() {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % flowSteps.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      {/* Decorative layers */}
      <div
        className="absolute -right-4 -top-4 -z-10 h-[calc(100%+2rem)] w-[calc(100%+1rem)] rounded-3xl border border-brand-accent/15 bg-brand-accent/5"
        aria-hidden
      />
      <div
        className="absolute -bottom-6 -left-6 -z-20 h-full w-full rounded-3xl border border-white/5 bg-brand-deep/40"
        aria-hidden
      />

      <m.div
        animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-2xl border border-white/12 bg-linear-to-br from-white/10 to-white/5 shadow-elevated backdrop-blur-md"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-brand-slate/60 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-red-400/70" />
            <span className="size-2.5 rounded-full bg-amber-400/70" />
            <span className="size-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <div className="mx-auto flex-1 max-w-[200px] rounded-md bg-white/8 px-3 py-1 text-center text-[10px] font-mono text-white/40">
            cotizador.ventanas
          </div>
        </div>

        <div className="grid lg:grid-cols-[140px_1fr]">
          {/* Sidebar */}
          <div className="hidden border-r border-white/8 bg-brand-slate/40 p-3 lg:block">
            <p className="mb-3 text-[9px] font-semibold uppercase tracking-wider text-white/35">
              Proyecto
            </p>
            {["Nuevo proyecto", "Materiales", "Vidrios", "Corte"].map((item, i) => (
              <div
                key={item}
                className={cn(
                  "mb-1 rounded-md px-2 py-1.5 text-[10px]",
                  i === 0 ? "bg-brand-accent/15 text-brand-accent" : "text-white/45"
                )}
              >
                {item}
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5">
            {/* Flow indicator with animated line */}
            <div className="relative mb-5">
              <div className="absolute left-[12%] right-[12%] top-5 hidden h-px bg-white/10 sm:block" aria-hidden>
                <m.div
                  className="h-full bg-brand-accent/60"
                  animate={
                    reduceMotion
                      ? { width: "100%" }
                      : { width: `${((activeStep + 1) / flowSteps.length) * 100}%` }
                  }
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="flex items-start justify-between gap-1">
                {flowSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index === activeStep;
                  const isPast = index < activeStep;
                  return (
                    <div key={step.label} className="relative flex flex-1 flex-col items-center gap-1.5">
                      <m.div
                        animate={{
                          scale: isActive ? 1.08 : 1,
                          backgroundColor: isActive
                            ? "rgba(45, 212, 191, 0.22)"
                            : isPast
                              ? "rgba(45, 212, 191, 0.1)"
                              : "rgba(255,255,255,0.05)",
                        }}
                        transition={{ duration: 0.4 }}
                        className="flex size-10 items-center justify-center rounded-xl border border-white/10"
                      >
                        <Icon
                          className={cn(
                            "size-4",
                            isActive || isPast ? "text-brand-accent" : "text-white/40"
                          )}
                        />
                      </m.div>
                      <span
                        className={cn(
                          "text-[9px] font-medium sm:text-[10px]",
                          isActive ? "text-brand-accent" : "text-white/40"
                        )}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {/* Technical window */}
              <div className="rounded-xl border border-white/10 bg-white p-3 shadow-sm">
                <p className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-brand-slate/50">
                  Vista técnica
                  <span className="rounded bg-brand-primary/10 px-1.5 py-0.5 font-mono text-[9px] text-brand-primary">
                    PVC
                  </span>
                </p>
                <WindowSvg
                  material="pvc"
                  windowType="corredera"
                  width={1200}
                  height={1500}
                  animate={activeStep >= 0}
                  showDimensions
                  className="mx-auto"
                />
              </div>

              {/* Quote panel */}
              <m.div
                animate={{
                  opacity: activeStep >= 1 ? 1 : 0.5,
                  scale: activeStep === 1 ? 1.02 : 1,
                }}
                transition={{ duration: 0.4 }}
                className="rounded-xl border border-white/10 bg-white p-3 shadow-sm"
              >
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-brand-slate/50">
                  Cotización
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-brand-slate/60">Marco + hojas</span>
                    <span className="font-medium text-brand-slate">Ítem</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-brand-slate/8" />
                  <div className="h-1.5 w-4/5 rounded-full bg-brand-slate/8" />
                  <div className="mt-3 flex items-center justify-between border-t border-brand-slate/10 pt-2">
                    <span className="text-[10px] text-brand-slate/50">Propuesta</span>
                    <span className="text-xs font-semibold text-brand-primary">Lista</span>
                  </div>
                </div>
              </m.div>

              {/* Materials */}
              <m.div
                animate={{ opacity: activeStep >= 2 ? 1 : 0.45 }}
                transition={{ duration: 0.4 }}
                className="rounded-xl border border-white/10 bg-white p-3 shadow-sm"
              >
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-brand-slate/50">
                  Materiales
                </p>
                <ul className="space-y-1.5 text-[10px] text-brand-slate/70">
                  <li className="flex justify-between">
                    <span>Perfil marco</span>
                    <span className="font-mono text-brand-slate/50">m.l.</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Perfil hoja</span>
                    <span className="font-mono text-brand-slate/50">m.l.</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Herrajes</span>
                    <span className="font-mono text-brand-slate/50">juego</span>
                  </li>
                </ul>
              </m.div>

              {/* Cut pattern */}
              <m.div
                animate={{ opacity: activeStep >= 3 ? 1 : 0.45 }}
                transition={{ duration: 0.4 }}
                className="rounded-xl border border-white/10 bg-white p-3 shadow-sm"
              >
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-brand-slate/50">
                  Pauta de corte
                </p>
                <div className="space-y-1.5">
                  {[92, 78, 65, 88].map((w, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <m.div
                        className="h-2 rounded-sm bg-brand-accent/50"
                        initial={reduceMotion ? { width: `${w}%` } : { width: 0 }}
                        animate={{ width: activeStep >= 3 ? `${w}%` : "20%" }}
                        transition={{ duration: 0.5, delay: i * 0.08 }}
                      />
                      <span className="text-[9px] font-mono text-brand-slate/35">P{i + 1}</span>
                    </div>
                  ))}
                </div>
              </m.div>
            </div>
          </div>
        </div>
      </m.div>

      {/* Floating badge */}
      <m.div
        initial={reduceMotion ? false : { opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute -bottom-3 right-4 flex items-center gap-2 rounded-full border border-brand-accent/30 bg-brand-slate/90 px-3 py-1.5 text-[10px] font-medium text-brand-accent shadow-glow-accent backdrop-blur-sm"
      >
        <ArrowRight className="size-3" aria-hidden />
        Flujo integrado
      </m.div>
    </div>
  );
}
