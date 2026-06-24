"use client";

import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/attribution";
import { trackEvent, type ConversionEvent } from "@/lib/analytics";
import { ctaLabels } from "@/lib/links";
import { cn } from "@/lib/utils";

export type WhatsAppPlacement =
  | "hero"
  | "header"
  | "inline"
  | "floating"
  | "mobileBar"
  | "demo"
  | "trial"
  | "plans"
  | "transformation"
  | "profiles"
  | "pvc"
  | "aluminio"
  | "taller"
  | "crecimiento"
  | "consolidado";

type WhatsAppCTAVariant = "navy" | "copper" | "ivory" | "ghost";

type WhatsAppCTAProps = {
  placement: WhatsAppPlacement;
  message?: string;
  label?: string;
  variant?: WhatsAppCTAVariant;
  showIcon?: boolean;
  showArrow?: boolean;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  location?: string;
};

const placementMessages: Record<WhatsAppPlacement, string> = {
  hero: siteConfig.whatsappMessages.hero,
  header: siteConfig.whatsappMessages.default,
  inline: siteConfig.whatsappMessages.default,
  floating: siteConfig.whatsappMessages.default,
  mobileBar: siteConfig.whatsappMessages.default,
  demo: siteConfig.whatsappMessages.demo,
  trial: siteConfig.whatsappMessages.trial,
  plans: siteConfig.whatsappMessages.plans,
  transformation: siteConfig.whatsappMessages.transformation,
  profiles: siteConfig.whatsappMessages.default,
  pvc: siteConfig.whatsappMessages.pvc,
  aluminio: siteConfig.whatsappMessages.aluminio,
  taller: siteConfig.whatsappMessages.taller,
  crecimiento: siteConfig.whatsappMessages.crecimiento,
  consolidado: siteConfig.whatsappMessages.consolidado,
};

const placementLabels: Partial<Record<WhatsAppPlacement, string>> = {
  hero: "Evaluar NuveraPRO por WhatsApp",
  header: ctaLabels.whatsappHeader,
  mobileBar: ctaLabels.whatsappShort,
  floating: ctaLabels.whatsappFloating,
  demo: ctaLabels.demo,
  trial: ctaLabels.trialAccess,
  plans: ctaLabels.plans,
  transformation: "Quiero ver este proceso aplicado a mi empresa",
};

const placementEvents: Record<WhatsAppPlacement, ConversionEvent> = {
  hero: "whatsapp_hero_click",
  header: "whatsapp_header_click",
  inline: "whatsapp_section_click",
  floating: "whatsapp_floating_click",
  mobileBar: "whatsapp_mobile_bar_click",
  demo: "demo_request_click",
  trial: "trial_request_click",
  plans: "plans_click",
  transformation: "whatsapp_transformation_click",
  profiles: "whatsapp_section_click",
  pvc: "whatsapp_section_click",
  aluminio: "whatsapp_section_click",
  taller: "whatsapp_section_click",
  crecimiento: "whatsapp_section_click",
  consolidado: "whatsapp_section_click",
};

const sizeClasses = {
  sm: "min-h-10 px-4 text-sm gap-2.5",
  md: "min-h-11 px-5 text-sm gap-2.5",
  lg: "min-h-13 px-6 text-base gap-3",
};

const variantClasses: Record<WhatsAppCTAVariant, string> = {
  navy: "bg-navy text-white hover:bg-[#0d2a45] shadow-elevated",
  copper: "bg-copper text-navy hover:bg-[#b87934] shadow-copper",
  ivory: "bg-ivory text-navy hover:bg-[#efe9df] shadow-card border border-navy/8",
  ghost: "bg-transparent text-navy border border-navy/15 hover:bg-navy/5",
};

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex shrink-0", className)} aria-hidden>
      <svg viewBox="0 0 24 24" className="size-5 fill-whatsapp" role="img">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-whatsapp ring-2 ring-inherit ring-white/90" />
    </span>
  );
}

export function WhatsAppCTA({
  placement,
  message,
  label,
  variant = "copper",
  showIcon = true,
  showArrow = true,
  fullWidth,
  size = "md",
  className,
  location,
}: WhatsAppCTAProps) {
  const resolvedMessage = message ?? placementMessages[placement];
  const resolvedLabel = label ?? placementLabels[placement] ?? ctaLabels.whatsappShort;
  const href = buildWhatsAppUrl(resolvedMessage);
  const event = placementEvents[placement];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={resolvedLabel}
      onClick={(e) => {
        e.currentTarget.href = buildWhatsAppUrl(resolvedMessage);
        trackEvent(event, { location: location ?? placement });
      }}
      className={cn(
        "group inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200",
        "hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
    >
      {showIcon && <WhatsAppIcon />}
      <span className="text-pretty">{resolvedLabel}</span>
      {showArrow && (
        <ArrowRight
          className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
    </a>
  );
}

/** @deprecated Usar WhatsAppCTA */
export function WhatsAppButton(
  props: Omit<WhatsAppCTAProps, "placement"> & {
    eventName?: ConversionEvent;
    href?: string;
    iconOnly?: boolean;
    size?: "sm" | "md" | "lg";
  }
) {
  const { eventName, iconOnly, size, label, className, location, ...rest } = props;
  return (
    <WhatsAppCTA
      placement="inline"
      label={label}
      size={size}
      className={className}
      location={location ?? eventName}
      showArrow={!iconOnly}
      {...rest}
    />
  );
}
