"use client";

import { faqItems } from "@/config/faq";
import { links, ctaLabels } from "@/lib/links";
import { trackEvent } from "@/lib/analytics";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionCta } from "@/components/conversion/section-cta";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function FaqWhatsAppLink() {
  return (
    <a
      href={links.whatsappFaq()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.currentTarget.href = links.whatsappFaq();
        trackEvent("whatsapp_faq_click", { location: "faq_inline" });
      }}
      className="mt-2 inline-block text-sm font-medium text-brand-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
    >
      Hablar por WhatsApp
    </a>
  );
}

export function FAQ() {
  return (
    <SectionWrapper id="preguntas-frecuentes" variant="muted">
      <SectionHeading
        id="faq-title"
        eyebrow="FAQ"
        title="Preguntas frecuentes"
        description="Respuestas claras sobre el producto, el proceso y el rol de nuestro canal comercial."
        align="center"
      />

      <Accordion
        type="single"
        collapsible
        className="mx-auto max-w-3xl rounded-xl border border-border bg-background px-4 shadow-sm"
      >
        {faqItems.map((item, index) => (
          <AccordionItem key={item.question} value={`item-${index}`}>
            <AccordionTrigger className="text-left text-brand-slate hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              <p>{item.answer}</p>
              {item.whatsapp && <FaqWhatsAppLink />}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-12">
        <SectionCta
          location="after_faq"
          title="Resuelve tus dudas directamente por WhatsApp."
          whatsappLabel={ctaLabels.whatsappShort}
          secondaryLabel={ctaLabels.demo}
        />
      </div>
    </SectionWrapper>
  );
}
