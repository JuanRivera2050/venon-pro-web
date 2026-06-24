"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { WindowSvg, type WindowMaterial, type WindowType } from "@/components/visual/window-svg";
import { StaggerContainer, StaggerItem } from "@/components/ui/animate-in-view";
import { cn } from "@/lib/utils";
import { FileText, Info, Layers, Ruler, Scissors } from "lucide-react";

const windowTypes: { id: WindowType; label: string }[] = [
  { id: "corredera", label: "Corredera" },
  { id: "abatible", label: "Abatible" },
  { id: "fija", label: "Fija" },
];

const resultPanels = [
  { id: "quote", label: "Cotización", icon: FileText, desc: "Propuesta comercial de referencia" },
  { id: "materials", label: "Materiales", icon: Layers, desc: "Listado ilustrativo de perfiles y herrajes" },
  { id: "glass", label: "Vidrios", icon: Ruler, desc: "Resumen de medidas y cantidades" },
  { id: "cut", label: "Pauta de corte", icon: Scissors, desc: "Orientación para fabricación" },
];

export function WindowSimulator() {
  const reduceMotion = useReducedMotion();
  const [material, setMaterial] = useState<WindowMaterial>("pvc");
  const [windowType, setWindowType] = useState<WindowType>("corredera");
  const [width, setWidth] = useState("1200");
  const [height, setHeight] = useState("1500");
  const [generated, setGenerated] = useState(false);

  const w = Math.min(Math.max(Number(width) || 1200, 600), 3000);
  const h = Math.min(Math.max(Number(height) || 1500, 600), 3000);

  return (
    <SectionWrapper id="simulacion" variant="muted" pattern="blueprint">
      <SectionHeading
        id="simulacion-title"
        eyebrow="Experiencia interactiva"
        title="Visualiza el flujo de un proyecto"
        description="Configura material, modelo y medidas. Observa cómo se representa la ventana y los entregables ilustrativos del proceso."
        align="center"
      />

      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Card className="card-depth border-brand-primary/10">
          <CardContent className="space-y-5 p-6 md:p-7">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-brand-slate">
                Material
              </legend>
              <div className="flex gap-2">
                {(["pvc", "aluminio"] as const).map((mat) => (
                  <m.button
                    key={mat}
                    type="button"
                    onClick={() => {
                      setMaterial(mat);
                      setGenerated(false);
                    }}
                    whileHover={reduceMotion ? undefined : { scale: 1.02 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                    className={cn(
                      "relative flex-1 overflow-hidden rounded-xl border px-4 py-3 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                      material === mat
                        ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                        : "border-border bg-background hover:bg-muted"
                    )}
                  >
                    {mat === "pvc" ? "PVC" : "Aluminio"}
                    {material === mat && (
                      <m.div
                        layoutId="material-indicator"
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-accent"
                        transition={{ duration: 0.35 }}
                      />
                    )}
                  </m.button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-brand-slate">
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
                      "rounded-xl border px-4 py-2.5 text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                      windowType === type.id
                        ? "border-brand-primary bg-brand-primary/10 text-brand-primary shadow-sm"
                        : "border-border hover:bg-muted hover:shadow-sm"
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
                  className="mt-1.5 font-mono"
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
                  className="mt-1.5 font-mono"
                />
              </div>
            </div>

            <Button
              onClick={() => setGenerated(true)}
              className="h-11 w-full bg-brand-primary text-base hover:bg-brand-primary/90"
            >
              Generar vista
            </Button>

            <p className="flex items-start gap-2 rounded-lg border border-brand-accent/20 bg-brand-accent/5 p-3 text-xs leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 size-3.5 shrink-0 text-brand-accent" aria-hidden />
              Simulación visual de referencia. Los cálculos reales se realizan
              dentro de NuveraPRO.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="card-depth overflow-hidden">
            <CardContent className="p-6 md:p-7">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-brand-slate">
                  Representación gráfica
                </p>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase",
                    material === "pvc"
                      ? "bg-emerald-500/15 text-emerald-700"
                      : "bg-slate-500/15 text-slate-600"
                  )}
                >
                  {material === "pvc" ? "PVC" : "Aluminio"}
                </span>
              </div>

              <div className="relative flex min-h-[260px] items-center justify-center rounded-xl border border-dashed border-brand-primary/15 bg-linear-to-br from-white to-brand-muted/50 p-6">
                <AnimatePresence mode="wait">
                  <m.div
                    key={`${material}-${windowType}-${generated}`}
                    initial={reduceMotion || !generated ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.45 }}
                  >
                    <WindowSvg
                      material={material}
                      windowType={windowType}
                      width={w}
                      height={h}
                      animate={generated}
                      className="max-w-[200px]"
                    />
                  </m.div>
                </AnimatePresence>

                {!generated && (
                  <p className="absolute bottom-4 left-0 right-0 text-center text-sm text-muted-foreground">
                    Configura el proyecto y presiona &quot;Generar vista&quot;
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <AnimatePresence>
            {generated && (
              <m.div
                initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.45 }}
              >
                <Card className="border-brand-accent/25 bg-linear-to-br from-brand-accent/8 to-white shadow-card">
                  <CardContent className="p-6">
                    <p className="mb-4 text-sm font-semibold text-brand-slate">
                      Resultados ilustrativos
                    </p>
                    <StaggerContainer className="grid gap-3 sm:grid-cols-2">
                      {resultPanels.map((panel) => {
                        const Icon = panel.icon;
                        return (
                          <StaggerItem key={panel.id}>
                            <div className="flex gap-3 rounded-xl border border-border/60 bg-background/80 p-3 transition-shadow hover:shadow-sm">
                              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10">
                                <Icon className="size-4 text-brand-primary" aria-hidden />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-brand-slate">{panel.label}</p>
                                <p className="text-xs text-muted-foreground">{panel.desc}</p>
                              </div>
                            </div>
                          </StaggerItem>
                        );
                      })}
                    </StaggerContainer>
                  </CardContent>
                </Card>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
