import { trustMessages } from "@/config/product";
import { CheckCircle2 } from "lucide-react";

export function TrustBar() {
  return (
    <section
      id="confianza"
      className="border-y border-border bg-brand-muted py-6"
      aria-label="Mensajes de confianza"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4 sm:px-6 lg:px-8">
        {trustMessages.map((message) => (
          <div
            key={message}
            className="flex items-center gap-2 text-sm font-medium text-brand-slate"
          >
            <CheckCircle2 className="size-4 shrink-0 text-brand-accent" aria-hidden />
            <span>{message}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
