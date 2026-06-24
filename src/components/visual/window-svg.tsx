"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

export type WindowType = "corredera" | "abatible" | "fija";
export type WindowMaterial = "pvc" | "aluminio";

type WindowSvgProps = {
  material?: WindowMaterial;
  windowType?: WindowType;
  width?: number;
  height?: number;
  animate?: boolean;
  className?: string;
  showDimensions?: boolean;
};

const frameColors = {
  pvc: { stroke: "#059669", fill: "rgba(16, 185, 129, 0.08)", glass: "rgba(186, 230, 253, 0.5)" },
  aluminio: { stroke: "#64748b", fill: "rgba(100, 116, 139, 0.08)", glass: "rgba(226, 232, 240, 0.6)" },
};

export function WindowSvg({
  material = "pvc",
  windowType = "corredera",
  width = 1200,
  height = 1500,
  animate = false,
  className,
  showDimensions = true,
}: WindowSvgProps) {
  const reduceMotion = useReducedMotion();
  const colors = frameColors[material];
  const shouldAnimate = animate && !reduceMotion;

  return (
    <svg
      viewBox="0 0 200 240"
      className={cn("w-full max-w-[220px]", className)}
      role="img"
      aria-label={`Ventana ${windowType} de ${material === "pvc" ? "PVC" : "aluminio"}, ${width} por ${height} milímetros`}
    >
      <defs>
        <pattern id="glass-pattern" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 8 L8 0" stroke="rgba(30,58,95,0.06)" strokeWidth="0.5" />
        </pattern>
      </defs>

      {/* Dimension lines */}
      {showDimensions && (
        <g className="text-brand-primary/60" fill="currentColor" fontSize="8" fontFamily="var(--font-geist-mono)">
          <m.line
            x1="30" y1="12" x2="170" y2="12"
            stroke="currentColor"
            strokeWidth="0.5"
            initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          />
          <text x="100" y="10" textAnchor="middle">{width}</text>
          <m.line
            x1="12" y1="30" x2="12" y2="210"
            stroke="currentColor"
            strokeWidth="0.5"
            initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <text x="8" y="120" textAnchor="middle" transform="rotate(-90 8 120)">{height}</text>
        </g>
      )}

      {/* Outer frame */}
      <m.rect
        x="30" y="30" width="140" height="180" rx="2"
        fill={colors.fill}
        stroke={colors.stroke}
        strokeWidth="3"
        initial={shouldAnimate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      />

      {/* Glass panels */}
      {windowType === "corredera" && (
        <>
          <rect x="36" y="36" width="64" height="168" fill={colors.glass} stroke={colors.stroke} strokeWidth="1.5" />
          <rect x="100" y="36" width="64" height="168" fill={colors.glass} stroke={colors.stroke} strokeWidth="1.5" />
          <line x1="100" y1="36" x2="100" y2="204" stroke={colors.stroke} strokeWidth="2" />
          <line x1="68" y1="120" x2="72" y2="120" stroke={colors.stroke} strokeWidth="1.5" />
          <line x1="132" y1="120" x2="136" y2="120" stroke={colors.stroke} strokeWidth="1.5" />
        </>
      )}

      {windowType === "abatible" && (
        <>
          <rect x="36" y="36" width="128" height="168" fill={colors.glass} stroke={colors.stroke} strokeWidth="1.5" />
          <m.path
            d="M 36 36 L 164 120 L 36 204 Z"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="1"
            strokeDasharray="4 3"
            opacity="0.4"
            initial={shouldAnimate ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          />
          <circle cx="158" cy="120" r="3" fill={colors.stroke} />
        </>
      )}

      {windowType === "fija" && (
        <rect x="36" y="36" width="128" height="168" fill={colors.glass} stroke={colors.stroke} strokeWidth="1.5" />
      )}

      {/* Corner marks (blueprint style) */}
      <g stroke={colors.stroke} strokeWidth="0.75" opacity="0.5">
        <path d="M 26 30 L 30 30 L 30 26" fill="none" />
        <path d="M 174 30 L 170 30 L 170 26" fill="none" />
        <path d="M 26 210 L 30 210 L 30 214" fill="none" />
        <path d="M 174 210 L 170 210 L 170 214" fill="none" />
      </g>
    </svg>
  );
}
