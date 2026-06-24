import { CtaButton } from "@/components/ui/cta-button";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { cn } from "@/lib/utils";
import type { CtaVariant } from "@/types";

type SectionCtaProps = {
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryVariant?: CtaVariant;
  secondaryLabel?: string;
  secondaryVariant?: CtaVariant;
  whatsappLabel?: string;
  whatsappHref?: string;
  className?: string;
  dark?: boolean;
  variant?: "ivory" | "navy" | "graphite";
  location: string;
};

export function SectionCta({
  title,
  description,
  secondaryLabel,
  secondaryVariant = "demo",
  whatsappLabel,
  className,
  dark = false,
  variant,
  location,
}: SectionCtaProps) {
  const resolvedVariant = variant ?? (dark ? "navy" : "ivory");
  const isDarkPanel = resolvedVariant === "navy" || resolvedVariant === "graphite";

  return (
    <div
      className={cn(
        "mx-auto max-w-3xl rounded-3xl p-6 text-center md:p-10",
        resolvedVariant === "ivory" && "bg-[#fdfbf7] shadow-card border border-navy/6",
        resolvedVariant === "navy" && "bg-navy shadow-elevated",
        resolvedVariant === "graphite" && "bg-graphite shadow-elevated",
        className
      )}
    >
      <h3
        className={cn(
          "font-heading text-balance text-xl font-bold md:text-2xl",
          isDarkPanel ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h3>
      {description && (
        <p
          className={cn(
            "mx-auto mt-3 max-w-xl text-pretty text-sm leading-relaxed md:text-base",
            isDarkPanel ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <WhatsAppCTA
          placement="inline"
          label={whatsappLabel}
          variant={isDarkPanel ? "copper" : "navy"}
          size="lg"
          location={location}
          className="min-w-[220px]"
        />
        {secondaryLabel !== undefined && (
          <CtaButton
            variant={secondaryVariant}
            label={secondaryLabel}
            tracking={{ event: "demo_request_click", location }}
            className={
              isDarkPanel
                ? "border-white/20 bg-white/6 text-white hover:bg-white/10"
                : "border-navy/15 text-navy hover:bg-navy/5"
            }
          />
        )}
      </div>
    </div>
  );
}
