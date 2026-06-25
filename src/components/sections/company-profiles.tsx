"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { companyProfiles } from "@/config/product";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { WhatsAppCTA, type WhatsAppPlacement } from "@/components/conversion/whatsapp-cta";
import { cn } from "@/lib/utils";

const profilePlacements: Record<string, WhatsAppPlacement> = {
  taller: "taller",
  crecimiento: "crecimiento",
  consolidado: "consolidado",
};

export function CompanyProfiles() {
  const [active, setActive] = useState<(typeof companyProfiles)[number]["id"]>(
    companyProfiles[0].id
  );
  const reduceMotion = useReducedMotion();
  const profile = companyProfiles.find((p) => p.id === active) ?? companyProfiles[0];

  return (
    <SectionWrapper id="para-quien" variant="offwhite" fullWidth>
      <SectionHeading
        id="para-quien-title"
        eyebrow="Para quién es"
        title="Hecho para tu taller."
        align="center"
      />

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {companyProfiles.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(p.id)}
            className={cn(
              "rounded-sm px-5 py-2.5 text-sm font-semibold uppercase tracking-wider transition-all",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venon-black",
              active === p.id
                ? "bg-venon-black text-white shadow-elevated"
                : "border border-black/12 text-venon-steel hover:border-black/25 hover:text-venon-black"
            )}
          >
            {p.title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={profile.id}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          className="mx-auto max-w-xl rounded-sm border border-black/10 bg-white p-8 text-center shadow-card"
        >
          <h3 className="font-heading text-xl font-bold text-venon-black md:text-2xl">
            {profile.headline}
          </h3>
          <p className="mx-auto mt-3 max-w-sm text-sm text-venon-steel">{profile.points[0]}</p>
          <div className="mt-8 flex justify-center">
            <WhatsAppCTA
              placement={profilePlacements[profile.id]}
              variant="inline"
              size="md"
              location={`profile_${profile.id}`}
            />
          </div>
        </m.div>
      </AnimatePresence>
    </SectionWrapper>
  );
}
