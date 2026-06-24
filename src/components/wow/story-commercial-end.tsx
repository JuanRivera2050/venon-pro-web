"use client";

import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { CtaButton } from "@/components/ui/cta-button";
import { ctaLabels } from "@/lib/links";

export function StoryCommercialEnd({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="mb-5 font-heading text-lg font-semibold text-white md:text-xl">
        ¿Quieres ver este flujo aplicado a una cotización real?
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <CtaButton
          variant="demo"
          label={ctaLabels.demo}
          tracking={{ event: "demo_request_click", location: "scroll_story_end" }}
          className="border-white/20 bg-white/6 text-white hover:bg-white/10"
        />
        <WhatsAppCTA
          placement="inline"
          label={ctaLabels.whatsappShort}
          variant="copper"
          size="lg"
          location="scroll_story_end"
        />
      </div>
    </div>
  );
}
