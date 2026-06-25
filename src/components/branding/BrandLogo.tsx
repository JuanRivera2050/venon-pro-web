import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** dark = fondo oscuro → logo blanco; light = fondo claro → logo negro */
export type BrandLogoVariant = "dark" | "light";

type BrandLogoSize = "sm" | "header" | "md" | "lg" | "hero" | "footer";

type BrandLogoProps = {
  variant: BrandLogoVariant;
  size?: BrandLogoSize;
  showDomain?: boolean;
  showTagline?: boolean;
  priority?: boolean;
  withLink?: boolean;
  linkHref?: string;
  className?: string;
  imageClassName?: string;
  width?: number;
  height?: number;
};

const heightMap: Record<BrandLogoSize, string> = {
  sm: "h-7 sm:h-8",
  header: "h-8 sm:h-9 lg:h-10",
  md: "h-10 sm:h-11",
  lg: "h-11 sm:h-12 md:h-14",
  hero: "h-11 sm:h-12 md:h-14 lg:h-16",
  footer: "h-12 sm:h-14 md:h-[3.25rem]",
};

const metaTone: Record<
  BrandLogoVariant,
  { tagline: string; domain: string }
> = {
  dark: {
    tagline: "text-white/45",
    domain: "text-white/40",
  },
  light: {
    tagline: "text-venon-steel",
    domain: "text-venon-steel/80",
  },
};

function logoSrc(variant: BrandLogoVariant): string {
  return variant === "dark"
    ? siteConfig.logos.lightOnDark
    : siteConfig.logos.darkOnLight;
}

export function BrandLogo({
  variant,
  size = "md",
  showDomain = false,
  showTagline = false,
  priority = false,
  withLink = false,
  linkHref = "#inicio",
  className,
  imageClassName,
  width,
  height,
}: BrandLogoProps) {
  const tone = metaTone[variant];
  const intrinsicWidth = width ?? siteConfig.logoWidth;
  const intrinsicHeight = height ?? siteConfig.logoHeight;

  const content = (
    <div className={cn("inline-flex flex-col", className)}>
      <Image
        src={logoSrc(variant)}
        alt={siteConfig.brandName}
        width={intrinsicWidth}
        height={intrinsicHeight}
        priority={priority}
        className={cn(
          "w-auto max-w-full object-contain object-left",
          heightMap[size],
          imageClassName
        )}
      />
      {showTagline && (
        <p
          className={cn(
            "mt-1.5 hidden max-w-[14rem] text-[0.625rem] font-medium leading-snug tracking-wide xl:block",
            tone.tagline
          )}
        >
          {siteConfig.tagline}
        </p>
      )}
      {showDomain && (
        <span
          className={cn(
            "mt-1.5 font-mono text-[0.625rem] tracking-widest uppercase sm:text-[0.6875rem]",
            tone.domain
          )}
        >
          {siteConfig.brandDomain}
        </span>
      )}
    </div>
  );

  if (!withLink) return content;

  return (
    <Link
      href={linkHref}
      aria-label={`${siteConfig.brandName} — inicio`}
      className={cn(
        "inline-flex shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2",
        variant === "dark"
          ? "focus-visible:ring-white/30"
          : "focus-visible:ring-venon-black/25"
      )}
    >
      {content}
    </Link>
  );
}
