"use client";

import { CtaButton } from "@/components/ui/cta-button";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { ctaLabels } from "@/lib/links";

export function MobileConversionBar() {
  return (
    <div
      className="mobile-conversion-bar fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-ivory/95 shadow-[0_-8px_32px_rgb(11_34_57_/_0.12)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      role="region"
      aria-label="Acciones de contacto"
    >
      <div className="mx-auto flex max-w-lg gap-2.5 px-4 pt-3">
        <WhatsAppCTA
          placement="mobileBar"
          variant="navy"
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
          className="min-h-11 border-steel/25 bg-white text-navy hover:bg-white/90"
        />
      </div>
    </div>
  );
}
