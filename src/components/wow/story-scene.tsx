import { cn } from "@/lib/utils";

type StorySceneProps = {
  title: string;
  subtitle: string;
  step?: number;
  dark?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export function StoryScene({
  title,
  subtitle,
  step,
  dark = true,
  className,
  children,
}: StorySceneProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-center",
        dark ? "text-white" : "text-brand-slate",
        className
      )}
    >
      {step !== undefined && (
        <span
          className={cn(
            "mb-3 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em]",
            dark ? "text-brand-accent" : "text-brand-primary"
          )}
        >
          <span className="flex size-6 items-center justify-center rounded-full border border-current text-[10px]">
            {step}
          </span>
          Escena {step}
        </span>
      )}
      <h2 className="text-balance text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
        {title}
      </h2>
      <p
        className={cn(
          "mt-3 max-w-md text-pretty text-base leading-relaxed md:text-lg",
          dark ? "text-white/70" : "text-muted-foreground"
        )}
      >
        {subtitle}
      </p>
      {children}
    </div>
  );
}
