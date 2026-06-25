"use client";

import { useId } from "react";
import { useReducedMotion, motion, type MotionValue, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export type TendrilLayer = "back" | "mid" | "front";
export type TendrilVariant = "dark" | "light";

type SymbioteTendrilsProps = {
  layer: TendrilLayer;
  className?: string;
  variant?: TendrilVariant;
  /** Desactiva respiración y simplifica entrada */
  simplified?: boolean;
};

type TendrilDef = {
  id: string;
  d: string;
  fill: string;
  opacity: number;
  highlight?: string;
  delay: number;
  breatheDuration: number;
  breatheRotate: number;
  origin: string;
};

const backTendrils: TendrilDef[] = [
  {
    id: "back-nw",
    d: "M-30 40 C 80 20, 160 90, 210 170 C 260 250, 230 340, 280 420 C 310 470, 350 490, 380 530 L 350 540 C 310 490, 270 480, 240 410 C 210 340, 240 260, 190 190 C 140 120, 60 70, -30 40 Z",
    fill: "#030303",
    opacity: 0.92,
    delay: 0,
    breatheDuration: 9,
    breatheRotate: 0.35,
    origin: "20% 15%",
  },
  {
    id: "back-se",
    d: "M670 680 C 580 660, 500 600, 460 520 C 420 440, 450 360, 400 290 C 370 240, 320 220, 290 180 L 310 175 C 350 220, 400 240, 430 300 C 460 360, 430 450, 480 530 C 530 610, 600 650, 670 680 Z",
    fill: "#050505",
    opacity: 0.88,
    delay: 0.08,
    breatheDuration: 10,
    breatheRotate: -0.3,
    origin: "85% 90%",
  },
  {
    id: "back-left",
    d: "M-20 280 C 50 260, 110 300, 140 360 C 170 420, 130 490, 160 560 C 185 615, 230 640, 270 680 L 250 688 C 200 640, 170 600, 145 540 C 120 480, 155 410, 125 350 C 95 290, 40 270, -20 280 Z",
    fill: "#080808",
    opacity: 0.75,
    delay: 0.12,
    breatheDuration: 11,
    breatheRotate: 0.25,
    origin: "0% 50%",
  },
];

const midTendrils: TendrilDef[] = [
  {
    id: "mid-left",
    d: "M0 200 C 70 210, 130 260, 165 320 C 200 380, 175 440, 210 490 C 240 530, 290 520, 330 480 C 360 450, 355 410, 380 370 L 360 365 C 340 400, 345 435, 310 465 C 270 500, 220 495, 185 450 C 150 405, 170 350, 140 300 C 110 250, 50 215, 0 200 Z",
    fill: "#060606",
    opacity: 0.95,
    highlight: "M0 200 C 70 210, 130 260, 165 320",
    delay: 0.15,
    breatheDuration: 7.5,
    breatheRotate: 0.5,
    origin: "15% 35%",
  },
  {
    id: "mid-right",
    d: "M640 240 C 570 250, 510 300, 475 360 C 440 420, 465 480, 430 530 C 400 575, 350 570, 310 530 C 280 500, 285 460, 260 420 L 280 415 C 300 450, 295 485, 330 515 C 370 550, 420 545, 455 500 C 490 455, 470 400, 500 350 C 530 300, 590 265, 640 240 Z",
    fill: "#040404",
    opacity: 0.94,
    highlight: "M640 240 C 570 250, 510 300, 475 360",
    delay: 0.22,
    breatheDuration: 8,
    breatheRotate: -0.45,
    origin: "88% 40%",
  },
  {
    id: "mid-bottom",
    d: "M180 700 C 240 640, 320 620, 400 635 C 480 650, 540 690, 600 710 L 590 720 C 530 695, 470 665, 400 655 C 330 645, 260 660, 200 710 C 190 718, 185 710, 180 700 Z",
    fill: "#070707",
    opacity: 0.9,
    delay: 0.28,
    breatheDuration: 8.5,
    breatheRotate: 0.2,
    origin: "50% 100%",
  },
  {
    id: "mid-top",
    d: "M260 30 C 310 50, 360 45, 410 65 C 460 85, 490 120, 520 160 L 505 168 C 478 130, 450 100, 405 82 C 360 64, 315 68, 270 48 C 265 45, 262 38, 260 30 Z",
    fill: "#090909",
    opacity: 0.85,
    highlight: "M260 30 C 310 50, 360 45, 410 65",
    delay: 0.18,
    breatheDuration: 7,
    breatheRotate: -0.2,
    origin: "50% 0%",
  },
];

const frontTendrils: TendrilDef[] = [
  {
    id: "front-tr",
    d: "M520 90 C 545 110, 560 140, 575 175 C 590 210, 605 230, 630 250 L 618 258 C 598 235, 582 210, 568 178 C 554 146, 540 118, 515 100 C 510 96, 515 92, 520 90 Z",
    fill: "#0a0a0a",
    opacity: 0.97,
    highlight: "M520 90 C 545 110, 560 140, 575 175",
    delay: 0.35,
    breatheDuration: 6,
    breatheRotate: 0.6,
    origin: "82% 12%",
  },
  {
    id: "front-bl",
    d: "M110 580 C 95 610, 105 645, 130 670 C 155 695, 190 700, 220 685 L 215 675 C 192 685, 165 680, 145 660 C 125 640, 118 615, 128 590 C 130 585, 115 578, 110 580 Z",
    fill: "#0c0c0c",
    opacity: 0.96,
    delay: 0.4,
    breatheDuration: 6.5,
    breatheRotate: -0.55,
    origin: "18% 88%",
  },
  {
    id: "front-left-tip",
    d: "M155 380 C 175 395, 185 420, 195 445 C 205 470, 198 495, 210 515 L 200 518 C 188 495, 195 468, 185 445 C 175 422, 168 400, 150 388 C 148 386, 153 382, 155 380 Z",
    fill: "#050505",
    opacity: 0.98,
    highlight: "M155 380 C 175 395, 185 420, 195 445",
    delay: 0.45,
    breatheDuration: 5.5,
    breatheRotate: 0.4,
    origin: "24% 55%",
  },
];

const layerMap: Record<TendrilLayer, TendrilDef[]> = {
  back: backTendrils,
  mid: midTendrils,
  front: frontTendrils,
};

function TendrilShape({
  tendril,
  uid,
  reduceMotion,
  simplified,
  variant,
}: {
  tendril: TendrilDef;
  uid: string;
  reduceMotion: boolean | null;
  simplified?: boolean;
  variant: TendrilVariant;
}) {
  const fillId = `${uid}-${tendril.id}-fill`;
  const glowId = `${uid}-${tendril.id}-glow`;
  const baseFill = variant === "light" ? "#1a1a1a" : tendril.fill;
  const highlightStroke = variant === "light" ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.07)";
  const breathe = !reduceMotion && !simplified;

  return (
    <motion.g
      initial={reduceMotion ? false : { opacity: 0, scale: 0.86 }}
      animate={{ opacity: tendril.opacity, scale: 1 }}
      transition={{
        duration: simplified ? 0.6 : 1.1,
        delay: simplified ? tendril.delay * 0.4 : tendril.delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformOrigin: tendril.origin, transformBox: "fill-box" }}
    >
      <motion.g
        animate={
          breathe
            ? {
                rotate: [0, tendril.breatheRotate, 0, -tendril.breatheRotate * 0.6, 0],
                scale: [1, 1.012, 1, 1.008, 1],
              }
            : undefined
        }
        transition={
          breathe
            ? { duration: tendril.breatheDuration, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        style={{ transformOrigin: tendril.origin, transformBox: "fill-box" }}
      >
        <defs>
          <linearGradient id={fillId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={baseFill} />
            <stop offset="55%" stopColor={variant === "light" ? "#2a2a2a" : "#0e0e0e"} />
            <stop offset="100%" stopColor={variant === "light" ? "#111" : "#020202"} />
          </linearGradient>
          <linearGradient id={glowId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="45%" stopColor="white" stopOpacity={variant === "light" ? 0.04 : 0.09} />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={tendril.d} fill={`url(#${fillId})`} />
        {tendril.highlight && (
          <path
            d={tendril.highlight}
            fill="none"
            stroke={highlightStroke}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
        )}
        <path
          d={tendril.d}
          fill="none"
          stroke={`url(#${glowId})`}
          strokeWidth={0.6}
          strokeOpacity={0.35}
        />
      </motion.g>
    </motion.g>
  );
}

export function SymbioteTendrils({
  layer,
  className,
  variant = "dark",
  simplified,
}: SymbioteTendrilsProps) {
  const uid = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();
  const tendrils = layerMap[layer];

  return (
    <svg
      className={cn("pointer-events-none h-full w-full overflow-visible", className)}
      viewBox="0 0 640 720"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        <filter id={`${uid}-depth`} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="6" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>
      <g filter={layer === "front" ? `url(#${uid}-depth)` : undefined}>
        {tendrils.map((tendril) => (
          <TendrilShape
            key={tendril.id}
            tendril={tendril}
            uid={uid}
            reduceMotion={reduceMotion}
            simplified={simplified}
            variant={variant}
          />
        ))}
      </g>
    </svg>
  );
}

const LAYER_PARALLAX: Record<TendrilLayer, number> = {
  back: 0.25,
  mid: 0.55,
  front: 1,
};

type SymbioteTendrilLayerProps = SymbioteTendrilsProps & {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  enableParallax?: boolean;
};

export function SymbioteTendrilLayer({
  layer,
  className,
  variant,
  simplified,
  mouseX,
  mouseY,
  enableParallax,
}: SymbioteTendrilLayerProps) {
  const factor = LAYER_PARALLAX[layer];
  const x = useTransform(mouseX, (v) => v * factor * 14);
  const y = useTransform(mouseY, (v) => v * factor * 10);

  return (
    <motion.div
      className={cn("absolute inset-0", className)}
      style={enableParallax ? { x, y } : undefined}
    >
      <SymbioteTendrils layer={layer} variant={variant} simplified={simplified} />
    </motion.div>
  );
}
