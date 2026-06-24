"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { trustMessages } from "@/config/product";
import { CheckCircle2 } from "lucide-react";

export function TrustBar() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="confianza"
      className="relative border-y border-navy/8 bg-[#ebe6dc] py-6"
      aria-label="Mensajes de confianza"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 sm:px-6 lg:px-8">
        {trustMessages.map((message, index) => (
          <m.div
            key={message}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="flex items-center gap-2 text-sm font-medium text-navy"
          >
            <CheckCircle2 className="size-4 shrink-0 text-copper" aria-hidden />
            <span>{message}</span>
          </m.div>
        ))}
      </div>
    </section>
  );
}
