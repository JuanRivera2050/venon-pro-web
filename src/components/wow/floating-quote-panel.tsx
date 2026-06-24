"use client";

import { cn } from "@/lib/utils";
import { FileText, Layers, Ruler, Scissors } from "lucide-react";

type FloatingQuotePanelProps = {
  className?: string;
  variant?: "hero" | "story" | "mini";
  style?: React.CSSProperties;
};

const panels = [
  { label: "Cotización", icon: FileText, color: "text-brand-primary" },
  { label: "Materiales", icon: Layers, color: "text-brand-accent" },
  { label: "Vidrios", icon: Ruler, color: "text-brand-primary" },
  { label: "Corte", icon: Scissors, color: "text-brand-accent" },
];

export function FloatingQuotePanel({ className, variant = "hero", style }: FloatingQuotePanelProps) {
  if (variant === "story") {
    return (
      <div
        className={cn(
          "rounded-xl border border-white/12 bg-white/95 p-4 shadow-elevated backdrop-blur-sm",
          className
        )}
        style={style}
      >
        <div className="mb-3 flex items-center justify-between border-b border-brand-slate/10 pb-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-slate/60">
            Propuesta comercial
          </p>
          <span className="rounded bg-brand-accent/15 px-2 py-0.5 text-[10px] font-medium text-brand-accent">
            Borrador
          </span>
        </div>
        <dl className="space-y-2 text-xs">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Cliente</dt>
            <dd className="font-medium text-brand-slate">Proyecto residencial</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Ventana</dt>
            <dd className="font-medium text-brand-slate">Corredera</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Medidas</dt>
            <dd className="font-mono text-brand-slate">1200 × 1500 mm</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Material</dt>
            <dd className="font-medium text-brand-slate">PVC</dd>
          </div>
        </dl>
        <div className="mt-3 rounded-lg border border-brand-primary/15 bg-brand-primary/5 p-2">
          <p className="text-[10px] text-muted-foreground">Resumen del proyecto</p>
          <div className="mt-1 h-1.5 w-full rounded-full bg-brand-slate/10" />
          <div className="mt-1 h-1.5 w-4/5 rounded-full bg-brand-slate/10" />
        </div>
        <button
          type="button"
          className="mt-3 w-full rounded-lg bg-brand-primary py-2 text-xs font-semibold text-white"
          tabIndex={-1}
          aria-hidden
        >
          Generar cotización
        </button>
      </div>
    );
  }

  if (variant === "mini") {
    return (
      <div
        className={cn(
          "rounded-lg border border-white/15 bg-brand-slate/80 p-2 shadow-card backdrop-blur-sm",
          className
        )}
        style={style}
      >
        <p className="text-[9px] font-semibold text-brand-accent">Cotización</p>
        <div className="mt-1 h-1 w-full rounded bg-white/15" />
        <div className="mt-0.5 h-1 w-3/4 rounded bg-white/10" />
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-2 gap-2", className)} style={style}>
      {panels.map((p) => {
        const Icon = p.icon;
        return (
          <div
            key={p.label}
            className="rounded-xl border border-white/12 bg-white/8 p-2.5 backdrop-blur-md"
          >
            <Icon className={cn("mb-1 size-3.5", p.color)} aria-hidden />
            <p className="text-[10px] font-semibold text-white/90">{p.label}</p>
          </div>
        );
      })}
    </div>
  );
}
