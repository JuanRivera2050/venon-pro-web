"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  animate?: boolean;
  size?: "default" | "large";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
  animate = true,
  size = "default",
}: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();
  const shouldAnimate = animate && !reduceMotion;

  const Wrapper = shouldAnimate ? m.div : "div";
  const motionProps = shouldAnimate
    ? {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {};

  return (
    <Wrapper
      {...motionProps}
      className={cn(
        "mb-10 md:mb-14",
        align === "center" && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]",
            dark ? "text-copper" : "text-steel"
          )}
        >
          <span
            className={cn("inline-block h-px w-8", dark ? "bg-copper/60" : "bg-copper/50")}
            aria-hidden
          />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "font-heading text-balance font-bold tracking-tight",
          size === "large" ? "text-section-title" : "text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-[1.12]",
          dark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-pretty text-lead",
            align === "center" && "mx-auto",
            dark ? "text-white/72" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </Wrapper>
  );
}
