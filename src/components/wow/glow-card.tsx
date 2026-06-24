"use client";

import { useRef, useState } from "react";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/use-media";
import { cn } from "@/lib/utils";

type GlowCardProps = {
  children: React.ReactNode;
  className?: string;
  horizontal?: boolean;
};

export function GlowCard({ children, className, horizontal }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useIsFinePointer();
  const reduceMotion = usePrefersReducedMotion();
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const onMove = (e: React.MouseEvent) => {
    if (!finePointer || reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      opacity: 1,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setGlow((g) => ({ ...g, opacity: 0 }))}
      className={cn(
        "card-depth relative overflow-hidden",
        horizontal && "flex flex-col sm:flex-row sm:items-center sm:gap-6",
        className
      )}
      style={
        finePointer && !reduceMotion
          ? {
              background: `radial-gradient(280px circle at ${glow.x}% ${glow.y}%, oklch(0.78 0.16 185 / ${glow.opacity * 0.08}) 0%, transparent 70%)`,
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}
