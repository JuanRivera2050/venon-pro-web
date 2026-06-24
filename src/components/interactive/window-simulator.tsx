"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";

const windowTypes = [
  { id: "corredera", label: "Corredera" },
  { id: "abatible", label: "Abatible" },
  { id: "fija", label: "Fija" },
] as const;

type Material = "pvc" | "aluminio";

export function WindowSimulator() {
  const reduceMotion = useReducedMotion();
  const [material, setMaterial] = useState<Material>("pvc");
  const [windowType, setWindowType] = useState<string>("corredera");
  const [width, setWidth] = useState("1200");
  const [height, setHeight] = useState("1500");
  const [generated, setGenerated] = useState(false);

  const w = Math.min(Math.max(Number(width) || 1200, 600), 3000);
  const h = Math.min(Math.max(Number(height) || 1500, 600), 3000);
  const aspectW = (w / Math.max(w, h)) * 100;

  return (
    <SectionWrapper id="simulacion" variant="muted">
      <SectionHeading
        id="simulacion-title"
        eyebrow="Experiencia interactiva"
        title="Visualiza el flujo de un proyecto"
        description="Explora una simulación simplificada del recorrido desde las medidas hasta los entregables del proyecto."
        align="center"
      />

      <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-2">
        <Card className="border-border/80 shadow-sm">
          <CardContent className="space-y-5 p-6">
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-brand-slate">
                Material
              </legend>
              <div className="flex gap-2">
                {(["pvc", "aluminio"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMaterial(m);
                      setGenerated(false);
                    }}
                    className={cn(
                      "flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                      material === m
                        ? "border-brand-primary bg-brand-primary text-white"
                        : "border-border bg-background hover:bg-muted"
                    )}
                  >
                    {m === "pvc" ? "PVC" : "Aluminio"}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-brand-slate">
                Tipo de ventana
              </legend>
              <div className="flex flex-wrap gap-2">
                {windowTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => {
                      setWindowType(type.id);
                      setGenerated(false);
                    }}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                      windowType === type.id
                        ? "border-brand-primary bg-brand-primary/10 text-brand-primary"
                        : "border-border hover:bg-muted"
                    )}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="sim-width">Ancho (mm)</Label>
                <Input
                  id="sim-width"
                  type="number"
                  min={600}
                  max={3000}
                  value={width}
                  onChange={(e) => {
                    setWidth(e.target.value);
                    setGenerated(false);
                  }}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="sim-height">Alto (mm)</Label>
                <Input
                  id="sim-height"
                  type="number"
                  min={600}
                  max={3000}
                  value={height}
                  onChange={(e) => {
                    setHeight(e.target.value);
                    setGenerated(false);
                  }}
                  className="mt-1.5"
                />
              </div>
            </div>

            <Button
              onClick={() => setGenerated(true)}
              className="w-full bg-brand-primary hover:bg-brand-primary/90"
            >
              Generar vista
            </Button>

            <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              Simulación visual de referencia. Los cálculos reales se realizan
              dentro de NuveraPRO.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-border/80 shadow-sm">
            <CardContent className="p-6">
              <p className="mb-4 text-sm font-semibold text-brand-slate">
                Representación gráfica
              </p>
              <m.div
                animate={
                  generated && !reduceMotion
                    ? { scale: [1, 1.02, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.5 }}
                className="mx-auto flex max-w-[220px] items-center justify-center"
              >
                <div
                  className={cn(
                    "relative rounded border-4 bg-sky-50/80",
                    material === "pvc"
                      ? "border-emerald-600/70"
                      : "border-slate-500/70"
                  )}
                  style={{
                    width: `${aspectW}%`,
                    aspectRatio: `${w}/${h}`,
                    minWidth: "120px",
                    maxWidth: "220px",
                  }}
                >
                  {windowType === "corredera" && (
                    <div className="absolute inset-y-3 left-1/2 w-0.5 -translate-x-1/2 bg-current opacity-30" />
                  )}
                  {windowType === "abatible" && (
                    <div className="absolute inset-3 border border-dashed border-current opacity-30" />
                  )}
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-mono text-muted-foreground">
                    {w} mm
                  </span>
                  <span className="absolute top-1/2 -left-8 -translate-y-1/2 -rotate-90 text-xs font-mono text-muted-foreground">
                    {h} mm
                  </span>
                </div>
              </m.div>
              {!generated && (
                <p className="mt-4 text-center text-sm text-muted-foreground">
                  Configura el proyecto y presiona &quot;Generar vista&quot;
                </p>
              )}
            </CardContent>
          </Card>

          {generated && (
            <m.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-brand-accent/30 bg-brand-accent/5 shadow-sm">
                <CardContent className="p-6">
                  <p className="mb-3 text-sm font-semibold text-brand-slate">
                    Resultados ilustrativos
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-brand-primary" />
                      Cotización — Propuesta comercial de referencia
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-brand-accent" />
                      Materiales — Listado ilustrativo de perfiles y herrajes
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-brand-primary" />
                      Vidrios — Resumen de medidas y cantidades
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-brand-accent" />
                      Pauta de corte — Orientación para fabricación
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </m.div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
