"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { StoryCommercialEnd } from "./story-commercial-end";
import { useIsMobileStory, usePrefersReducedMotion } from "@/hooks/use-media";
import { TechnicalWindowSvg, type TechnicalWindowHandle } from "./technical-window-svg";
import { FloatingQuotePanel } from "./floating-quote-panel";
import { CuttingPattern, type CuttingPatternHandle } from "./cutting-pattern";
import { StoryScene } from "./story-scene";
import { cn } from "@/lib/utils";
import { Layers, Package, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  {
    step: 1,
    title: "Todo comienza con una medida.",
    subtitle: "Ingresa las dimensiones y configura el diseño que necesita tu cliente.",
  },
  {
    step: 2,
    title: "Configura el diseño sin perderte entre planillas.",
    subtitle: "Define apertura, divisiones y material con claridad técnica.",
  },
  {
    step: 3,
    title: "Convierte el diseño en una cotización profesional.",
    subtitle: "Una propuesta clara con los datos del proyecto, sin cifras inventadas.",
  },
  {
    step: 4,
    title: "Obtén la información que ventas y fabricación necesitan.",
    subtitle: "Perfiles, vidrios y accesorios organizados para el siguiente paso.",
  },
  {
    step: 5,
    title: "Pasa de la cotización a la preparación del trabajo.",
    subtitle: "Visualiza cómo los perfiles se orientan hacia la fabricación.",
  },
  {
    step: 6,
    title: "De una medida a una fabricación mejor organizada.",
    subtitle: "Un flujo coherente desde la medida hasta los entregables del taller.",
  },
];

