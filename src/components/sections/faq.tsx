import { faqItems } from "@/config/faq";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionWrapper>
  );
}
