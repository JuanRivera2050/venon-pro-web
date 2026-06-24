import { cn } from "@/lib/utils";
import { TechnicalGrid } from "@/components/visual/technical-grid";

type SectionWrapperProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "light" | "ivory" | "dark" | "navy" | "graphite" | "muted" | "deep";
  pattern?: "grid" | "blueprint" | "none";
  ariaLabelledby?: string;
  fullWidth?: boolean;
};

const variantClasses = {
  light: "bg-[#fdfbf7] text-foreground",
  ivory: "bg-ivory text-foreground",
  dark: "bg-navy text-white",
  navy: "bg-navy text-white",
  graphite: "bg-graphite text-white",
  deep: "bg-graphite text-white",
  muted: "bg-[#ebe6dc] text-foreground",
};

const patternVariant = {
  light: "light" as const,
  ivory: "light" as const,
  dark: "dark" as const,
  navy: "dark" as const,
  graphite: "dark" as const,
  deep: "dark" as const,
  muted: "light" as const,
};

export function SectionWrapper({
  id,
  children,
  className,
  variant = "ivory",
  pattern = "none",
  ariaLabelledby,
  fullWidth,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn(
        "relative overflow-hidden py-16 md:py-24 lg:py-28",
        variantClasses[variant],
        className
      )}
    >
      {pattern === "grid" && (
        <TechnicalGrid variant={patternVariant[variant]} density="coarse" />
      )}
      {pattern === "blueprint" && (
        <div className="pointer-events-none absolute inset-0 blueprint-lines opacity-40" aria-hidden />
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
