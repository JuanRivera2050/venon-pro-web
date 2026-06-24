import { cn } from "@/lib/utils";

type SectionWrapperProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "light" | "dark" | "muted";
  ariaLabelledby?: string;
};

const variantClasses = {
  light: "bg-background text-foreground",
  dark: "bg-brand-slate text-white",
  muted: "bg-brand-muted text-foreground",
};

export function SectionWrapper({
  id,
  children,
  className,
  variant = "light",
  ariaLabelledby,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn("relative py-16 md:py-24", variantClasses[variant], className)}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
