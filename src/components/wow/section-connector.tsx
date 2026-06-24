import { cn } from "@/lib/utils";

type SectionConnectorProps = {
  variant?: "light-to-dark" | "dark-to-light" | "muted-to-light" | "muted-to-dark";
  className?: string;
};

export function SectionConnector({ variant = "light-to-dark", className }: SectionConnectorProps) {
  const fills = {
    "light-to-dark": { top: "var(--background)", bottom: "var(--brand-deep)" },
    "dark-to-light": { top: "var(--brand-deep)", bottom: "var(--background)" },
    "muted-to-light": { top: "var(--brand-muted)", bottom: "var(--background)" },
    "muted-to-dark": { top: "var(--brand-muted)", bottom: "var(--brand-deep)" },
  };

  const { top, bottom } = fills[variant];

  return (
    <div className={cn("relative -mt-px h-12 w-full overflow-hidden", className)} aria-hidden>
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path
          d="M0,0 L1440,0 L1440,48 Q720,8 0,48 Z"
          fill={bottom}
        />
        <path
          d="M0,0 L1440,0 L1440,24 Q720,40 0,16 Z"
          fill={top}
          opacity="0.5"
        />
        <line x1="0" y1="24" x2="1440" y2="24" stroke="oklch(0.78 0.16 185 / 0.15)" strokeWidth="0.5" strokeDasharray="8 6" />
      </svg>
    </div>
  );
}
