"use client";

import { faqBrief } from "@/config/landing";
import { links } from "@/lib/links";
import { trackEvent } from "@/lib/analytics";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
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
      className="mt-2 inline-block text-sm font-semibold text-venon-black underline-offset-4 hover:underline"
    >
      Hablar por WhatsApp
    </a>
  );
}

export function FAQ() {
  return (
    <SectionWrapper id="preguntas-frecuentes" variant="white" fullWidth>
      <SectionHeading id="faq-title" eyebrow="FAQ" title="Preguntas frecuentes" align="center" />

      <Accordion
        type="single"
        collapsible
        className="mx-auto max-w-2xl rounded-sm border border-black/8 bg-white"
      >
        {faqBrief.map((item, index) => (
          <AccordionItem key={item.question} value={`item-${index}`} className="px-4">
            <AccordionTrigger className="text-left font-heading text-sm font-semibold uppercase tracking-wide text-venon-black hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-venon-steel">
              <p>{item.answer}</p>
              {item.whatsapp && <FaqWhatsAppLink />}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionWrapper>
  );
}
