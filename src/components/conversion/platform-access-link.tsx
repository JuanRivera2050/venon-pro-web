"use client";

import { ArrowRight, Monitor } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPlatformUrl } from "@/lib/attribution";
import { ctaLabels } from "@/lib/links";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export type PlatformAccessVariant = "header" | "footer" | "inline" | "menu" | "hero";

type PlatformAccessLinkProps = {
  label?: string;
  variant?: PlatformAccessVariant;
  location: string;
  className?: string;
  showIcon?: boolean;
  fullWidth?: boolean;
};

const variantClasses: Record<PlatformAccessVariant, string> = {
  header:
    "text-xs font-medium uppercase tracking-wider text-white/45 transition-colors hover:text-white/85",
  footer: "text-sm text-white/55 transition-colors hover:text-white",
  inline:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-black/12 px-4 text-xs font-semibold uppercase tracking-wider text-venon-black transition-colors hover:bg-black/5",
  menu:
    "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-black/12 bg-black/5 px-4 text-xs font-semibold uppercase tracking-wider text-venon-black hover:bg-black/8",
  hero:
    "group inline-flex items-center gap-2 text-sm font-medium text-white/55 transition-colors hover:text-white/90",
};

export function PlatformAccessLink({
  label,
  variant = "inline",
  location,
  className,
  showIcon = true,
  fullWidth,
}: PlatformAccessLinkProps) {
  const text = label ?? ctaLabels.platformAccess;
  const ariaLabel = `Abrir la plataforma ${siteConfig.brandName}`;
  const href = buildPlatformUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={(e) => {
        e.currentTarget.href = buildPlatformUrl();
        trackEvent("platform_access_click", { location });
      }}
      className={cn(
        "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2",
        variant === "hero" && "focus-visible:ring-offset-black/60",
        variantClasses[variant],
        fullWidth && "w-full",
        className
      )}
    >
      {showIcon && (
        <Monitor
          className={cn(
            "size-4 shrink-0 opacity-60 transition-opacity group-hover:opacity-90",
            variant === "hero" && "size-3.5"
          )}
          aria-hidden
        />
      )}
      <span>{text}</span>
      {variant === "hero" && (
        <ArrowRight
          className="size-3.5 shrink-0 opacity-50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-90"
          aria-hidden
        />
      )}
    </a>
  );
}