function MobileStory() {
  return (
    <section
      id="flujo-fabricacion"
      className="relative bg-brand-deep text-white"
      aria-label="De la medida a la fabricación"
    >
      <div className="border-b border-white/10 bg-brand-slate px-4 py-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-accent">
          Experiencia
        </p>
        <h2 className="mt-2 text-3xl font-bold">De la medida a la fabricación</h2>
      </div>

      {scenes.map((scene, i) => (
        <article
          key={scene.step}
          className={cn(
            "border-b border-white/8 px-4 py-14",
            i % 2 === 0 ? "bg-brand-deep" : "bg-brand-slate"
          )}
        >
          <div className="mx-auto max-w-lg">
            <StoryScene {...scene} />
            <div className="mt-8 flex justify-center">
              {i === 0 && <TechnicalWindowSvg idPrefix={`m${i}`} />}
              {i === 1 && <TechnicalWindowSvg idPrefix={`m${i}`} className="opacity-90" />}
              {i === 2 && <FloatingQuotePanel variant="story" className="w-full max-w-sm" />}
              {i === 3 && (
                <div className="grid w-full max-w-sm gap-2">
                  {["Perfiles", "Vidrios", "Accesorios"].map((label) => (
                    <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm">
                      {label}
                    </div>
                  ))}
                </div>
              )}
              {i === 4 && (
                <div className="w-full max-w-sm">
                  <CuttingPattern />
                  <p className="mt-4 text-center text-xs text-white/50">
                    Representación visual. Los cálculos reales se realizan dentro de NuveraPRO.
                  </p>
                </div>
              )}
              {i === 5 && <StoryCommercialEnd className="w-full max-w-sm" />}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function ScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<TechnicalWindowHandle>(null);
  const cutRef = useRef<CuttingPatternHandle>(null);

  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const quoteRef = useRef<HTMLDivElement>(null);
  const materialsRef = useRef<HTMLDivElement>(null);
  const matCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const finalRef = useRef<HTMLDivElement>(null);
  const windowWrapRef = useRef<HTMLDivElement>(null);
  const disclaimerRef = useRef<HTMLParagraphElement>(null);
  const cutWrapRef = useRef<HTMLDivElement>(null);

  const isMobile = useIsMobileStory();
  const reduceMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (isMobile || reduceMotion || !containerRef.current || !pinRef.current) return;

      const els = windowRef.current?.getElements();
      if (!els?.frame) return;

      const frameLen = 1040;
      gsap.set(els.frame, { strokeDashoffset: frameLen });
      gsap.set([els.dimH, els.dimV, els.dimLabelW, els.dimLabelH], { opacity: 0 });
      gsap.set([els.dimH, els.dimV], { strokeDashoffset: 280 });
      gsap.set([els.leftSash, els.rightSash, els.innerSplit, els.pvcBadge, els.tagA, els.tagB], { opacity: 0 });
      gsap.set([els.leftSash, els.rightSash], { x: 0 });
      gsap.set(quoteRef.current, { x: 120, opacity: 0 });
      gsap.set(materialsRef.current, { opacity: 0 });
      gsap.set(matCardsRef.current, { y: 24, opacity: 0 });
      gsap.set(finalRef.current, { opacity: 0, scale: 0.96 });
      gsap.set(windowWrapRef.current, { scale: 1, x: 0 });
      gsap.set(textRefs.current, { opacity: 0, y: 16 });
      gsap.set(textRefs.current[0], { opacity: 1, y: 0 });

      const cutBars = cutRef.current?.getBars() ?? [];
      const cutLabels = cutRef.current?.getLabels() ?? [];
      const cutMarks = cutRef.current?.getCuts() ?? [];
      gsap.set(cutBars, { scaleX: 0 });
      gsap.set(cutLabels, { opacity: 0 });
      gsap.set(cutMarks, { opacity: 0 });
      gsap.set(disclaimerRef.current, { opacity: 0 });
      gsap.set(cutWrapRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%",
          pin: pinRef.current,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Scene 1 — Medidas
      tl.to(els.frame, { strokeDashoffset: 0, duration: 1, ease: "none" }, 0)
        .to(els.dimH, { strokeDashoffset: 0, opacity: 1, duration: 0.4, ease: "none" }, 0.3)
        .to(els.dimV, { strokeDashoffset: 0, opacity: 1, duration: 0.4, ease: "none" }, 0.45)
        .to([els.dimLabelW, els.dimLabelH], { opacity: 1, duration: 0.3, ease: "none" }, 0.55)
        .to(els.tagA, { opacity: 1, duration: 0.2, ease: "none" }, 0.65)
        .to(els.tagB, { opacity: 1, duration: 0.2, ease: "none" }, 0.72);

      // Scene 2 — Diseño
      tl.to(textRefs.current[0], { opacity: 0, y: -12, duration: 0.3, ease: "none" }, 1)
        .to(textRefs.current[1], { opacity: 1, y: 0, duration: 0.3, ease: "none" }, 1)
        .to([els.leftSash, els.rightSash], { opacity: 1, duration: 0.35, ease: "none" }, 1.05)
        .to(els.innerSplit, { opacity: 1, duration: 0.25, ease: "none" }, 1.2)
        .to(els.leftSash, { x: -6, duration: 0.35, ease: "none" }, 1.35)
        .to(els.rightSash, { x: 6, duration: 0.35, ease: "none" }, 1.35)
        .to(els.pvcBadge, { opacity: 1, duration: 0.25, ease: "none" }, 1.55);

      // Scene 3 — Cotización
      tl.to(textRefs.current[1], { opacity: 0, y: -12, duration: 0.3, ease: "none" }, 2)
        .to(textRefs.current[2], { opacity: 1, y: 0, duration: 0.3, ease: "none" }, 2)
        .to(windowWrapRef.current, { scale: 0.55, x: -80, duration: 0.6, ease: "none" }, 2.05)
        .to(quoteRef.current, { x: 0, opacity: 1, duration: 0.55, ease: "none" }, 2.1);

      // Scene 4 — Materiales
      tl.to(textRefs.current[2], { opacity: 0, y: -12, duration: 0.3, ease: "none" }, 3)
        .to(textRefs.current[3], { opacity: 1, y: 0, duration: 0.3, ease: "none" }, 3)
        .to(quoteRef.current, { opacity: 0, x: 40, duration: 0.35, ease: "none" }, 3)
        .to(windowWrapRef.current, { opacity: 0.3, duration: 0.3, ease: "none" }, 3)
        .to(materialsRef.current, { opacity: 1, duration: 0.3, ease: "none" }, 3.1)
        .to(matCardsRef.current, { y: 0, opacity: 1, duration: 0.25, stagger: 0.12, ease: "none" }, 3.2);

      // Scene 5 — Pauta de corte
      tl.to(textRefs.current[3], { opacity: 0, y: -12, duration: 0.3, ease: "none" }, 4)
        .to(textRefs.current[4], { opacity: 1, y: 0, duration: 0.3, ease: "none" }, 4)
        .to(materialsRef.current, { opacity: 0, duration: 0.3, ease: "none" }, 4)
        .to(windowWrapRef.current, { opacity: 0, duration: 0.25, ease: "none" }, 4)
        .to(cutWrapRef.current, { opacity: 1, duration: 0.3, ease: "none" }, 4.05)
        .to(cutBars, { scaleX: 1, duration: 0.35, stagger: 0.1, ease: "none" }, 4.15)
        .to(cutLabels, { opacity: 1, duration: 0.2, stagger: 0.08, ease: "none" }, 4.35)
        .to(cutMarks, { opacity: 1, duration: 0.2, stagger: 0.08, ease: "none" }, 4.45)
        .to(disclaimerRef.current, { opacity: 1, duration: 0.25, ease: "none" }, 4.65);

      // Scene 6 — Resultado
      tl.to(textRefs.current[4], { opacity: 0, y: -12, duration: 0.3, ease: "none" }, 5)
        .to(textRefs.current[5], { opacity: 1, y: 0, duration: 0.3, ease: "none" }, 5)
        .to(cutBars, { opacity: 0.4, duration: 0.3, ease: "none" }, 5)
        .to(finalRef.current, { opacity: 1, scale: 1, duration: 0.45, ease: "none" }, 5.15);
    },
    { scope: containerRef, dependencies: [isMobile, reduceMotion] }
  );

  if (isMobile || reduceMotion) {
    return <MobileStory />;
  }

  return (
    <section
      id="flujo-fabricacion"
      ref={containerRef}
      className="relative bg-brand-deep"
      aria-label="De la medida a la fabricación"
    >
      <div ref={pinRef} className="relative flex h-svh items-center overflow-hidden">
        <div className="absolute inset-0 blueprint-lines opacity-15" aria-hidden />
        <div className="absolute inset-0 bg-linear-to-br from-brand-primary/10 via-transparent to-brand-accent/8" aria-hidden />

        <div className="relative mx-auto grid h-full w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 py-20 lg:grid-cols-2 lg:px-8">
          {/* Text scenes */}
          <div className="relative z-10 min-h-[200px]">
            {scenes.map((scene, i) => (
              <div
                key={scene.step}
                ref={(el) => { textRefs.current[i] = el; }}
                className="absolute inset-0 flex flex-col justify-center"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <StoryScene {...scene} />
                {i === 5 && (
                  <div ref={finalRef} className="mt-8 opacity-0">
                    <StoryCommercialEnd />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Visual stage */}
          <div className="relative flex h-[min(420px,50vh)] items-center justify-center lg:h-[min(480px,70vh)]">
            <div ref={windowWrapRef} className="absolute z-10">
              <TechnicalWindowSvg ref={windowRef} idPrefix="story" />
            </div>

            <div
              ref={quoteRef}
              className="absolute right-0 z-20 w-[min(100%,280px)] lg:right-4"
              style={{ opacity: 0, transform: "translateX(120px)" }}
            >
              <FloatingQuotePanel variant="story" />
            </div>

            <div
              ref={materialsRef}
              className="absolute inset-0 z-20 flex items-center justify-center"
              style={{ opacity: 0 }}
            >
              <div className="grid w-full max-w-sm gap-3">
                {[
                  { label: "Perfiles y materiales", icon: Package },
                  { label: "Resumen de vidrios", icon: Layers },
                  { label: "Accesorios", icon: Sparkles },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      ref={(el) => { matCardsRef.current[i] = el; }}
                      className="flex items-center gap-3 rounded-xl border border-white/12 bg-white/8 p-4 backdrop-blur-sm"
                      style={{ opacity: 0, transform: "translateY(24px)" }}
                    >
                      <Icon className="size-5 text-brand-accent" aria-hidden />
                      <span className="text-sm font-medium text-white/90">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              ref={cutWrapRef}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center"
              style={{ opacity: 0 }}
            >
              <CuttingPattern ref={cutRef} />
              <p
                ref={disclaimerRef}
                className="mt-4 max-w-xs text-center text-xs text-white/50"
                style={{ opacity: 0 }}
              >
                Representación visual. Los cálculos reales se realizan dentro de NuveraPRO.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
