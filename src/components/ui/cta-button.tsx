"use client";

import Link from "next/link";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { links, ctaLabels } from "@/lib/links";
import { trackEvent } from "@/lib/analytics";
import type { CtaVariant, CtaTracking } from "@/types";

type CtaButtonProps = {
  variant: CtaVariant;
  size?: "default" | "sm" | "lg" | "xs";
  className?: string;
  fullWidth?: boolean;
  label?: string;
  tracking?: CtaTracking;
};

function getHref(variant: CtaVariant): string {
  switch (variant) {
    case "whatsapp":
      return links.whatsapp();
    case "whatsappTransformation":
      return links.whatsappTransformation();
    case "whatsappTrial":
      return links.whatsappTrial();
    case "demo":
      return links.demo;
    case "plans":
      return "#planes";
    case "orientation":
      return links.whatsappPlans();
    case "howItWorks":
      return "#como-funciona";
    default:
      return "#";
  }
}

function getLabel(variant: CtaVariant, custom?: string): string {
  if (custom) return custom;
  switch (variant) {
    case "whatsapp":
      return ctaLabels.whatsappPrimary;
    case "whatsappTransformation":
      return ctaLabels.transformation;
    case "whatsappTrial":
      return ctaLabels.trialAccess;
    case "demo":
      return ctaLabels.demo;
    case "plans":
      return ctaLabels.plans;
    case "orientation":
      return ctaLabels.orientation;
    case "howItWorks":
      return ctaLabels.howItWorks;
    default:
      return "Continuar";
  }
}

function getDefaultTracking(variant: CtaVariant): CtaTracking["event"] | undefined {
  switch (variant) {
    case "whatsapp":
      return "whatsapp_section_click";
    case "whatsappTransformation":
      return "whatsapp_transformation_click";
    case "whatsappTrial":
      return "trial_request_click";
    case "demo":
      return "demo_request_click";
    case "plans":
      return "plans_click";
    default:
      return undefined;
  }
}

function isExternal(href: string): boolean {
  return href.startsWith("http") || href.startsWith("mailto:");
}

function isWhatsAppVariant(variant: CtaVariant): boolean {
  return (
    variant === "whatsapp" ||
    variant === "whatsappTransformation" ||
    variant === "whatsappTrial" ||
    variant === "orientation"
  );
}

function getButtonVariant(variant: CtaVariant) {
  if (variant === "whatsapp" || variant === "whatsappTransformation") return "default";
  return "outline";
}

function refreshWhatsAppHref(e: React.MouseEvent<HTMLAnchorElement>, variant: CtaVariant) {
  e.currentTarget.href = getHref(variant);
}

export function CtaButton({
  variant,
  size = "lg",
  className,
  fullWidth,
  label,
  tracking,
}: CtaButtonProps) {
  const reduceMotion = useReducedMotion();
  const href = getHref(variant);
  const text = getLabel(variant, label);
  const external = isExternal(href);
  const classes = cn(
    buttonVariants({ variant: getButtonVariant(variant), size }),
    fullWidth && "w-full",
    className
  );

  const handleClick = () => {
    const event = tracking?.event ?? getDefaultTracking(variant);
    if (event) {
      trackEvent(event, { location: tracking?.location, variant });
    }
  };

  if (external) {
    return (
      <m.a
        href={href}
        onClick={(e) => {
          if (isWhatsAppVariant(variant)) refreshWhatsAppHref(e, variant);
          handleClick();
        }}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={reduceMotion ? undefined : { scale: 1.02 }}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {text}
      </m.a>
    );
  }

  return (
    <m.div
      whileHover={reduceMotion ? undefined : { scale: 1.02 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Button asChild variant={getButtonVariant(variant)} size={size} className={classes}>
        <Link href={href} onClick={handleClick}>
          {text}
        </Link>
      </Button>
    </m.div>
  );
}

export function CtaLink({
  variant,
  className,
  label,
  tracking,
}: Omit<CtaButtonProps, "size" | "fullWidth">) {
  const href = getHref(variant);
  const text = getLabel(variant, label);
  const external = isExternal(href);
  const linkClass = cn(
    "text-sm font-medium text-brand-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm",
    className
  );

  const handleClick = () => {
    const event = tracking?.event ?? getDefaultTracking(variant);
    if (event) trackEvent(event, { location: tracking?.location, variant });
  };

  if (external) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (isWhatsAppVariant(variant)) refreshWhatsAppHref(e, variant);
          handleClick();
        }}
        className={linkClass}
        target="_blank"
        rel="noopener noreferrer"
      >
        {text}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClass} onClick={handleClick}>
      {text}
    </Link>
  );
}
