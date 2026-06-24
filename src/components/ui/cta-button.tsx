"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { links, ctaLabels } from "@/lib/links";
import type { CtaVariant } from "@/types";

type CtaButtonProps = {
  variant: CtaVariant;
  size?: "default" | "sm" | "lg" | "xs";
  className?: string;
  fullWidth?: boolean;
  label?: string;
};

function getStaticHref(variant: CtaVariant): string {
  switch (variant) {
    case "trial":
    case "plans":
      return links.signup();
    case "demo":
    case "orientation":
      return links.demo;
    case "advisor":
      return links.whatsapp;
    default:
      return "#";
  }
}

function getLabel(variant: CtaVariant, custom?: string): string {
  if (custom) return custom;
  switch (variant) {
    case "trial":
      return ctaLabels.trial;
    case "demo":
      return ctaLabels.demo;
    case "advisor":
      return ctaLabels.advisor;
    case "plans":
      return ctaLabels.plans;
    case "orientation":
      return ctaLabels.orientation;
    default:
      return "Continuar";
  }
}

function isExternal(href: string): boolean {
  return href.startsWith("http") || href.startsWith("mailto:");
}

function needsAttribution(variant: CtaVariant): boolean {
  return variant === "trial" || variant === "plans";
}

function getButtonVariant(variant: CtaVariant) {
  return variant === "trial" || variant === "plans" ? "default" : "outline";
}

function refreshNuveraHref(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.href = links.signup();
}

export function CtaButton({
  variant,
  size = "lg",
  className,
  fullWidth,
  label,
}: CtaButtonProps) {
  const href = getStaticHref(variant);
  const text = getLabel(variant, label);
  const external = isExternal(href);
  const classes = cn(
    buttonVariants({ variant: getButtonVariant(variant), size }),
    fullWidth && "w-full",
    className
  );

  if (external) {
    return (
      <a
        href={href}
        onClick={needsAttribution(variant) ? refreshNuveraHref : undefined}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {text}
      </a>
    );
  }

  return (
    <Button asChild variant={getButtonVariant(variant)} size={size} className={classes}>
      <Link href={href}>{text}</Link>
    </Button>
  );
}

export function CtaLink({
  variant,
  className,
  label,
}: Omit<CtaButtonProps, "size" | "fullWidth">) {
  const href = getStaticHref(variant);
  const text = getLabel(variant, label);
  const external = isExternal(href);
  const linkClass = cn(
    "text-sm font-medium text-brand-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm",
    className
  );

  if (external) {
    return (
      <a
        href={href}
        onClick={needsAttribution(variant) ? refreshNuveraHref : undefined}
        className={linkClass}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {text}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClass}>
      {text}
    </Link>
  );
}
