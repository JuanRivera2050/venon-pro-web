"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";

export function WhatsAppFloatingButton() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const show = () => setVisible(true);

    const timer = window.setTimeout(show, 3500);
    const onScroll = () => {
      if (window.scrollY > 120) show();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <m.div
      initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-6 right-6 z-40 hidden md:block"
    >
      <div className="flex flex-col items-end gap-2">
        <span className="rounded-sm border border-white/10 bg-venon-black px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/60 shadow-card">
          WhatsApp directo
        </span>
        <WhatsAppCTA
          placement="floating"
          variant="floating"
          size="md"
          location="floating_desktop"
          showArrow={false}
        />
      </div>
    </m.div>
  );
}
