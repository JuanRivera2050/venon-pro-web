"use client";

import { useEffect, useRef } from "react";
import { useIsFinePointer } from "@/hooks/use-media";
import { usePrefersReducedMotion } from "@/hooks/use-media";

type CursorGlowProps = {
  containerRef: React.RefObject<HTMLElement | null>;
  className?: string;
};

export function CursorGlow({ containerRef, className }: CursorGlowProps) {
  const glowRef = useRef<HTMLDivElement>(null);
  const finePointer = useIsFinePointer();
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!finePointer || reduceMotion) return;

    const container = containerRef.current;
    const glow = glowRef.current;
    if (!container || !glow) return;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    };

    const tick = () => {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      glow.style.transform = `translate(${x - 160}px, ${y - 160}px)`;
      raf = requestAnimationFrame(tick);
    };

    container.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      container.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [containerRef, finePointer, reduceMotion]);

  if (!finePointer || reduceMotion) return null;

  return (
    <div
      ref={glowRef}
      className={className}
      aria-hidden
      style={{
        position: "absolute",
        width: 320,
        height: 320,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, oklch(0.78 0.16 185 / 0.18) 0%, transparent 70%)",
        pointerEvents: "none",
        willChange: "transform",
      }}
    />
  );
}
