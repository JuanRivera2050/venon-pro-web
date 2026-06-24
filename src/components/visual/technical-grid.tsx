import { cn } from "@/lib/utils";

type TechnicalGridProps = {
  className?: string;
  variant?: "light" | "dark" | "accent";
  density?: "fine" | "coarse";
};

const variantClasses = {
  light:
    "bg-[linear-gradient(to_right,oklch(0.45_0.12_250/0.06)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.45_0.12_250/0.06)_1px,transparent_1px)]",
  dark: "bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]",
  accent:
    "bg-[linear-gradient(to_right,oklch(0.78_0.14_180/0.08)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.78_0.14_180/0.08)_1px,transparent_1px)]",
};

const densityClasses = {
  fine: "bg-size-[32px_32px]",
  coarse: "bg-size-[48px_48px]",
};

export function TechnicalGrid({
  className,
  variant = "dark",
  density = "coarse",
}: TechnicalGridProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0",
        variantClasses[variant],
        densityClasses[density],
        className
      )}
      aria-hidden
    />
  );
}
