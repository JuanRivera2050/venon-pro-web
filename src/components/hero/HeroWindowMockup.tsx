"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { FileText, Layers, Ruler, Scissors, PenTool } from "lucide-react";
import { WindowSvg } from "@/components/visual/window-svg";
import { cn } from "@/lib/utils";

const flowSteps = [
  { label: "Diseño", icon: PenTool },
  { label: "Cotización", icon: FileText },
  { label: "Materiales", icon: Layers },
  { label: "Corte", icon: Scissors },
] as const;

type HeroWindowMockupProps = {
  className?: string;
};

export function HeroWindowMockup({ className }: HeroWindowMockupProps) {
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
    <m.div
      animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      className={cn("relative z-20", className)}
    >
      {/* Perfil lateral */}
      <div
        className="absolute -left-5 top-[18%] z-30 hidden w-12 rounded-sm border border-white/15 bg-venon-charcoal p-2 shadow-elevated lg:block"
        aria-hidden
      >
        <div className="space-y-1">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-1.5 rounded-sm bg-gradient-to-r from-white/30 to-white/5"
              style={{ width: `${100 - i * 12}%` }}
            />
          ))}
        </div>
        <p className="mt-1.5 text-[6px] font-mono uppercase tracking-wider text-white/40">
          Perfil AL
        </p>
      </div>

      {/* Mockup principal — ventana protagonista */}
      <div className="relative overflow-hidden rounded-sm border border-white/15 bg-venon-carbon shadow-elevated ring-1 ring-white/5">
        <div className="flex items-center gap-2 border-b border-white/8 bg-black px-3 py-2 sm:px-4 sm:py-2.5">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-white/20" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/10" />
          </div>
          <div className="mx-auto max-w-[160px] flex-1 rounded-sm bg-white/5 px-2 py-0.5 text-center font-mono text-[8px] text-white/35 sm:text-[9px]">
            app.venon.pro
          </div>
        </div>

        <div className="p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-1">
            {flowSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === activeStep;
              return (
                <div key={step.label} className="flex flex-1 flex-col items-center gap-1">
                  <m.div
                    animate={{
                      borderColor: isActive ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.08)",
                      backgroundColor: isActive ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
                    }}
                    className="flex size-7 items-center justify-center rounded-sm border sm:size-8"
                  >
                    <Icon
                      className={cn("size-3 sm:size-3.5", isActive ? "text-white" : "text-white/35")}
                    />
                  </m.div>
                  <span
                    className={cn(
                      "text-[7px] font-medium uppercase tracking-wider sm:text-[8px]",
                      isActive ? "text-white" : "text-white/30"
                    )}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
            {/* Ventana — panel principal */}
            <div className="relative rounded-sm border border-white/12 bg-white p-2.5 sm:col-span-1 sm:p-3">
              <p className="mb-2 flex items-center justify-between text-[8px] font-semibold uppercase tracking-wider text-black/45 sm:text-[9px]">
                Vista técnica
                <span className="rounded-sm bg-black px-1.5 py-0.5 font-mono text-[7px] text-white sm:text-[8px]">
                  AL
                </span>
              </p>
              <WindowSvg
                material="aluminio"
                windowType="corredera"
                width={1200}
                height={1500}
                animate={activeStep >= 0}
                showDimensions
                className="mx-auto w-full max-w-[140px] sm:max-w-none"
              />
            </div>

            <m.div
              animate={{ opacity: activeStep >= 1 ? 1 : 0.4 }}
              className="rounded-sm border border-white/10 bg-white p-2.5 sm:p-3"
            >
              <p className="mb-2 text-[8px] font-semibold uppercase tracking-wider text-black/45 sm:text-[9px]">
                Cotización
              </p>
              <div className="space-y-1.5">
                <div className="h-1 w-full rounded-sm bg-black/8" />
                <div className="h-1 w-4/5 rounded-sm bg-black/8" />
                <div className="mt-2 flex justify-between border-t border-black/8 pt-1.5 text-[9px]">
                  <span className="text-black/45">Total</span>
                  <span className="font-bold text-black">Listo</span>
                </div>
              </div>
            </m.div>

            <m.div
              animate={{ opacity: activeStep >= 2 ? 1 : 0.35 }}
              className="rounded-sm border border-white/10 bg-white p-2.5 sm:col-span-2 sm:p-3"
            >
              <p className="mb-2 text-[8px] font-semibold uppercase tracking-wider text-black/45 sm:text-[9px]">
                Materiales · Pauta de corte
              </p>
              <div className="flex gap-1.5">
                {[88, 72, 95, 64].map((w, i) => (
                  <m.div
                    key={i}
                    className="h-2.5 flex-1 rounded-sm bg-black sm:h-3"
                    animate={{ opacity: activeStep >= 3 ? 0.85 : 0.2 }}
                    style={{ maxWidth: `${w}%` }}
                  />
                ))}
              </div>
            </m.div>
          </div>
        </div>
      </div>

      <m.div
        initial={reduceMotion ? false : { opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute -bottom-3 -right-1 z-30 flex items-center gap-1.5 rounded-sm border border-white/15 bg-black px-2.5 py-1.5 shadow-elevated sm:-bottom-4 sm:px-3 sm:py-2"
      >
        <Ruler className="size-3 text-white/60" aria-hidden />
        <span className="text-[9px] font-semibold uppercase tracking-wider text-white/80 sm:text-[10px]">
          Precisión
        </span>
      </m.div>
    </m.div>
  );
}
