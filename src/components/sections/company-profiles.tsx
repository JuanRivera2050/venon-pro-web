"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { companyProfiles } from "@/config/product";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Highlight } from "@/components/ui/highlighted-title";
import { SectionCta } from "@/components/conversion/section-cta";
import { WhatsAppCTA, type WhatsAppPlacement } from "@/components/conversion/whatsapp-cta";
import { Check, Building, Factory, Warehouse } from "lucide-react";
import { cn } from "@/lib/utils";

const profileIcons = {
  taller: Building,
  crecimiento: Factory,
  consolidado: Warehouse,
} as const;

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
  const Icon = profileIcons[profile.id as keyof typeof profileIcons] ?? Building;

  return (
    <SectionWrapper id="para-quien" variant="navy" pattern="blueprint" fullWidth>
      <SectionHeading
        id="para-quien-title"
        eyebrow="Perfiles"
        title={
          <>
            Diseñado para distintos{" "}
            <Highlight variant="pill">tipos de empresa</Highlight>.
          </>
        }
        description="Selecciona el perfil que más se parece a tu operación y revisa cómo NuveraPRO puede acompañarte."
        dark
        align="center"
      />

      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
        {companyProfiles.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(p.id)}
            className={cn(
              "rounded-2xl px-5 py-3 text-left text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper sm:text-center",
              active === p.id
                ? "bg-copper text-navy shadow-copper"
                : "border border-white/12 bg-white/6 text-white/75 hover:bg-white/10"
            )}
          >
            {p.title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={profile.id}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className="overflow-hidden rounded-3xl border border-white/10 bg-graphite/60 shadow-elevated"
        >
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative flex min-h-[220px] flex-col justify-between bg-navy p-8 lg:min-h-[320px]">
              <div className="absolute inset-0 blueprint-lines-subtle opacity-20" aria-hidden />
              <div className="relative">
                <Icon className="size-12 text-copper/70" aria-hidden />
                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-copper">
                  {profile.title}
                </p>
              </div>
              <div className="relative mt-8 flex gap-2">
                {["PVC", "Aluminio"].map((mat) => (
                  <span
                    key={mat}
                    className="rounded-md border border-white/15 bg-white/8 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white/80"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-8 md:p-10">
              <h3 className="font-heading text-2xl font-bold text-white">{profile.headline}</h3>
              <ul className="mt-6 space-y-3">
                {profile.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-white/78">
                    <Check className="mt-0.5 size-4 shrink-0 text-copper" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <WhatsAppCTA
                  placement={profilePlacements[profile.id]}
                  variant="copper"
                  size="md"
                  location={`profile_${profile.id}`}
                />
              </div>
            </div>
          </div>
        </m.div>
      </AnimatePresence>

      <div className="mt-14">
        <SectionCta
          location="after_profiles"
          dark
          variant="graphite"
          title="Habla con un asesor para Latinoamérica."
          whatsappLabel="Hablar con un asesor LATAM"
          secondaryLabel="Solicitar una demostración"
        />
      </div>
    </SectionWrapper>
  );
}
