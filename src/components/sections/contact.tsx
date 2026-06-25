import { siteConfig } from "@/config/site";
import { contactBenefits } from "@/config/contact-form";
import { links } from "@/lib/links";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Mail, MessageCircle } from "lucide-react";

export function ContactSection() {
  return (
    <SectionWrapper id="contacto" variant="black" fullWidth className="relative">
      <div
        className="pointer-events-none absolute -left-32 top-0 h-64 w-64 rounded-full bg-white/[0.02] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-white/[0.015] blur-3xl"
        aria-hidden
      />

      <div className="relative grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:items-start">
        <div className="max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            Contacto comercial
          </p>
          <h2 className="font-heading mt-3 text-2xl font-bold uppercase tracking-wide text-white md:text-3xl lg:text-4xl">
            HABLEMOS DE CÓMO COTIZA HOY TU EMPRESA.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Cuéntanos brevemente cómo trabajas y revisemos si VENON PRO se adapta a
            tu proceso de venta y fabricación.
          </p>

          <ul className="mt-6 space-y-2">
            {contactBenefits.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-white/60 before:size-1 before:shrink-0 before:rounded-full before:bg-white/35"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
            <a
              href={links.salesEmail}
              className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35 rounded-sm"
            >
              <Mail className="size-4 opacity-60 group-hover:opacity-90" aria-hidden />
              {siteConfig.salesEmail}
            </a>
            <a
              href={links.whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35 rounded-sm"
            >
              <MessageCircle className="size-4 fill-[#1aad54] text-[#1aad54]" aria-hidden />
              WhatsApp {siteConfig.whatsappDisplay}
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </SectionWrapper>
  );
}
