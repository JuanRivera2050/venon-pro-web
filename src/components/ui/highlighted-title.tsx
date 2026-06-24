import { cn } from "@/lib/utils";

type HighlightedTitleProps = {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
};

export function HighlightedTitle({
  children,
  as: Tag = "h2",
  className,
  id,
}: HighlightedTitleProps) {
  return (
    <Tag id={id} className={cn("font-heading text-balance font-bold tracking-tight", className)}>
      {children}
    </Tag>
  );
}

type HighlightProps = {
  children: React.ReactNode;
  variant?: "copper" | "underline" | "pill";
  className?: string;
};

export function Highlight({ children, variant = "copper", className }: HighlightProps) {
  if (variant === "pill") {
    return (
      <span
        className={cn(
          "rounded-md bg-copper/12 px-1.5 py-0.5 text-copper",
          className
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={cn(
        variant === "underline" ? "highlight-underline text-inherit" : "highlight-copper",
        className
      )}
    >
      {children}
    </span>
  );
}
