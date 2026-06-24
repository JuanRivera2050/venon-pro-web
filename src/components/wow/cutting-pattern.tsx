"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export type CuttingPatternHandle = {
  getBars: () => (HTMLDivElement | null)[];
  getLabels: () => (HTMLSpanElement | null)[];
  getCuts: () => (HTMLDivElement | null)[];
};

type CuttingPatternProps = {
  className?: string;
};

const bars = [
  { id: "marco-sup", label: "Marco superior", width: "92%" },
  { id: "marco-inf", label: "Marco inferior", width: "88%" },
  { id: "hoja-izq", label: "Hoja izquierda", width: "76%" },
  { id: "riel", label: "Riel", width: "95%" },
];

export const CuttingPattern = forwardRef<CuttingPatternHandle, CuttingPatternProps>(
  function CuttingPattern({ className }, ref) {
    const barRefs = useRef<(HTMLDivElement | null)[]>([]);
    const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const cutRefs = useRef<(HTMLDivElement | null)[]>([]);

    useImperativeHandle(ref, () => ({
      getBars: () => barRefs.current,
      getLabels: () => labelRefs.current,
      getCuts: () => cutRefs.current,
    }));

    return (
      <div className={cn("w-full max-w-md space-y-3", className)}>
        {bars.map((bar, i) => (
          <div key={bar.id} className="relative">
            <div className="mb-1 flex items-center justify-between">
              <span
                ref={(el) => { labelRefs.current[i] = el; }}
                className="text-[10px] font-mono text-brand-accent opacity-0"
              >
                {bar.label}
              </span>
              <span className="text-[9px] font-mono text-white/40">P{i + 1}</span>
            </div>
            <div className="relative h-5 overflow-hidden rounded-md border border-white/10 bg-brand-slate/60">
              <div
                ref={(el) => { barRefs.current[i] = el; }}
                className="absolute inset-y-0 left-0 rounded-md bg-linear-to-r from-brand-accent/70 to-brand-primary/50"
                style={{ width: bar.width, transform: "scaleX(0)", transformOrigin: "left" }}
              />
              <div
                ref={(el) => { cutRefs.current[i] = el; }}
                className="absolute top-0 bottom-0 w-px bg-white/80 opacity-0"
                style={{ left: "68%" }}
              />
            </div>
          </div>
        ))}
        <p className="mt-2 text-center text-[10px] text-white/45 opacity-0" data-story-cut-ready>
          Listo para fabricación
        </p>
      </div>
    );
  }
);
