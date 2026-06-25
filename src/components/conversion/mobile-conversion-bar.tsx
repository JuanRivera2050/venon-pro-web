"use client";

import { CtaButton } from "@/components/ui/cta-button";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { ctaLabels } from "@/lib/links";

export function MobileConversionBar() {
  return (
    <div
      className="mobile-conversion-bar fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-venon-black/95 shadow-elevated backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      role="region"
      aria-label="Acciones de contacto"
    >
      <div className="mx-auto flex max-w-lg gap-2 px-4 pt-3">
        <WhatsAppCTA
          placement="mobileBar"
          label={ctaLabels.whatsappShort}
          variant="mobile"
          fullWidth
          size="md"
          location="mobile_bar"
        />
        <CtaButton
          variant="demo"
          fullWidth
          label={ctaLabels.demo}
          size="default"
          tracking={{ event: "demo_request_click", location: "mobile_bar" }}
          className="min-h-11 rounded-sm border-white/15 bg-transparent uppercase tracking-wide text-white hover:bg-white/8"
        />
      </div>
    </div>
  );
}
