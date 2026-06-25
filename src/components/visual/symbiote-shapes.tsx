import { cn } from "@/lib/utils";

type SymbioteShapesProps = {
  className?: string;
  variant?: "hero" | "section" | "corner";
};

export function SymbioteShapes({ className, variant = "hero" }: SymbioteShapesProps) {
  return (
    <svg
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <radialGradient id="sym-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="white" stopOpacity="0.06" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <filter id="sym-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      {variant === "hero" && (
        <>
          <ellipse cx="900" cy="400" rx="380" ry="320" fill="url(#sym-glow)" />
          <path
            d="M-40 120 C 180 40, 320 200, 480 160 S 720 60, 900 140 S 1100 280, 1240 200 L 1240 820 L -40 820 Z"
            fill="#0a0a0a"
            opacity="0.95"
          />
          <path
            d="M1240 0 C 980 80, 860 40, 700 120 S 520 220, 340 180 S 120 100, -40 60 L -40 -40 L 1240 -40 Z"
            fill="#080808"
            opacity="0.9"
          />
          <path
            d="M200 600 C 340 520, 420 640, 560 580 S 760 480, 920 560 S 1080 680, 1240 620 L 1240 820 L 200 820 Z"
            fill="#111"
            opacity="0.85"
            filter="url(#sym-blur)"
          />
          <path
            d="M680 280 C 740 240, 800 300, 860 260 S 980 220, 1060 280 S 1120 360, 1180 320"
            fill="none"
            stroke="white"
            strokeOpacity="0.08"
            strokeWidth="2"
          />
          <path
            d="M120 400 C 200 360, 260 440, 340 400 S 460 340, 540 380"
            fill="none"
            stroke="white"
            strokeOpacity="0.06"
            strokeWidth="1.5"
          />
        </>
      )}

      {variant === "section" && (
        <>
          <path
            d="M0 400 C 200 300, 300 500, 500 420 S 800 280, 1200 380 L 1200 800 L 0 800 Z"
            fill="#0c0c0c"
            opacity="0.6"
          />
          <path
            d="M0 0 C 300 80, 400 0, 600 60 S 900 120, 1200 40 L 1200 0 L 0 0 Z"
            fill="#111"
            opacity="0.5"
          />
        </>
      )}

      {variant === "corner" && (
        <path
          d="M900 0 C 1000 120, 1100 80, 1200 200 L 1200 0 Z M0 700 C 100 620, 180 760, 300 700 L 0 800 Z"
          fill="#0e0e0e"
          opacity="0.8"
        />
      )}
    </svg>
  );
}
