"use client";

import { useCallback, useEffect, useState } from "react";
import {
  useReducedMotion,
  useMotionValue,
  useSpring,
  motion,
} from "motion/react";
import { cn } from "@/lib/utils";
import { SymbioteTendrilLayer } from "./SymbioteTendrils";
import { HeroWindowMockup } from "./HeroWindowMockup";

type HeroSceneProps = {
  className?: string;
};

export function HeroScene({ className }: HeroSceneProps) {
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 60, damping: 20 });
  const mouseY = useSpring(rawMouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduceMotion || isMobile) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rawMouseX.set(nx);
      rawMouseY.set(ny);
    },
    [reduceMotion, isMobile, rawMouseX, rawMouseY]
  );

  const handleMouseLeave = useCallback(() => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  }, [rawMouseX, rawMouseY]);

  const simplified = Boolean(reduceMotion || isMobile);
  const enableParallax = !reduceMotion && !isMobile;

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[520px] lg:max-w-none",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Escena con aspect ratio fijo para alinear tentáculos */}
      <div className="relative aspect-[640/720] w-full sm:aspect-[640/680] lg:min-h-[480px] lg:aspect-auto lg:h-[520px] xl:h-[560px]">
        {/* Capa trasera */}
        <SymbioteTendrilLayer
          layer="back"
          className="-inset-[8%] z-0 scale-105"
          simplified={simplified}
          mouseX={mouseX}
          mouseY={mouseY}
          enableParallax={enableParallax}
        />

        {/* Halo de profundidad detrás del mockup */}
        <div
          className="pointer-events-none absolute inset-[12%] z-[5] rounded-[30%] bg-black/50 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-[5] h-[55%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-2xl"
          aria-hidden
        />

        {/* Mockup protagonista */}
        <div className="absolute inset-[10%] z-20 flex items-center justify-center sm:inset-[8%]">
          <HeroWindowMockup className="w-full max-w-[420px]" />
        </div>

        {/* Capa media — rodea la ventana */}
        <SymbioteTendrilLayer
          layer="mid"
          className="inset-0 z-[15]"
          simplified={simplified}
          mouseX={mouseX}
          mouseY={mouseY}
          enableParallax={enableParallax}
        />

        {/* Capa frontal — profundidad parcial */}
        <SymbioteTendrilLayer
          layer="front"
          className="inset-0 z-[25] pointer-events-none"
          simplified={simplified}
          mouseX={mouseX}
          mouseY={mouseY}
          enableParallax={enableParallax}
        />
      </div>

      {/* Entrada global suave de la escena */}
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        aria-hidden
      />
    </div>
  );
}
