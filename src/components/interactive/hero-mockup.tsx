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

const flowSteps = [
  { label: "Medidas", icon: Ruler },
  { label: "Cotización", icon: FileText },
  { label: "Materiales", icon: Layers },
  { label: "Fabricación", icon: Scissors },
];

export function HeroMockup() {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % flowSteps.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-sm">
        {/* Flow indicator */}
        <div className="mb-4 flex items-center justify-between gap-2 rounded-xl bg-brand-slate/80 p-3">
          {flowSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeStep;
            return (
              <div key={step.label} className="flex flex-1 flex-col items-center gap-1">
                <m.div
                  animate={{
                    scale: isActive ? 1.05 : 1,
                    backgroundColor: isActive
                      ? "rgba(45, 212, 191, 0.2)"
                      : "rgba(255,255,255,0.05)",
                  }}
                  transition={{ duration: 0.4 }}
                  className="flex size-9 items-center justify-center rounded-lg border border-white/10"
                >
                  <Icon
                    className={`size-4 ${isActive ? "text-brand-accent" : "text-white/50"}`}
                  />
                </m.div>
                <span
                  className={`text-[10px] font-medium ${isActive ? "text-brand-accent" : "text-white/40"}`}
                >
                  {step.label}
                </span>
                {index < flowSteps.length - 1 && (
                  <ArrowRight
                    className="absolute hidden"
                    aria-hidden
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {/* Window technical drawing */}
          <div className="rounded-xl border border-white/10 bg-white p-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-brand-slate/50">
              Vista técnica
            </p>
            <div className="relative mx-auto aspect-4/5 w-full max-w-[140px]">
              <div className="absolute inset-0 rounded border-2 border-brand-primary/40 bg-sky-50">
                <div className="absolute inset-x-4 top-1/2 h-0.5 -translate-y-1/2 bg-brand-primary/30" />
                <div className="absolute inset-y-4 left-1/2 w-0.5 -translate-x-1/2 bg-brand-primary/30" />
              </div>
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 rounded bg-brand-primary px-1.5 py-0.5 text-[9px] font-mono text-white">
                1200
              </span>
              <span className="absolute top-1/2 -left-1 -translate-y-1/2 -rotate-90 rounded bg-brand-primary px-1.5 py-0.5 text-[9px] font-mono text-white">
                1500
              </span>
            </div>
          </div>

          {/* Quote preview */}
          <div className="rounded-xl border border-white/10 bg-white p-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-brand-slate/50">
              Cotización
            </p>
            <div className="space-y-1.5">
              <div className="h-2 w-3/4 rounded bg-brand-slate/10" />
              <div className="h-2 w-full rounded bg-brand-slate/10" />
              <div className="h-2 w-5/6 rounded bg-brand-slate/10" />
              <div className="mt-3 flex justify-between border-t border-brand-slate/10 pt-2">
                <span className="text-[10px] text-brand-slate/50">Total</span>
                <span className="text-[10px] font-semibold text-brand-primary">
                  Propuesta
                </span>
              </div>
            </div>
          </div>

          {/* Materials list */}
          <div className="rounded-xl border border-white/10 bg-white p-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-brand-slate/50">
              Materiales
            </p>
            <ul className="space-y-1.5 text-[10px] text-brand-slate/70">
              <li className="flex justify-between">
                <span>Perfil marco</span>
                <span className="font-mono">4.2 m</span>
              </li>
              <li className="flex justify-between">
                <span>Perfil hoja</span>
                <span className="font-mono">3.8 m</span>
              </li>
              <li className="flex justify-between">
                <span>Herrajes</span>
                <span className="font-mono">1 juego</span>
              </li>
            </ul>
          </div>

          {/* Cut pattern */}
          <div className="rounded-xl border border-white/10 bg-white p-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-brand-slate/50">
              Pauta de corte
            </p>
            <div className="space-y-1">
              {[85, 100, 72, 95].map((w, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className="h-2 rounded-sm bg-brand-accent/60"
                    style={{ width: `${w}%` }}
                  />
                  <span className="text-[9px] font-mono text-brand-slate/40">
                    {1200 - i * 80}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute -bottom-3 -left-3 -z-10 h-full w-full rounded-2xl border border-brand-accent/20"
        aria-hidden
      />
    </div>
  );
}
