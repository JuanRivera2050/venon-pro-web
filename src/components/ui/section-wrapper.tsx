import { cn } from "@/lib/utils";
import { TechnicalGrid } from "@/components/visual/technical-grid";

type SectionWrapperProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "light" | "ivory" | "white" | "offwhite" | "dark" | "navy" | "black" | "graphite" | "muted" | "deep";
  pattern?: "grid" | "blueprint" | "none";
  ariaLabelledby?: string;
  fullWidth?: boolean;
};

const variantClasses = {
  light: "bg-white text-foreground",
  ivory: "bg-venon-offwhite text-foreground",
  white: "bg-white text-foreground",
  offwhite: "bg-venon-offwhite text-foreground",
  dark: "bg-venon-black text-white",
  navy: "bg-venon-black text-white",
  black: "bg-venon-black text-white",
  graphite: "bg-venon-carbon text-white",
  deep: "bg-venon-carbon text-white",
  muted: "bg-venon-offwhite text-foreground",
};

const patternVariant = {
  light: "light" as const,
  ivory: "light" as const,
  white: "light" as const,
  offwhite: "light" as const,
  dark: "dark" as const,
  navy: "dark" as const,
  black: "dark" as const,
  graphite: "dark" as const,
  deep: "dark" as const,
  muted: "light" as const,
};

export function SectionWrapper({
  id,
  children,
  className,
  variant = "white",
  pattern = "none",
  ariaLabelledby,
  fullWidth,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn(
        "relative overflow-hidden py-16 md:py-20 lg:py-24",
        variantClasses[variant],
        className
      )}
    >
      {pattern === "grid" && (
        <TechnicalGrid variant={patternVariant[variant]} density="coarse" />
      )}
      {pattern === "blueprint" && (
        <div className="pointer-events-none absolute inset-0 venon-grid-dark opacity-30" aria-hidden />
      )}
      <div
        className={cn(
          "relative mx-auto w-full px-4 sm:px-6 lg:px-8",
          fullWidth ? "max-w-7xl" : "max-w-6xl"
        )}
      >
        {children}
      </div>
    </section>
  );
}
