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
        "mb-10 md:mb-12",
        align === "center" && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.2em]",
            dark ? "text-white/45" : "text-venon-steel"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "font-heading text-balance font-bold",
          size === "large" ? "text-section-title" : "text-2xl md:text-3xl lg:text-4xl",
          dark ? "text-white" : "text-venon-black"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-pretty text-lead",
            align === "center" && "mx-auto",
            dark ? "text-white/55" : "text-venon-steel"
          )}
        >
          {description}
        </p>
      )}
    </Wrapper>
  );
}
